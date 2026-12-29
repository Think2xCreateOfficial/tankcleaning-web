import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import type { NextConfig } from "next";

export default function nextConfig(phase: string): NextConfig {
  return {
    ...(phase === PHASE_DEVELOPMENT_SERVER
      ? { distDir: ".next-dev" }
      : { output: "export" }),
    images: { unoptimized: true },
    trailingSlash: true,
  };
}
