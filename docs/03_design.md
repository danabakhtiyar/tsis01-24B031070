# Software Design and Architecture

## 1. Design overview

**Project:** Beyond Numbers — My Digital Universe

The website was designed as an interactive personal portfolio combining data analytics, mathematics, education and personal development.

The main design objective was to create a modern and memorable digital experience while maintaining usability, readability and accessibility.

The visual concept is inspired by the digital universe, neural networks, mathematical structures and interconnected knowledge.

## 2. Visual design

The website uses a dark cosmic visual style with purple accents, animated backgrounds, interactive cards and modern typography.

### Design color palette

| Element | Planned color |
|---|---|
| Main background | #05050D |
| Secondary background | #110D20 |
| Primary accent | #8B5CF6 |
| Secondary accent | #C4B5FD |
| Primary text | #F5F3FF |
| Secondary text | #A5A0BC |

These colors represent the original design specification.

### Visual elements

- Animated starfield background.
- Interactive neural sphere.
- Academic information cards.
- Technical skill visualizations.
- Achievement counters.
- Mathematical and educational illustrations.
- Smooth section transitions.
- Responsive navigation.

The visual elements support the portfolio's identity without changing its main informational purpose.

## 3. Sitemap

The website follows a single-page architecture with navigation between content sections.

The main content structure includes:

- Home and personal introduction.
- About Me and Education.
- Completed Subjects and Technical Skills.
- Achievements.
- UR MATH Project.
- Interests and Extracurricular Activities.
- Future Plans.
- Contact.
- Privacy Statement.

The language selector is available through the main interface.

## 4. Desktop wireframe

The desktop layout was designed with the following elements:

- Navigation header and language selector.
- Hero section with personal introduction.
- Animated neural visualization.
- Achievement statistics.
- Education and academic information cards.
- Technical skills and completed subjects.
- Projects and extracurricular activities.
- Future plans.
- Contact and privacy sections.

The desktop layout uses multiple columns where appropriate to organize information efficiently.

## 5. Mobile wireframe

The mobile layout adapts the desktop design to smaller screens.

The main mobile design decisions include:

- Single-column content layout.
- Compact navigation.
- Accessible language selection.
- Responsive cards.
- Flexible text wrapping.
- Reduced visual element sizes.
- Vertical scrolling without horizontal overflow.

The deployed mobile version was manually tested using a viewport of 375 × 812 pixels.

## 6. Use-case model

### Primary actor

Website Visitor.

### Main use cases

| ID | Use case |
|---|---|
| UC-01 | View personal introduction |
| UC-02 | Switch website language |
| UC-03 | View education information |
| UC-04 | View completed subjects |
| UC-05 | Explore technical skills |
| UC-06 | View achievements |
| UC-07 | Explore the UR MATH project |
| UC-08 | View interests and extracurricular activities |
| UC-09 | View future plans |
| UC-10 | Access contact information |
| UC-11 | Read the privacy statement |

The visitor does not need to create an account or authenticate.

UC-10 represents the intended functionality. The current release includes a contact section but does not provide a functional contact method.

## 7. Software architecture

The final website uses a component-based client-side architecture.

The initial implementation plan considered standard HTML, CSS and JavaScript. However, Bolt.new generated a React and TypeScript application. This architecture was retained because it supported reusable components, centralized translations and maintainable interface development.

### Technology stack

| Technology | Purpose |
|---|---|
| HTML5 | Website document structure |
| CSS3 | Visual styling and responsive layout |
| React | Component-based user interface |
| TypeScript | Typed application development |
| Tailwind CSS | Styling and responsive utilities |
| Vite | Development and production build |
| Local Storage | Language preference persistence |
| GitHub | Version control and source repository |
| InfinityFree | Static website hosting |
| Bolt.new | AI-assisted development |

No application database or backend authentication system is required.

## 8. Component architecture

The application is organized into reusable components.

