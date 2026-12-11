import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        portfolio: resolve(root, "index.html"),
        resumeFirst: resolve(root, "resume-first.html"),
        research: resolve(root, "career-research.html"),
        plan: resolve(root, "plan.html"),
        build: resolve(root, "build.html"),
        improve: resolve(root, "improve.html"),
        resume: resolve(root, "resume.html"),
        mealPrepArticle: resolve(root, "weekly-meal-prep.html"),
      },
    },
  },
});
