import { defineConfig, type UserConfig } from "vitepress";
import { withSidebar } from "vitepress-sidebar";
import { fileGraphPlugin } from "vitepress-plugin-filegraph/markdown";
import { geoTracePlugin } from "vitepress-plugin-geotrace";
import alucard from "vitepress-theme-dracula/shiki/alucard.json" with { type: "json" };

// https://vitepress.dev/reference/site-config
const vitePressOptions: UserConfig = {
  title: "My Awesome Project",
  description: "A VitePress Site",
  lang: "en",
  cleanUrls: true,
  base: process.env.BASE_PATH ?? "/",
  srcExclude: [
    //
    "_guidelines/**",
    "_templates/**",
    ".obsidian/**"
  ],
  vite: {
    ssr: {
      // The plugins import client APIs from "vitepress"; bundle them so Vite
      // resolves them against the client entry instead of the Node one.
      noExternal: ["vitepress-plugin-filegraph", "vitepress-plugin-geotrace"]
    }
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: "/logo.svg",
    nav: [
      { text: "Home", link: "/" },
      { text: "Tags", link: "/_generated/tags/index" },
      { text: "Graph", link: "/graph" },
      { text: "History", link: "/_generated/history" }
    ],
    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/Naedri/digital-garden-starter"
      }
    ],

    footer: {
      copyright: "License MIT"
    },

    search: {
      provider: "local",
      options: {
        miniSearch: {
          /**
           * @type {Pick<import('minisearch').Options, 'extractField' | 'tokenize' | 'processTerm'>}
           */
          options: {},
          /**
           * @type {import('minisearch').SearchOptions}
           */
          searchOptions: {}
        }
      }
    }
  },
  markdown: {
    config(md) {
      // VitePress 1.6.4 bundles older MarkdownIt declarations than the plugin's types.
      fileGraphPlugin(md as unknown as Parameters<typeof fileGraphPlugin>[0]);
      geoTracePlugin(md, { srcRoot: "./docs/public" });
    },
    theme: {
      light: {
        ...alucard,
        type: "light" as const,
        settings: alucard.tokenColors
      },
      dark: "dracula"
    },
    toc: { level: [2, 3] }
  },
  lastUpdated: true,
  head: [
    ["meta", { name: "color-scheme", content: "light dark" }],
    ["link", { rel: "icon", href: "/logo.svg", type: "image/svg+xml" }],
    [
      "meta",
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1.0, viewport-fit=cover"
      }
    ]
  ]
};

// https://vitepress-sidebar.cdget.com/guide/options
const vitePressSidebarOptions = {
  // ============ [ RESOLVING PATHS ] ============
  documentRootPath: "/docs/",
  // ============ [ GROUPING ] ============
  collapsed: true,
  collapseDepth: 2,
  // ============ [ INCLUDE / EXCLUDE ] ============
  excludeByGlobPattern: [
    "_generated/",
    "_guidelines/",
    "_templates/",
    ".obsidian/",
    "graph.md"
  ],
  includeFolderIndexFile: false,
  // ============ [ STYLING MENU TITLE ] ============
  capitalizeFirst: true,
  useFolderTitleFromIndexFile: true,
  useTitleFromFrontmatter: true
};

export default defineConfig(
  withSidebar(vitePressOptions, vitePressSidebarOptions)
);
