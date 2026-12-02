/* ============================================================
   Apartment e-Waste Circularity — videos and updates
   This one file feeds the Home page, Videos page and Updates page.

   ADD A VIDEO: copy one block in `videos`, put the .mp4 files in
   media/videos/, and fill in the paths. Newest video goes FIRST.

   ADD AN UPDATE: copy one block in `updates`, put photos in
   media/updates/ (JPG, about 1600px wide), list them in `photos`.
   Order doesn't matter — the page sorts by date, newest first.
   Leave `photos: []` to show a "photos coming soon" frame instead.
   ============================================================ */

window.AECIP = {

  videos: [
    {
      id: "ewaste-awareness",
      title: "Don't throw it. Don't burn it. Give it back.",
      text: "Every phone we upgrade and every charger we forget has to go somewhere. Less than 1 in 4 is recycled safely — the rest is burned or broken apart by hand, and the lead, mercury and cadmium end up in our water and food. This is not a distant problem. It's in our drawers, in our homes, in our city.",
      duration: "1:27",
      date: "2026-12-01",
      poster: "media/videos/ewaste-awareness-poster.jpg",
      sources: {
        en: { label: "English", hd: "media/videos/aecip-ewaste-en-1080p.mp4", sd: "media/videos/aecip-ewaste-en-720p.mp4" },
        kn: { label: "ಕನ್ನಡ",   hd: "media/videos/aecip-ewaste-kn-1080p.mp4", sd: "media/videos/aecip-ewaste-kn-720p.mp4" }
      }
    },
    {
      id: "ewaste-champions",
      title: "Small hands. Big change. Be an E-Waste Champion.",
      text: "For school and college students: lead the BAF e-waste drive in your apartment — spread the word, collect old gadgets and track every kilo saved. Take the story back to your school, and every champion gets a certificate.",
      duration: "1:08–1:19",
      date: "2026-12-01",
      poster: "media/videos/champions-poster.jpg",
      sources: {
        en: { label: "English", hd: "media/videos/aecip-champions-en-1080p.mp4", sd: "media/videos/aecip-champions-en-720p.mp4" },
        kn: { label: "ಕನ್ನಡ",   hd: "media/videos/aecip-champions-kn-1080p.mp4", sd: "media/videos/aecip-champions-kn-720p.mp4" }
      }
    }
  ],

  updates: [
    {
      date: "2026-12-01",
      type: "Event",
      title: "AeCIP launched at IISc",
      text: "The E-Waste Circular Impact Projects were launched on 1 December 2026 at the SERC Conference Hall, Indian Institute of Science — hosted by Bengaluru Science and Technology Cluster with Climate KIC and EMPRI, Government of Karnataka, and funded by the IKEA Foundation.",
      photos: [
        "media/updates/launch-2026-12-01-01.jpg",
        "media/updates/launch-2026-12-01-02.jpg",
        "media/updates/launch-2026-12-01-03.jpg",
        "media/updates/launch-2026-12-01-04.jpg",
        "media/updates/launch-2026-12-01-05.jpg",
        "media/updates/launch-2026-12-01-06.jpg"
      ]
    },
    {
      date: "2026-12-01",
      type: "Students",
      title: "Calling students: become an E-Waste Champion",
      text: "School and college students can lead the e-waste drive in their apartment, track every kilo collected, and earn a certificate. Watch the film in English or Kannada.",
      photos: ["media/videos/champions-poster.jpg"],
      link: { href: "videos.html?v=ewaste-champions", label: "Watch the film" }
    },
    {
      date: "2026-12-01",
      type: "Awareness",
      title: "E-waste awareness film released",
      text: "A 90-second film on why old electronics need the right exit — in English and Kannada. Share it in your apartment group.",
      photos: ["media/videos/ewaste-awareness-poster.jpg"],
      link: { href: "videos.html", label: "Watch the film" }
    },
    {
      date: "2026-12-15",
      upcoming: true,
      type: "Collection drive",
      title: "First apartment collection drives",
      text: "Registered apartments are grouped into clusters for the first phased collection drives. Dates will be shared with each cluster.",
      photos: [],
      soon: "Drive schedule coming soon",
      link: { href: "register.html", label: "Sign up your apartment" }
    }
  ]
};
