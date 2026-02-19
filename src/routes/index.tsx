import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <div className=" bg-white rounded-xl max-w-4xl mx-auto p-4 sm:p-6 shadow-lg  border border-gray-200 m-10 font-serif">
      <h1 className="text-center text-cyan-400 text-3xl m-5 font-bold">
        Hello Welcome To My First Tanstack Application
      </h1>
      <h2 className="text-mauve-950 text-2xl">A Brief of what tanstack is :</h2>
      <p>
        TanStack is a collection of open source, headless, and framework
        agnostic libraries built and maintained by Tanner Linsley. It's not a
        single tool but a family of independent libraries that each solve a
        specific hard problem in modern web development. The word
        <i>headless </i>is the defining characteristic across all of them, every
        TanStack library handles complex logic and state but renders absolutely
        nothing itself. You own 100% of the UI, which is why they pair so
        naturally with styling tools like Tailwind.
        <br /> The core libraries are
        <br />
        <b>
          <i>TanStack Query</i>
        </b>{" "}
        for managing server state and data fetching,
        <br />
        <b>
          <i>TanStack Router</i>
        </b>
        for type safe client side routing, <br />
        <b>
          <i>TanStack Table</i>
        </b>
        for complex table logic like sorting filtering and pagination,
        <br />
        <b>
          <i> TanStack Form</i>
        </b>{" "}
        for form state and validation, and <br />{" "}
        <b>
          <i>TanStack Virtual</i>
        </b>{" "}
        for rendering huge lists efficiently. <br />{" "}
        <b>
          <i>TanStack Start</i>
        </b>{" "}
        is the newest addition a fullstack meta framework that brings routing,
        server functions, and SSR together, comparable to what Next.js is to
        React. The philosophy shared across all of them is that common problems
        like data fetching, routing, and table management are genuinely hard and
        most developers solve them poorly by reinventing the wheel in every
        project. TanStack solves them once, correctly, and lets you focus on
        what's actually unique about your application. It works with{" "}
        <i>React, Vue, Svelte, Solid, and Angular </i> but the React ecosystem
        is where it's most mature and widely used.
      </p>
    </div>
  );
}
