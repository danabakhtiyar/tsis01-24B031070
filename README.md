# Beyond Numbers — My Digital Universe

## TSIS #01 — Software Engineering

### Project overview

Beyond Numbers — My Digital Universe is a multilingual personal portfolio website presenting my academic background, technical skills, educational experience, achievements, interests and future plans.

The project was developed as part of the Software Engineering course at Kazakh-British Technical University.

## Live website

https://beyond-numbers.infinityfree.me/

## Student information

- Student ID: 24B031070
- University: Kazakh-British Technical University
- Field of study: Data Analytics
- Year of study: Third year

## Main features

- Kazakh, Russian and English language support.
- Responsive desktop and mobile layouts.
- Interactive cosmic visual design.
- Animated neural sphere and starfield.
- Education and technical skills sections.
- UR MATH educational project.
- Achievement counter representing 3000+ students prepared for the UNT.
- Interests and extracurricular activities.
- Future academic and professional plans.
- Contact section and privacy statement.
- Persistent language preference.
- HTTPS deployment.

## Technology stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Application development |
| Tailwind CSS | Styling |
| Vite | Production build |
| Local Storage | Language preference |
| GitHub | Version control |
| InfinityFree | Website hosting |
| Bolt.new | AI-assisted development |
| ChatGPT | Planning and documentation assistance |

## Repository structure

- app/ — Original React and TypeScript development source.
- src/ — Production website files deployed to InfinityFree.
- docs/ — Project documentation, requirements and testing.
- docs/diagrams/ — Software design diagrams.
- docs/evidence/ — Development and testing evidence.
- ai/ — AI interaction records.
- submission/ — Final academic submission package.
- AGENTS.md — Development instructions and project constraints.
- LICENSES.md — Third-party licensing information.
- submission.json — Submission metadata.

## Local development

Clone the repository:

```bash
git clone https://github.com/danabakhtiyar/tsis01-24B031070.git
cd tsis01-24B031070/app
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Generate the production build:

```bash
npm run build
```

The generated website files are located in the app/dist directory.

## Deployment

The production website is hosted on InfinityFree.

The generated index.html file and assets directory are uploaded to the hosting htdocs directory.

Deployment date: December 2, 2026.

## Testing results

| Category | Passed | Failed |
|---|---|---|
| Website functionality | 12 | 0 |
| Mobile responsiveness | 7 | 0 |
| Technical attributes | 12 | 0 |
| Contact functionality | 0 | 1 |
| Total | 31 | 1 |

Documented test pass rate: 96.88%.

The production build was also completed successfully.

Detailed testing results are available in docs/04_testing.md and docs/tests.csv.

## Privacy and security

The website does not require user registration or authentication.

No application database or visitor submission forms are implemented.

The selected language is stored locally in the visitor's browser.

Sensitive credentials must not be included in the public repository.

## AI-assisted development

Bolt.new was used to generate and improve the application.

ChatGPT assisted with requirements analysis, prompt preparation, testing instructions and documentation.

AI-generated changes were reviewed and tested before deployment.

## Known limitations

- The contact section does not provide a functional professional contact method.
- Independent user testing requires confirmation.
- Additional accessibility, performance and cross-browser testing remains necessary.
- Comprehensive security and third-party licensing verification remains incomplete.

## Release

Deployed application commit: 690c0d9.

Planned final academic release: v1.0.

## Academic purpose

This project demonstrates practical software engineering experience, including requirements analysis, software design, AI-assisted development, testing, version control and public deployment.