# WACC Playground

A minimal Next.js website for exploring WACC assumptions with sector presets, switches, charts, and sensitivity tables.

## Run locally

1. Install Node.js 20 or newer.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`.

## Deploy the simplest way

### Option 1: Vercel via GitHub

1. Create a new GitHub repository.
2. Upload these files to the repository.
3. Go to Vercel and import the GitHub repository.
4. Vercel will detect Next.js automatically.
5. Click Deploy.

### Option 2: Vercel CLI

```bash
npm install -g vercel
vercel
```

Then follow the prompts.

## Where to customise first

- Update the default assumptions in `app/page.tsx`
- Add your branding in `app/globals.css`
- Replace the methodology note with your own wording
- Add a logo in `public/`
