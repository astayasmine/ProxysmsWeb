import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      core: path.resolve(__dirname, "packages/core/src"),
      domain: path.resolve(__dirname, "packages/domain/src"),
      data: path.resolve(__dirname, "packages/data/src"),
      uxui: path.resolve(__dirname, "packages/uxui/src"),
    };

    config.resolve.extensions = [".ts", ".tsx", ".js", ".jsx"];

    return config;
  },
};

export default nextConfig;




/*import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["core", "domain", "data", "uxui"],
};

export default nextConfig;
*/





