# Web Frontend — Command Cheat Sheet

Commands your students need to build and run the applications in this repo (and similar React + Vite projects).

---

## Prerequisites

- **Node.js** (v18+ recommended). Check: `node --version`
- **npm** (comes with Node). Check: `npm --version`

---

## 1. Create a New Vite Project

Scaffold a new React app with Vite (interactive prompts for name and template):

```bash
npm create vite@7
```

Follow the prompts:

- **Project name:** e.g. `my-app`
- **Framework:** React
- **Variant:** JavaScript or TypeScript (and optionally SWC)

To create without prompts (e.g. for scripts):

```bash
npm create vite@latest my-app -- --template react
```

For TypeScript:

```bash
npm create vite@latest my-app -- --template react-ts
```

---

## 2. Project Setup (after creating or cloning)

Navigate into the project folder, then install dependencies:

```bash
cd <project-folder>
npm install
```

## 3. Development & Build Commands

All project `package.json` scripts in this repo use the same pattern.

| Command           | What it does                                                              |
| ----------------- | ------------------------------------------------------------------------- |
| `npm run dev`     | Start dev server (Vite). Open the URL shown (e.g. http://localhost:5173). |
| `npm run build`   | Build for production (output in `dist/`).                                 |
| `npm run preview` | Serve the production build locally.                                       |
| `npm run lint`    | Run ESLint (where configured).                                            |

## 4. Useful packages and commands

Install dependencies used in this repo (run from the project root).

**Router for Navigation:**

```bash
npm install react-router-dom
```

**Tailwind for Styling:**

```bash
npm install tailwindcss @tailwindcss/vite
```

**TypeScript (for existing JS Vite project):**

```bash
npm install -D typescript @types/node @types/react @types/react-dom
```

**Form handling (e.g. `typescript`):**

```bash
npm install react-hook-form @hookform/resolvers yup
```

<!-- **ESLint (if not already present):** -->

<!-- ```bash
npm install -D eslint @eslint/js globals eslint-plugin-react-hooks eslint-plugin-react-refresh
``` -->

**Reinstall Packages:**

```bash
rm -rf node_modules
npm install
```

**Router example**

```bash
<BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="contacts" element={<ContactPage />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="podcasts" element={<PodcastsPage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
```

**Layout Datei**

```bash
import { type PropsWithChildren } from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";

export default function Layout({ children }: PropsWithChildren) {
return (
<>

<Header />
<main className="min-h-screen">{children ?? <Outlet />}</main>
<Footer />
</>
);
}
```
