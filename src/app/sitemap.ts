// src/app/sitemap.ts

import {appMeta}              from "@/config/appMeta";
import type {MetadataRoute}   from "next";

export const dynamic: string = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${appMeta.url}/`,
      lastModified: new Date("2026-12-29"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
