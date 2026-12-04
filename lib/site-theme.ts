export const themeStorageKey = "aurakode-theme";

export const initializeSiteTheme = `(() => {
  const { dataset } = document.documentElement;
  // iPadOS can identify itself as a Mac in desktop browsing mode.
  if (/^(Mac|iPhone|iPad|iPod)/i.test(navigator.platform) ||
      /(?:Macintosh|iPhone|iPad|iPod)/i.test(navigator.userAgent)) {
    dataset.appleGlass = "";
  }
  try {
    const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (theme === "light" || theme === "dark") dataset.theme = theme;
  } catch {}
})()`;
