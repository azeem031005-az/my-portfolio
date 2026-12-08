const MEDIA_URLS = {
  images: {
    "ssg.jpg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744039/ssg.jpg",
    "bts.jpg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744041/bts.jpg",
    "bts.jpeg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744041/bts.jpg",
    "vi.jpg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744046/vi.jpg",
    "vi.jpeg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744046/vi.jpg",
    "15.jpg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744058/15.jpg",
    "15.jpeg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744058/15.jpg",
    "13.jpg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744058/13.jpg",
    "ba.jpg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744060/ba.jpg",
    "duo.jpg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744063/duo.jpg",
    "duo.jpeg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744063/duo.jpg",
    "14.jpg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744065/14.jpg",
    "f.png": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744076/f.png",
    "16.jpg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744107/16.jpg",
    "16.jpeg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744107/16.jpg",
    "12.jpg.jpg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796746102/12.jpg.jpg",
    "12.jpeg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796746102/12.jpg.jpg",
    "koo.jpg.jpg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796746112/koo.jpg.jpg",
    "koo.jpg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796746112/koo.jpg.jpg",
    "sir.jpg": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744145/sir.jpg",
    "sir.JPG": "https://res.cloudinary.com/xhkunyli/image/upload/v1796744145/sir.jpg",
  },
  videos: {
    "chennaisilks.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796744410/chennaisilks.mp4",
    "ammanimess.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796744499/ammanimess.mp4",
    "kovai.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796744553/kovai.mp4",
    "daff.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796744684/daff.mp4",
    "ware.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796744782/ware.mp4",
    "sunnydiamonds.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796744897/sunnydiamonds.mp4",
    "sakthif.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796744920/sakthif.mp4",
    "karishma.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796745021/karishma.mp4",
    "aaruyire.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796745027/aaruyire.mp4",
    "karuppu.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796745046/karuppu.mp4",
    "viv.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796745067/viv.mp4",
    "aishu.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796745085/aishu.mp4",
    "babayf.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796745125/babayf.mp4",
    "oswaldf.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796745176/oswaldf.mp4",
    "sreekumaran.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796745186/sreekumaran.mp4",
    "trisha.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796745277/trisha.mp4",
    "koodai.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796745483/koodai.mp4",
    "bookf.mp4": "https://res.cloudinary.com/xhkunyli/video/upload/v1796745893/bookf.mp4",
  }
};

// Use Cloudinary URLs for uploaded media; keep a local fallback for future assets.
const media = (folder, filename) =>
  MEDIA_URLS[folder]?.[filename] || `assets/${folder}/${filename}`;

/* =========================================================
   CONTENT FILE: edit this file to make the site yours.
   You never need to touch index.html or main.js for normal updates.

   Media paths use files in assets/images and assets/videos.
   Keep looping clips short (5–15 s), 720p, H.264 MP4.

   For YouTube films (including the showreel), use youtube: "VIDEO_ID"
   instead of video: "...". The showreel autoplays muted; carousel films
   start when their preview is clicked.
   ========================================================= */

