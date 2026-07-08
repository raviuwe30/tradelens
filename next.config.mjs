const isGitHubPages = process.env.GITHUB_PAGES === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  // Site is served from https://<user>.github.io/tradelens/ on GitHub Pages
  basePath: isGitHubPages ? "/tradelens" : "",
  images: { unoptimized: true },
};

export default nextConfig;
