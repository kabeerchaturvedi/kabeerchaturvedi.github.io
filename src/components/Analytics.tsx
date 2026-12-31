import { site } from "@/content";

// Counts visits with Cloudflare Web Analytics. Left out of local development, and when no token is set.
export function Analytics() {
  if (!site.analyticsToken || process.env.NODE_ENV !== "production") return null;

  return (
    <script
      type="module"
      defer
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token: site.analyticsToken })}
    />
  );
}
