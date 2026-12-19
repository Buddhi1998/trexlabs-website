import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// `npm run build` makes a normal build for a web server at the domain root.
// `npm run build:static` (mode "static") makes a build that opens from any folder,
// using relative paths and hash URLs (#/work), e.g. for a plain file host.
// `npm run build:preview` (mode "preview") makes one classic script with routes kept in memory,
// for hosts that run the site inside a sandboxed frame (the claude.ai preview).

/** In preview mode, load the single bundle as a classic deferred script instead of a module. */
const classicScript = (): Plugin => ({
  name: "classic-script",
  enforce: "post",
  transformIndexHtml: {
    order: "post",
    handler: (html) => html.replace(/<script type="module" crossorigin src=/g, "<script defer src=").replace(/ crossorigin(?=[ >])/g, ""),
  },
});

export default defineConfig(({ mode, isSsrBuild }) => {
  const preview = mode === "preview";
  // The server build (for prerendering pages) is a plain Node bundle.
  if (isSsrBuild) return { plugins: [react()], build: { outDir: ".ssr", emptyOutDir: true, copyPublicDir: false } };
  return {
    base: mode === "static" || preview ? "./" : "/",
    plugins: [react(), ...(preview ? [classicScript()] : [])],
    build: {
      chunkSizeWarningLimit: 1600,
      // three.js stays out of the startup preload — the globe loads it on demand.
      modulePreload:
        !preview && { resolveDependencies: (_file, deps) => deps.filter((d) => !d.includes("three")) },
      cssCodeSplit: !preview,
      rollupOptions: {
        output: preview
          ? { format: "iife", inlineDynamicImports: true }
          : {
              manualChunks: {
                three: ["three", "@react-three/fiber"],
                react: ["react", "react-dom", "react-router-dom"],
              },
            },
      },
    },
  };
});
