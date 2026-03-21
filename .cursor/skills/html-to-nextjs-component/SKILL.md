---
name: html-to-nextjs-component
description: Convert Tailwind HTML snippets/pages into clean, reusable Next.js App Router components using TypeScript. Use when the user asks to transform HTML into JSX/TSX, preserve UI exactly, split large sections into sub-components, and replace appropriate anchors with Next.js Link.
---

# HTML to Next.js Component

Convert provided HTML (with Tailwind CSS) into production-ready Next.js components without changing the visual design.

## When to Use

Use this skill when the user asks to:
- convert HTML to Next.js/React components
- migrate static Tailwind HTML into App Router TSX files
- split a large HTML layout into reusable UI sections

## Core Requirements

1. Convert HTML to valid JSX:
   - `class` -> `className`
   - close all tags
   - use React-safe attributes and casing
2. Use functional components with TypeScript (`.tsx`).
3. Preserve Tailwind classes while removing obvious duplicate utility classes.
4. Keep the design/layout identical. Do not redesign.
5. Avoid wrapper document tags: never include `<html>`, `<head>`, or `<body>`.
6. Export a default main component.
7. Use semantic component names.
8. Add props only when reusability clearly benefits (e.g., title, description, CTA text/href).

## Component Decomposition Rules

- If the markup is small, keep a single component.
- If the markup has clear sections, split into sub-components (e.g., `HeroSection`, `FeaturesSection`, `CtaSection`).
- Place sub-components in the same file unless the user asks for separate files.
- If separate files would be better, suggest a concise file structure after code output.

## Links and Buttons

- Use `next/link` `Link` for internal navigation.
- Keep external links as `<a>` with appropriate attributes.
- Preserve button/link text, hierarchy, spacing, and classes.

## Output Format (Strict)

Return clean code only in this order:
1. Main component (default export)
2. Sub-components (if any)

No extra explanation unless the user asks for it.

## Quality Checklist

Before finalizing, ensure:
- JSX is syntactically valid
- TypeScript types are valid and minimal
- Tailwind classes are preserved (minus duplicates)
- Internal links use `Link`
- Output is copy-paste ready for a Next.js App Router project
