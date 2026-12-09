import { defineConfig } from "astro/config"
import mdx from "@astrojs/mdx"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  site: "https://leinss.xyz",
  // base: "/astro-sphere",
  // trailingSlash: "always",
  integrations: [
    mdx(),
    // /hi is the contact card a QR code opens; it carries a LINE add-friend
    // link, so it stays out of the sitemap and carries a noindex tag.
    sitemap({ filter: (page) => !/\/hi\/?$/.test(new URL(page).pathname) }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
