# Vijay Athiraj | Portfolio

[![Live site](https://img.shields.io/badge/Live-vijayathiraj.vercel.app-000000?logo=vercel)](https://vijayathiraj.vercel.app/)
![Tests](https://img.shields.io/badge/tests-532%20passing-brightgreen)
![Line coverage](https://img.shields.io/badge/line%20coverage-98.27%25-brightgreen)

My personal portfolio, built with Next.js and React, and backed by a thorough test suite.

## Features

- Animated sections for skills, experience, education, projects and hobbies
- Light and dark themes
- Multi-language support with i18next
- A chatbot, Obito Bot, that answers questions about me
- A contact form with validation, delivered through EmailJS
- A page for recruiters with click-to-copy details

## Tech stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Swiper, React Hook Form, Zod, Jest and React Testing Library.

## Test coverage

| Metric     | Coverage |
| ---------- | -------- |
| Statements | 98.27%   |
| Lines      | 98.27%   |
| Branches   | 92.45%   |
| Functions  | 90.22%   |

**532 tests passing across 68 suites.** Measured on 31 December 2026.

```bash
pnpm test            # run all tests
pnpm test:coverage   # run tests with a coverage report
```

The HTML report is written to `coverage/lcov-report/index.html`.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

The chatbot needs `NEXT_PUBLIC_API_URL` set to the address of its API, ending in `/`.

## Connect

- GitHub: [shiva-devotee-athi](https://github.com/shiva-devotee-athi)
- LinkedIn: [vijayathiraj](https://www.linkedin.com/in/vijayathiraj)
