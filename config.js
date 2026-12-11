// Leave empty when the website and API are served from the same domain.
// For GitHub Pages or external hosting, set apiBaseUrl to your backend origin.
window.JZE_SITE_CONFIG = Object.freeze({
  apiBaseUrl: "",
  // =========================================================================
  // EASY THUMBNAIL MANAGER (Add, Replace, or Reorder Artwork Below)
  // =========================================================================
  // Paste ANY cloud image URL (Filegarden, Kappa / kappalol, Imgur, etc.) or local path:
  //   Examples:
  //     "https://file.garden/your-bucket/thumb-new.jpg",
  //     "https://kappalol.com/YourImageId.png",
  //     "https://kappa.lol/YourImageId.jpg",
  //     "thumbnails/thumb1.jpg",
  // You can add as many thumbnails as you want or remove entries at any time.
  workImages: [
    "thumbnails/thumb2.jpg",
    "thumbnails/thumb3.jpg",
    "thumbnails/thumb1.jpg",
    "thumbnails/thumb4.jpg",
    "thumbnails/thumb5.jpg",
    "thumbnails/thumb6.jpg",
    "thumbnails/thumb7.jpg",
    "thumbnails/thumb8.jpg",
    "thumbnails/thumb9.jpg",
    "thumbnails/thumb10.jpg",
    "thumbnails/thumb11.jpg",
    "thumbnails/thumb12.jpg",
  ],

  // =========================================================================
  // VIDEO EDITS MANAGER (YouTube Long-Form, Shorts, Reels, TikTok & Direct MP4)
  // =========================================================================
  // Paste ANY video link (YouTube, youtube.com/shorts/..., TikTok, Instagram Reels/Posts,
  // Vimeo, Streamable, or direct .mp4/.webm/.mov link). Each video card & player adapts
  // automatically to the video's original uploaded aspect ratio / resolution.
  // Supported categories: "long-form", "short-form", "montage", "motion", "advertising"
  editVideos: [
    {
      id: "edit-1zqth0lnwkg",
      url: "https://youtu.be/1zQTh0lnWKg",
      title: "The H0nri 3k Pack",
      creator: "H0nri",
      category: "montage",
      platform: "YouTube",
      aspectRatio: "16:9",
      caption: "The H0nri 3k Pack — Minecraft pack release & montage edit.",
    },
    {
      id: "edit-g-faghmmcfm",
      url: "https://youtu.be/G-FagHMMcfM",
      title: "H0nri 2k Pack Release.",
      creator: "H0nri",
      category: "montage",
      platform: "YouTube",
      aspectRatio: "16:9",
      caption: "H0nri 2k Pack Release — Minecraft pack release & montage edit.",
    },
    {
      id: "edit-b0pv3vhc4ga",
      url: "https://youtu.be/B0pv3vhc4GA",
      title: "Hive MACHO Pack Folder",
      creator: "jze",
      category: "long-form",
      platform: "YouTube",
      aspectRatio: "16:9",
      caption: "Hive MACHO Pack Folder — YouTube showcase edit.",
    },
    {
      id: "edit-z5geimqfssg",
      url: "https://youtu.be/z5geIMQfSsg",
      title: "Hive FINEST Pack Folder",
      creator: "jze",
      category: "motion",
      platform: "YouTube",
      aspectRatio: "16:9",
      caption: "Hive FINEST Pack Folder — YouTube showcase & motion edit.",
    },
    {
      id: "edit-du0ltq63480",
      url: "https://youtu.be/Du0LtQ63480",
      title: "MT3",
      creator: "timeski",
      category: "montage",
      platform: "YouTube",
      aspectRatio: "16:9",
      caption: "MT3 — Montage edit for timeski.",
    },
    {
      id: "edit-0fcnuwkituk",
      url: "https://youtu.be/0fcNuWkITuk",
      title: "Ultimate Jz",
      creator: "jze",
      category: "advertising",
      platform: "YouTube",
      aspectRatio: "16:9",
      caption: "Ultimate Jz — Featured pack release & channel trailer edit.",
    },
    {
      id: "edit-wvwupi3zo0k",
      url: "https://youtu.be/WVWUPI3Zo0k",
      title: "Hive A-TIER Pack Folder",
      creator: "jze",
      category: "long-form",
      platform: "YouTube",
      aspectRatio: "16:9",
      caption: "Hive A-TIER Pack Folder — YouTube showcase edit.",
    },
    {
      id: "edit-w5xpk_uyf5y",
      url: "https://youtu.be/w5xPk_uYf5Y",
      title: "Hive ABSOLUTELY NO CAP Pack Folder (10+)",
      creator: "jze",
      category: "advertising",
      platform: "YouTube",
      aspectRatio: "16:9",
      caption: "Hive ABSOLUTELY NO CAP Pack Folder (10+) — YouTube showcase edit.",
    },
  ],
});
