import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    serverActions: {
      // 管理画面から写真（20MBまで）を送れるようにする。初期値は1MB
      bodySizeLimit: "21mb",
    },
  },
};

export default nextConfig;
