# Learning TanStack 

## What Is TanStack?

TanStack is a collection of open source, headless, and framework agnostic libraries built and maintained by Tanner Linsley. It is not a single tool but a family of independent libraries that each solve a specific hard problem in modern web development.

The word **headless** is the defining characteristic across all of them  every TanStack library handles complex logic and state but renders absolutely nothing itself. You own 100% of the UI, which is why they pair so naturally with styling tools like Tailwind CSS.

---

## Why Choose TanStack?

Most developers solving problems like data fetching, routing, and table management reinvent the wheel in every project writing the same `useEffect + useState` patterns, handling loading and error states manually, and managing stale data poorly. TanStack solves these problems once, correctly, and lets you focus on what is actually unique about your application.

Key reasons to choose TanStack:

- **Headless by design** — zero opinions on UI, total styling freedom
- **Framework agnostic** — works with React, Vue, Svelte, Solid, and Angular
- **Best in class solutions** — each library is the gold standard in its category
- **TypeScript first** — full type safety across the entire ecosystem
- **Modular** — install only what you need, nothing more

---

## The TanStack Ecosystem

| Library | What It Does | Equivalent In React Ecosystem |
|---|---|---|
| **TanStack Start** | Fullstack meta-framework with SSR and server functions | Next.js / Remix |
| **TanStack Router** | Type-safe client-side routing | React Router |
| **TanStack Query** | Server state management and data fetching | SWR / Apollo Client |
| **TanStack Table** | Headless table logic — sorting, filtering, pagination | React Table |
| **TanStack Form** | Headless form state and validation | React Hook Form |
| **TanStack Virtual** | Virtualized lists and grids for large datasets | React Window |

---

## Installation — Step by Step

### Prerequisites

TanStack Start requires **Node.js version 20 or higher**. You can check your version with:

```bash
node --version
```

If you are on Node 18 or below, upgrade using NVM:

```bash
nvm install 20
nvm use 20
```

### Scaffolding a New Project

Run the TanStack CLI to create a new project:

```bash
npm create @tanstack/start@latest
```

The CLI will walk you through the following prompts:

**1. Project name** — the name of your project folder.

**2. Toolchain** — a code quality tool that checks your code as you write it.
- `None` — no linting or formatting tools, good for learning
- `Biome` — modern all-in-one linter and formatter
- `ESLint` — the long-standing industry standard, familiar to React developers

**3. Deployment adapter** — where your app will run in production.
- `Nitro (agnostic)` — recommended for beginners, works everywhere and is not locked to any platform
- `Cloudflare`, `Netlify`, `Railway` — platform specific adapters

**4. Demo/example pages** — whether to include prebuilt example pages showing TanStack in action. Recommended for first time users.

**5. Add-ons** — optional integrations like databases (Prisma, Drizzle), authentication (Clerk), UI components (Shadcn), and API layers (tRPC). Leave these empty when learning and add them one at a time when you actually need them.

**6. Git repository** — initializes a git repo so you can track changes and recover from mistakes.

### Starting the Development Server

```bash
cd your-project-name
npm run dev
```

Your app will be available at `http://localhost:3000`.

---

## What You Will Find After Installation

After scaffolding your project, the folder structure will look like this:

```
your-project/
├── app/
│   ├── routes/          # File-based routing  each file is a route
│   │   ├── __root.tsx   # The root layout that wraps every page
│   │   └── index.tsx    # The home page at /
│   ├── client.tsx       # Client-side entry point
│   └── router.tsx       # Router configuration
├── public/              # Static assets
├── package.json
├── vite.config.ts       # Build tool configuration
└── tsconfig.json        # TypeScript configuration
```

The most important thing to understand is the `routes/` folder. TanStack Start uses **file-based routing** — the file name determines the URL. A file at `routes/about.tsx` becomes the `/about` page automatically.

---

## What This Project Does

This project is a first TanStack Start application built while learning the framework. The home page (`app/routes/index.tsx`) uses:

- `createFileRoute` from TanStack Router to define the route
- A React component as the page UI
- Tailwind CSS for styling

The page renders a brief introduction to what TanStack is — its core libraries, philosophy, and ecosystem — styled with a clean card layout using Tailwind utility classes.

### Key Code Concepts Used

**`createFileRoute("/")`** — This is how TanStack Router registers a route. Every route file exports a `Route` constant created with this function. The string argument is the URL path this file handles.

**`component: App`** — This tells the router which React component to render when the user visits this route.

**Tailwind classes** — All styling is handled with Tailwind utility classes directly in the JSX. No separate CSS files needed.

```tsx
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <div className="bg-white rounded-xl max-w-4xl mx-auto p-6 shadow-lg border border-gray-200 m-10 font-serif">
      <h1 className="text-center text-cyan-400 text-3xl font-bold">
        Hello Welcome To My First TanStack Application
      </h1>
      {/* page content */}
    </div>
  );
}
```

---

## Resources

- [TanStack Documentation](https://tanstack.com)
- [TanStack Start Quick Start](https://tanstack.com/start/latest/docs/framework/react/quick-start)
- [TanStack Router Docs](https://tanstack.com/router/latest)
- [TanStack Query Docs](https://tanstack.com/query/latest)