| Component | Responsibility |
|---|---|
| App.tsx | Main application structure |
| Navigation.tsx | Website navigation |
| LanguageSelector.tsx | Language selection interface |
| Hero.tsx | Personal introduction |
| About.tsx | Academic and personal background |
| Skills.tsx | Subjects and technical skills |
| Achievement.tsx | Achievements and project information |
| Journey.tsx | Interests and extracurricular activities |
| Plans.tsx | Future plans |
| Contact.tsx | Contact section |
| Footer.tsx | Footer and privacy information |
| NeuralSphere.tsx | Interactive neural visualization |
| Starfield.tsx | Animated background |
| LanguageContext.tsx | Shared language state |
| translations.ts | Centralized multilingual content |
| useReveal.ts | Interface reveal animations |

This separation allows individual sections to be maintained without rewriting the entire application.

## 9. Repository structure

The repository separates development source files from production website files.

### Development source

The app/ directory contains React components, TypeScript files, styles, translations, dependency information and build configuration.

### Production source

The src/ directory contains the generated website files uploaded to InfinityFree.

- src/index.html
- src/assets/index-CJlYWBYh.css
- src/assets/index-DF-7kT5D.js

### Documentation

The docs/ directory contains requirements, privacy analysis, design documentation, testing results, diagrams and deployment evidence.

The ai/ directory contains AI interaction records.

The submission/ directory is reserved for the final submission package.

## 10. Language-switching mechanism

The website supports three languages:

- Kazakh: kk
- Russian: ru
- English: en

The LanguageSelector component allows visitors to select a language.

LanguageContext manages the shared language state, while translations.ts stores multilingual content separately from presentation components.

When a visitor selects another language, the application updates the displayed content.

The selected language is stored in browser local storage and restored when the page is reopened.

The application is designed to update the HTML language attribute according to the selected language. Separate verification of all three HTML language values remains necessary.

## 11. Storage approach

The website uses browser local storage to preserve the selected language.

No visitor accounts, personal data submission forms or application databases are implemented.

This approach reduces implementation complexity and limits unnecessary personal data collection.

The hosting provider may process technical connection information as part of its normal operations.

## 12. Automated testing attributes

The website includes the required data-section attributes:

- intro
- education
- subjects
- activities
- projects
- plans
- contact
- privacy

The language and menu controls include the following data-testid values:

- lang-kk
- lang-ru
- lang-en
- menu

All twelve attributes were manually located in the deployed website using Chrome Developer Tools on December 2, 2026.

## 13. Design decisions and trade-offs

| ID | Decision | Advantage | Trade-off |
|---|---|---|---|
| DD-01 | Single-page architecture | Simple navigation and consistent experience | Longer vertical scrolling |
| DD-02 | Static client-side application | Simple and affordable deployment | No server-side functionality |
| DD-03 | Centralized translations | Easier multilingual maintenance | Translation keys require consistent management |
| DD-04 | Responsive component layout | Improved mobile usability | Additional responsive testing is necessary |
| DD-05 | No authentication or database | Lower privacy and security risks | No personalized user accounts |
| DD-06 | Free InfinityFree hosting | No hosting costs | Limited control over hosting infrastructure |
| DD-07 | React and TypeScript | Reusable components and maintainable structure | Requires a production build process |
| DD-08 | Animated cosmic design | Distinctive visual identity | Potential performance and accessibility costs |

## 14. Design improvement during development

The initial mobile version contained a layout issue in the Mathematics extracurricular activity card.

The problem involved uneven spacing and content alignment on narrow screens.

The Journey.tsx component was updated using responsive typography, flexible text wrapping, adjusted grid columns and centered visual elements.

The corrected layout was manually retested at 375px and passed the mobile layout checks.

## 15. Reuse and licensing

The project uses existing open-source development technologies and AI-assisted interface components.

Third-party dependencies are recorded in package.json and package-lock.json.

The exact licenses of reused libraries, icons, fonts and other resources must be documented in LICENSES.md after verification.

## 16. Conclusion

The final architecture supports a multilingual, responsive and maintainable personal portfolio.

The separation of components, translations and production files simplifies development and deployment.

The website has been successfully deployed through InfinityFree and manually tested on desktop and mobile layouts.

Remaining design-related tasks include updating the component diagram to reflect the actual React architecture and completing accessibility, licensing and browser compatibility verification.