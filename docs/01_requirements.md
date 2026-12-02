# Requirements baseline

## Project overview

**Project name:** Beyond Numbers — My Digital Universe

**Project type:** Multilingual personal portfolio website

**Objective:** To develop a responsive, accessible and secure personal website presenting my education, technical skills, achievements, interests, projects and future plans.

## Target audience

- University teachers and academic supervisors.
- Potential employers and professional collaborators.
- Students interested in mathematics and education.
- Visitors interested in data analytics and educational projects.

## User goals

Visitors should be able to:

- Learn about my academic background.
- Explore my technical skills and completed subjects.
- Discover my achievements and UR MATH project.
- Read about my interests and future plans.
- Browse the website in Kazakh, Russian or English.
- Access the website comfortably on desktop and mobile devices.
- Understand the website's privacy practices.

## Scope

The project includes a single-page personal portfolio with multilingual content, responsive navigation, interactive animations, educational information, technical skills, achievements, extracurricular activities, projects, future plans, a contact section and a privacy statement.

The website uses React, TypeScript, Vite and Tailwind CSS. The production version is hosted on InfinityFree.

## Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Display a personal introduction on the home page. | High |
| FR-02 | Present KBTU education, major and previous school. | High |
| FR-03 | Display completed subjects and technical skills. | High |
| FR-04 | Present achievements, hobbies and extracurricular activities. | High |
| FR-05 | Present the UR MATH educational project. | High |
| FR-06 | Display future academic and professional plans. | Medium |
| FR-07 | Support Kazakh, Russian and English language switching. | High |
| FR-08 | Provide clear desktop and mobile navigation. | High |
| FR-09 | Provide a safe and functional professional contact method. | High |
| FR-10 | Display a short privacy statement in all three languages. | High |

## Non-functional requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-01 | Support mobile screens of 375px without horizontal scrolling. | High |
| NFR-02 | Provide consistent and intuitive navigation. | High |
| NFR-03 | Support accessible text, keyboard navigation and image alternative text where applicable. | High |
| NFR-04 | Protect personal information and avoid unnecessary data collection. | High |
| NFR-05 | Use HTTPS and exclude credentials from the public repository. | High |
| NFR-06 | Target a page loading time below three seconds under defined test conditions. | Medium |
| NFR-07 | Maintain a modular source structure with separate components and translations. | High |
| NFR-08 | Support modern Chrome, Safari and Firefox browsers. | Medium |

## User stories and acceptance criteria

### US-01 — Personal introduction

As a visitor, I want to read a short introduction so that I can understand the portfolio owner's background.

**AC-01:** Given the home page, when I open the website, then the personal introduction is displayed.

### US-02 — Education and skills

As a visitor, I want to explore education and technical skills so that I can understand the owner's academic experience.

**AC-02:** Given the website, when I navigate to the education and skills sections, then the relevant information is displayed.

### US-03 — Language selection

As a multilingual visitor, I want to switch languages so that I can read the website in my preferred language.

**AC-03:** Given the website, when I select Kazakh, Russian or English, then the essential content is displayed in the selected language.

### US-04 — Mobile navigation

As a mobile visitor, I want a responsive layout so that I can browse the website comfortably.

**AC-04:** Given a 375px viewport, when I browse the website and use the mobile menu, then the content remains readable without horizontal scrolling.

### US-05 — Projects and achievements

As a visitor, I want to explore projects, achievements and future plans so that I can understand the owner's experience and ambitions.

**AC-05:** Given the portfolio, when I browse the relevant sections, then the UR MATH project, achievements and future plans are displayed.

### US-06 — Contact and privacy

As a visitor, I want a safe contact method and clear privacy information so that I can understand how to communicate with the owner.

**AC-06:** Given the contact and privacy sections, when I access them, then a functional professional contact method and a privacy statement are available.

## Constraints

- Use free hosting and free AI coding resources.
- Support Kazakh, Russian and English.
- Maintain a public GitHub repository.
- Avoid publishing unnecessary personal information.
- Use HTTPS for public deployment.
- Preserve the required automated testing attributes.
- Complete the project within the academic deadline.

## Risks

| Risk | Description | Mitigation |
|---|---|---|
| R-01 | Exposure of private information | Review all published content. |
| R-02 | Copyright violations | Identify reused assets and licenses. |
| R-03 | Incorrect AI-generated claims | Manually review personal information. |
| R-04 | Inconsistent translations | Test all three language versions. |
| R-05 | Mobile layout defects | Test at a viewport width of 375px. |
| R-06 | Exposure of credentials | Exclude sensitive files and review repository contents. |
| R-07 | Hosting or deployment errors | Test the production build and public URL. |

## Exclusions

- User registration and authentication.
- Database integration.
- Payment systems.
- Administrative dashboard.
- Collection of visitor information through forms.
- Paid hosting services.
- Publication of private documents or personal photographs.

## Backlog and iterations

| ID | Task | Priority | Iteration | Status |
|---|---|---|---|---|
| PB-01 | Define requirements and user stories | High | 1 | Done |
| PB-02 | Prepare content and privacy review | High | 1 | Partial |
| PB-03 | Create sitemap | High | 1 | Done |
| PB-04 | Create desktop and mobile wireframes | High | 1 | Done |
| PB-05 | Prepare UML diagrams | High | 1 | Update required |
| PB-06 | Generate initial website with AI | High | 1 | Done |
| PB-07 | Prepare GitHub repository | High | 2 | Done |
| PB-08 | Implement multilingual content | High | 2 | Done |
| PB-09 | Improve responsiveness and accessibility | High | 2 | Partial |
| PB-10 | Implement visual animations | Medium | 1 | Done |
| PB-11 | Execute website tests | High | 2 | Partial |
| PB-12 | Review security and AI-generated code | High | 2 | Partial |
| PB-13 | Deploy website to InfinityFree | High | 2 | Done |
| PB-14 | Complete documentation and reflection | High | 2 | In progress |
| PB-15 | Prepare final presentation | Medium | 2 | Pending |

### Iteration 1 — Planning and prototype

Planned period: November 25–29, 2026.

Activities included requirements analysis, content planning, wireframes, UML design and generation of the initial portfolio using Bolt.new.

### Iteration 2 — Improvement and deployment

Planned period: November 30–December 5, 2026.

Activities included multilingual improvements, responsive layout corrections, technical testing, production build generation, GitHub integration and InfinityFree deployment.

The website was deployed on December 2, 2026.

## Current limitations

The contact section is present, but a functional professional contact method has not been published. Therefore, FR-09 and AC-06 are not fully satisfied.

Further accessibility, browser compatibility, performance and independent user testing require verification.

Teacher supervision feedback is not recorded as completed without actual confirmation.