/**
 * Remplace `# {{ $frontmatter.title }}` par le titre réel du frontmatter.
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

const docsDir = join(process.cwd(), "docs");

function walkDir(dir) {
  let files = [];
  const entries = readdirSync(dir);
  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      files = files.concat(walkDir(fullPath));
    } else if (stat.isFile() && entry.endsWith(".md")) {
      files.push(fullPath);
    }
  }
  return files;
}

const mdFiles = walkDir(docsDir);
let count = 0;

for (const file of mdFiles) {
  const content = readFileSync(file, "utf-8");
  const { data: frontmatter } = matter(content);

  if (frontmatter.title && content.includes("# {{ $frontmatter.title }}")) {
    const newContent = content.replace(
      "# {{ $frontmatter.title }}",
      `# ${frontmatter.title}`
    );
    writeFileSync(file, newContent, "utf-8");
    console.log(`${file} -> # ${frontmatter.title}`);
    count++;
  }
}

console.log(`\n${count} fichiers mis à jour.`);
