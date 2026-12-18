# HEX Color Picker: brand and design notes

## Concept
"The page is the swatch." The whole first screen takes on the current color, and the HEX code is set huge
in Bricolage Grotesque (condensed width axis), with ink switching to black or white by WCAG contrast.
Everything else stays quiet: white sheet, one tool tray, continuous color bands instead of card grids.

## Tokens
| Name   | Value                         | Use                                   |
|--------|-------------------------------|---------------------------------------|
| Paper  | #FFFFFF                       | Sheet and tray background             |
| Text   | #15161A                       | Body text                             |
| Muted  | #5B5F6A                       | Hints, footer                         |
| Line   | rgba(21,22,26,.12)            | Hairlines, borders                    |
| Accent | the user's current color      | Stage, primary button, contrast text  |

Type: Bricolage Grotesque Variable (display + UI), JetBrains Mono Variable (color codes only).
Both are self-hosted via @fontsource, so no requests go to Google Fonts.

## Logo
Six triangles forming a hexagon (the six RGB/CMY hues = "hex"), with the red wedge pulled out as if picked.
Site icons (public/): logo.svg, favicon.svg, favicon.ico (16/32/48), apple-touch-icon.png (180), icon-192.png, icon-512.png, icon-maskable-512.png.
For directory submissions (design/exports/): logo-1024/512/256/240/128.png (transparent), logo-1024-white-bg.png, logo-1024-dark-bg.png.
Regenerate: cd design && node icons.cjs
Generator: design/logo.py (python3 design/logo.py > public/logo.svg).

## og:image
public/og.png (1200x630), mirrors the hero. Rendered from design/og.html with headless Chrome (font paths inside point to node_modules; adjust before re-rendering).

## Prompts for alternative logos (Midjourney / DALL-E / Ideogram)
1. Minimal flat vector app icon, a hexagon made of six triangular segments in red, amber, green, cyan, blue
   and magenta, one segment slightly pulled out from the shape like a picked swatch, thin gaps between
   segments, white background, centered, no text, crisp geometric, Dribbble style --ar 1:1
2. Logo mark for a color picker web tool, an eyedropper whose tip forms a small hexagon filled with a
   spectrum gradient, bold geometric flat vector, two-tone black and spectrum, white background, no text --ar 1:1
3. Wordmark "HEX" in a bold condensed grotesque typeface, the counter of the letter H filled with a hexagonal
   color wheel, flat vector, black on white, modern Swiss design, no extra text --ar 3:1
4. 3D glossy app icon, rounded square with soft white background, a faceted hexagonal gem made of six colored
   glass segments (RGB and CMY), soft studio lighting, subtle shadow, iOS icon style --ar 1:1
