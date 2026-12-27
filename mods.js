// ============================================================
//  YOUR SITE SETTINGS — change these to make the site yours
// ============================================================
window.SITE = {
  name: "LitBoiQua Mods and Apps",
  tagline: "I make mods and apps for games. Check them out and download them here.",
  // Big picture on the home page. To use your own render, save it in the images
  // folder and change the name here. A PNG with a see-through background looks best:
  // set heroCutout to true for that kind of picture.
  heroImage: "images/sc2-link-icon.jpg",
  heroCutout: false,
  heroMod: "sc2-link",                        // which mod the picture links to
  about: "Hey, I'm LitBoiQua. I make mods for all kinds of games, not just one. This is where I post them, so you can see what each mod does, download it and find out how to install it. Thanks for checking out my work, and have fun!",
  donate: "https://cash.app/$litboiqua",       // your Cash App link
  youtube: "https://www.youtube.com/@litboiqua", // Subscribe buttons open this (leave empty to hide them)
  youtubeChannelId: "UCMq63t6LmMSFpN4_1VayxNQ", // shows your live subscriber count (leave empty to hide it)
  contact: "",                                // e.g. "you@example.com" or a Discord tag
  socials: [
    { label: "YouTube", url: "https://www.youtube.com/@litboiqua" },            // leave url empty to hide a link
    { label: "Discord", url: "" },
    { label: "X / Twitter", url: "" },
    { label: "GameBanana", url: "" }
  ]
};