window.SITE = {
  name: "Azeemullah Sharieff",
  brand: "Azeem",                       // logo text in the top-left
  email: "itsmeazeem03@gmail.com",                  // form messages are emailed HERE (see README step 5)
  phone: "+91 88254 17086",
  instagram: "https://instagram.com/azzeeemmmm",
  instagramHandle: "@azzeeemmmm",
  formEndpoint: "",                           // optional: FormSubmit's random code that hides your email (README step 5)
  formspreeId: "",                            // optional: only if you prefer Formspree (see README)

  /* Hero: ONE tall, full-body black & white photo works best (portrait, ~1200×2400).
     The page pans down it from head to feet as you scroll. */
  hero: {
    image: media("images", "f.png"),
    caption: "Stories in light & motion",
    label: "About",
    headline: "Azeemullah Sharieff, Cinematographer.",
    bio: "I shoot, cut and grade films for people and brands. Three years behind the camera taught me one thing: the best frames are felt before they are seen. I like quiet moments, honest colour and edits that breathe. Bring me an idea, and let's turn it into something people replay."
  },

  showreel: {
    title: "Documentary",
    subtitle: "A documentary done by our team.",
    youtube: "4nMabbPyHe8"
  },

  ring: {
    id: "weddings",
    title: "Frames, that i love",
    subtitle: "A ring of stills from recent shoots.",
    before: "poetry",
    speed: 14,
    cardWidth: 440,
    aspectRatio: 1,
    items: [
      { src: media("images", "duo.jpeg"), title: "Yugam 2026", subtitle: "Concert portrait" },
      { src: media("images", "koo.jpg"), title: "Artisan", subtitle: "Hands of Tradition" },
      { src: media("images", "13.jpg"), title: "Street Style", subtitle: "Street Fashion" },
      { src: media("images", "14.jpg"), title: "Traditional", subtitle: "Ethereal Glow" },
      { src: media("images", "15.jpeg"), title: "Chai", subtitle: "Chai Stories" },
      { src: media("images", "16.jpeg"), title: "Motocross", subtitle: "Dust trails" },
      { src: media("images", "12.jpeg"), title: "Artisan portrait", subtitle: "Stories Etched in Time" }
    ]
  },

  sections: [
    {
      id: "portraits",
      theme: "dark",
      title: "Portrait Stories",
      type: "reels",
      items: [
        { name: "Sakthi Deshna", video: media("videos", "sakthif.mp4") },
        { name: "Dafny Marieta", video: media("videos", "daff.mp4") },
        { name: "Pragathi", video: media("videos", "aaruyire.mp4") },
        { name: "Aishwarya", video: media("videos", "aishu.mp4") },
        { name: "Karishma", video: media("videos", "karishma.mp4") },
        { name: "Trisha", video: media("videos", "trisha.mp4") }

      ]
    },
    {
      id: "poetry",
      theme: "dark",
      orbs: true,
      title: "Poetry in Motion",
      type: "reels",
      items: [
        { name: "Koodai neydhal", caption: "A line of poetry", video: media("videos", "koodai.mp4") },
        { name: "Puthagam", caption: "A line of poetry", video: media("videos", "bookf.mp4") },
       ]
    },
    {
      id: "services",
      theme: "light",
      title: "What I do",
      type: "services",
      items: [
        { name: "Cinematography", note: "Shoots, start to finish" },
        { name: "Video Editing", note: "Pace, rhythm, story" },
        { name: "Colour Grading", note: "Log to look" },
        { name: "Brand Films", note: "Launches & campaigns" },
        { name: "Instagram Reels", note: "Made for the scroll" },
        { name: "Event Films", note: "Events & occasions" }
      ]
    },
    {
      id: "branding",
      theme: "dark",
      title: "For Brands",
      subtitle: "Films that show what a brand stands for.",
      type: "reels",
      items: [
        { name: "The Chennai Silks", caption: "Launch film", video: media("videos", "chennaisilks.mp4") },
        { name: "Sree Kumaran Thangamaligai", caption: "Store tour", video: media("videos", "sreekumaran.mp4") },
        { name: "Ammani Mess", caption: "Product reel", video: media("videos", "ammanimess.mp4") },
        { name: "Warehouse", caption: "Product reel", video: media("videos", "ware.mp4")},
        { name: "Oswald Ice Creams", caption: "Product reel", video: media("videos", "oswaldf.mp4")},
        { name: "Kovai Pattu", caption: "Product reel", video: media("videos", "kovai.mp4") },
        { name: "Sunny diamonds", caption: "Product reel", video: media("videos", "sunnydiamonds.mp4") },
        { name: "Vivace Pizzeria", caption: "Product reel", video: media("videos", "karuppu.mp4") },
        { name: "N littles", caption: "Product reel", video: media("videos", "babayf.mp4")}
      ]
    }
  ],

  /* Outro: another tall B&W photo that pans, then reveals the contact section */
  outro: {
    image: media("images", "bts.jpeg"),
    line: "Let's make something worth watching."
  }
};
