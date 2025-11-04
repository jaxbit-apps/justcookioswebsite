# JustCook Website Setup

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and update with your actual URLs:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your store URLs:
```env
NEXT_PUBLIC_APP_STORE_URL=https://apps.apple.com/us/app/justcook/idYOUR_APP_ID
NEXT_PUBLIC_PLAY_STORE_URL=https://play.google.com/store/apps/details?id=com.justcook.app
NEXT_PUBLIC_DEMO_VIDEO_URL=https://www.youtube.com/watch?v=YOUR_VIDEO_ID
```

### 3. Run Development Server
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### 4. Build for Production
```bash
npm run build
npm start
```

## View Live Preview

### Local Development
1. Run `npm run dev`
2. Open `http://localhost:3000` in your browser
3. The site will hot-reload as you make changes

### Port Forwarding (Cloud Environments)
If you're in a cloud environment and need to access the dev server:
- Most cloud IDEs have built-in port forwarding
- Look for a "Ports" tab or "Preview" button
- Forward port 3000 to get a public URL

### Vercel Deployment
For instant preview deployments:
```bash
npm install -g vercel
vercel
```

## Project Structure
```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/
│   ├── landing/          # Landing page sections
│   │   ├── hero.tsx
│   │   ├── features.tsx
│   │   ├── pricing.tsx
│   │   ├── cta.tsx
│   │   └── ...
│   └── ui/               # Reusable UI components (shadcn/ui)
└── lib/                  # Utilities and hooks
    ├── utils.ts
    └── use-*.ts

public/
├── badges/              # App store badges
│   ├── app-store.svg
│   └── google-play.svg
└── *.jpg               # Hero images and screenshots
```

## Key Features Added
✅ App Store and Google Play download badges
✅ Platform availability text (iOS/Android)
✅ Linked CTAs across all sections
✅ Environment variable configuration
✅ Hover effects on download badges
✅ Responsive design for badges

## Next Steps
1. Update `.env.local` with your actual app store URLs
2. Replace placeholder images with your app screenshots
3. Add real testimonials with user photos
4. Create/link demo video
5. Deploy to Vercel or your hosting platform
