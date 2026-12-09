import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

const BASE = "https://www.beemanx.im"; // TODO: confirm final domain

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/about",
    "/shop",
    "/faqs",
    "/contact",
    "/bee-removal",
    "/basket",
    "/privacy",
    "/cookies",
    "/terms",
  ].map((p) => ({ url: `${BASE}${p}`, lastModified: new Date() }));

  const productPages = products.map((p) => ({
    url: `${BASE}/shop/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticPages, ...productPages];
}
