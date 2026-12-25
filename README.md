# Muhammad Ridho Portfolio

Personal portfolio of Muhammad Ridho, Full Stack & Mobile Developer, built as an interactive, dark-navy code editor. Visitors browse background, projects, and contact details through editor-style tabs and panes.

## Pages

| Route | Tab | What it does |
|---|---|---|
| `/` | `_home` | Animated intro, CV download, and a playable Snake game (hidden on small screens) |
| `/about-me` | `_about-me` | File-explorer view of experience, skills, education, and hobbies, plus CV download |
| `/projects` | `_projects` | Project catalog with tech-stack and project-type filters, demo-status badges, and a detail modal |
| `/contact-me` | `_contact-me` | Contact form that sends email, with a live code preview and direct contact links |

Unknown routes and runtime errors have their own themed pages (`not-found.tsx`, `error.tsx`).

## Features

- **Snake game:** rendered on `<canvas>`. Play with the arrow keys, WASD, or the on-screen D-pad (large screens); `Space` starts or pauses, `P` pauses. Eat 10 to win.
- **Contact form:** a Server Action with server-side validation and HTML escaping. Input is kept if sending fails, and a `mailto:` link is offered as a fallback.
- **Accessibility:** skip link, visible keyboard focus, focus-trapped project modal, screen-reader status messages, and reduced-motion support.
- **Responsive layout:** collapsible navigation and project filters on mobile.
- **SEO:** per-page titles and descriptions, plus Open Graph and Twitter metadata.

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 3, Fira Code via `next/font`
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Email:** Nodemailer (Gmail)

## Getting Started

Requires Node.js 18.18 or later (except 19.0–19.7) and npm.

```sh
git clone https://github.com/edo6661/portfolio
cd portfolio
npm install
```

Create `.env.local` as described below, then start the dev server:

```sh
npm run dev
```

Open <http://localhost:3000>.

## Environment Variables

Only the contact form needs these. Without them the site still runs, but submitting the form shows an error with the `mailto:` fallback.

```sh
EMAIL_USER=your-address@gmail.com
EMAIL_PASSWORD=your-gmail-app-password
```

- `EMAIL_USER` is the Gmail account that sends the messages and also receives them. The visitor's address is set as `Reply-To`.
- `EMAIL_PASSWORD` should be a Google [app password](https://support.google.com/accounts/answer/185833), not the account password.

`.env*` files are ignored by Git. Never commit real credentials.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server with Turbopack |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Deployment

```sh
npm run build
npm run start
```

- Use a host that runs Next.js on Node.js. A static export will not work, because the contact form uses a Server Action.
- Set `EMAIL_USER` and `EMAIL_PASSWORD` on the host, then restart or redeploy after changing them.
- The build downloads Fira Code from Google Fonts, so it needs internet access.

## Updating Content

| Content | File |
|---|---|
| Projects and filters | `src/components/projects/Projects.tsx` |
| Experience, skills, and bio | `src/components/about/About.tsx` |
| Contact details and social links | `src/components/contact/Contact.tsx`, `src/components/nav/Footer.tsx` |
| CV | `public/cv.pdf` |
| Site metadata | `src/app/layout.tsx` |
| Color tokens | `src/app/globals.css`, `tailwind.config.ts` |

## Contact

- Email: [muhammadridho5654@gmail.com](mailto:muhammadridho5654@gmail.com)
- LinkedIn: [Muhammad Ridho](https://www.linkedin.com/in/muhammad-ridho-81890720a/)
- GitHub: [@edo6661](https://github.com/edo6661)

## Credits

Original UI/UX design by **Yanka Darelova** ([@darelova](https://www.figma.com/@darelova)).
