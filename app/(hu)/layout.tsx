import { buildMetadata, SiteShell } from "@/components/SiteShell";

export { viewport } from "@/components/SiteShell";
export const metadata = buildMetadata("hu");

export default function HuLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="hu">{children}</SiteShell>;
}
