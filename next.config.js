/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value:
              '</llms.txt>; rel="alternate"; type="text/markdown", </portfolio.json>; rel="alternate"; type="application/json"',
          },
          {
            key: "Vary",
            value: "Accept",
          },
        ],
      },
    ];
  },
};
module.exports = nextConfig;
