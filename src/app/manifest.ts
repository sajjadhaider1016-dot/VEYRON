import type { MetadataRoute } from "next";
import { company } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VYRON — AI Technology & Software",
    short_name: "VYRON",
    description: company.description,
    start_url: "/",
    display: "browser",
    background_color: company.themeColor,
    theme_color: company.themeColor,
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