// ============================================================
//  YOUR MODS - newest first.
// ============================================================
window.MODS = [
  {
    id: "voice-converter",
    kind: "app",
    title: "LitBoiQua Voice Converter",
    game: "Ocarina of Time, Majora's Mask and Twilight Princess",
    platform: "Windows app",
    region: "Windows 10 or 11 (64-bit)",
    version: "1.1",
    updated: "2026-12-26",
    status: "Released",
    hue: 215,
    banner: "images/voice-converter-banner.jpg",
    thumb: "images/voice-converter-card.jpg",
    summary: "Replaces Link's voice with your own in Ocarina of Time, Majora's Mask and Twilight Princess.",
    description: "Replaces Link's voice with your own in The Legend of Zelda: Ocarina of Time, Majora's Mask and Twilight Princess. Play Link's clip, then record your own line or drop a sound file on it. You don't have to replace them all. Clips you skip stay the way they were. When you're done, press Make O2R (Ocarina and Majora) or Make DUSK (Twilight Princess).",
    download: { url: "https://github.com/LitBoiQua/litboiqua.github.io/releases/download/voice-converter-v1.1/LitBoiQua-Voice-Converter-v1.1.zip", label: "Download v1.1 (.zip)", size: "87 MB" },
    install: "voice",
    notes: [
      "Unzip the whole folder and keep the files together.",
      "You need your own copy of the game: Ship of Harkinian (Ocarina of Time), 2 Ship 2 Harkinian (Majora's Mask) or Dusklight (Twilight Princess).",
      "The app may ask for oot.o2r or mm.o2r from your game folder, so it can play Link's clips. For Twilight Princess, it needs the GameCube disc file you use with Dusklight.",
      "The app only reads these files. It never changes them.",
      "No games or game sounds are included.",
      "Windows may say it doesn't recognize the app the first time you open it, because it's new."
    ],
    bugs: [],
    screenshots: ["images/voice-converter-app.png"],
    video: "",
    changelog: [{ version: "1.1", date: "2026-12-26", items: ["Added Twilight Princess."] }],
    credits: [
      { name: "LitBoiQua", role: "Made this app" },
      { name: "FFmpeg", role: "Free program that reads the sound files (GPL license)", url: "https://ffmpeg.org" }
    ]
  },
  {
    id: "music-converter",
    kind: "app",
    title: "LitBoiQua Music Converter",
    game: "Ocarina of Time, Majora's Mask and Twilight Princess",
    platform: "Windows app",
    region: "Windows 10 or 11 (64-bit)",
    version: "2.0",
    updated: "2026-12-26",
    status: "Released",
    hue: 160,
    banner: "images/music-converter-banner.jpg",
    thumb: "images/music-converter-card.jpg",
    summary: "Puts your own music in Ocarina of Time, Majora's Mask and Twilight Princess.",
    description: "Puts your own music in The Legend of Zelda: Ocarina of Time, Majora's Mask and Twilight Princess. For Ocarina and Majora, drop your music in and press Make O2R. The same file works in both games. For Twilight Princess, play a song from the game, press Replace with your music, and save it as a .dusk file. It reads MP3, WAV, OGG, FLAC, M4A and even videos. The sample rate and volume are set for you.",
    download: { url: "https://github.com/LitBoiQua/litboiqua.github.io/releases/download/music-converter-v2.0/LitBoiQua-Music-Converter-v2.0.zip", label: "Download v2.0 (.zip)", size: "87 MB" },
    install: "converter",
    notes: [
      "Unzip the whole folder and keep the files together.",
      "Your games need to be Ship of Harkinian (Ocarina of Time), 2 Ship 2 Harkinian (Majora's Mask) or Dusklight for Windows (Twilight Princess).",
      "For Twilight Princess, the app looks for the GameCube disc file you use in Dusklight. If it can't find it, it asks you.",
      "No games or music are included.",
      "Windows may say it doesn't recognize the app the first time you open it, because it's new."
    ],
    bugs: [],
    screenshots: ["images/music-converter-tp.png", "images/music-converter-app.png"],
    video: "",
    changelog: [{ version: "2.0", date: "2026-12-26", items: ["Twilight Princess tab has been added. You can now add custom music to Twilight Princess."] }],
    credits: [
      { name: "LitBoiQua", role: "Made this app" },
      { name: "FFmpeg", role: "Free program that reads the music files (GPL license)", url: "https://ffmpeg.org" }
    ]
  },
  {
    id: "sc2-link",
    title: "Soul Calibur 2 Link",
    game: "Twilight Princess",
    platform: "PC (Dusklight)",
    region: "Twilight Princess Dusklight",
    version: "0.15.3",
    updated: "2026-12-27",
    status: "Released",
    hue: 140,
    banner: "images/sc2-link-banner.jpg",
    thumb: "images/sc2-link-icon.jpg",
    summary: "Play as Soul Calibur 2 Link in all of his tunics, with his own battle voice, new sword moves and an Ocarina of Time style HUD, map and music.",
    description: "Play as Soul Calibur 2 Link in all of his tunics, with his own battle voice, new sword moves, idle and horse riding animations, and moving hair, hat and tunic. He brings the Master Sword, Gilded Sword, Mirror Shield, Hookshot, Iron Boots, blue ocarina and Navi. Made by LitBoiQua.",
    download: { url: "https://github.com/LitBoiQua/litboiqua.github.io/releases/download/sc2-link-v0.15.3/SC2-Link-v0.15.3.zip", label: "Download v0.15.3 (.zip)", size: "577 MB" },
    install: "dusk",
    alt: { id: "sc2-link-android", label: "Get the Android beta" },
    notes: [
      "Made for Twilight Princess Dusklight on PC. On a phone or tablet, get the Android beta instead.",
      "Updating? Delete the old SC2 Link.dusk from your mods folder first. The new file is named SC2Link.dusk, so it won't replace the old one by itself.",
      "Works with Twilit Essentials.",
      "Keep Twilight HD HUD off.",
      "This is a big download (577 MB)."
    ],
    bugs: [],
    changes: [
      { title: "Soul Calibur 2 Link", text: "His own look in all of his tunics, with moving hair, hat and tunic." },
      { title: "New animations", text: "New sword moves, idle animations and horse riding animations." },
      { title: "Battle voice", text: "Link's Soul Calibur 2 battle voice." },
      { title: "Weapons and items", text: "Master Sword, Gilded Sword, Mirror Shield, Hookshot, Iron Boots, blue ocarina and Navi." },
      { title: "Ocarina of Time style", text: "HUD, menus, map and music in the style of Ocarina of Time." },
      { title: "Golden wolf and hit sparks", text: "A golden wolf, and big hit sparks when you strike enemies." },
      { title: "Controls: menus", text: "Start opens items, D-pad down opens equipment, D-pad right opens the map and D-pad up shows the controls." },
      { title: "Controls: extras", text: "D-pad left calls Navi, LB calls Midna and Select opens photo mode." }
    ],
    screenshots: [],
    video: "https://youtu.be/ls8XHWWlx6Q",
    changelog: [
      { version: "0.15.3", date: "2026-12-27", items: ["Fixed crashing cutscenes and more."] },
      { version: "0.15.2", date: "2026-12-23", items: ["Fixed a lot of bugs."] },
      { version: "0.15.1", date: "2026-12-23", items: ["Bug fixes."] }
    ],
    credits: [
      { name: "LitBoiQua", role: "Made everything in this mod" }
    ]
  },
  {
    id: "sc2-link-android",
    title: "Soul Calibur 2 Link (Android Beta)",
    game: "Twilight Princess",
    platform: "Android (Dusklight)",
    region: "Twilight Princess Dusklight",
    version: "0.15.0",
    updated: "2026-12-22",
    status: "Beta",
    hue: 140,
    banner: "images/sc2-link-banner.jpg",
    thumb: "images/sc2-link-icon.jpg",
    summary: "The Android beta. Play as Soul Calibur 2 Link in all of his tunics, with his own battle voice and new animations.",
    description: "The Android beta of Soul Calibur 2 Link. Play as him in all of his tunics, with his own battle voice and new sword, idle and horse riding animations. He brings the Master Sword, Gilded Sword, Mirror Shield, Hookshot, Iron Boots and blue ocarina, with matching item icons. Made by LitBoiQua.",
    download: { url: "https://github.com/LitBoiQua/litboiqua.github.io/releases/download/sc2-link-android-v0.15.0/SC2-Link-Android-v0.15.0.zip", label: "Download Android beta (.zip)", size: "129 MB" },
    install: "android",
    alt: { id: "sc2-link", label: "Get the PC version" },
    notes: [
      "This is a beta, so you may run into bugs.",
      "For Twilight Princess Dusklight on Android only.",
      "Uses the normal game HUD and menus. The Ocarina of Time style HUD is only in the PC version."
    ],
    bugs: [],
    changes: [
      { title: "Soul Calibur 2 Link", text: "His own look in all of his tunics." },
      { title: "New animations", text: "New sword, idle and horse riding animations." },
      { title: "Battle voice", text: "Link's Soul Calibur 2 battle voice." },
      { title: "Weapons and items", text: "Master Sword, Gilded Sword, Mirror Shield, Hookshot, Iron Boots and blue ocarina, with matching item icons." }
    ],
    screenshots: [],
    video: "",
    changelog: [],
    credits: [
      { name: "LitBoiQua", role: "Made everything in this mod" }
    ]
  }
];
