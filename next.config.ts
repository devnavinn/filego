import type { NextConfig } from "next";
import { MERGED_BLOG_POSTS, PAUSED_BLOG_POSTS } from "./lib/blog-redirects";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/neo062/image/upload/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/image-compress",
        destination: "/image-squoosh",
        permanent: true,
      },
      {
        source: "/bulk-image-compress",
        destination: "/bulk-image-compressor",
        permanent: true,
      },
      {
        source: "/sign-in",
        destination: "/login",
        permanent: true,
      },
      // Standalone tool pages duplicated the /tools/<category>/<tool> pages.
      // Keep one URL per tool so search engines don't see near-duplicates.
      ...[
        ["/merge-pdf", "pdf-merge"],
        ["/split-pdf", "pdf-split"],
        ["/rotate-pdf", "rotate-pdf"],
        ["/edit-pdf", "edit-pdf"],
        ["/add-watermark", "pdf-watermark"],
        ["/pdf-to-jpg", "pdf-to-jpg"],
        ["/jpg-to-pdf", "jpg-to-pdf"],
        ["/pdf-to-word", "pdf-to-word"],
        ["/word-to-pdf", "word-to-pdf"],
      ].map(([source, tool]) => ({
        source,
        destination: `/tools/pdf-tools/${tool}`,
        permanent: true,
      })),
      // Placeholder page until a real scanner exists; JPG to PDF covers photos of documents.
      {
        source: "/scan-to-pdf",
        destination: "/tools/pdf-tools/jpg-to-pdf",
        permanent: false,
      },
      ...Object.entries(MERGED_BLOG_POSTS).map(([from, to]) => ({
        source: `/blog/${from}`,
        destination: `/blog/${to}`,
        permanent: true,
      })),
      ...Object.entries(PAUSED_BLOG_POSTS).map(([from, to]) => ({
        source: `/blog/${from}`,
        destination: `/blog/${to}`,
        permanent: false,
      })),
    ];
  },

  async headers() {
    return [
      {
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/icons/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve ??= {};
      config.resolve.fallback = {
        ...config.resolve.fallback,
        canvas: false,
        fs: false,
        path: false,
        // Dead code behind Node-environment checks in 7z-wasm's emscripten glue.
        module: false,
        crypto: false,
        url: false,
      };
    }

    return config;
  },
};

export default nextConfig;