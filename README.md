Pixelstrip

Resize images and strip EXIF metadata — 100% in your browser. Nothing is uploaded to any server.

Features

Resize — quick presets (1920 / 1280 / 800 px) or custom width, with aspect ratio preserved
EXIF strip — reads and removes all metadata from JPEG files (GPS, camera model, date, lens info…)
Format conversion — export as JPEG, PNG or WebP
Quality control — adjustable compression slider
Size savings — live before/after file size comparison
100% client-side — your images never leave your browser


Privacy first
When you take a photo with your phone, it quietly embeds data like:

Your exact GPS location
Device make and model
Date and time
Lens and camera settings

Pixelstrip removes all of it before you share or publish your images.

Getting started
bash# Clone the repo
git clone https://github.com/your-username/pixelstrip.git
cd pixelstrip

# Install dependencies
npm install

# Run in development
npm run dev
Open http://localhost:3000 in your browser.

📁 Project structure
pixelstrip/
├── app/
│   ├── layout.tsx          # Root layout & metadata
│   └── page.tsx            # Main editor page
├── components/
│   ├── DropZone.tsx        # Drag & drop upload
│   ├── ResizePanel.tsx     # Resize controls
│   └── ExifPanel.tsx       # EXIF viewer & strip toggle
└── lib/
    ├── exif.ts             # EXIF read/strip logic (piexifjs)
    └── resize.ts           # Resize logic (browser-image-compression)

License
MIT © DigitalCertus