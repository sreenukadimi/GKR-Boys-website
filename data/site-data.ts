// ============================================================
// EDIT EVERYTHING HERE. This is the only file you need to touch
// to change text, names, phone numbers, and image paths.
// The images themselves go in /public/images/... (see README.md).
// ============================================================

export const siteInfo = {
  groupName: "GKR Padmashali Boys",
  villageName: "Gollakandukuru",
  mandal: "Nellore Rural",
  state: "Andhra Pradesh",
  pincode: "524309",
  tagline:
    "A youth group from GKR village celebrating Ganesh Chaturthi every year with idols, immersion, lucky draws, and community memories.",
  instagram: "https://www.instagram.com/gkr_padmashali_boys?igsi=MXEyNGp0MWkzdmd4cA==", // change to your real handle
  email: "sreenukadimi9@gmail.com",
  phones: ["+91 9505237949", "+91 7997645228", "+91 9505786742"],
  mapsLink: "https://maps.app.goo.gl/QH4gnYNU6hfrRAsj7?g_st=iw", // paste your Google Maps share link here
  nextFestivalDate: "2027-09-04T00:00:00", // used by the countdown timer, format: YYYY-MM-DDTHH:MM:SS
  upiId: "yourvpa@ybl", // your real UPI ID
};

// ------------------------------------------------------------
// IDOL GALLERY — one card per year.
// image: path inside /public, e.g. "/images/idols/2026.jpg"
// galleryLink: Google Photos (or any) album link, leave "" to hide the button
// ------------------------------------------------------------
export const idols = [
  {
    year: "2027",
    date: "04 Sep 2027",
    status: "soon", // "Soon" or "Album"
    sponsoredBy: "..?",
    image: "/images/idols/2027.jpg",
    galleryLink: "",
  },
  {
    year: "2026",
    date: "14 Sep 2026",
    status: "Album", // "Soon" or "Album"
    sponsoredBy: "Ch.Hari",
    image: "/images/idols/2026.jpg",
    galleryLink: "https://photos.app.goo.gl/yTouBp1TpeCbVRk5A",
  },
  {
    year: "2025",
    date: "27 Aug 2025",
    status: "Album",
    sponsoredBy: "Manzan",
    image: "/images/idols/2025.jpeg",
    galleryLink: "https://photos.app.goo.gl/4fUMKiBxeZfroZCPA",
  },
  {
    year: "2024",
    date: "7 Sep 2024",
    status: "Album",
    sponsoredBy: "G.Ramkrishna",
    image: "/images/idols/2024.jpg",
    galleryLink: "https://photos.app.goo.gl/48qxJSLsUxPfSHvPA",
  },
   {
    year: "2023",
    date: "19 sep 2023",
    status: "Album",
    sponsoredBy: "Ch.Madhu",
    image: "/images/idols/2023.jpeg",
    galleryLink: "https://photos.app.goo.gl/LpyoVyQWC2QPiGrk9",
  },
];

// ------------------------------------------------------------
// NIMARJANAM (immersion) GALLERY — one card per year.
// ------------------------------------------------------------
export const immersions = [
  {
    year: "2026",
    label: "Immersion album",
    image: "/images/idols/2026.jpg",
    galleryLink: "https://photos.app.goo.gl/yTouBp1TpeCbVRk5A",
  },
  {
    year: "2025",
    label: "Immersion album",
    image: "/images/idols/2025.jpeg",
    galleryLink: "https://photos.app.goo.gl/4fUMKiBxeZfroZCPA",
  },
  {
    year: "2024",
    label: "Immersion album",
    image: "/images/idols/2024.jpg",
    galleryLink: "https://photos.app.goo.gl/48qxJSLsUxPfSHvPA",
  },
  {
    year: "2023",
    label: "Immersion album",
    image: "/images/idols/2023.jpeg",
    galleryLink: "https://photos.app.goo.gl/LpyoVyQWC2QPiGrk9",
  },

];

// ------------------------------------------------------------
// GANG / GROUP PHOTOS — shown in the "Together" strip.
// ------------------------------------------------------------
export const gangPhotos = [
  "/images/gang/gang1.jpg",
  "/images/gang/gang2.jpg",
  "/images/gang/gang3.jpg",
  "/images/gang/gang4.jpeg",
];

// ------------------------------------------------------------
// MEMBERS — add/remove as many as you want.
// photo: path in /public/images/members/, e.g. "/images/members/ravi.jpg"
// ------------------------------------------------------------
export const members = [
  { name: "K.Srinivasulu", role: "Founder", photo: "/images/members/Srinu.jpeg" },
  { name: "Ch.Madhu", role: "co-Founder", photo: "/images/members/madhu.jpeg" },
  { name: "K.Srinu", role: "Developer", photo: "/images/members/Sreenu.jpeg" },
  { name: "Ch.Rakesh", role: "Team Head", photo: "/images/members/Rakesh.jpeg" },
  { name: "ch.Srinadh", role: "Member", photo: "/images/members/srinadh.jpeg" },
  { name: "Ch.Harish", role: "Member", photo: "/images/members/harish.jpeg" },
  { name: "G.Ramakrishna", role: "Member", photo: "/images/members/ramki.jpeg" },
  { name: "ch.Srinadh", role: "Member", photo: "/images/members/siva.jpeg" },
  { name: "T.Srinivasulu", role: "Member", photo: "/images/members/Srinivasulu.jpeg" },
  { name: "G.Paven teja", role: "Member", photo: "/images/members/paven.jpeg" },
  { name: "K.Bharagav", role: "DJ Head", photo: "/images/members/bharagav.jpeg" },
  { name: "P.Chennakrishna", role: "Member", photo: "/images/members/Chennakrishna.jpeg" },
  { name: "T.Chandu", role: "Member", photo: "/images/members/chandu.jpeg" },
  { name: "T.Domodar", role: "Member", photo: "/images/members/domodar.jpg" },
  { name: "Seshaiah", role: "Member", photo: "/images/members/seshanna.jpg" },
];

// ------------------------------------------------------------
// DONATION CAUSES — small tags shown under the donate card.
// ------------------------------------------------------------
export const donationCauses = [
  "Ganesh Idol",
  "Pandal",
  "Decorations",
  "Sound System",
  "Prasadam",
  "play&Gifts",
];
