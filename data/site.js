/**
 * SITE CONTENT
 * ─────────────────────────────────────────────────────────
 * This is the only file you should need to touch to update
 * what appears on the site. No admin panel, no database —
 * just edit the values below and redeploy.
 *
 * Adding a new project later: copy one of the objects in the
 * `projects` array, give it a unique `id`, and fill in the
 * fields. It will appear automatically — no other code needs
 * to change.
 *
 * Adding a project image: drop the file into
 * /public/images/projects/ and set `image` below to
 * "/images/projects/your-file-name.jpg"
 * ───────────────────────────────────────────────────────── */

export const profile = {
  name: "Muzakkir Shah",
  role: "Journalism & Media Relations",
  tagline: "Telling stories that need to be told.",
  bio: "A passionate journalist and media relations enthusiast looking for relevant opportunities.",

  // TODO — double check this address. It reads like it may be
  // missing an "@" before "gmail.com" (e.g. mssuper@gmail.com).
  email: "mssupergmail@gmail.com",

  // Set to a real path once you've added a photo, e.g.
  // "/images/profile.jpg" — leave as null to keep the
  // placeholder frame (sized and styled to match the real thing).
  photo: "/images/PIC_V.jpg",
};

// Short, honest highlights — shown in the About section as a
// simple list rather than invented stats/numbers.
export const experience = [
  {
    id: "exp1",
    title: "Opinion writing",
    detail: "Writing opinion articles on Medium and Substack for over two years.",
  },
  {
    id: "exp2",
    title: "Design & digital marketing",
    detail: "Graphic design and digital marketing experience, including content audit work.",
  },
];

// Placeholder projects — replace title/tag/description/link/image
// with real work whenever you're ready. Structure stays the same
// so new entries just slot in.
export const projects = [
  {
    id: "project-1",
    title: "Add your first piece",
    tag: "Article",
    description: "Replace this with a real title, a short description, and a link once you have your first piece ready to feature.",
    link: "",
    image: null,
  },
  {
    id: "project-2",
    title: "Add your second piece",
    tag: "Article",
    description: "This card is a placeholder — same structure as above, ready whenever you have more work to add.",
    link: "",
    image: null,
  },
  {
    id: "project-3",
    title: "Add a third piece",
    tag: "Article",
    description: "Add as many of these as you like in data/site.js — the grid grows automatically.",
    link: "",
    image: null,
  },
];

// Leave `url` as "#" until you have the real link — the icon
// still renders, it just won't go anywhere yet.
export const socials = [
  { id: "facebook", label: "Facebook", url: "#" },
  { id: "instagram", label: "Instagram", url: "#" },
  { id: "linkedin", label: "LinkedIn", url: "#" },
  { id: "medium", label: "Medium", url: "#" },
  { id: "substack", label: "Substack", url: "#" },
  { id: "fiverr", label: "Fiverr", url: "#" },
];
