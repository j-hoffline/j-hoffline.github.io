import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @type {(phase: string) => import('next').NextConfig} */
export default function nextConfig(phase) {
  return {
    // Build to plain HTML/CSS in ./out so GitHub Pages can host it.
    output: "export",
    // /commons/ai-navigator -> /commons/ai-navigator/index.html (works on GitHub Pages)
    trailingSlash: true,
    images: { unoptimized: true },
    // `npm run dev` keeps its files apart from `npm run build`, so running a build
    // while the dev server is open can't break it (404s, links that stop working).
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  };
}
