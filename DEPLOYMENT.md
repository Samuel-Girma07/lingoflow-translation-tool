# Deployment Guide — LingoFlow

Complete instructions for deploying the LingoFlow Language Translation Tool to production, including free hosting options and security best practices.

---

## 1. Prerequisites

Before deploying, ensure you have the following:

| Requirement | Details |
|-------------|---------|
| **Node.js 18+** | Required for building and running the Next.js application. Verify with `node --version`. |
| **Bun** (optional) | Faster alternative to npm for local builds. Install from [bun.sh](https://bun.sh/). |
| **Git** | Required for pushing code to GitHub and connecting to deployment platforms. Verify with `git --version`. |
| **Azure Translator API key** | **Optional** — LingoFlow works without it using the built-in AI fallback engine. See [API_SETUP.md](./API_SETUP.md) for setup instructions. |

> **Key point**: LingoFlow is designed to work out of the box without any paid API keys. The LLM fallback engine handles translation when Azure is not configured.

---

## 2. Local Deployment Steps

Follow these steps to run LingoFlow locally for development or testing.

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/lingoflow-translation-tool.git
cd lingoflow-translation-tool
```

### Step 2: Install Dependencies

Using Bun (recommended):

```bash
bun install
```

Using npm:

```bash
npm install
```

### Step 3: Configure Environment Variables

```bash
cp .env.example .env
```

Open `.env` and fill in values if you have an Azure Translator key. Otherwise, the defaults work as-is:

```env
# Optional — leave blank to use AI fallback engine
AZURE_TRANSLATOR_KEY=
AZURE_TRANSLATOR_REGION=eastus
AZURE_TRANSLATOR_ENDPOINT=https://api.cognitive.microsofttranslator.com
```

### Step 4: Start the Development Server

```bash
bun run dev
```

The app starts at `http://localhost:3000`.

### Step 5: Verify the Installation

Open the app and confirm:
- The LingoFlow header and translation panels render
- A translation succeeds (type text and click Translate)
- The toast notification confirms "Translation complete"
- Copy, TTS, swap, and history features work

### Step 6: Build for Production

When you are ready to deploy, create an optimized production build:

```bash
bun run build
```

Then start the production server:

```bash
bun run start
```

The production build outputs optimized, minified assets to the `.next` directory. The server runs at `http://localhost:3000` by default.

---

## 3. Free Deployment Options

### Vercel (Recommended for Next.js)

Vercel is the creator of Next.js and provides the most seamless deployment experience.

**URL**: [vercel.com](https://vercel.com)

**Free tier**: 100 GB bandwidth/month, serverless function execution, automatic HTTPS, and continuous deployment from GitHub.

**Step-by-step**:

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Prepare for deployment"
   git push origin main
   ```

2. **Sign up for Vercel**
   - Go to [vercel.com](https://vercel.com) and sign up using your GitHub account.

3. **Import your repository**
   - Click **"Add New..."** → **"Project"**
   - Select your `lingoflow-translation-tool` repository from the list
   - If you don't see it, click **"Adjust GitHub App Permissions"** to grant access

4. **Configure build settings**
   - **Framework Preset**: Next.js (auto-detected)
   - **Build Command**: `bun run build` or `npm run build` (auto-detected)
   - **Output Directory**: `.next` (auto-detected)
   - **Install Command**: `bun install` or `npm install` (auto-detected)

5. **Set environment variables**
   - Expand the **"Environment Variables"** section
   - Add each variable from your `.env` file:
     - `AZURE_TRANSLATOR_KEY` — your Azure key (or leave blank)
     - `AZURE_TRANSLATOR_REGION` — e.g., `eastus`
     - `AZURE_TRANSLATOR_ENDPOINT` — `https://api.cognitive.microsofttranslator.com`
   - Select **Production**, **Preview**, and **Development** environments

6. **Deploy**
   - Click **"Deploy"**
   - Wait 1–3 minutes for the build to complete
   - Vercel provides a URL like `lingoflow-translation-tool.vercel.app`

7. **Set up a custom domain** (optional)
   - Go to Project Settings → Domains
   - Add your custom domain and configure DNS

---

### Netlify

Netlify is a popular static hosting platform with Next.js support via the `@netlify/plugin-nextjs`.

**URL**: [netlify.com](https://netlify.com)

**Free tier**: 100 GB bandwidth/month, 300 build minutes/month, automatic HTTPS, serverless functions.

**Step-by-step**:

1. **Install the Netlify Next.js plugin**
   ```bash
   npm install -D @netlify/plugin-nextjs
   ```

2. **Create a `netlify.toml` file** in the project root:
   ```toml
   [build]
     command = "npm run build"
     publish = ".next"

   [[plugins]]
     package = "@netlify/plugin-nextjs"
   ```

3. **Push your code to GitHub**

4. **Sign up for Netlify**
   - Go to [netlify.com](https://netlify.com) and sign up with GitHub

5. **Import your repository**
   - Click **"Add new site"** → **"Import an existing project"**
   - Select your GitHub repository

6. **Configure build settings**
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`

7. **Set environment variables**
   - Go to Site Settings → Environment Variables
   - Add `AZURE_TRANSLATOR_KEY`, `AZURE_TRANSLATOR_REGION`, `AZURE_TRANSLATOR_ENDPOINT`

8. **Deploy**
   - Click **"Deploy site"**
   - Netlify builds and deploys. You get a URL like `random-name.netlify.app`

> **Note**: Netlify's Next.js support may have limitations with certain API routes. Test thoroughly after deploying.

---

### Railway

Railway provides full-stack hosting with support for Node.js servers, databases, and environment variables.

**URL**: [railway.app](https://railway.app)

**Free trial**: $5 credit for new accounts (enough for weeks of light usage). Hobby plan starts at $5/month.

**Step-by-step**:

1. **Sign up for Railway**
   - Go to [railway.app](https://railway.app) and sign up with GitHub

2. **Create a new project**
   - Click **"New Project"** → **"Deploy from GitHub repo"**
   - Select your `lingoflow-translation-tool` repository

3. **Configure the service**
   - Railway auto-detects Next.js and configures the build
   - Set the **Start Command** to: `npm run start` (or `bun run start`)
   - Ensure the **Port** is set to `3000`

4. **Set environment variables**
   - Go to the **Variables** tab
   - Add `AZURE_TRANSLATOR_KEY`, `AZURE_TRANSLATOR_REGION`, `AZURE_TRANSLATOR_ENDPOINT`
   - Add `PORT=3000` if not auto-detected

5. **Deploy**
   - Railway builds and deploys automatically
   - You get a URL like `lingoflow-production.up.railway.app`

6. **Set up a custom domain** (optional)
   - Go to Settings → Domains
   - Add your custom domain

---

### Render

Render is a cloud platform with support for Node.js web services and static sites.

**URL**: [render.com](https://render.com)

**Free tier**: 750 hours/month of free web service (service spins down after 15 minutes of inactivity), 100 GB bandwidth.

**Step-by-step**:

1. **Sign up for Render**
   - Go to [render.com](https://render.com) and sign up with GitHub

2. **Create a new Web Service**
   - Click **"New +"** → **"Web Service"**
   - Connect your GitHub repository

3. **Configure build settings**
   - **Name**: `lingoflow`
   - **Runtime**: Node
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start`
   - **Instance Type**: Free

4. **Set environment variables**
   - Scroll to the **Environment** section
   - Add `AZURE_TRANSLATOR_KEY`, `AZURE_TRANSLATOR_REGION`, `AZURE_TRANSLATOR_ENDPOINT`
   - Add `PORT=10000` (Render assigns a port; the start command must use it)
   - Add `NODE_ENV=production`

5. **Deploy**
   - Click **"Create Web Service"**
   - Render builds and deploys. Initial build takes 2–5 minutes.
   - You get a URL like `lingoflow.onrender.com`

> **Cold start warning**: On the free tier, Render spins down your service after 15 minutes of inactivity. The first request after spin-down takes 30–60 seconds to respond. This is normal behavior for free-tier hosting.

---

## 4. Environment Variables for Production

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `AZURE_TRANSLATOR_KEY` | No | Microsoft Azure Translator API subscription key. If not set, the app uses the AI LLM fallback engine. | `a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6` |
| `AZURE_TRANSLATOR_REGION` | No | Azure region where your Translator resource is deployed. Required only if `AZURE_TRANSLATOR_KEY` is set. | `eastus` |
| `AZURE_TRANSLATOR_ENDPOINT` | No | Azure Translator API endpoint URL. Defaults to the global endpoint if not set. | `https://api.cognitive.microsofttranslator.com` |
| `DATABASE_URL` | No | Prisma database connection string. Defaults to a local SQLite file. Not needed for serverless deployments. | `file:./db/custom.db` |
| `NODE_ENV` | Yes (auto) | Set to `production` by deployment platforms automatically. Do not override. | `production` |
| `PORT` | Platform-dependent | Port number for the server. Set by Render and Railway automatically. Vercel ignores this. | `3000` |

> **Security reminder**: Never commit `.env` files to version control. All deployment platforms provide secure environment variable management through their dashboards.

---

## 5. Verification Steps

After deploying, run through this checklist to confirm everything works correctly.

| # | Verification | How to Check | Expected Result |
|---|-------------|--------------|-----------------|
| 1 | Page loads without errors | Visit the deployed URL | LingoFlow header, two translation panels, and language selectors render. Browser console shows no errors. |
| 2 | Translation works | Type "Hello world", set English → Spanish, click Translate | Translation appears in the output panel. Toast confirms success with engine name. |
| 3 | Auto-detect works | Set source to Auto Detect, type "Bonjour", target English, translate | "Detected: French" badge appears. English translation shows. |
| 4 | TTS works | Click the speaker icon on the output panel | Browser reads the translation aloud. Clicking again stops speech. |
| 5 | Dark mode works | Click the theme toggle in the header | Page switches between light and dark themes. All components render correctly in both modes. |
| 6 | Responsive design works | Resize the browser window to 375px, 768px, and 1024px | Layout adapts at each breakpoint. No horizontal scroll on mobile. All buttons are tappable. |
| 7 | History works | Perform a translation, click the history icon | History panel shows the recent translation with timestamp. Clicking it reloads the translation. |
| 8 | Error handling works | Disconnect from the internet, try to translate | Red "Offline" badge appears. Toast shows "No internet connection" error. |

---

## 6. Troubleshooting Deployment Issues

### Build Fails with "Module Not Found"

**Symptoms**: The deployment build log shows `Cannot find module 'xyz'` or similar import errors.

**Causes**:
- Dependencies were not installed during build
- A dependency is listed in `devDependencies` but is needed at runtime

**Fixes**:
1. Ensure all runtime dependencies are in `dependencies` (not `devDependencies`) in `package.json`
2. Verify `package.json` includes `z-ai-web-dev-sdk` in `dependencies`
3. Clear the deployment cache and redeploy
4. If using Bun locally but npm on the deployment platform, ensure `package-lock.json` is committed

### API Routes Return 404

**Symptoms**: The app loads but translation requests fail with 404 errors.

**Causes**:
- The deployment platform does not support Next.js API routes
- The build output configuration is incorrect

**Fixes**:
1. **Vercel**: Should work automatically — ensure the Framework Preset is set to "Next.js"
2. **Netlify**: Ensure `@netlify/plugin-nextjs` is installed and configured in `netlify.toml`
3. **Render/Railway**: Ensure the Start Command is `npm run start` (not `npm run dev`)
4. Check that `next.config.ts` or `next.config.js` exists and is valid

### Environment Variables Not Loading

**Symptoms**: Translations always use the LLM fallback even though Azure keys are set. Or the app crashes on startup.

**Causes**:
- Environment variables were not added to the deployment platform
- Variables were added with incorrect names or extra whitespace
- `.env` file was committed but the deployment platform ignores it

**Fixes**:
1. Verify all required variables are set in the deployment dashboard (Vercel: Settings → Environment Variables, etc.)
2. Ensure variable names match exactly — they are case-sensitive
3. Do not wrap values in quotes in the deployment dashboard
4. Redeploy after changing environment variables (some platforms require a manual redeploy)
5. For Vercel, ensure variables are set for **Production** environment (not just Preview or Development)

### CORS Issues

**Symptoms**: Browser console shows CORS errors when making translation requests.

**Causes**:
- API routes are being called from a different domain
- The deployment platform is serving API routes from a different origin

**Fixes**:
1. LingoFlow uses Next.js API routes (same-origin), so CORS should not be an issue in normal usage
2. If using a custom API server or proxy, add appropriate CORS headers
3. Ensure the `AZURE_TRANSLATOR_ENDPOINT` is the correct URL — it should be `https://api.cognitive.microsofttranslator.com`, not `https://*.cognitiveservices.azure.com`
4. If deploying behind a CDN or reverse proxy, ensure the `X-Forwarded-Host` and `X-Forwarded-Proto` headers are passed

### Request Timeout on Cold Starts

**Symptoms**: First translation request after a period of inactivity takes 30–60 seconds or times out.

**Causes**:
- Serverless function cold start (Vercel, Netlify)
- Render free tier spins down after 15 minutes of inactivity

**Fixes**:
1. **Vercel/Netlify**: This is expected behavior for serverless functions. Subsequent requests are fast.
2. **Render**: Upgrade to a paid plan to keep the service always-on, or use a cron job (e.g., [cron-job.org](https://cron-job.org)) to ping the URL every 10 minutes
3. **Railway**: Use the "Always On" feature on paid plans
4. Increase the Azure timeout in the API route (`AZURE_TIMEOUT_MS`) if cold starts cause Azure requests to fail

### Next.js Build OOM (Out of Memory)

**Symptoms**: Build fails with "JavaScript heap out of memory" error.

**Causes**:
- The deployment platform's build environment has limited RAM
- Large number of dependencies or source files

**Fixes**:
1. Set `NODE_OPTIONS=--max-old-space-size=4096` as an environment variable in the build settings
2. On Vercel: Add to `vercel.json`:
   ```json
   {
     "build": {
       "env": {
         "NODE_OPTIONS": "--max-old-space-size=4096"
       }
     }
   }
   ```
3. On Render: Add `NODE_OPTIONS` in the Environment section
4. Reduce bundle size by removing unused dependencies

---

## 7. Security Checklist

Review this checklist before going live with a production deployment.

| # | Item | How to Verify | Status |
|---|------|---------------|--------|
| 1 | **API keys are in environment variables only** | Search the codebase for hardcoded keys: `rg "api.key\|apikey\|subscription.key" src/` — should return no matches. Check that `.env` is in `.gitignore`. | ☐ |
| 2 | **Security headers are present** | After deploying, check response headers using `curl -I https://your-app.vercel.app/api/translate`. Verify: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-XSS-Protection: 1; mode=block`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cache-Control: no-store`. | ☐ |
| 3 | **No console.log in production** | Run `rg "console\.(log|warn|error)" src/` — only `console.warn` for Azure fallback logging should appear. No sensitive data (API keys, user text) should be logged. | ☐ |
| 4 | **HTTPS is enforced** | Visit `http://your-app.vercel.app` (note: http, not https). Verify it redirects to `https://`. All deployment platforms listed above enforce HTTPS by default. | ☐ |
| 5 | **Rate limiting is considered** | The API route includes a comment block about rate limiting options. For production, implement rate limiting via: (a) reverse proxy (Cloudflare, Nginx), (b) API gateway, or (c) `rate-limiter-flexible` library. | ☐ |
| 6 | **Input validation is working** | Test with: empty text (expect 400), text over 5000 chars (expect 400), invalid language code (expect 400), "auto" as target (expect 400). The API route validates all inputs. | ☐ |
| 7 | **Error messages don't leak sensitive info** | Trigger various errors and check toast messages. Verify that Azure API keys, internal server paths, or stack traces are never shown to the user. Error responses include only user-friendly messages. | ☐ |
| 8 | **Dependencies are audited** | Run `npm audit` or `bun audit`. Fix any critical or high-severity vulnerabilities before deploying. Run `bun update` to get latest patched versions. | ☐ |

---

## Quick Reference: Platform Comparison

| Feature | Vercel | Netlify | Railway | Render |
|---------|--------|---------|---------|--------|
| **Next.js Support** | Native (best) | Plugin-based | Full Node.js | Full Node.js |
| **Free Tier** | 100 GB/mo | 100 GB/mo | $5 trial credit | 750 hrs/mo |
| **Cold Starts** | ~1s | ~1s | None (persistent) | 30–60s (free) |
| **Custom Domain** | Free | Free | Free | Free |
| **Auto-deploy from Git** | Yes | Yes | Yes | Yes |
| **Environment Variables** | Dashboard | Dashboard | Dashboard | Dashboard |
| **Serverless Functions** | Yes | Yes | No (containers) | No (containers) |
| **Recommended For** | Production | Static sites | Full-stack apps | Budget hosting |

---

## Next Steps

After a successful deployment:

1. **Test thoroughly** using the [TESTING_CHECKLIST.md](./TESTING_CHECKLIST.md)
2. **Set up monitoring** — Vercel provides built-in analytics; for other platforms, consider Sentry or LogRocket
3. **Configure a custom domain** for a professional URL
4. **Enable rate limiting** if you expect public traffic
5. **Take screenshots** of the live deployment for your portfolio or submission
6. **Update the README** with your live deployment URL
