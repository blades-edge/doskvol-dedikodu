import { contentReferenceId, emptyToUndefined } from "@utils/contentReference";
import { defineCollection, reference } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

import { imperialMonths } from "./utils/imperial-date.ts";

const cmsReference = <
  T extends "makale" | "sayi" | "yazar" | "tefrika" | "bolum",
>(
  collection: T
) => z.preprocess(contentReferenceId, reference(collection));
const optionalText = z.preprocess(emptyToUndefined, z.string().optional());

const authorReferences = z.preprocess(
  value => (typeof value === "string" ? [value] : value),
  z.array(cmsReference("yazar")).min(1)
);

const authors = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/yazar" }),
  schema: z.object({
    name: z.string().min(1),
    bio: optionalText,
    title: optionalText,
  }),
});

const serials = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/tefrika" }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
});

const imperialDate = z.object({
  day: z.number().int().min(1).max(60),
  month: z.enum(imperialMonths),
  year: z.number().int().min(800).max(1200),
});

const issues = defineCollection({
  loader: glob({ pattern: "*.yml", base: "./src/content/sayi" }),
  schema: ({ image }) =>
    z.object({
      number: z.number().int().positive(),
      description: optionalText,
      date: z.coerce.date(),
      imperialDate,
      price: z.string().min(1),
      lead: z.preprocess(contentReferenceId, reference("makale").optional()),
      leadRows: z.preprocess(
        emptyToUndefined,
        z.number().int().min(2).default(2)
      ),
      articles: z.preprocess(
        emptyToUndefined,
        z.array(cmsReference("makale")).default([])
      ),
      chapters: z.preprocess(
        emptyToUndefined,
        z.array(cmsReference("bolum")).default([])
      ),
      rumors: z.preprocess(
        emptyToUndefined,
        z
          .array(
            z.object({
              district: z.string().trim().min(1),
              body: z
                .string()
                .trim()
                .min(1)
                .regex(
                  /^(?![\s\S]*\r?\n[^\S\r\n]*\r?\n)[\s\S]+$/,
                  "Dedikodu metni tek paragraf olmalı."
                ),
            })
          )
          .default([])
      ),
      letters: z.preprocess(
        emptyToUndefined,
        z
          .array(
            z.object({
              body: z.string().trim().min(1),
              signature: z.string().trim().min(1),
              imperialDate,
            })
          )
          .default([])
      ),
      cover: z.preprocess(emptyToUndefined, image().optional()),
      coverAlt: optionalText,
      coverCaption: optionalText,
    }),
});

const articles = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/makale" }),
  schema: ({ image }) =>
    z.object({
      cover: z.preprocess(emptyToUndefined, image().optional()),
      coverAlt: optionalText,
      coverCaption: optionalText,
      title: z.string().min(1),
      description: z.string().min(1),
      section: z.enum(["Haberler", "Dedikodular"]),
      district: optionalText,
      location: optionalText,
      author: authorReferences,
      spoiler: optionalText,
    }),
});

const chapters = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/bolum" }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      author: authorReferences,
      series: cmsReference("tefrika"),
      episode: z.number().int().positive(),
      spoiler: optionalText,
      shareImage: z.preprocess(emptyToUndefined, image().optional()),
      shareImageAlt: optionalText,
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/sayfa" }),
  schema: z.object({
    title: z.string().min(1),
    description: optionalText,
    address: z
      .string()
      .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Adres yalnızca küçük Latin harfleri, rakamlar ve aradaki tirelerden oluşmalı."
      ),
  }),
});

export const collections = {
  sayfa: pages,
  yazar: authors,
  tefrika: serials,
  sayi: issues,
  makale: articles,
  bolum: chapters,
};
