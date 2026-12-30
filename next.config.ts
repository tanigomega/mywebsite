import type { NextConfig } from "next";

// Vercel Blob をつないだときの、自分の保存先の番号。
// ほかの人の保存先の画像まで変換しないように、自分の番号だけを許可する
const blobStoreId = (
  process.env.BLOB_STORE_ID?.replace(/^store_/, "") ??
  process.env.BLOB_READ_WRITE_TOKEN?.split("_")[3]
)?.toLowerCase();

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    // note の記事の画像を、Blog の一覧に出せるようにする
    remotePatterns: [
      { protocol: "https", hostname: "assets.st-note.com", pathname: "/production/uploads/images/**" },
      // 管理画面からアップロードした写真
      ...(blobStoreId
        ? [
            {
              protocol: "https" as const,
              hostname: `${blobStoreId}.public.blob.vercel-storage.com`,
              pathname: "/photos/**",
              search: "",
            },
          ]
        : []),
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
