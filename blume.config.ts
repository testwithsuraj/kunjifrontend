import { defineConfig } from "blume";
import { node } from "blume/deploy";

export default defineConfig({
  title: "Kunji",
  description: "Your keys. Every AI model. One terminal.",

  deployment: node({
    site: "http://localhost:4321",
  }),

  feedback: false,

  navigation: {
    tabs: [
      { label: "Home", path: "/" },
      { label: "Docs", path: "/docs" },
      { label: "Blog", path: "/blog" },
      { label: "Changelog", path: "/changelog" },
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
