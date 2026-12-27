# Hanavelle

Hanavelle is a luxury women's handbag storefront for customers in Pakistan. It includes a browsable catalogue, product details, a cart and a guided checkout experience, presented in a quiet-luxury visual style.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TanStack Start](https://img.shields.io/badge/TanStack%20Start-SSR-FF4154?logo=reactquery&logoColor=white)](https://tanstack.com/start)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Bun](https://img.shields.io/badge/Bun-runtime-000000?logo=bun&logoColor=white)](https://bun.sh/)
[![MIT License](https://img.shields.io/badge/License-MIT-2E8B57.svg)](LICENSE)

## Features

- Homepage, collection browsing and product detail pages
- Product catalogue and FAQ content kept in central TypeScript data files
- Shopping cart with quantities and browser-side persistence
- Checkout and order confirmation screens
- WhatsApp contact shortcut and Concierge chat interface
- Mobile-friendly storefront styling

## Technology

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite
- Tailwind CSS 4
- Vitest and Testing Library

## Project structure

```text
src/
├── assets/       # App assets
├── components/   # Shared UI and storefront elements
│   └── site/     # Header, footer, product cards, cart drawer, Concierge
├── context/      # Shared app state, including the cart
├── data/         # Product, collection and FAQ content
├── hooks/        # Reusable React hooks
├── lib/          # Shared utilities
├── routes/       # File-based pages and app shell
└── test/         # Automated tests
```

## Run locally

### Requirements

- [Bun](https://bun.sh/) — the repository includes `bun.lock`
- Git

### Install and start

```sh
git clone <your-github-repository-url>
cd <your-repository-folder>
bun install
bun run dev
```

Open the local address printed by the development server (the Lovable preview commonly uses `http://localhost:8080`). Replace the clone URL and folder name above with your repository's values.

## Available commands

```sh
bun run dev       # Start the local development server
bun run build     # Create a production build
bun run preview   # Preview a production build locally
bun run test      # Run the automated tests
bun run lint      # Run ESLint
```

## Data and checkout notes

Product and FAQ content is maintained in `src/data/`. The cart is saved in the visitor's browser; checkout orders are not currently stored in a server-side order system. Connect and test an order-management backend before using the checkout for real customer orders.

## GitHub and deployment

GitHub is the source-code repository; it does not by itself run this storefront. A typical professional workflow is:

1. Connect the Lovable project to GitHub, or push this repository to GitHub.
2. Connect the GitHub repository to a hosting provider that supports the app's TanStack Start and Nitro Cloudflare deployment target.
3. Configure the provider to install dependencies with `bun install` and build with `bun run build`.
4. Deploy a preview from a branch or pull request, test it, then promote the approved change to production.

The current Vite/TanStack configuration uses Nitro's Cloudflare target by default, so Cloudflare Workers is the closest fit without changing the app's deployment setup. Vercel or another provider may also be used if its TanStack Start/Nitro deployment adapter is configured for this project. GitHub Pages is static hosting and is not the right direct target for this server-rendered app unless the app is deliberately converted to a static-only deployment.

Alternatively, use Lovable's **Publish** action for a simpler managed publish flow. Publishing from Lovable is separate from GitHub source sync: GitHub keeps the code synchronized, while the hosting provider (or Lovable Publish) runs the app for visitors.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
