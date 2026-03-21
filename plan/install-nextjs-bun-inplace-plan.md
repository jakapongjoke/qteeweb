# Installation Plan: Next.js + Tailwind (Bun, In-Place)

## Objective
Create a deterministic, reusable installation plan for AI agents to set up a minimal Next.js App Router project with Tailwind CSS in `C:\dev\qteeweb` using Bun only.

## Scope and Constraints
- Workspace root: `C:\dev\qteeweb`
- Target project directory: `C:\dev\qteeweb`
- Install in-place (no nested app folder such as `next-tailwind-app`)
- Use Bun-only commands for install and validation
- Do not recreate the repository outside this directory

## Preconditions
- Bun is installed and available in PATH
- Run commands from `C:\dev\qteeweb`

## Deterministic Installation Steps
1. Create the Next.js project in-place:


## Completion Criteria (Strict)

The task is considered complete ONLY IF:

1. All validation passes
2. Any encountered issues are recorded in `.ai/errors.md`

```bash
bunx create-next-app@latest . --typescript --eslint --tailwind --src-dir --app --import-alias "@/*" --use-bun --yes
```

2. Ensure the required files and directories match this state:

- `src/app/globals.css` must contain exactly:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- `src/components/Button.tsx` must contain:

```tsx
type Props = {
  children: React.ReactNode;
};

export default function Button({ children }: Props) {
  return (
    <button className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700">
      {children}
    </button>
  );
}
```

- `src/app/page.tsx` must contain:

```tsx
import Button from "@/components/Button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-600">Next.js + Tailwind Ready</h1>
      <p className="text-gray-600">Your development environment is working.</p>
      <Button>Click Me</Button>
    </main>
  );
}
```

- Ensure directory exists:

```text
src/lib
```

3. Install optional utilities (if needed):

```bash
bun add clsx tailwind-merge lucide-react
```

## Validation Checklist (Must Pass)
Run all commands:

```bash
bun run lint
bun run build
bun run dev
```

Acceptance checks:
- `bun run lint` exits with code `0`
- `bun run build` exits with code `0`
- Dev server starts without fatal errors
- `http://localhost:3000` displays all text:
  - `Next.js + Tailwind Ready`
  - `Your development environment is working.`
  - `Click Me`

## Final Agent Output
When complete, report:
1. Absolute project path
2. Files created or modified
3. Results of lint/build/dev commands
4. Any deviations from this plan

## Notes for Future Agents
- This plan is Bun-only by design.
- Use only Bun commands in this workflow.\r\n- Policy baseline for autonomous behavior: `docs/rule-of-work.md`
- Canonical repository policy file: `AGENTS.md`