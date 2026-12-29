import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    // note の記事の画像を、Blog の一覧に出せるようにする
    remotePatterns: [
      { protocol: "https", hostname: "assets.st-note.com", pathname: "/production/uploads/images/**" },
    ],
  },
  experimental: {
    serverActions: {
      // 管理画面から写真（20MBまで）を送れるようにする。初期値は1MB
      bodySizeLimit: "21mb",
    },
  },
};

export default nextConfig;
