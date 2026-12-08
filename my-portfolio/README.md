# My Portfolio: setup guide

## What's in the folder
```
my-portfolio/
├── index.html        page structure (rarely edited)
├── css/style.css     colours, fonts, spacing
├── js/content.js     ← YOUR TEXT, VIDEOS & LINKS: edit this one
├── js/main.js        animations & behaviour (no need to edit)
└── assets/
    ├── images/       your photos
    └── videos/       your clips
```

## 1. Open it on your computer
1. Install **VS Code** (free): code.visualstudio.com
2. In VS Code: File → Open Folder → choose `my-portfolio`
3. Install the **Live Server** extension (Extensions tab, search "Live Server")
4. Right-click `index.html` → **Open with Live Server**. The site opens in your browser
   and refreshes every time you save.

(Opening `index.html` by double-click also mostly works, but Live Server is more reliable for videos.)

## 2. Prepare your media
**Photos** (hero and outro): use **tall, full-body shots** (head to feet), about 1200×2400 px, under 500 KB.
The page pans down the photo as you scroll, so leave some space above the head and below the feet.
They're turned black-and-white automatically.

**Looping reels** (portrait, poetry, fitness and branding grids):
- 9:16 vertical, **5–15 seconds**, the best moment of each reel
- Export from Premiere/Resolve: H.264 MP4, 720×1280, no audio needed (or keep audio for the "click for sound" feature)
- Aim for **under 3–5 MB each**. HandBrake (free) makes this easy: preset "Fast 720p30", RF 26–28.

**Long films** (full wedding film, music video): upload to YouTube (Unlisted is fine) and use `youtube: "VIDEO_ID"` in content.js.

Put files in `assets/images/` and `assets/videos/`.

## 3. Make it yours: edit `js/content.js`
- Change `name`, `brand`, `email`, `instagram`
- Replace the hero headline and bio
- In each section, change `name`, `caption` and `video` paths
- Add more cards by copying a `{ ... },` line
- Remove a whole section by deleting its `{ ... }` block in `sections`
- Reorder sections by moving the blocks

Save the file, and Live Server updates the page.

## 4. Change the look: `css/style.css`
At the top, under `:root`:
- `--gold`: bio text colour before it lights up
- `--accent`: button colour
- `--display` / `--body`: fonts (from Google Fonts; change the `<link>` in index.html too)

## Animations: what they are and where to tweak them
| Animation | Where |
|---|---|
| Photo pans head → feet while scrolling | `.pan-spacer` height in style.css (bigger = slower pan) |
| White "about" panel slides up over the photo | `.intro` in style.css |
| Bio words fill with colour as you scroll | `--accent` colour; `.reveal` |
| Showreel / wedding film grow to full size | `onScroll()` step 3 in main.js (`min` = starting size) |
| Cards wipe in top → bottom, middle column first | `.wipe` in style.css; delays in main.js |
| Columns drift at different speeds (parallax) | `speeds` in main.js step 4 (set to 0 to turn off) |
| Floating glow orbs | `orbs: true` on a section in content.js |
| Services blur out away from the centre | main.js step 6 |
| Coloured line expands before a grid | `lineIntro: true` in content.js |
| Outro photo slides away to uncover the contact | `.contact` (sticky) in style.css |
| Smooth "floaty" scrolling | Lenis in main.js: lower `lerp` = floatier (try 0.07–0.1) |
| How quickly each effect catches up | `ease` values in main.js (lower = smoother/slower) |
| Blurred circle cursor with "Drag" / "Sound" labels | `.cursor` in style.css |

All animations switch off automatically for visitors who turn on "reduce motion" on their device.

## 5. Get form messages in your email
Every time someone sends the contact form, you get an email with their
name, email, phone and message (and you can just hit Reply).

1. In `js/content.js`, set `email:` to the inbox you want messages in.
2. Put the site online (step 6). The form needs a real web address to work.
3. Open your live site and **send yourself a test message** from the form.
4. Check that inbox (and Spam). You'll get an email from **FormSubmit** asking you to
   **Activate** the form. Click it. This is a one-time step.
5. Send another test. It now arrives in your inbox. Done.

FormSubmit opens its submission confirmation in a new tab, avoiding browser CORS
restrictions. Check that tab for the result.

**Optional: hide your email from the page code.** After activating, FormSubmit
emails you a random code (like `a1b2c3d4e5...`). Paste it into `formEndpoint:` in content.js.

**Optional: Formspree instead** (has a dashboard of all messages):
sign up at formspree.io with your email, create a form, and paste its ID
(e.g. `xyzabcd`) into `formspreeId:`. That takes priority over FormSubmit.

The form also has a hidden spam trap, so most bots are ignored automatically.

## 6. Put it online (free)
**Easiest: Netlify Drop**
1. Go to app.netlify.com/drop
2. Drag the whole `my-portfolio` folder onto the page
3. You get a live link in seconds. Sign up to keep it and rename it.

**Better long-term: GitHub + Vercel**
1. Create a GitHub account and a new repository, then upload the folder's contents
2. Sign in to vercel.com with GitHub, then Add New Project and pick the repo, then Deploy
3. Every time you upload changes to GitHub, the site updates automatically

**Custom domain** (e.g. `yourname.in`, about ₹500–900/year from Hostinger, GoDaddy or Namecheap):
in Vercel or Netlify, go to Domains, add your domain, and copy the DNS records they show into your domain provider.

## Tips
- Total site size matters. 20 clips × 3 MB is fine; 20 clips × 40 MB is not.
- Videos only load when scrolled near, and pause when off-screen, so many clips are OK.
- Check on your phone before sharing. Most visitors will come from Instagram.


## Cloudinary media

Portfolio image and video delivery URLs are configured at the top of `js/content.js` in the `MEDIA_URLS` object. To replace an asset, update the matching filename entry there. Keep Cloudinary credentials/API secrets out of this static website; delivery URLs are public.
