/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Todas las imágenes de contenido vienen de Storyblok: se redimensionan con su Image Service.
    loader: "custom",
    loaderFile: "./src/lib/storyblok-image-loader.js",
  },
};

export default nextConfig;
