"""Verify crawlability and index signals in a completed Next.js production build."""

from collections import deque
from datetime import date
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree


SITE = "https://aurakode.in"
ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / ".next/server/app"
SITEMAP_NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__(convert_charrefs=True)
        self.in_head = False
        self.title = ""
        self.in_title = False
        self.structured_data = []
        self.json_buffer = None
        self.headings = 0
        self.canonicals = []
        self.metadata = {}
        self.ids = set()
        self.duplicate_ids = set()
        self.links = set()
        self.feed(file.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "head":
            self.in_head = True
        if tag == "title":
            self.in_title = True
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self.json_buffer = []
        if tag == "h1":
            self.headings += 1
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonicals.append((attrs.get("href"), self.in_head))
        if tag == "meta" and (name := attrs.get("name") or attrs.get("property")):
            self.metadata.setdefault(name.lower(), []).append(attrs.get("content", ""))
        if tag == "a" and attrs.get("href"):
            self.links.add(attrs["href"])
        if element_id := attrs.get("id"):
            if element_id in self.ids:
                self.duplicate_ids.add(element_id)
            self.ids.add(element_id)

    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False
        if tag == "title":
            self.in_title = False
        if tag == "script" and self.json_buffer is not None:
            self.structured_data.append("".join(self.json_buffer))
            self.json_buffer = None

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.json_buffer is not None:
            self.json_buffer.append(data)


def check():
    sitemap_text = APP / "sitemap.xml.body"
    if not sitemap_text.is_file():
        raise SystemExit("Run npm run build before checking SEO.")

    urls = {}
    for entry in ElementTree.parse(sitemap_text).findall("s:url", SITEMAP_NS):
        url = entry.findtext("s:loc", namespaces=SITEMAP_NS)
        if not url:
            raise SystemExit("Sitemap entry has no URL.")
        parsed = urlsplit(url)
        if url != SITE + parsed.path or parsed.path.endswith("/"):
            raise SystemExit(f"Invalid canonical sitemap URL: {url}")
        route = parsed.path or "/"
        if route in urls:
            raise SystemExit(f"Duplicate sitemap entry: {url}")
        urls[route] = url
        if lastmod := entry.findtext("s:lastmod", namespaces=SITEMAP_NS):
            if date.fromisoformat(lastmod[:10]) > date.today():
                raise SystemExit(f"Future lastmod date: {url}")

    pages = {}
    for file in APP.rglob("*.html"):
        route = "/" + file.relative_to(APP).with_suffix("").as_posix()
        if route.startswith("/_"):
            continue
        pages["/" if route == "/index" else route] = Page(file)

    errors = []
    if missing := pages.keys() - urls.keys():
        errors.append(f"Missing sitemap entries: {', '.join(sorted(missing))}")
    if extra := urls.keys() - pages.keys():
        errors.append(f"Sitemap entries without public HTML: {', '.join(sorted(extra))}")

    titles, descriptions, graph = {}, {}, {}
    for route, page in sorted(pages.items()):
        canonical = SITE if route == "/" else SITE + route
        if page.canonicals != [(canonical, True)]:
            errors.append(f"{route}: expected one self-canonical in the head")
        if page.headings != 1:
            errors.append(f"{route}: expected one H1")
        if page.duplicate_ids:
            errors.append(f"{route}: duplicate element IDs {sorted(page.duplicate_ids)}")
        if any("noindex" in value.lower() for name in ("robots", "googlebot", "bingbot") for value in page.metadata.get(name, [])):
            errors.append(f"{route}: sitemap page has a noindex directive")
        for key in ("description", "og:title", "og:description", "og:image", "og:url", "twitter:card"):
            values = page.metadata.get(key, [])
            if len(values) != 1 or not values[0]:
                errors.append(f"{route}: expected one non-empty {key}")
        if page.metadata.get("og:url") != [canonical]:
            errors.append(f"{route}: Open Graph URL disagrees with the canonical")
        if not page.structured_data:
            errors.append(f"{route}: missing JSON-LD")
        for item in page.structured_data:
            try:
                if json.loads(item).get("@context") != "https://schema.org":
                    errors.append(f"{route}: missing schema.org context")
            except json.JSONDecodeError:
                errors.append(f"{route}: invalid JSON-LD")
        for label, value, seen in [
            ("title", page.title, titles),
            ("description", " ".join(page.metadata.get("description", [])), descriptions),
        ]:
            key = value.strip().casefold()
            if not key or key in seen:
                errors.append(f"{route}: missing or repeated {label} (matches {seen.get(key)})")
            seen[key] = route

        graph[route] = set()
        for href in page.links:
            target = urlsplit(urljoin(canonical, href))
            if target.netloc != urlsplit(SITE).netloc:
                continue
            target_path = unquote(target.path or "/")
            if target_path in pages:
                graph[route].add(target_path)
                if target.fragment and unquote(target.fragment) not in pages[target_path].ids:
                    errors.append(f"{route}: missing anchor {href}")
            elif not (ROOT / "public" / target_path.lstrip("/")).is_file():
                build_path = APP / target_path.lstrip("/")
                if not build_path.with_suffix(build_path.suffix + ".body").is_file():
                    errors.append(f"{route}: missing internal destination {href}")

    robots_file = APP / "robots.txt.body"
    robots = robots_file.read_text(encoding="utf-8") if robots_file.is_file() else ""
    allowed = {"user-agent: *", "allow: /", "disallow: /api/", f"sitemap: {SITE}/sitemap.xml"}
    if {line.strip().lower() for line in robots.splitlines() if line.strip()} != allowed:
        errors.append("robots.txt does not match the public crawl rules and sitemap URL")

    not_found = Page(APP / "_not-found.html")
    not_found_response = json.loads((APP / "_not-found.meta").read_text(encoding="utf-8"))
    if not_found_response.get("status") != 404 or not any(
        "noindex" in value for value in not_found.metadata.get("robots", [])
    ):
        errors.append("The not-found page must return 404 and declare noindex")

    prerender = json.loads((ROOT / ".next/prerender-manifest.json").read_text(encoding="utf-8"))
    preview_routes = [route for route in prerender["routes"] if route.startswith("/template-sites/")]
    preview_count = 0
    for route in preview_routes:
        response = json.loads((APP / (route.lstrip("/") + ".meta")).read_text(encoding="utf-8"))
        headers = {key.lower(): value for key, value in response.get("headers", {}).items()}
        if route.endswith(".html"):
            if response.get("status") != 308 or headers.get("location") != route[:-5]:
                errors.append(f"{route}: legacy preview alias does not permanently redirect")
            continue
        preview_count += 1
        if route in urls or "noindex" not in headers.get("x-robots-tag", ""):
            errors.append(f"{route}: live preview must send noindex and stay out of the sitemap")

    queue = deque(["/"])
    reached = {"/"}
    while queue:
        for target in graph.get(queue.popleft(), set()) - reached:
            reached.add(target)
            queue.append(target)
    if orphans := pages.keys() - reached:
        errors.append(f"Pages unreachable from the homepage: {', '.join(sorted(orphans))}")
    if errors:
        raise SystemExit("\n".join(sorted(set(errors))))

    print(f"Checked {len(pages)} public pages, {len(urls)} sitemap URLs, and {preview_count} noindex previews.")
    print("Robots rules, canonicals, metadata, JSON-LD, internal links, and the 404 page passed.")


if __name__ == "__main__":
    check()
