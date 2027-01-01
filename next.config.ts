import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // A package-lock.json in the parent folder makes Next pick that folder as
    // the root. Tailwind then can't be found and `next dev` runs out of memory.
    root: __dirname,
  },
};

export default nextConfig;
