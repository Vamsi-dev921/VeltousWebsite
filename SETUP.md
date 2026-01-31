# Setup Guide — Node.js on Mac & Running the Project

Follow these steps in order. You only need **one** way to install Node (Option A or B).

---

## Step 1: Install Node.js on your Mac

Choose **either** Option A or Option B.

### Option A: Install from the official website (easiest)

1. Open a browser and go to: **https://nodejs.org**
2. Download the **LTS** (Long Term Support) version — the green button, e.g. “20.x.x LTS”.
3. Open the downloaded `.pkg` file and go through the installer (Next → agree → Install).
4. When it finishes, **quit and reopen Terminal** (or open a new Terminal tab) so it picks up Node.

### Option B: Install with Homebrew (good if you already use Homebrew)

1. If you don’t have Homebrew, install it first. Open **Terminal** (Applications → Utilities → Terminal) and run:
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
   Follow the prompts. When it’s done, it may tell you to run one or two `echo` commands to add Homebrew to your PATH — run those.

2. Install Node:
   ```bash
   brew install node
   ```

3. **Quit and reopen Terminal** (or open a new tab).

---

## Step 2: Check that Node and npm are installed

In Terminal, run:

```bash
node --version
```

You should see something like `v20.x.x` or `v22.x.x`.

Then run:

```bash
npm --version
```

You should see a number like `10.x.x`.

If both commands show versions, Node and npm are installed correctly.

---

## Step 3: Go to your project folder

In Terminal, run (replace with your actual path if different):

```bash
cd "/Users/vamsi.paturi/Personal Dev/Website"
```

Or drag the **Website** folder from Finder onto the Terminal window and press Enter — Terminal will `cd` into that folder.

---

## Step 4: Install project dependencies

Still in the project folder, run:

```bash
npm install
```

Wait until it finishes (you’ll see something like “added XXX packages”). If you see errors, copy the full message — it’s usually a network or permission issue.

---

## Step 5: Start the development server

Run:

```bash
npm run dev
```

You should see something like:

```text
▲ Next.js 14.x.x
- Local:        http://localhost:3000
```

---

## Step 6: Open the site in your browser

1. Open **Safari**, **Chrome**, or any browser.
2. In the address bar, type: **http://localhost:3000**
3. Press Enter.

You should see the Veltous landing page.

To stop the server, go back to Terminal and press **Ctrl + C**.

---

## Quick reference

| What you want to do        | Command                    |
|----------------------------|----------------------------|
| Install dependencies       | `npm install`              |
| Start dev server           | `npm run dev`              |
| Stop dev server            | Press **Ctrl + C**         |
| Build for production       | `npm run build`            |
| Run production build       | `npm run start` (after build) |

---

## If something goes wrong

- **“command not found: node” or “command not found: npm”**  
  Node isn’t in your PATH. Quit Terminal completely, open it again, and try again. If you used the `.pkg` installer, restart the Mac once.

- **“EACCES” or “permission denied”**  
  Don’t use `sudo` with `npm install`. If needed, fix npm’s global folder permissions or install Node via the official installer (Option A) so it installs for your user.

- **Port 3000 already in use**  
  Another app is using port 3000. Either stop that app or run: `npm run dev -- -p 3001` and open **http://localhost:3001** instead.

- **Slow or failed `npm install`**  
  Check your internet connection. If you’re behind a strict firewall or proxy, you may need to configure npm (e.g. `npm config set proxy ...`).

If you hit a different error, copy the full message from Terminal and we can fix it step by step.
