// https://vitepress.dev/guide/custom-theme
import { h, nextTick, watch } from "vue";
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import { useData } from "vitepress";
import { createMermaidRenderer } from "vitepress-mermaid-renderer";

import FileGraph from "vitepress-plugin-filegraph/client";
import GeoTrace from "vitepress-plugin-geotrace/client";
import VPSwiper from "@cssnr/vitepress-swiper";

import "vitepress-theme-dracula/theme/common.css";
import "vitepress-theme-dracula/theme/alucard.css";
import "vitepress-theme-dracula/theme/dracula.css";
import "@cssnr/vitepress-swiper/style.css";
import "vitepress-plugin-filegraph/style.css";
import "vitepress-plugin-geotrace/style.css";

export default {
  extends: DefaultTheme,
  Layout: () => {
    const { isDark } = useData();

    const initMermaid = () => {
      const mermaidRenderer = createMermaidRenderer({
        theme: isDark.value ? "dark" : "forest"
      });
      mermaidRenderer.setToolbar({
        showLanguageLabel: false,
        desktop: {
          zoomLevel: "disabled"
        },
        mobile: {
          zoomLevel: "disabled",
          zoomIn: "disabled",
          zoomOut: "disabled",
          copyCode: "disabled",
          positions: { vertical: "bottom", horizontal: "right" }
        }
      });
    };

    // initial mermaid setup
    nextTick(() => initMermaid());

    // on theme change, re-render mermaid charts
    watch(
      () => isDark.value,
      () => {
        initMermaid();
      }
    );
    return h(DefaultTheme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
    });
  },
  enhanceApp({ app }) {
    app.component("FileGraph", FileGraph);
    app.component("GeoTrace", GeoTrace);
    app.component("VPSwiper", VPSwiper);
  }
} satisfies Theme;
