/**
 * ============================================================================
 * EDITABLE PORTFOLIO DATA
 * ============================================================================
 * Update this file anytime to customize your Skills, Projects,
 * Achievements, Certificates, and Experience & Activities.
 */

const PORTFOLIO_DATA = {
  skills: [
    {
      name: "C Programming",
      category: "Programming",
      icon: "fa-solid fa-c",
      description: "Strong foundation in structured programming, loops, arrays, functions, and pointers."
    },
    {
      name: "Python",
      category: "Programming",
      icon: "fa-brands fa-python",
      description: "Writing clean scripts, solving algorithmic problems, and exploring automation."
    },
    {
      name: "HTML",
      category: "Web Development",
      icon: "fa-brands fa-html5",
      description: "Building semantic, accessible, and well-structured web page layouts."
    },
    {
      name: "CSS",
      category: "Web Development",
      icon: "fa-brands fa-css3-alt",
      description: "Crafting responsive, modern interfaces with Flexbox, Grid, and smooth animations."
    },
    {
      name: "Problem Solving",
      category: "Core Strength",
      icon: "fa-solid fa-puzzle-piece",
      description: "Breaking down complex challenges into logical, step-by-step solutions."
    },
    {
      name: "Teamwork",
      category: "Soft Skill",
      icon: "fa-solid fa-people-group",
      description: "Collaborating effectively in hackathons, group projects, and peer learning."
    },
    {
      name: "Communication",
      category: "Soft Skill",
      icon: "fa-solid fa-comments",
      description: "Presenting ideas clearly, documenting work, and active listening."
    }
  ],

  projects: [
    {
      id: "proj-smart-waste",
      title: "Smart Waste Management System",
      category: "Academic Project",
      description:
        "An innovative smart waste monitoring and segregation concept designed to optimize waste collection routes, reduce overflow, and promote cleaner campuses and cities.",
      technologies: ["IoT Concept", "Python", "HTML", "CSS"],
      githubUrl: "https://github.com/sherinsebastien",
      image: "assets/project-waste.svg"
    },
    {
      id: "proj-portfolio",
      title: "Personal Developer Portfolio",
      category: "Personal Project",
      description:
        "A responsive dark-navy and lavender personal portfolio website built to showcase my academic journey, technical skills, projects, and achievements.",
      technologies: ["HTML5", "CSS3", "JavaScript"],
      githubUrl: "https://github.com/sherinsebastien",
      image: "assets/project-placeholder.svg"
    }
  ],

  achievements: [
    {
      id: "ach-sih",
      title: "Smart India Hackathon (SIH) Participant",
      category: "Hackathon",
      date: "2026",
      description:
        "Participated in Smart India Hackathon, collaborating with a team to brainstorm and prototype technology-driven solutions for real-world problem statements."
    },
    {
      id: "ach-academic",
      title: "Academic Excellence in Higher Secondary",
      category: "Academic",
      date: "GHSS Ulikkal",
      description:
        "Successfully completed Higher Secondary Education with strong performance in Mathematics and Computer Science."
    },
    {
      id: "ach-competition",
      title: "Technical Competitions & Coding Challenges",
      category: "Competition",
      date: "Ongoing",
      description:
        "Actively participating in college coding contests, technical quizzes, and peer programming challenges during Semester 1."
    }
  ],

  certificates: [
    {
      id: "cert-sih",
      title: "Smart India Hackathon Participation",
      organization: "Ministry of Education's Innovation Cell / SIH",
      date: "2026",
      fileUrl: "assets/cert-placeholder.svg",
      fileType: "image"
    },
    {
      id: "cert-web",
      title: "Introduction to Web Development (HTML & CSS)",
      organization: "Online Learning Platform",
      date: "2026",
      fileUrl: "assets/cert-placeholder.svg",
      fileType: "image"
    }
  ],

  activities: [
    {
      title: "Hackathons & Innovation Sprints",
      icon: "fa-solid fa-laptop-code",
      description:
        "Collaborating in team hackathons like Smart India Hackathon (SIH) to ideate, design, and pitch practical tech solutions."
    },
    {
      title: "Workshops & Technical Events",
      icon: "fa-solid fa-microchip",
      description:
        "Attending hands-on coding workshops, seminars, and technical fests at Amal Jyothi Engineering College."
    },
    {
      title: "Team Projects & Volunteering",
      icon: "fa-solid fa-handshake-angle",
      description:
        "Contributing to college technical clubs, peer-learning sessions, and student community volunteering initiatives."
    }
  ]
};
