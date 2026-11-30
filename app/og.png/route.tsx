import { renderHomeShareImage } from "@/lib/og/share-card";

// Rendered once at build time and served as a plain /og.png, which link
// crawlers (X especially) fetch more reliably than an extensionless route.
export const dynamic = "force-static";

export function GET() {
  return renderHomeShareImage();
}
