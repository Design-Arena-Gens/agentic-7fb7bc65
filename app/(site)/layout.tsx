import type { ReactNode } from "react";
import SiteTemplate from "./template";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteTemplate>{children}</SiteTemplate>;
}
