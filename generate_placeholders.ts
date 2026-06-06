import fs from "fs";
import path from "path";
import sharp from "sharp";

interface PlaceholderImage {
  filename: string;
  width: number;
  height: number;
  bgColor: string;
  labelText: string;
}

const imagesToGenerate: PlaceholderImage[] = [
  // Favicon and OG Image
  {
    filename: "favicon.jpg",
    width: 128,
    height: 128,
    bgColor: "#C9848D", // Dusty Rose
    labelText: "favicon"
  },
  {
    filename: "og-image.jpg",
    width: 1200,
    height: 630,
    bgColor: "#F9EEF0", // Blush Pink
    labelText: "og-image"
  },
  // 1. Logo
  {
    filename: "logo.jpg",
    width: 200,
    height: 200,
    bgColor: "#9B4F5A", // Deep Rose
    labelText: "logo.jpg"
  },
  // 2. Hero Images
  {
    filename: "hero-studio.jpg",
    width: 800,
    height: 1000,
    bgColor: "#C9848D", // Dusty Rose
    labelText: "hero-studio.jpg"
  },
  {
    filename: "hero-polaroid.jpg",
    width: 400,
    height: 400,
    bgColor: "#EDD9DC", // Blush
    labelText: "hero-polaroid.jpg"
  },
  // 3. Meet Aicha Image
  {
    filename: "aicha-photo.jpg",
    width: 600,
    height: 800,
    bgColor: "#9B4F5A", // Deep Rose
    labelText: "aicha-photo.jpg"
  },
  // 4. Gallery Images (6 cards with customized heights and subtle pink gradations)
  {
    filename: "gallery-set-1.jpg",
    width: 600,
    height: 800,
    bgColor: "#C9848D",
    labelText: "gallery-set-1.jpg"
  },
  {
    filename: "gallery-set-2.jpg",
    width: 600,
    height: 900,
    bgColor: "#9B4F5A",
    labelText: "gallery-set-2.jpg"
  },
  {
    filename: "gallery-set-3.jpg",
    width: 600,
    height: 750,
    bgColor: "#EDD9DC",
    labelText: "gallery-set-3.jpg"
  },
  {
    filename: "gallery-set-4.jpg",
    width: 600,
    height: 900,
    bgColor: "#C9848D",
    labelText: "gallery-set-4.jpg"
  },
  {
    filename: "gallery-set-5.jpg",
    width: 600,
    height: 800,
    bgColor: "#9B4F5A",
    labelText: "gallery-set-5.jpg"
  },
  {
    filename: "gallery-set-6.jpg",
    width: 600,
    height: 850,
    bgColor: "#EDD9DC",
    labelText: "gallery-set-6.jpg"
  },
  // 5. Before/After Images (3 sets = 6 images total)
  // Set 1: Natural nails to full acrylic set
  {
    filename: "before-set-1.jpg",
    width: 800,
    height: 600,
    bgColor: "#B5A9AA", // Desaturated grayish-pink for Before status character
    labelText: "before-set-1.jpg"
  },
  {
    filename: "after-set-1.jpg",
    width: 800,
    height: 600,
    bgColor: "#9B4F5A", // Radiant deep pink for finished set
    labelText: "after-set-1.jpg"
  },
  // Set 2: Grown-out set to fresh rebalance
  {
    filename: "before-set-2.jpg",
    width: 800,
    height: 600,
    bgColor: "#C4B6B7",
    labelText: "before-set-2.jpg"
  },
  {
    filename: "after-set-2.jpg",
    width: 800,
    height: 600,
    bgColor: "#C9848D",
    labelText: "after-set-2.jpg"
  },
  // Set 3: Bare nails to BIAB Builder Gel
  {
    filename: "before-set-3.jpg",
    width: 800,
    height: 600,
    bgColor: "#D5CACA",
    labelText: "before-set-3.jpg"
  },
  {
    filename: "after-set-3.jpg",
    width: 800,
    height: 600,
    bgColor: "#EDD9DC",
    labelText: "after-set-3.jpg"
  }
];

async function generate() {
  const outputDir = path.resolve("public", "images");
  
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
    console.log(`Created directory: ${outputDir}`);
  }

  for (const img of imagesToGenerate) {
    // Generate text label. We wrap text at dots if needed, but keeping it simple as it is just a filename.
    const svgString = `
      <svg width="${img.width}" height="${img.height}" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="${img.bgColor}" />
        <g>
          <!-- Elegant background visual hints -->
          <circle cx="${img.width / 2}" cy="${img.height / 2}" r="${Math.min(img.width, img.height) * 0.45}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="4" stroke-dasharray="8 8" />
          <circle cx="${img.width / 2}" cy="${img.height / 2}" r="${Math.min(img.width, img.height) * 0.35}" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="2" />
          
          <!-- Decorative fleur / stars -->
          <text x="${img.width / 2}" y="${img.height / 2 - 40}" font-family="system-ui, -apple-system, sans-serif" font-size="28" fill="rgba(255,255,255,0.7)" text-anchor="middle">✦ 💅 ✦</text>

          <!-- Label text printed in bold white text in the center -->
          <text x="${img.width / 2}" y="${img.height / 2 + 10}" 
                font-family="system-ui, -apple-system, 'SF Pro Display', Roboto, Helvetica, sans-serif" 
                font-weight="900" 
                font-size="24" 
                fill="#ffffff" 
                text-anchor="middle"
                style="letter-spacing: 0.5px;">
            ${img.labelText}
          </text>
          
          <!-- Dimensions badge -->
          <rect x="${img.width / 2 - 60}" y="${img.height / 2 + 40}" width="120" height="24" rx="12" fill="rgba(0,0,0,0.2)" />
          <text x="${img.width / 2}" y="${img.height / 2 + 56}" 
                font-family="system-ui, -apple-system, sans-serif" 
                font-size="11" 
                font-weight="bold" 
                fill="rgba(255,255,255,0.85)" 
                text-anchor="middle">
            ${img.width} × ${img.height}
          </text>
        </g>
      </svg>
    `;

    const outputPath = path.join(outputDir, img.filename);
    
    await sharp(Buffer.from(svgString))
      .jpeg({ quality: 95 })
      .toFile(outputPath);
      
    console.log(`Generated: ${img.filename} (${img.width}x${img.height})`);
  }
  
  console.log("All ${imagesToGenerate.length} placeholder images have been generated successfully!");
}

generate().catch(err => {
  console.error("Image generation failed:", err);
  process.exit(1);
});
