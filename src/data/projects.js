import dentalcare from "../assets/images/dentalcare.png";
import noteshare from "../assets/images/noteshare.png";
import portfolio from "../assets/images/portfolio.svg";

/**
 * liveUrl and githubUrl stay empty until the real addresses exist.
 * Buttons then explain where to add the link instead of opening a dead page.
 */
export const projects = [
  {
    id: "dentalcare",
    title: "DentalCare Management System",
    description:
      "A full-stack dental clinic management platform that manages patients, doctors, appointments, prescriptions, billing, and queue management.",
    image: dentalcare,
    imageAlt:
      "Preview of the DentalCare desk: a schedule, patient visits, a queue, and billing.",
    previewLabel: "DentalCare",
    technologies: ["React.js", "Tailwind CSS", "Java", "Spring Boot", "MySQL", "REST APIs"],
    features: [
      "Role-based authentication",
      "Appointment management",
      "Patient management",
      "Doctor management",
      "Queue management",
      "Prescription management",
      "Billing management",
    ],
    liveUrl: "",
    githubUrl: "",
  },
 {
  id: "noteshare",
  title: "NoteShare",
  description:
    "A note-sharing platform designed to make creating, organizing, and sharing notes simple and accessible.",
  image: noteshare,
  imageAlt: "Preview of NoteShare with note creation and sharing features.",
  previewLabel: "NoteShare",
  technologies: ["React.js", "JavaScript", "HTML", "CSS" , "Supabase"],
  features: ["Create and manage notes", "Share notes", "Organize and access notes"],
  liveUrl: "https://noteshare-fawn.vercel.app",
  githubUrl: "https://github.com/dishajambhale29/NoteShare",
},
  {
    id: "portfolio",
    title: "Personal Portfolio",
    description:
      "A modern, responsive portfolio website showcasing my technical skills, projects, and development journey.",
    image: portfolio,
    imageAlt: "Preview of this portfolio, with an introduction and a code panel.",
    previewLabel: "Portfolio",
    technologies: ["React.js", "Tailwind CSS", "JavaScript"],
    features: [
      "Responsive layout for mobile, tablet, and desktop",
      "Project, skills, and services sections",
      "Contact form with validation",
    ],
    liveUrl: "",
    githubUrl: "",
  },
];
