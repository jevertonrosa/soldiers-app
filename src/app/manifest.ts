import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Soldiers Barber Shop",
    short_name: "Soldiers",
    start_url: "/",
    display: "standalone",
    lang: "pt-BR",
    background_color: "#161e13",
    theme_color: "#171e14",
    icons: [
      { src: "/brand/soldiers.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
