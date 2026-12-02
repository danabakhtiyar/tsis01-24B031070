# AGENTS.md

## Project context

Project: Beyond Numbers — My Digital Universe.

This repository contains a multilingual personal portfolio developed for TSIS #01 — Software Engineering.

## Project objectives

- Present accurate academic and professional information.
- Support Kazakh, Russian and English.
- Maintain responsive desktop and mobile layouts.
- Protect personal information.
- Preserve maintainable source code.
- Support static deployment through InfinityFree.

## Repository map

- app/src/components/ — React interface components.
- app/src/i18n/ — Language state and translations.
- app/src/hooks/ — Reusable application hooks.
- app/src/index.css — Global styles.
- app/package.json — Dependencies and commands.
- src/ — Generated production website.
- docs/ — Engineering documentation.
- ai/ — AI interaction evidence.
- submission/ — Final academic deliverables.

## Development commands

Run development commands from the app directory.

Install dependencies:

```bash
npm ci
```

Start development:

```bash
npm run dev
```

Run TypeScript checking:

```bash
npm run typecheck
```

Generate production files:

```bash
npm run build
```

## Coding conventions

- Use React functional components.
- Use TypeScript for application logic.
- Keep components modular and maintainable.
- Store translations separately from interface components.
- Use responsive Tailwind CSS utilities.
- Avoid unnecessary dependencies.
- Preserve the existing cosmic visual design unless explicitly instructed otherwise.
- Do not modify unrelated components.

## Multilingual requirements

- Support kk, ru and en language codes.
- Translate all essential interface content.
- Preserve consistent terminology across translations.
- Update the HTML lang attribute when the language changes.
- Preserve the selected language using browser local storage.
- Avoid untranslated placeholders.

## Required technical attributes

Preserve the following data-section values:

- intro
- education
- subjects
- activities
- projects
- plans
- contact
- privacy

Preserve the following data-testid values:

- lang-kk
- lang-ru
- lang-en
- menu

## Responsive requirements

- Support a minimum tested viewport width of 375 pixels.
- Prevent horizontal scrolling.
- Ensure readable text wrapping.
- Preserve mobile navigation and language selection.
- Keep cards and visual elements within viewport boundaries.

## Accessibility requirements

- Use semantic HTML where practical.
- Provide meaningful accessible names for controls.
- Provide alternative text for informative images.
- Support keyboard navigation.
- Maintain readable text contrast.
- Respect reduced-motion preferences where implemented.

## Privacy and security rules

- Never expose passwords, access tokens or private credentials.
- Do not commit environment files containing secrets.
- Do not publish private personal information.
- Do not introduce tracking or unnecessary data collection.
- Do not add authentication or databases without explicit approval.
- Do not publish information about other individuals without permission.
- Do not invent academic achievements or personal claims.
- Do not publish a professional contact address without the owner's approval.

## Content accuracy

The achievement figure of 3000+ students is provided by the website owner.

Do not replace this figure or introduce unsupported numerical skill proficiency indicators.

## Testing requirements

Before accepting changes:

1. Review the affected source files.
2. Run TypeScript checking.
3. Run the production build.
4. Verify relevant functional requirements.
5. Test language switching.
6. Test mobile responsiveness.
7. Verify required technical attributes.
8. Document actual results and remaining limitations.

Never claim that browser tests passed unless they were executed.

## Deployment rules

Generate production files using Vite.

Keep the repository src directory synchronized with the production files uploaded to InfinityFree.

Do not upload node_modules, private configuration files or development credentials to the hosting server.

## Acceptance criteria

- Personal introduction is displayed.
- Education and technical skills are accessible.
- All three languages work correctly.
- Mobile navigation works without horizontal scrolling.
- Projects, achievements and future plans are visible.
- A privacy statement is available.
- A functional professional contact method is required by the original specification but remains incomplete in the current version.

## AI review rules

Record meaningful prompts and complete AI responses.

Explain accepted, corrected and rejected suggestions.

Verify important findings manually.

Do not fabricate test results, teacher feedback or implementation evidence.

Respect the website owner's final decisions.