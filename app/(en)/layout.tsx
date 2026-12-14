import { buildMetadata, SiteShell } from "@/components/SiteShell";

export { viewport } from "@/components/SiteShell";
export const metadata = buildMetadata("en");

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
