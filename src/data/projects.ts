import type { Project, Skill , HomeDetails} from "../types";



export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "A modern shopping experience with product listings, responsive layouts, and an intuitive interface.",
    image: "/images/project-4.png",
    category: "Web Development",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    demo: "https://zkamote-crunch.vercel.app/",
    github: "https://github.com/",
  },
  {
    id: 2,
    title: "Glass Sheet Calculator",
    description:
      "A smart glass sheet calculator that Simplifies glass measurements and cutting calculations.",
    image: "/images/project-5.png",
    category: "Web Application",
    technologies: ["React", "TypeScript", "Vite"],
    demo: "https://jzglass-calculator.vercel.app/",
    github: "https://github.com/",
  },
  {
    id: 3,
    title: "Creative Agency Website",
    description:
      "A clean agency website focused on visual storytelling, responsive design, and user experience.",
    image: "/images/project-6.jpg",
    category: "Web Design",
    technologies: ["React", "Tailwind CSS", "Framer Motion"],
    demo: "https://example.com",
    github: "https://github.com/",
  },

];

export const skills: Skill[] = [
  { name: "HTML5", category: "Frontend" },
  { name: "CSS3", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "React.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Responsive Design", category: "Styling" },
  { name: "Git & GitHub", category: "Tools" },
  { name: "Vite", category: "Tools" },
];

export const services = [
  {
    title: "Web Design",
    description: "Modern and responsive layout for your brand",
  },
  {
    title: "UI/UX Design",
    description: "Modern and responsive layout for your brand",
  },
  {
    title: "Website Redesign",
    description: "Modern and responsive layout for your brand",
  },
  {
    title: "Design Solutions",
    description: "Create designs that converts",
  },
];

export const heroDetails: HomeDetails[] = [
    {
        firstName: "Zandro",
        lastName: "Ortega",
        role: ["Frontend Developer","UI/UX Designer"],
        description:"I design and develop modern, responsive, and user-friendly digital experiences, combining frontend development, UI/UX design, and creative graphic design.",
        navitem:["Home","About","Projects","Services","Contacts"]
    }
    
];
