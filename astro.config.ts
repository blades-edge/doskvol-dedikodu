import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import media from "./src/settings/media.json";
import { remarkEngravings } from "./src/utils/engraving.mjs";
import { footnoteOptions } from "./src/utils/footnotes.mjs";
import { remarkDialogue } from "./src/utils/dialogue.mjs";
import { SITE } from "./src/config";

export default defineConfig({
  site: SITE.website,
  base: process.env.PREVIEW_BASE || "/",
  trailingSlash: "always",
  redirects: {
    "/makale/kulaktan-kulaga-004/": "/sayi/004/#kulaktan-kulaga",
    "/makale/kulaktan-kulaga-005/": "/sayi/005/#kulaktan-kulaga",
  },
  integrations: [
    sitemap({
      filter: page =>
        !page.includes("/editorial-preview") && !page.includes("/taslak/"),
    }),
  ],
  markdown: {
    processor: unified({
      remarkRehype: footnoteOptions,
      remarkPlugins: [
        remarkDialogue,
        [remarkEngravings, { exceptions: media.darkModeImageExceptions }],
      ],
    }),
  },
  scopedStyleStrategy: "where",
});
