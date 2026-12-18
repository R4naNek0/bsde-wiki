import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

import { scopes, roles, topicLabels } from './lib/taxonomy.mjs';
const keys = (map: object) => Object.keys(map) as [string, ...string[]];

const base = {
  id: z.string(),
  kind: z.string(),
  title: z.string(),
  publish: z.boolean().optional(),
  summary: z.string().optional(),
  topics: z.array(z.enum(keys(topicLabels))).optional(),
  aliases: z.array(z.string().trim().min(1)).optional(),
};

const papers = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/papers' }),
  schema: z
    .object({
      ...base,
      authors: z.array(z.string()),
      year: z.number(),
      doi: z.string().optional(),
      arxiv: z.string().optional(),
      version: z.string().optional(),
      venue: z.string().optional(),
      source_url: z.string().optional(),
      results: z.array(z.string()).optional(),
      relations: z.array(z.any()).optional(),
    })
    .passthrough(),
});

const results = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/results' }),
  schema: z
    .object({
      ...base,
      result_scope: z.enum(keys(scopes)),
      bsde_role: z.enum(keys(roles)).optional(),
      paper: z.string(),
      location: z.string(),
      source_url: z.string().optional(),
      statement: z.string(),
      precise_statement: z.string().optional(),
      hypotheses: z.array(z.string()).optional(),
      hypotheses_detail: z.string().optional(),
      conclusion: z.string().optional(),
      proof_idea: z.string().optional(),
      proof_sketch: z.string().optional(),
      proof_steps: z.array(z.any()).optional(),
      key_step: z.string().optional(),
      sources_of_steps: z.array(z.string()).optional(),
      assumptions: z.array(z.string()).optional(),
      terminal: z.any().optional(),
      driver: z.any().optional(),
      solution: z.any().optional(),
      dimension_y: z.string().optional(),
      noise: z.string().optional(),
      goals: z.array(z.string()).optional(),
      proof_links: z.array(z.string()).optional(),
      relations: z.array(z.any()).optional(),
      verification: z.string().optional(),
      status: z.string().optional(),
    })
    .passthrough(),
});

const references = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/references' }),
  schema: z
    .object({
      ...base,
      authors: z.array(z.string()),
      year: z.number(),
      venue: z.string().optional(),
      volume: z.union([z.string(), z.number()]).optional(),
      issue: z.union([z.string(), z.number()]).optional(),
      pages: z.string().optional(),
      doi: z.string().optional(),
      url: z.string().optional(),
      arxiv: z.string().nullish(),
      evidence: z.string().optional(),
      verification: z.string().optional(),
      verified_against: z.union([z.string(), z.array(z.string())]).optional(),
      cited_by: z.array(z.string()).optional(),
      next_read: z.string().optional(),
      status: z.string().optional(),
    })
    .passthrough(),
});

const techniques = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/techniques' }),
  schema: z
    .object({
      ...base,
      related_papers: z.array(z.string()).optional(),
      related_results: z.array(z.string()).optional(),
    })
    .passthrough(),
});

const applications = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/applications' }),
  schema: z
    .object({
      ...base,
      related_papers: z.array(z.string()).optional(),
      related_results: z.array(z.string()).optional(),
    })
    .passthrough(),
});

export const collections = { papers, results, references, techniques, applications };