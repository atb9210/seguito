import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Seguito",
    short_name: "Seguito",
    start_url: "/chat",
    display: "standalone",
    background_color: "#f1f4f2",
    theme_color: "#14432a",
    icons: [{ src: "/apple-icon.png", sizes: "512x512", type: "image/png" }],
  };
}
