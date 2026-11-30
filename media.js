/* ============================================================
   AeCIP — videos and updates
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
    }
  ],

  updates: [
    {
      date: "2026-12-01",
      type: "Event",
      title: "AeCIP launches at IISc",
      text: "The E-Waste Circular Impact Projects launch at the SERC Conference Hall, Indian Institute of Science — hosted by Bengaluru Science and Technology Cluster with Climate KIC and EMPRI, Government of Karnataka, and funded by the IKEA Foundation.",
      photos: [],
      soon: "Photos from the launch will appear here"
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
      text: "Registered apartments are grouped into clusters for the first phased collection drives with SOGO Synergy. Dates will be shared with each cluster.",
      photos: [],
      soon: "Drive schedule coming soon",
      link: { href: "index.html#register", label: "Register your apartment" }
    }
  ]
};
