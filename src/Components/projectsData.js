// projectsData.js
import Project1 from '../assets/project1.png'
import Project2 from '../assets/project2.png'
import Project3 from '../assets/project3.png'
import Project4 from '../assets/project4.png'
import Project5 from '../assets/project5.png'

export const projects = [
  {
    id: 1, 
    status: "Completed",
    work: "Solo",
    title: "Coffee Shop", 
    category: "Website", 
    year: "2026", 
    description: "A sleek, responsive web app designed for effortless coffee menu exploration. Built with modern UI/UX to ensure a seamless user experience.",
    image: Project1,
    tags: ["HTML", "CSS", "JavaScript"], 
    links: {
      live: "https://wintwar732006-dev.github.io/Coffee-Shop-Website/BC/home.html", 
      githubUrl: "https://github.com/wintwar732006-dev/Coffee-Shop-Website", 
    }
  },
  {
    id: 2, 
    status: "Completed",
    work: "Solo",
    title: "UI Playground", 
    category: "Website", 
    year: "2026",
    description: "A live frontend sandbox to tweak UI components with real-time CSS controls. Features instant previews for custom shadows, borders, and themes.",
    image: Project2,
    tags: ["HTML", "Tailwind CSS", "JavaScript"], 
    links: {
      live: "https://ui-playground-mu.vercel.app",
      githubUrl: "https://github.com/wintwar732006-dev/TailwindCss", 
    }
  },

  
  {
    id: 3, 
    status: "Completed",
    work: "Solo",
    title: "Personal Portfolio", 
    category: "Website", 
    year: "2026", 
    description: "A minimalist portfolio inspired by Swiss typography. Showcases frontend engineering skills and featured projects with clean, accessible UI.",
    image: Project3,
    tags: ["HTML", "Tailwind CSS", "React.js"], 
    links: {
      live: "",
      githubUrl: "", 
    }
  },
  {
    id: 4, 
    status: "Continue",
    work: "CodeByte Team",
    title: "Mee Eain",
    category: "WebApp", 
    year: 2026, 
    description: "An educational website that guide students who don't know which career is fit with in IT field by quiz. Step by step roadmap, free resources and to shcolarship and job ready level with the aid of AI.",
    image: Project4, 
    tags: ["React", "TailwindCss"], 
    links: {
      live: "https://mee-eain-code-byte-8nrv.vercel.app/",
      githubUrl: "https://github.com/wintwar732006-dev/Mee-Eain-CodeByte",
    }
  }, 
  {
    id:5, 
    status: "Continue", 
    work: "Solo",
    title: "Naung-Yoe Home Cleaning Services", 
    category: "Website", 
    year: 2026, 
    description: "Home cleaning service website where users can take booking from web.", 
    image: Project5, 
    tags: ["React", "TailwindCss"], 
    links: {
      live: "https://naung-yoe-home-cleaning-service-r1f.vercel.app/", 
      githubUrl: "https://github.com/wintwar732006-dev/Naung-Yoe-Home-Cleaning-Service", 
    }
  }
];