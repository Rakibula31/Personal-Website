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

export type Photo = { title: string; place?: string; src?: string; alt?: string };

export const hiking: Photo[] = [
  { title: "Acatenango", place: "Guatemala" },
  { title: "Hanging Rock", place: "North Carolina" },
  { title: "Daniel Boone", place: "" },
  { title: "Old Rag", place: "Virginia" },
  { title: "Clouds Rest", place: "Yosemite, California" },
  { title: "Arkaquah Trail", place: "Brasstown Bald, Georgia" },
];

export const cooking: Photo[] = [
  { title: "Cooking", src: "/photos/cooking/kitchen.webp", alt: "A pan-seared steak on a patterned plate" },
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
