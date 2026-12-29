import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This folder is the whole app, also when it sits inside a bigger repository.
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
