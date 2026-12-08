import type { MetadataRoute } from "next";
import { PRODUCTS } from "../data/products";

const BASELINE_DATE = new Date("2026-09-01T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [
    {
      url: "https://nhatsoft.com",
      lastModified: BASELINE_DATE,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://nhatsoft.com/pos",
      lastModified: BASELINE_DATE,
      changeFrequency: "weekly",
      priority: 0.95,
    },
  ];

  const productUrls: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `https://nhatsoft.com/products/${product.id}`,
    lastModified: BASELINE_DATE,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...routes, ...productUrls];
}