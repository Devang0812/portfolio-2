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
  starbucks,
  tesla,
  carrent,
  jobit,
  tripguide,
  threejs,
  etask,
  netflix,

  x,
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
    title: "Python Developer",
    icon: mobile,
  },
  {
    title: "A.I.",
    icon: backend,
  },
  {
    title: "Database",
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
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "System Engineer",
    company_name: "Global Computers",
    icon: starbucks,
    iconBg: "#383E56",
    date: "Aug 2019 - Jan 2022",
    points: [
      "Collaborate with customers to define system requirements and objectives.",
      "Monitor system performance and troubleshoot issues to ensure high availability and optimal performance.",
      "Integrate new systems and technologies into existing infrastructure.",

    ],
  },
  {
    title: "Project Attendant",
    company_name: "IIT Kanpur",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "Jan 2022 - Aug 2023",
    points: [
      "Project Support: Provided day-to-day operational and administrative support to ensure smooth execution of project activities.",
      "Coordination: Assisted with organizing project-related tasks, maintaining schedules, and coordinating with team members.",
      "Documentation: Supported the preparation, organization, and maintenance of project records and documentation."
    ],
  },
  {
    title: "Website Developer",
    company_name: "Shalini Makeup Studio",
    icon: starbucks,
    iconBg: "#E6DEDD",
    date: "2026",
    points: [
      "Website Development: Designed and developed a modern, responsive website to establish an online presence for Shalini Makeup Studio.",
      "User Interface: Created an elegant and user-friendly interface with a focus on visual appeal, accessibility, and smooth navigation.",
      "Responsive Design: Optimized the website for desktops, tablets, and mobile devices to provide a consistent browsing experience.",
      "Business Promotion: Structured website content to showcase beauty services, promotional offers, and studio information.",
      "Technology: Applied modern web development practices to create a clean, maintainable, and engaging website."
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
    name: "StockFlow - Inventory Management System",
    description:
      "An AI-ready, full-stack inventory management platform for streamlining product tracking, stock monitoring, and inventory operations. Features include product management, stock movements, and real-time inventory insights, built with FastAPI, Next.js, and MySQL.",
    tags: [
      {
        name: "Next.js",
        color: "blue-text-gradient",
      },
      {
        name: "TypeScript",
        color: "green-text-gradient",
      },
      {
        name: "Python",
        color: "pink-text-gradient",
      },
      {
        name: "FastAPI",
        color: "blue-text-gradient",
      },
      {
        name: "MySQL",
        color: "green-text-gradient",
      },
      {
        name: "SQLAlchemy",
        color: "pink-text-gradient",
      },
      {
        name: "Tailwind CSS",
        color: "blue-text-gradient",
      },
    ],
    image: x,
    source_code_link: "https://github.com/Devang0812/StockFlow",
  },

  {
    name: "Makeup Studio Website",
    description:
      "A responsive web platform designed for a professional makeup studio, enabling users to explore services, view portfolios, and seamlessly book appointments online. The site offers a user-friendly interface, mobile-first design, and fast performance, ensuring a smooth experience for both the client and the business. Built with modern technologies and optimized for SEO and performance.",
    tags: [
      {
        name: "Nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "Typescript",
        color: "green-text-gradient",
      },
      {
        name: "nginx",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://shalinimakeupstudio.com/",
  },

  

  {
    name: "Portfolio",
    description:
      "Created a personal portfolio website to highlight my front-end development skills and projects. The site features a responsive design and showcases my work with HTML, CSS, JavaScript, and React, including a project gallery, contact form, and blog section.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
      {
        name: "threejs",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/Devang0812/portfolio",
  },
  {
    name: "Music Player",
    description:
      "Developed a music player as a personal project using HTML, CSS, and JavaScript. The application features a sleek, user-friendly interface that allows users to play, pause, and navigate through their music library, providing an intuitive and engaging listening experience.",
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "CSS",
        color: "green-text-gradient",
      },
      {
        name: "JavaScript",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/Devang0812/MusicPlayer-",
  },

  {
    name: "e-Task",
    description:
      "Built eTask, a to-do list app using React, Tailwind CSS, and JavaScript. It features a clean, responsive design for managing tasks with capabilities to add, edit, and delete items.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "taiwind",
        color: "green-text-gradient",
      },
      {
        name: "javaScript",
        color: "pink-text-gradient",
      },
    ],
    image: etask,
    source_code_link: "https://github.com/Devang0812/Taskmanager-",
  },
  {
    name: "Netflix ",
    description:
      "Developed a clone of the Netflix home page using HTML, CSS, and JavaScript. The project replicates the layout and design of the original page, featuring a responsive interface and interactive elements for browsing and previewing content.",
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "CSS",
        color: "green-text-gradient",
      },
      {
        name: "javaScript",
        color: "pink-text-gradient",
      },
    ],
    image: netflix,
    source_code_link: "https://github.com/Devang0812/Netflix-",
  },
  // {
  //   name: "Twitter ",
  //   description:
  //     "Built a Twitter clone using React and Tailwind CSS. The project features a responsive and interactive user interface. Utilized React for dynamic state management and Tailwind CSS for modern, responsive styling.",
  //   tags: [
  //     {
  //       name: "react",
  //       color: "blue-text-gradient",
  //     },
  //     {
  //       name: "tailwind",
  //       color: "green-text-gradient",
  //     },
  //     {
  //       name: "javaScript",
  //       color: "pink-text-gradient",
  //     },
  //   ],
  //   image: x1,
  //   source_code_link: "https://github.com/Devang0812/twitter",
  // },

];

export { services, technologies, experiences, testimonials, projects };