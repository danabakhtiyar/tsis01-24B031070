# Sources and Licenses

## 1. Project information

**Project:** Beyond Numbers — My Digital Universe

**Assignment:** TSIS #01 — Software Engineering

This document records the software dependencies, external resources, original content and AI-assisted materials associated with the project.

## 2. Main software dependencies

| Item | Version | Source | Owner or maintainer | Standard license |
|---|---|---|---|---|
| React | 18.3.1 | https://github.com/facebook/react | Meta and contributors | MIT |
| React DOM | 18.3.1 | https://github.com/facebook/react | Meta and contributors | MIT |
| Lucide React | 0.446.0 | https://github.com/lucide-icons/lucide | Lucide contributors | ISC |
| Supabase JS | 2.57.4 | https://github.com/supabase/supabase-js | Supabase contributors | MIT |
| TypeScript | 5.6.3 | https://github.com/microsoft/TypeScript | Microsoft and contributors | Apache-2.0 |
| Tailwind CSS | 3.4.17 | https://github.com/tailwindlabs/tailwindcss | Tailwind Labs and contributors | MIT |
| Vite | 7.3.7 | https://github.com/vitejs/vite | Vite contributors | MIT |
| Vite React Plugin | 5.2.0 | https://github.com/vitejs/vite-plugin-react | Vite contributors | MIT |
| PostCSS | 8.5.30 | https://github.com/postcss/postcss | PostCSS contributors | MIT |
| Autoprefixer | 10.4.20 | https://github.com/postcss/autoprefixer | Autoprefixer contributors | MIT |

## 3. Additional development dependencies

| Item | Version | Standard license |
|---|---|---|
| @eslint/js | 9.12.0 | MIT |
| @types/react | 18.3.11 | MIT |
| @types/react-dom | 18.3.0 | MIT |
| ESLint | 9.12.0 | MIT |
| eslint-plugin-react-hooks | 5.1.0-rc-fb9a90fa48-20240614 | MIT |
| eslint-plugin-react-refresh | 0.4.12 | MIT |
| globals | 15.11.0 | MIT |
| typescript-eslint | 8.8.1 | MIT |

The dependency versions were extracted from package-lock.json on December 2, 2026.

The listed standard licenses describe the respective upstream projects. Lucide React's ISC license was confirmed directly from the local package-lock.json file. The remaining exact-version license files have not yet been independently inspected.

The complete dependency tree, including transitive dependencies, is recorded in app/package-lock.json.

## 4. Fonts and external visual resources

| Item | Source | Owner or maintainer | License or status |
|---|---|---|---|
| Inter | https://github.com/rsms/inter | Rasmus Andersson and contributors | SIL Open Font License 1.1 |
| Space Grotesk | https://github.com/floriankarsten/space-grotesk | Florian Karsten and contributors | SIL Open Font License 1.1 |
| Google Fonts delivery service | https://fonts.google.com/ | Google | Service terms apply |
| Lucide icons | https://lucide.dev/ | Lucide contributors | ISC; applicable upstream notices must be preserved |
| Bolt default social preview image | https://bolt.new/static/og_default.png | Bolt.new / StackBlitz | Specific reuse license not verified |

The Inter and Space Grotesk fonts are loaded through Google Fonts using HTTPS.

The Bolt default preview image is referenced in the Open Graph and Twitter metadata. Its specific reuse permission has not been independently verified.

## 5. Original and AI-assisted content

| Item | Source | Owner or contributor | Usage |
|---|---|---|---|
| Personal biography | Website owner | Website owner | Personal introduction |
| Academic information | Website owner | Website owner | Educational portfolio |
| UR MATH project description | Website owner | Website owner | Project presentation |
| Achievement information | Website owner | Website owner | Self-reported educational experience |
| Multilingual text | Self-provided and AI-assisted | Website owner and AI-assisted workflow | Kazakh, Russian and English content |
| Cosmic interface design | Bolt.new and owner instructions | AI-assisted project implementation | Website presentation |
| Neural sphere and starfield | Generated application components | AI-assisted project implementation | Decorative animations |
| Software documentation | Student and ChatGPT assistance | AI-assisted academic work | Project documentation |
| Software diagrams | Student-created design artifacts | Website owner | Architecture documentation |

AI-generated materials were reviewed and adapted during project development.

No ownership claim is made over third-party libraries, fonts or external visual assets.

## 6. AI platforms and development services

| Service | Source | Purpose |
|---|---|---|
| Bolt.new | https://bolt.new/ | AI-assisted website implementation |
| ChatGPT | https://chatgpt.com/ | Planning, documentation and testing assistance |
| GitHub | https://github.com/ | Source control and repository hosting |
| InfinityFree | https://www.infinityfree.com/ | Free website hosting |
| diagrams.net | https://app.diagrams.net/ | Software design diagrams |

The respective platform terms of service apply.

## 7. Dependency and resource review

### Supabase

The Supabase JavaScript library is declared in package.json and recorded in package-lock.json.

A recursive source-code search did not identify references to Supabase inside app/src.

The website does not intentionally implement database functionality or authentication.

Supabase appears to be an unused starter dependency. It was retained to avoid unnecessary changes to the deployed version.

### Missing favicon

The HTML document references /vite.svg as its favicon.

A local file search did not locate this file inside app or src.

This is a known minor technical limitation that should be corrected in a future maintenance release.

### External fonts

The website requests font resources from Google Fonts. These external requests may involve normal technical connection information.

### Social preview image

The website references a default Bolt.new preview image. The specific reuse license remains unverified.

## 8. License compliance principles

- Preserve applicable third-party copyright and license notices.
- Respect open-source license conditions.
- Avoid unauthorized use of copyrighted images and personal photographs.
- Do not claim ownership of third-party software.
- Review external resource permissions before introducing new assets.
- Maintain accurate records of reused software and content.
- Keep confidential credentials outside the public repository.

## 9. Verification status

The following checks were performed on December 2, 2026:

- Reviewed app/package.json.
- Reviewed app/package-lock.json dependency metadata.
- Reviewed app/index.html external resource references.
- Searched application source files for Supabase references.
- Searched the development and production directories for vite.svg.

The complete license texts, exact-version upstream licenses, transitive dependency notices and Bolt preview image permissions require further verification.

This document is a preliminary source and license inventory rather than a comprehensive legal compliance audit.