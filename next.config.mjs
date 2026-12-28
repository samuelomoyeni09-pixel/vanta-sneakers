/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Browsers keep the 3D files for 30 days, so repeat visits show the shoe at once.
  // If one of these files changes, give it a new name.
  async headers() {
    return [
      {
        source: "/:folder(models|draco|hdr|posters)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
    ];
  },
};

export default nextConfig;
