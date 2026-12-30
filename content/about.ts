/**
 * About Me content. To update a gallery, drop photos into public/photos/<folder>/
 * and add or edit an entry below (src is a path under /photos/). Entries without
 * a src show a labelled placeholder until a photo is added.
 */

export const bio =
  "I grew up off Hillside Ave in Queens. I’m in Atlanta now studying math and computing at Georgia Tech. I play basketball and pickleball, and I’ll happily get up before sunrise for a hike with a good view.";

export type Course = { code?: string; title: string; note?: string };

export const coursework: { heading: string; courses: Course[] }[] = [
  {
    heading: "Currently taking",
    courses: [
      { code: "CS 4641", title: "Machine Learning" },
      { code: "CS 3510", title: "Design and Analysis of Algorithms" },
      { code: "MATH 3406", title: "A Second Course in Linear Algebra" },
    ],
  },
  {
    heading: "Computing",
    courses: [
      { title: "Data Structures & Algorithms", note: "Trees, graphs and search. I studied graph traversal, shortest paths and how the choice of data structure affects running time." },
      { title: "Computer Organization", note: "LC-3, C and memory. I worked with assembly, stack frames, pointers and the way a computer represents data in memory." },
      { title: "Object-Oriented Programming" },
    ],
  },
  {
    heading: "Mathematics",
    courses: [
      { title: "Applied Combinatorics", note: "Graphs, counting and generating functions. A bus network makes a good graph: stops are vertices and connections are edges." },
      { title: "Differential Equations" },
      { title: "Linear Algebra" },
      { title: "Foundations of Mathematics & Computing" },
    ],
  },
];

export type Photo = {
  title: string;
  /** Short personal caption under the photo. Optional: only shown when set. */
  caption?: string;
  alt: string;
  /** Full-size image under /photos/ and its small square thumbnail. */
  src: string;
  thumb: string;
  /** Intrinsic size, so the frame keeps the photo's own proportions. */
  width: number;
  height: number;
};

/**
 * To add or reorder photos: drop <name>.webp and <name>-thumb.webp into public/photos/<folder>/
 * and edit the arrays below. The gallery, counter, thumbnails and accessible text all follow.
 */
export const hiking: Photo[] = [
  { title: "Guatemala", caption: "I spent the night on Acatenango. That’s the other volcano going off.", alt: "A plume rising above a volcanic peak in Guatemala", src: "/photos/hiking/guatemala.webp", thumb: "/photos/hiking/guatemala-thumb.webp", width: 1050, height: 1400 },
  { title: "Yosemite", caption: "Two months after hiking Acatenango, I was in California hiking Clouds Rest.", alt: "Standing on sunlit granite among the pines in Yosemite", src: "/photos/hiking/yosemite.webp", thumb: "/photos/hiking/yosemite-thumb.webp", width: 1050, height: 1400 },
  { title: "Great Smoky Mountains", caption: "Apparently I missed the memo about the bear hats.", alt: "Three friends under a rock overhang in the Smokies", src: "/photos/hiking/smokies.webp", thumb: "/photos/hiking/smokies-thumb.webp", width: 1400, height: 1050 },
  { title: "Brasstown Bald", caption: "I started the Arkaquah Trail at the summit. Saved the climb for the way back.", alt: "Autumn trees and ridges stretching out from Brasstown Bald", src: "/photos/hiking/brasstown.webp", thumb: "/photos/hiking/brasstown-thumb.webp", width: 1050, height: 1400 },
  { title: "Grandfather Mountain", caption: "A quick selfie with a friend on the Grandfather Trail in North Carolina.", alt: "Two friends overlooking the mountains at Grandfather Mountain", src: "/photos/hiking/grandfather.webp", thumb: "/photos/hiking/grandfather-thumb.webp", width: 1400, height: 1050 },
];

export const cooking: Photo[] = [
  { title: "Shrimp tacos", caption: "Looking at this now, I could go for a third.", alt: "Two shrimp tacos with herbs on a black plate", src: "/photos/cooking/tacos.webp", thumb: "/photos/cooking/tacos-thumb.webp", width: 960, height: 1280 },
  { title: "Chicken over rice", caption: "Tried to replicate a simple chicken over rice dish.", alt: "Sliced chicken over rice", src: "/photos/cooking/chicken-rice.webp", thumb: "/photos/cooking/chicken-rice-thumb.webp", width: 960, height: 1280 },
  { title: "Shrimp Alfredo", caption: "Yes, that’s shrimp again. This time with fettuccine.", alt: "Creamy shrimp pasta", src: "/photos/cooking/alfredo.webp", thumb: "/photos/cooking/alfredo-thumb.webp", width: 960, height: 1280 },
  { title: "Dim bhuna", caption: "My take on a Bengali egg curry. I like mine with chili oil and rice.", alt: "Eggs simmering in a spiced sauce", src: "/photos/cooking/dim-bhuna.webp", thumb: "/photos/cooking/dim-bhuna-thumb.webp", width: 960, height: 1280 },
  { title: "Shell steak", caption: "I seared this one for 3 minutes per side.", alt: "Seared steak on a white plate", src: "/photos/cooking/steak.webp", thumb: "/photos/cooking/steak-thumb.webp", width: 900, height: 1200 },
];

/** The complete hiking history, shown in the collapsible "My trail log". */
export const trailLog: { place: string; region: string }[] = [
  { place: "Acatenango", region: "Guatemala" },
  { place: "Hanging Rock", region: "North Carolina" },
  { place: "Daniel Boone", region: "" },
  { place: "Old Rag", region: "Virginia" },
  { place: "Clouds Rest", region: "Yosemite, California" },
  { place: "Arkaquah Trail", region: "Brasstown Bald, Georgia" },
  { place: "Great Smoky Mountains", region: "" },
  { place: "Grandfather Mountain", region: "North Carolina" },
];

export const facts: [string, string][] = [
  ["From", "Queens, New York"],
  ["Studying", "Mathematics & Computing, Georgia Tech"],
  ["Graduating", "May 2028"],
  ["Next up", "Capital One, Summer 2027"],
];

/** The three categories under About Me, in order. */
export const categories = [
  { title: "Coursework", sub: "Georgia Tech · Class of 2028" },
  { title: "Hiking", sub: "My trail log" },
  { title: "Cooking", sub: "From my camera roll" },
];
