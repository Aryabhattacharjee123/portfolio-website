import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    typescript,
    html,
    css,
    reactjs,
    redux,
    tailwind,
    nodejs,
    mongodb,
    git,
    figma,
    docker,
    futuredesign,
    msme,
    redhat,
    infosysspringboard,
    carrent,
    jobit,
    tripguide,
    threejs,
  } from "../assets";
  
  export const navLinks = [
    {
      id: "about",
      title: "About",
    },
    {
      id: "work",
      title: "Work",
    },
    {
      id: "contact",
      title: "Contact",
    },
  ];
  
  const services = [
    {
      title: "Web Developer",
      icon: web,
    },
    {
      title: "React.js",
      icon: mobile,
    },
    {
      title: "Frontend Development",
      icon: backend,
    },
    {
      title: "Problem Solving",
      icon: creator,
    },
  ];
  
  const technologies = [
    {
      name: "HTML 5",
      icon: html,
    },
    {
      name: "CSS 3",
      icon: css,
    },
    {
      name: "JavaScript",
      icon: javascript,
    },
    {
      name: "React JS",
      icon: reactjs,
    },
    {
      name: "Tailwind CSS",
      icon: tailwind,
    },
    {
      name: "git",
      icon: git,
    },
  ];
  
  const experiences = [
    {
      title:"VHDL & Innovation Workshop Participant",
      company_name: "MSME",
      icon: msme,
      iconBg: "#383E56",
      date: "March 2025 - April 2025",
      points: [
         "Completed a workshop focused on entrepreneurship, innovation, and emerging technologies.",
         "Gained hands-on exposure to VHDL programming and digital system design.",
         "Learned the basics of FPGA architecture and hardware description languages.",
         "Strengthened analytical and problem-solving skills through technical exercises."
      ],
    },
    {
      title: "Red Hat System Administration Training",
      company_name: "Red Hat",
      icon: redhat,
      iconBg: "#E6DEDD",
      date: "Jan 2026 - April 2026",
      points: [
        "Learned Linux system administration concepts.",
        "Worked with user management and file permissions.",
        "Practiced command-line operations and shell utilities.",
      ],
    },
    {
      title: "Database Management Systems (DBMS)",
      company_name: "Infosys Springboard",
      icon: infosysspringboard,
      iconBg: "#383E56",
      date: "Aug 2025 - Nov 2025",
      points: [
        "Completed a DBMS course through Infosys Springboard.",
        "Learned database design, normalization, and ER modeling.",
        "Gained knowledge of SQL queries, joins, and database operations.",
        "Understood concepts such as transactions, indexing, and database security."
      ],
    },
    {
      title: "App Development Intern",
      company_name: "Future Design",
      icon: futuredesign,
      iconBg: "#E6DEDD",
      date: "May 2026 - July 2026",
      points: [
        "Developed a Japanese vocabulary learning application during a summer internship.",
        "Designed interactive features to help users learn and practice Japanese words.",
        "Implemented user-friendly interfaces and navigation for an enhanced learning experience.",
        "Collaborated on app development, testing, and feature improvements."
      ],
    },
  ];
  
  const testimonials = [
    {
      testimonial:
        "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
      name: "Sara Lee",
      designation: "CFO",
      company: "Acme Co",
      image: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
      testimonial:
        "I've never met a web developer who truly cares about their clients' success like Rick does.",
      name: "Chris Brown",
      designation: "COO",
      company: "DEF Corp",
      image: "https://randomuser.me/api/portraits/men/5.jpg",
    },
    {
      testimonial:
        "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
      name: "Lisa Wang",
      designation: "CTO",
      company: "456 Enterprises",
      image: "https://randomuser.me/api/portraits/women/6.jpg",
    },
  ];
  
  const projects = [
    {
      name: "Car Rent",
      description:
        "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
      tags: [
        {
          name: "react",
          color: "blue-text-gradient",
        },
        {
          name: "mongodb",
          color: "green-text-gradient",
        },
        {
          name: "tailwind",
          color: "pink-text-gradient",
        },
      ],
      image: carrent,
      source_code_link: "https://github.com/",
    },
    {
      name: "Job IT",
      description:
        "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
      tags: [
        {
          name: "react",
          color: "blue-text-gradient",
        },
        {
          name: "restapi",
          color: "green-text-gradient",
        },
        {
          name: "scss",
          color: "pink-text-gradient",
        },
      ],
      image: jobit,
      source_code_link: "https://github.com/",
    },
    {
      name: "Trip Guide",
      description:
        "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
      tags: [
        {
          name: "nextjs",
          color: "blue-text-gradient",
        },
        {
          name: "supabase",
          color: "green-text-gradient",
        },
        {
          name: "css",
          color: "pink-text-gradient",
        },
      ],
      image: tripguide,
      source_code_link: "https://github.com/",
    },
  ];
  
  export { services, technologies, experiences, testimonials, projects };