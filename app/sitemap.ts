import { MetadataRoute } from "next";
import { getAllCitySlugs } from "@/app/lib/cities";

const BASE_URL = "https://paysages-azureens.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL },
    ...getAllCitySlugs().map((slug) => ({ url: `${BASE_URL}/paysagiste-${slug}` })),
  ];
}
