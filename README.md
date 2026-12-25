# OZOOS Cleaning Services website

A single-page responsive website for OZOOS, a cleaning business in Kampala, Uganda. It is built with plain HTML, CSS and JavaScript, with no framework, AI API or build step. The only external file is the Manrope font from Google Fonts (a system font is used if it can't load).

## Before you publish
1. In `script.js`, set `WHATSAPP_NUMBER`: 256 followed by your number without the first 0 (07XX XXX XXX becomes 2567XXXXXXXX). The WhatsApp and Call buttons will not work until you do this.
2. In `script.js`, set `BUSINESS_EMAIL`. Email options stay hidden while it ends in `@example.com`.
3. Replace the slideshow photos with your own before-and-after pictures, then delete the line "Sample photos until our own are added." in `index.html`.
4. Check that the page matches how you work, for example "Price agreed first".

## Run locally
Open `index.html` in your browser, or run `python -m http.server 8000` in this folder and visit http://localhost:8000.

## Edit
- `index.html`: business name, page text, service cards, booking steps and footer.
- `styles.css`: colours (start with `:root`), layout, responsive rules and animations.
- `script.js`: contact details, mobile menu, slideshow and quote form.

## Images (`assets/images`)
| File | Where it appears |
|---|---|
| `hero-bucket.webp` | Top of the page |
| `vacuum.webp` | Beside the services heading |
| `mop.webp` | Contact section |
| `slide-1-living-room.webp` | Slideshow and Home cleaning card |
| `slide-2-bathroom.webp` | Slideshow |
| `slide-3-empty-room.webp` | Slideshow and Office cleaning card |
| `slide-4-kitchen.webp` | Slideshow and Deep cleaning card |
| `slide-5-windowsill.webp` | Slideshow |

To swap an image, save yours as WebP under the same name, or change the `src` in `index.html`. The bucket, vacuum and mop need transparent backgrounds. Landscape photos about 1600 px wide look sharpest in the slideshow.

## Quote form
"Send on WhatsApp" opens WhatsApp with the customer's details filled in, and the customer presses send. "Send by email instead" does the same in their email app. Nothing is sent to or stored on a server.

## Publish
Upload everything inside this folder, keeping the `assets` folder, to the root of a GitHub Pages repository or any static hosting service.
