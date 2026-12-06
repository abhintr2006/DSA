# DSA Study Hub

An interactive web platform for learning Data Structures & Applications (BCS304), combining module-wise PDF study notes with a terminal-style program simulator.

Live site: [dsa-beta-sepia.vercel.app](https://dsa-beta-sepia.vercel.app)

Originally created by Pranav Arun.

## Features

- **Interactive Program Simulator**: Step-by-step terminal simulator for core DSA programs (Calendar Management, String Pattern Matching, Stack Operations, Infix-to-Postfix Conversion, Suffix Evaluation, Tower of Hanoi, Circular Queue, BST Inorder Traversal, and Linear Probing Hashing).
- **Module-Wise Notes Repository**: Direct browser access to BCS304 Module 1–5 PDF notes.
- **Dark & Light Themes**: Persistent theme preference stored in `localStorage`.
- **Responsive Design**: Desktop dropdown navigation and mobile drawer layout.

## Tech Stack

- **Frontend**: React 19, TypeScript 6, Vite 8, Tailwind CSS v4, Lucide React
- **Package Manager**: pnpm 11 (`Node.js >=20.19.0 <=24.x`)
- **Deployment**: Vercel, Netlify, and Docker + Nginx

## Getting Started

### Local Development

```bash
pnpm install
pnpm run dev
```

Build for production:

```bash
pnpm run build
pnpm run preview
```

### Docker

```bash
docker compose up --build
```

The production Nginx container will be available at `http://localhost:8080`.

## Screenshots

### Homepage

Interactive landing page featuring the module-wise notes repository and curriculum navigation.

![Homepage](./public/screenshots/homepage.png)

### Program Simulator

Terminal simulator executing data structure operations step by step.

![Program Simulator](./public/screenshots/program.png)

## System Architecture

![System Architecture](./public/system-architecture.drawio.svg)

### Full Stack Linkage

![Full Stack Architecture](./public/fullstack.svg)

## Contributors

| USN        | Name              | Role                                   |
| ---------- | ----------------- | -------------------------------------- |
| 1KG23CB014 | **G Pavan Kumar** | Frontend & UI/UX Developer             |
| 1KG23CB038 | **Pranav Arun**   | Core Logic & Logic Integration         |
| 1KG23CB044 | **Rohith**        | Team Lead & Project Architect          |
| 1KG23CB051 | **Suppreth**      | Documentation & Quality Assurance      |
| 1KG23CB052 | **Syed**          | Algorithms & Implementation Specialist |

## License

This project is licensed under the GNU General Public License v3.0 — see the [LICENSE](./LICENSE) file for details.
