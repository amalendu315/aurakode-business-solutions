import {
  BedDouble,
  PanelsTopLeft,
  ScanSearch,
  ShoppingBag,
  SwatchBook,
  Workflow,
} from "lucide-react";
import type { ServiceDemo } from "@/lib/service-demos";

export const serviceDemoIcons = {
  website: PanelsTopLeft,
  shop: ShoppingBag,
  software: Workflow,
  brand: SwatchBook,
  seo: ScanSearch,
  hotel: BedDouble,
} satisfies Record<ServiceDemo["id"], typeof BedDouble>;
