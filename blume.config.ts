import { defineConfig } from "blume";
import { vercel } from "blume/deploy";

export default defineConfig({
  title: "Kunji",
  description: "Your keys. Every AI model. One terminal.",

  deployment: vercel(),

  feedback: false,

  navigation: {
    tabs: [
      { label: "Home", path: "/" },
      { label: "Docs", path: "/docs" },
      { label: "Blog", path: "/blog" },
      { label: "Changelog", path: "/changelog" },
    ],
    // Pinned in the sidebar (moved to its foot by theme.css).
    featured: [
      { label: "GitHub", href: "https://github.com/testwithsuraj/kunji", icon: "github" },
      { label: "Releases", href: "https://github.com/testwithsuraj/kunji/releases", icon: "tag" },
      { label: "Support", href: "https://github.com/testwithsuraj/kunji/issues", icon: "life-buoy" },
    ],
    // Plain text links at the top right of the header.
    actions: [
      { label: "Install", href: "/docs/getting-started/installation" },
      { label: "Quickstart", href: "/docs/getting-started/quickstart" },
    ],
  },

  agents: {
    mcp: {
      enabled: true,
      route: "/mcp",
      name: "kunji-docs",
      instructions: "Official documentation for Kunji - the free, open-source terminal AI client.",
    },
  },
});
