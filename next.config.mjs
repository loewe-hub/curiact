/** @type {import('next').NextConfig} */
const nextConfig = {
  // "Learn" became "Guides" (3 Dec 2026). Emails and old posts still link to /learn.
  async redirects() {
    return [
      { source: "/learn", destination: "/guides", permanent: true },
      { source: "/learn/:area", destination: "/guides/:area", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // The guide is for subscribers only: keep it out of search engines.
        source: "/guide",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
