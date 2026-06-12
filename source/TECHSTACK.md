# Tech Stack & Infrastructure: NeonWave

**Frontend Architecture:**
* **Core:** React 18
* **Build Tool:** Vite
* **3D Rendering:** Three.js
* **Styling:** Tailwind CSS
* **Audio Engine:** Native Browser Web Audio API

**Backend & Database:**
* None required. Fully serverless and client-side execution.

**Development Tools:**
* **Linting/Formatting:** ESLint, Prettier
* **Version Control:** Git, Husky (pre-commit hooks)

**CI/CD & Security:**
* **Pipeline:** GitHub Actions (Automated build and lint verification on PRs).
* **Code Quality:** CodeRabbit GitHub App for automated AI code reviews and vulnerability scanning.
* **Dependency Management:** GitHub Dependabot / Snyk.

**Hosting & Deployment:**
* **Platform:** Vercel (or Netlify).
* **Strategy:** Automated preview deployments for every Pull Request; automatic production deployment on merge to `main`.