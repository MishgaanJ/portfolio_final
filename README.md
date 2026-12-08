# Mishgaan Jamal Portfolio

A React and Vite portfolio presenting Mishgaan's work across applied AI, Forward Deployed Engineering, enterprise technology, technical training, and earlier software development projects.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Portfolio content

Most content is maintained in `src/data`:

| Content | File |
|---|---|
| Name, introduction, social links, services | `src/data/site.js` |
| Professional experience | `src/data/experience.js` |
| Education | `src/data/education.js` |
| Selected work and case studies | `src/data/projects.js` |
| Technical and professional skills | `src/data/techStack.js` |

## Updating the work section

Add or edit entries in `src/data/projects.js`. Use a `url` when there is a public project or source link. Use `url: null` for professional experience highlights that do not have a public repository. The portfolio will display those entries as experience highlights rather than presenting them as open source projects.

The project image paths are optional. If an image is not present, the interface displays a letter based placeholder instead of a broken image.

## Resume

`public/resume.pdf` is the updated resume linked from the home page.

## Accuracy note

Professional program entries distinguish between delivered training, ongoing coordination, and discovery or proposal stage work. Keep these statuses accurate when updating the portfolio.
