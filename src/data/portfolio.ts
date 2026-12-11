import project1 from "../assets/project-1.png";
import project2 from "../assets/project-2.png";
import project3 from "../assets/project-3.png";

export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  link?: string;
}

export const projects: Project[] = [
  {
    title: "Creative Portfolio",
    category: "Web Design",
    description: "A modern and responsive portfolio website.",
    image: project1,
    link: "#",
  },
  {
    title: "Business Website",
    category: "UI/UX Design",
    description: "A clean website experience for a business brand.",
    image: project2,
    link: "#",
  },
  {
    title: "Landing Page",
    category: "Web Development",
    description: "A visually engaging landing page design.",
    image: project3,
    link: "#",
  },
];

export const heroDetails = [
  {
    navitem: [
      "Home",
      "Featured",
      "Skills",
      "Projects",
      "About",
    ],
  },
];










// import project1 from "../assets/project-1.png";
// import project2 from "../assets/project-2.png";
// import project3 from "../assets/project-3.png";

// export const projects = [
//   {
//     title: "Creative Portfolio",
//     category: "Web Design",
//     description: "A modern and responsive portfolio website.",
//     image: project1,
//     link: "#",
//   },
//   {
//     title: "Business Website",
//     category: "UI/UX Design",
//     description: "A clean website experience for a business brand.",
//     image: project2,
//     link: "#",
//   },
//   {
//     title: "Landing Page",
//     category: "Web Development",
//     description: "A visually engaging landing page design.",
//     image: project3,
//     link: "#",
//   },
// ];


// export const heroDetails = [
//   {
//     navitem: [
//       "Home",
//       "Featured",
//       "Skills",
//       "Projects",
//       "About",
//       "Contact",
//     ],
//   },
// ];

