# Shivansh Prasad — Portfolio

Personal portfolio of **Shivansh Prasad**, a Flutter & Android developer based in Ahmedabad, India.

It's laid out like a printed CV that someone went over with a pen: handwritten notes, arrows and circles draw themselves in as you scroll, the projects deal out as phones, and each app gets its own case study. It works on phones as well as desktops.

## Built with

- [Astro](https://astro.build) — static site framework
- [React](https://react.dev) — the page component, as an Astro island
- [GSAP](https://gsap.com) + ScrollTrigger and MorphSVG — the pen and scroll animations

The design is based on the [Marginalia Portfolio Template](https://kedhar-components.pages.dev/#marginalia-portfolio-template) by Kedhareswer Naidu (MIT License).

## Run it locally

Requires Node.js 22 or newer (the exact version is in `.node-version`).

```sh
npm install
npm run dev
```

Then open http://localhost:4321.

| Command           | What it does                                  |
| :---------------- | :-------------------------------------------- |
| `npm run dev`     | Starts the dev server at `localhost:4321`     |
| `npm run build`   | Builds the production site into `dist/`       |
| `npm run preview` | Serves the production build locally           |

## Project structure

```text
src/
├── data/site.ts              All the text: profile, projects, experience, skills
├── pages/index.astro         The page
├── layouts/Layout.astro      The HTML shell: fonts, meta tags
├── components/marginalia/    The design: every sheet, pen mark and animation
└── styles/global.css         Page background
public/
└── screens/                  App screens shown on the phones
```

To change the content, edit `src/data/site.ts`.

## Contact

- Email: [prasadshivansh66@gmail.com](mailto:prasadshivansh66@gmail.com)
- LinkedIn: [prasadshivansh26](https://www.linkedin.com/in/prasadshivansh26/)
- GitHub: [shivansh2603](https://github.com/shivansh2603)
