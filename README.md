# Shivansh Prasad — Portfolio

Personal portfolio of **Shivansh Prasad**, a Flutter & Android developer based in Ahmedabad, India.

It's a single-page, scroll-driven site: a 3D phone that spins between projects, text that animates in as you scroll, and a layout that works on phones as well as desktops.

## Built with

- [Astro](https://astro.build) — static site framework
- [Tailwind CSS](https://tailwindcss.com) — styling
- [Three.js](https://threejs.org) — the 3D phone
- [GSAP](https://gsap.com) + ScrollTrigger — scroll animations
- [Lenis](https://github.com/darkroomengineering/lenis) — smooth scrolling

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
├── data/site.ts        All the text: profile, projects, experience, skills
├── pages/index.astro   The page, with sections in order
├── layouts/            The HTML shell: fonts, meta tags
├── components/         One file per section (Hero, Work, About, …)
├── scripts/            3D phone scene and scroll animations
└── styles/global.css   Theme colours and fonts
public/
└── screens/            App screens shown on the 3D phone
```

To change the content, edit `src/data/site.ts`.

## Contact

- Email: [prasadshivansh66@gmail.com](mailto:prasadshivansh66@gmail.com)
- LinkedIn: [prasadshivansh26](https://www.linkedin.com/in/prasadshivansh26/)
- GitHub: [shivansh2603](https://github.com/shivansh2603)
