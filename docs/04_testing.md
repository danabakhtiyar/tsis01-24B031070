# Testing, Security and Quality Improvement

## 1. Testing objectives

The main objective of testing was to verify that the Beyond Numbers — My Digital Universe website meets its functional and non-functional requirements.

Testing focused on multilingual functionality, responsive design, navigation, content accuracy, security, technical attributes and deployment quality.

## 2. Testing environment

| Parameter | Value |
|---|---|
| Operating system | macOS |
| Device | MacBook Air |
| Browser | Google Chrome |
| Development platform | Bolt.new |
| Build tool | Vite 7.3.7 |
| Node.js version | v22.15.0 |
| Hosting platform | InfinityFree |
| Mobile viewport | 375 × 812 pixels |
| Testing date | December 2, 2026 |
| Public URL | https://beyond-numbers.infinityfree.me/ |
| Tested commit | 690c0d9 |

## 3. Testing methodology

The following testing methods were used:

- Manual functional testing.
- Multilingual content testing.
- Responsive layout testing.
- HTML attribute inspection using Chrome Developer Tools.
- Production build verification.
- Preliminary credential scanning.
- Post-deployment testing.

The tests were performed during development and repeated after deployment to InfinityFree.

## 4. Live website functional testing

| ID | Test description | Expected result | Actual result | Status |
|---|---|---|---|---|
| T-01 | Open the public HTTPS URL | Website opens securely | Website opened securely | PASS |
| T-02 | Select Kazakh | Kazakh content is displayed | Kazakh content displayed | PASS |
| T-03 | Select Russian | Russian content is displayed | Russian content displayed | PASS |
| T-04 | Select English | English content is displayed | English content displayed | PASS |
| T-05 | Use navigation controls | Navigation works correctly | Navigation worked | PASS |
| T-06 | Check achievement counter | 3000+ is displayed | Correct figure displayed | PASS |
| T-07 | Check project section | UR MATH is visible | Project displayed | PASS |
| T-08 | Check animations | Animations work | Animations worked | PASS |
| T-09 | Check future plans | Future Plans section is available | Section displayed | PASS |
| T-10 | Check contact section | Contact section is visible | Section displayed | PASS |
| T-11 | Check privacy statement | Available in three languages | All versions displayed | PASS |
| T-12 | Refresh the website | Selected language is preserved | Language preserved | PASS |

T-10 confirms only the presence of the contact section. It does not confirm a functional contact method.

## 5. Mobile responsive testing

Mobile testing was performed using Chrome Developer Tools with a viewport of 375 × 812 pixels.

| ID | Test description | Expected result | Actual result | Status |
|---|---|---|---|---|
| T-13 | Check text wrapping | Text remains within screen boundaries | No text overflow observed | PASS |
| T-14 | Check horizontal scrolling | No horizontal scrolling | No horizontal scrolling observed | PASS |
| T-15 | Test mobile navigation | Mobile menu works | Menu worked | PASS |
| T-16 | Switch languages on mobile | All three languages work | Language switching worked | PASS |
| T-17 | Check Mathematics card | Correct spacing and alignment | Card displayed correctly | PASS |
| T-18 | Browse all sections | All sections remain visible | Sections displayed | PASS |
| T-19 | Check mobile animations | Animations work correctly | Animations worked | PASS |

## 6. Technical attribute testing

The required HTML attributes were inspected using the Elements panel in Chrome Developer Tools.

| ID | Required attribute | Actual result | Status |
|---|---|---|---|
| T-20 | data-section="intro" | Found | PASS |
| T-21 | data-section="education" | Found | PASS |
| T-22 | data-section="subjects" | Found | PASS |
| T-23 | data-section="activities" | Found | PASS |
| T-24 | data-section="projects" | Found | PASS |
| T-25 | data-section="plans" | Found | PASS |
| T-26 | data-section="contact" | Found | PASS |
| T-27 | data-section="privacy" | Found | PASS |
| T-28 | data-testid="lang-kk" | Found | PASS |
| T-29 | data-testid="lang-ru" | Found | PASS |
| T-30 | data-testid="lang-en" | Found | PASS |
| T-31 | data-testid="menu" | Found | PASS |

All twelve required content and interface attributes were found in the deployed website.

This was a manual DOM inspection rather than an execution of the official automated grading script.

## 7. Production build verification

The production build was generated locally using the following command:

`npm run build`

The build completed successfully.

| Build metric | Result |
|---|---|
| Build tool | Vite 7.3.7 |
| Modules transformed | 1579 |
| Build duration | 1.30 seconds |
| HTML size | 1.30 KB |
| CSS size | 27.47 KB |
| JavaScript size | 209.16 KB |
| Total generated file size | 237.93 KB |
| Build status | PASS |

The production build generated index.html and the required CSS and JavaScript assets.

The build duration represents compilation time and should not be interpreted as website loading time.

## 8. Defect identification and correction

### BUG-01 — Mobile Mathematics card layout

**Category:** Responsive design

**Severity:** Medium

**Affected component:** Journey.tsx

**Description:** During mobile testing, the Mathematics extracurricular activity card displayed uneven spacing and alignment on a narrow screen.

**Expected behavior:** The card should remain within the mobile viewport with balanced spacing and readable content.

**Actual behavior before correction:** The card content and visual elements were not aligned consistently.

### Correction

The AI coding assistant was instructed to correct the responsive layout without redesigning unrelated sections.

The following changes were reported:

- Responsive heading sizes.
- Improved text wrapping.
- Adjusted grid column sizes.
- Flexible minimum widths.
- Centered decorative visual elements.

### Retesting

The corrected website was manually tested again at a viewport width of 375 pixels.

The Mathematics card displayed correctly, and no horizontal scrolling was observed.

**Final defect status:** Resolved.

**Related tests:** T-13, T-14 and T-17.

## 9. Requirements traceability

| Acceptance criterion | Related tests | Result |
|---|---|---|
| AC-01 | T-01, T-20 | Partial evidence |
| AC-02 | T-05, T-21, T-22 | Partial evidence |
| AC-03 | T-02, T-03, T-04, T-12, T-16 | PASS |
| AC-04 | T-13, T-14, T-15, T-17, T-18 | PASS |
| AC-05 | T-06, T-07, T-09, T-24, T-25 | PASS |
| AC-06 | T-10, T-11, T-32 | FAIL |

AC-01