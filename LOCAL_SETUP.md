# Local setup (Windows)

Node.js is required once to generate `package-lock.json` and run tests locally. **GitHub Actions will run tests even if you only push code** (after first `npm ci` lock file exists).

1. Install LTS Node: https://nodejs.org/ (includes npm)
2. In this folder:

```powershell
cd "C:\Users\Abhishek\job search\freelance-portfolio\playwright-ci-demo"
npm install
npx playwright install chromium
npm test
```

3. Push to GitHub — workflow runs on `main`

To generate lock file for CI (`npm ci`):

```powershell
npm install
git add package-lock.json
```