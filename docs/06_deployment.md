# Deployment and Release

## 1. Project information

| Parameter | Value |
|---|---|
| Project name | Beyond Numbers — My Digital Universe |
| Student ID | 24B031070 |
| Project type | Multilingual personal portfolio |
| Development platform | Bolt.new |
| Version control | Git and GitHub |
| Hosting provider | InfinityFree |
| Deployment date | December 2, 2026 |
| Hosting cost | Free |
| Planned final release | v1.0 |
| Deployed source commit | 690c0d9 |

## 2. Public website and repository

**Live website:**

https://beyond-numbers.infinityfree.me/

**GitHub repository:**

https://github.com/danabakhtiyar/tsis01-24B031070

The repository was created using the official course template and configured for public access.

The website is publicly accessible and does not require registration or authentication.

## 3. Development environment

The application was developed using Bolt.new and prepared for production deployment on a MacBook Air.

| Technology | Version or purpose |
|---|---|
| Operating system | macOS |
| Node.js | v22.15.0 |
| Vite | 7.3.7 |
| React | User interface |
| TypeScript | Application development |
| Tailwind CSS | Responsive styling |
| npm | Dependency management |
| Git | Version control |

## 4. Production build

The development project was downloaded from Bolt.new and extracted into a local project directory.

Node.js and npm were used to prepare the production version.

The following command generated the production build:

```bash
npm run build
```

The build completed successfully.

### Build results

| Metric | Result |
|---|---|
| Modules transformed | 1579 |
| Build duration | 1.30 seconds |
| HTML file size | 1.30 KB |
| CSS file size | 27.47 KB |
| JavaScript file size | 209.16 KB |
| Total generated file size | 237.93 KB |
| Build status | Successful |

The generated production files were located in the dist directory.

The build duration represents compilation time rather than website loading performance.

## 5. Production file structure

The production build contains the following files:

```text
dist/
├── index.html
└── assets/
    ├── index-CJlYWBYh.css
    └── index-DF-7kT5D.js
```

Only the generated website files were uploaded to the hosting server.

Development dependencies, environment files and local configuration files were not required for static hosting.

## 6. GitHub repository preparation

The official course repository was initialized and connected to GitHub.

The repository separates development source code, production website files and project documentation.

```text
tsis01-24B031070/
├── app/
├── src/
├── docs/
├── ai/
├── submission/
├── README.md
├── AGENTS.md
├── LICENSES.md
├── submission.json
└── .gitignore
```

The app directory contains the original React and TypeScript application.

The src directory contains the production website files corresponding to the files uploaded to InfinityFree.

The additional app directory was introduced to preserve maintainable development source code separately from the generated production files.

## 7. Version control history

| Commit | Description |
|---|---|
| d1088d6 | Initialize the repository using the official course template |
| 690c0d9 | Add the portfolio application and production website files |

Both commits were successfully pushed to the main branch of the public GitHub repository.

Documentation and final submission files are being prepared for subsequent commits.

## 8. InfinityFree hosting setup

InfinityFree was selected because it provides free hosting suitable for a static personal portfolio.

The deployment process included the following steps:

1. Create an InfinityFree account.
2. Create a free hosting account.
3. Select the beyond-numbers.infinityfree.me subdomain.
4. Open the hosting File Manager.
5. Locate the htdocs directory.
6. Upload the production index.html file.
7. Create the assets directory.
8. Upload the generated CSS and JavaScript files.
9. Open the public website.
10. Verify website functionality and HTTPS.

No paid hosting services were required.

## 9. Hosting directory structure

The deployed application files are organized as follows:

```text
htdocs/
├── index.html
└── assets/
    ├── index-CJlYWBYh.css
    └── index-DF-7kT5D.js
```

Hosting-provider system files are not included in this application file listing.

## 10. Deployment issue and resolution

During the initial upload, the CSS and JavaScript files were placed directly inside the htdocs directory.

However, the generated HTML document expected these files to be located inside the assets directory.

The directory structure was corrected by creating the assets folder and moving the CSS and JavaScript files into it.

After the correction, the website opened successfully with its intended design and functionality.

## 11. HTTPS and security

The public website was opened using HTTPS, and the secure connection check was reported as successful.

Security measures included:

- Excluding environment files from the public repository.
- Excluding local development dependencies.
- Excluding unnecessary Bolt configuration files.
- Revoking an exposed GitHub access token.
- Avoiding authentication and database functionality.
- Avoiding publication of unnecessary personal information.

No hosting passwords or access tokens are included in this documentation.

A comprehensive security audit remains outside the completed verification scope.

## 12. Post-deployment verification

The deployed website was manually tested on December 2, 2026.

| Testing category | Passed | Failed |
|---|---|---|
| Live website functionality | 12 | 0 |
| Mobile responsiveness | 7 | 0 |
| Technical HTML attributes | 12 | 0 |
| Professional contact functionality | 0 | 1 |
| Total | 31 | 1 |

The website successfully displayed Kazakh, Russian and English content.

Mobile testing was performed at a viewport of 375 × 812 pixels.

All eight required content section attributes and four language and menu identifiers were located using Chrome Developer Tools.

The professional contact method remains unavailable in the current implementation.

## 13. Backup and maintenance

The project is preserved through:

- A local development project.
- The public GitHub repository.
- The generated production build.
- The deployed InfinityFree website.

Future updates can be implemented in the development source, compiled using npm run build and uploaded to the hosting directory.

The repository and hosting files should remain synchronized after future updates.

## 14. Known limitations

- The Contact section does not include a functional professional contact method.
- Independent user testing remains unconfirmed.
- Safari and Firefox compatibility testing remains unconfirmed.
- Comprehensive accessibility and performance testing remains incomplete.
- The official automated grading script has not been executed.
- Third-party resource licensing requires further verification.
- The final v1.0 release tag has not yet been created.

## 15. Final release procedure

After completing the documentation, AI evidence, diagrams and submission files, the final repository changes will be committed and pushed.

The planned release commands are:

```bash
git tag v1.0
git push origin v1.0
git rev-parse v1.0
```

The resulting full commit SHA will identify the final submission version.

The release tag and final commit SHA will be recorded only after the commands have been successfully executed.

## 16. Deployment evidence

The deployment evidence should include available screenshots of:

- Successful production build.
- Public GitHub repository.
- InfinityFree hosting configuration.
- Production file structure.
- Published website.
- HTTPS connection verification.
- Mobile responsive testing.
- Technical HTML attribute inspection.

Evidence files must not expose passwords, access tokens or other confidential account information.

## 17. Conclusion

Beyond Numbers — My Digital Universe was successfully built and deployed using free hosting.

The deployed website provides multilingual content, responsive layouts, interactive visual elements and academic portfolio information.

The project demonstrates practical experience with production builds, version control, static hosting, deployment troubleshooting and post-deployment testing.

The final academic release will be prepared after completing the remaining documentation and submission requirements.