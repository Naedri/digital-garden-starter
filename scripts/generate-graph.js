import { generateGraph } from "vitepress-plugin-filegraph/build";

await generateGraph({
  docsDir: "./docs",
  outputPath: "./docs/public/graph.json"
});
