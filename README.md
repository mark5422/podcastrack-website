# PodcastRack Website

Static marketing, support, and privacy website for **PodcastRack: Player & Mixes** (`https://podcastrack.app`).

## Structure

- `index.html` — Landing page, interactive iPhone / iPhone Duo showcase, Support FAQs, and Privacy Policy
- `styles.css` — Light and dark mode styling (`prefers-color-scheme`)
- `script.js` — Device/screen switcher, iPhone Duo auto-detection, mobile nav, and dark-mode favicon sync
- `assets/` — App icons, official Apple App Store badge, official iPhone 17 Pro & iPhone Duo bezels, and app screenshots

## Local Preview

```sh
python3 -m http.server 8765
```

## Deploy

Deployed via Cloudflare Pages (`podcastrack-website`).
