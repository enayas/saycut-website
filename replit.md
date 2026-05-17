# SayCut - Landing Page with Mailing List Sign-up

## Overview
SayCut is a landing page for a voice-controlled video editing application. The page collects email addresses from interested users who want to be notified when the product launches.

## Project Structure
```
/
├── src/
│   ├── components/
│   │   └── LandingPage.jsx    # Landing page with email sign-up form
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # React entry point
│   └── index.css              # Tailwind CSS imports
├── attached_assets/           # Images and video assets
├── index.html                 # HTML entry
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.js          # PostCSS configuration
└── package.json               # Dependencies
```

## Tech Stack
- React (Vite)
- Tailwind CSS v4

## Page Sections
1. **Hero Section** - Product branding, tagline, demo video, and email sign-up form
2. **How it works** - 4-step process explaining the product workflow
3. **Who it's for** - Target audience cards (Podcasters, YouTubers, Content Teams)
4. **CTA Section** - Final call-to-action with mailing list sign-up
5. **Footer** - Simple footer with "Coming soon" message

## Features
- Two email sign-up forms (hero and CTA section) with validation
- Success state after submission
- Scroll animations for all sections
- Auto-playing hero video

## Running the App
```bash
npm run dev
```
The app runs on port 5000.

## Notes
- The email sign-up currently shows a success message after submission (client-side only)
- To connect to a real mailing list service, integrate with Mailchimp, ConvertKit, or similar
- Design uses Final Cut Pro-inspired dark theme with pure black background
