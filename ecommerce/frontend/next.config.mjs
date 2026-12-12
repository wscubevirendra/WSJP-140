/** @type {import('next').NextConfig} */
const nextConfig = {
  // next/image ko Cloudinary ki images load karne ki permission
  images: {
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
};

export default nextConfig;
