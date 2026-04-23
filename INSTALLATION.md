# Installation Guide — LingoFlow

Complete step-by-step instructions for setting up and running LingoFlow on your local machine.

---

## Prerequisites

Before you begin, make sure you have the following installed:

| Tool | Minimum Version | Check Command | Download |
|------|----------------|---------------|----------|
| **Node.js** | 18.x or later | `node --version` | [nodejs.org](https://nodejs.org/) |
| **Bun** (recommended) | 1.x or later | `bun --version` | [bun.sh](https://bun.sh/) |
| **npm** (alternative) | 9.x or later | `npm --version` | Comes with Node.js |
| **Git** | 2.x or later | `git --version` | [git-scm.com](https://git-scm.com/) |

> **Bun vs npm**: Bun is recommended because it installs dependencies faster and is the primary package manager used in development. npm works as a fully compatible alternative.

---

## Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/lingoflow-translation-tool.git
cd lingoflow-translation-tool
```

If you are forking the project for your own submission:

```bash
# Fork on GitHub first, then:
git clone https://github.com/your-username/lingoflow-translation-tool.git
cd lingoflow-translation-tool
```

---

## Step 2: Install Dependencies

Using Bun (recommended):

```bash
bun install
```

Using npm:

```bash
npm install
```

This installs all required packages including Next.js, React, Tailwind CSS, shadcn/ui components, and the z-ai-web-dev-sdk.

> **Typical install time**: 30–60 seconds with Bun, 1–3 minutes with npm.

---

## Step 3: Configure Environment Variables

```bash
cp .env.example .env
```

This creates a `.env` file with all the necessary variables pre-filled with sensible defaults.

### Minimal Configuration (No API Key Needed)

The `.env` file works as-is. The app uses the built-in AI translation engine by default. You can skip to Step 4.

### Full Configuration (With Azure Translator)

If you want to use Microsoft Azure Translator for higher accuracy, open `.env` and fill in:

```env
AZURE_TRANSLATOR_KEY=your_32_character_api_key_here
AZURE_TRANSLATOR_REGION=eastus
AZURE_TRANSLATOR_ENDPOINT=https://api.cognitive.microsofttranslator.com
```

For a detailed guide on obtaining these values, see [API_SETUP.md](./API_SETUP.md).

> **Important**: Never commit your `.env` file to Git. It is already in `.gitignore`.

---

## Step 4: Start the Development Server

Using Bun:

```bash
bun run dev
```

Using npm:

```bash
npm run dev
```

You should see output like:

```
✓ Ready in 947ms
○ Compiling / ...
```

Open **http://localhost:3000** in your browser. The LingoFlow interface should load with the two-panel translation layout.

---

## Step 5: Verify the Installation

Run through this quick checklist:

| Check | How | Expected Result |
|-------|-----|-----------------|
| Page loads | Open http://localhost:3000 | LingoFlow header, two panels, language selectors visible |
| Type text | Type "Hello world" in the source area | Character count updates to "11/5000 chars", word count shows "2 words" |
| Translate | Click the orange Translate button | Loading spinner appears, then translation shows in output panel |
| Copy | Click the copy icon on the output panel | Toast: "Copied! Translation copied to clipboard." |
| Speak | Click the speaker icon on the output panel | Browser reads the translation aloud |
| Swap | Select a specific source language, then click the swap button | Languages and text swap places |
| History | Click the history icon in the header | History panel shows your recent translation |
| Reset | Click the Reset button | Everything returns to default state |

If all checks pass, your installation is complete.

---

## Alternative: Running with Docker

If you prefer containerized development, create a `Dockerfile`:

```dockerfile
FROM oven/bun:1

WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
EXPOSE 3000
CMD ["bun", "run", "dev"]
```

Then:

```bash
docker build -t lingoflow .
docker run -p 3000:3000 --env-file .env lingoflow
```

---

## Troubleshooting

### "bun: command not found"

Bun is not installed or not in your PATH.

**Fix**: Install Bun:
```bash
curl -fsSL https://bun.sh/install | bash
```

Restart your terminal after installation.

### "next: command not found"

Dependencies were not installed.

**Fix**: Run `bun install` in the project root directory.

### Port 3000 is already in use

Another process is using port 3000.

**Fix**: Kill the existing process:
```bash
# Find the process
lsof -i :3000

# Kill it (replace PID)
kill -9 <PID>
```

Or start on a different port:
```bash
bun run dev -- -p 3001
```

### "Module not found" errors after pulling changes

Dependencies may have changed.

**Fix**: Reinstall dependencies:
```bash
rm -rf node_modules
bun install
```

### Translations always say "AI Engine" instead of "Microsoft Translator"

Your Azure API key is not configured or not being read.

**Fix**:
1. Confirm `.env` exists in the project root (not in a subdirectory)
2. Confirm `AZURE_TRANSLATOR_KEY` has a value (no quotes around it)
3. Restart the development server — `.env` changes require a restart

### Blank page or JavaScript errors in the console

This could be caused by a corrupted `.next` build cache.

**Fix**: Clear the cache and restart:
```bash
rm -rf .next
bun run dev
```

### TypeScript errors in your editor but the app compiles fine

Your editor's TypeScript version may differ from the project's.

**Fix**: Use the project's TypeScript version:
- VS Code: Press `Ctrl+Shift+P` → "TypeScript: Select TypeScript Version" → choose the workspace version
- Other editors: Check your editor's TypeScript configuration documentation

---

## Scripts Reference

| Command | Description |
|---------|-------------|
| `bun run dev` | Start the development server on port 3000 |
| `bun run build` | Create a production build |
| `bun run start` | Start the production server (after build) |
| `bun run lint` | Run ESLint to check code quality |
| `bun run db:push` | Push Prisma schema changes to the database |
| `bun run db:generate` | Generate the Prisma client |

---

## Next Steps

After installing LingoFlow:

1. Read [API_SETUP.md](./API_SETUP.md) to configure Microsoft Azure Translator (optional)
2. Read [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) to understand the architecture
3. Take screenshots for your submission (see the Screenshots section in [README.md](./README.md))
4. Customize the footer author name and repository URL
5. Test all features before submitting

---

## Getting Help

If you encounter an issue not covered in this guide:

1. Check the [Azure API troubleshooting](./API_SETUP.md#troubleshooting) section
2. Search existing GitHub Issues in the repository
3. Check the browser console for error messages (F12 → Console tab)
4. Check the server terminal for error logs
5. Open a new GitHub Issue with:
   - Your Node.js/Bun version
   - Your operating system
   - The exact error message
   - Steps to reproduce
