import ProjectCard from "../components/ProjectCard";
import week1 from "../assets/week1.png";
import week2 from "../assets/week2.png";
import week4 from "../assets/week4.png";
import readmeGen from "../assets/readmeGen.png";
import weatherdashboard from "../assets/weatherdashboard.png";
import petfolio from "../assets/petfolio.png";
import react from "../assets/react.png";


const projects = [
    {
        id: 1, 
        name: "Personal Portfolio Web Page",
        description: "In this challenge, the objective was to create a simple personal portfolio web page to showcase basic information about myself and my work.",
        image: week1, 
        link: "https://beatriceemakpose.github.io/B-E-Personal-Webpage/",
    },
    {
        id: 2, 
        name: "Build a Multi-page Responsive Website",
        description: "In this project, the objective was to develop a multipage personal portfolio website to showcase my skills, projects, and achievements across distinct sections, providing a comprehensive view of my work.",
        image: week2,
        link: "https://beatriceemakpose.github.io/multipage-portfolio/",
    },
    {
        id: 3,
        name: "Introduction to JavaScript",
        description: "In this project, the objective was to develop a simple and intuitive to-do list web application to help users manage and track their tasks. The app allows users to add, edit, and delete tasks, providing a straightforward interface for organizing daily activities.",
        image: week4,
        link: "https://beatriceemakpose.github.io/To-Do-List/",
    },
    {
        id: 4,
        name: "Interactive Weather Dashboard:",
        description: "In this project, the objective was to develop an interactive weather dashboard that provides real-time weather updates and forecasts. The dashboard allows users to search for a city and view current weather conditions, including temperature, humidity, wind speed, and a 5-day forecast, all presented in an intuitive and user-friendly interface.",
        image: weatherdashboard,
        link: "https://github.com/rashid-subhani/weather-app?tab=readme-ov-file#-live-demo",
    },
    {
        id: 5,
        name: "GitHub README.md Generator",
        description: "This project aimed to develop a Python-based README generator that automates the creation of well-structured and visually appealing README files for software projects. The tool streamlines the documentation process, ensuring consistency and enhancing the presentation of project information.",
        image: readmeGen,
        link: "https://github.com/BeatriceEmakpose/readme-generator",
    },
    {
        id: 6, 
        name: "Advanced JavaScript, NodeJS and Express",
        description: "In this project, the objective was to develop a simple notes application using JavaScript, HTML, and CSS. The app allows users to create, edit, and delete notes, providing a straightforward interface for managing personal notes.",
        image: "",
        link: "https://github.com/BeatriceEmakpose/BeatriceNotes-App/tree/main/notes-app",
    },
    {
        id: 7, 
        name: "Group project: Petfolio",
        description: "In this group project, the objective was to develop 'Petfolio,' a social media platform tailored for pet enthusiasts. The application enables users to create profiles for themselves and their pets, upload and showcase photos with captions, and interact with the community through likes and comments.",
        image: petfolio,
        link: "https://github.com/fraserelliott/petfolio",
    },
    {
        id: 8,
        name: "React Portfolio",
        description: "In this project, the objective was to create a React-based projects page to showcase my work. The page dynamically displays multiple projects, allowing visitors to explore each one with descriptions, links, and interactive navigation", 
        image: react,
        link: "http://localhost:5173/projects", 
    }

];

function Projects() {
  return (
    <section className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">My Projects</h1>

      {/* Grid setup */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.id} {...p} />
        ))}
      </div>
    </section>
  );
}

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
  {projects.map((p) => (
    <ProjectCard key={p.id} {...p} />
  ))}
</div>

export default Projects;