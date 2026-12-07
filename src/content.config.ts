import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Only title, line, sector and order are required. Every other field is optional:
// a block with no data is simply not shown, so a case study can start thin and grow.
const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    line: z.string(), // one sentence: what was built
    sector: z.string(),
    order: z.number(),
    environment: z.string().optional(),
    parts: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    status: z.enum(['shipped', 'trial', 'prototype']).optional(), // leave out until confirmed
    scope: z.string().optional(), // what Ramora built
    client: z.string().optional(),
    year: z.number().optional(),
    duration: z.string().optional(),
    team: z.string().optional(),
    owned: z.array(z.enum(['sensor', 'firmware', 'radio', 'app', 'cloud'])).optional(),
    results: z.array(z.object({ value: z.string(), what: z.string(), how: z.string().optional() })).default([]),
    // Case-study page blocks (from the old site's project pages). Each block hides when empty.
    group: z.enum(['marine', 'tracking', 'safety', 'sport']).optional(), // filter on /work/
    glance: z.string().optional(), // one-paragraph summary under the title
    service: z.string().optional(), // the kind of work, e.g. "IoT and cloud"
    services: z.array(z.string()).default([]), // slugs of /services/ pages used
    image: z.object({ src: z.string(), alt: z.string() }).optional(),
    gallery: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() })).default([]),
    challenge: z.string().optional(),
    solution: z.object({ intro: z.string(), points: z.array(z.string()).default([]) }).optional(),
    features: z.array(z.string()).default([]),
    approach: z.string().optional(),
    phases: z.array(z.object({ phase: z.string(), duration: z.string().optional() })).default([]),
    outcomes: z.array(z.string()).default([]),
    why: z.array(z.string()).default([]),
  }),
});

// To publish a post: add a Markdown file to src/content/blog/.
const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string().default('Ramora engineering'),
    kind: z.enum(['Engineering note', 'Project story', 'Company']).default('Engineering note'),
    draft: z.boolean().default(false),
    image: z.object({ src: z.string(), alt: z.string() }).optional(), // cover for cards and the post header
  }),
});

export const collections = { work, blog };
