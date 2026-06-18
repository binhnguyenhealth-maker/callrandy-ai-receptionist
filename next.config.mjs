/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === "true";
const githubPagesBasePath = "/callrandy-ai-receptionist";

const nextConfig = {
  output: isGithubPages ? "export" : "standalone",
  ...(isGithubPages
    ? {
        assetPrefix: `${githubPagesBasePath}/`,
        basePath: githubPagesBasePath,
        images: {
          unoptimized: true
        },
        trailingSlash: true
      }
    : {}),
  turbopack: {
    root: process.cwd()
  }
};

export default nextConfig;
