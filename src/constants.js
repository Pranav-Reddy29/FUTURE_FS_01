// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import futureInternsLogo from "./assets/company_logo/futureinterns.png";
import codealphaLogo from "./assets/company_logo/codealpha.png";
import personalLogo from "./assets/company_logo/personal.png";

// Education Section Logo's
import vbitLogo from './assets/education_logo/vbit.png';
import srichaitanyaLogo from './assets/education_logo/srichaitanya.png';
import hpsLogo from './assets/education_logo/hps.png';

// Project Section Logo's
import smartLeadsLogo from "./assets/work_logo/smart_leads.png";
import aiCareerLogo from "./assets/work_logo/ai_career.png";
import speechLogo from "./assets/work_logo/speech_to_text.png";
import shopnestLogo from "./assets/work_logo/shopnest.png";
import portfolioLogo from "./assets/work_logo/portfolio.png";
import smarterpLogo from "./assets/work_logo/smarterp.png";

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
  {
    id: 0,
    img: futureInternsLogo,
    role: "Full Stack Development Intern",
    company: "Future Interns",
    date: "July 2026 - Present",
    desc: "Working on designing and developing modern full-stack web applications using React, Next.js, Tailwind CSS, Node.js, Express.js, and MongoDB. Focused on creating responsive user interfaces, reusable components, clean architecture, and deploying production-ready applications.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Git",
      "GitHub",
      "Vercel",
    ],
  },

  {
    id: 1,
    img: codealphaLogo,
    role: "Web Development Intern",
    company: "CodeAlpha",
    date: "June 2026 - July 2026",
    desc: "Successfully completed a Web Development Internship by building responsive web applications and implementing modern frontend and backend technologies. Developed real-world projects while improving problem-solving, API integration, responsive design, and deployment skills.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Git",
      "GitHub",
    ],
  },

  {
    id: 2,
    img: personalLogo,
    role: "Full Stack Developer",
    company: "Personal Projects",
    date: "2024 - Present",
    desc: "Designed and developed multiple full-stack applications including Smart Leads Dashboard, AI Career Coach, Speech-to-Text Application, ShopNest E-Commerce Platform, and a premium Portfolio website. Gained hands-on experience in authentication, REST APIs, databases, responsive UI design, cloud deployment, and scalable application architecture.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Java",
      "Spring Boot",
      "Tailwind CSS",
      "Prisma",
      "JWT",
      "REST APIs",
      "Vercel",
      "Render",
    ],
  },
];
  
  export const education = [
  {
    id: 0,
    img: vbitLogo,
    school: "Vignana Bharathi Institute of Technology, Hyderabad",
    date: "Nov 2023 - May 2027 (Expected)",
    grade: "8.9 CGPA",
    degree: "Bachelor of Technology (B.Tech) - Computer Science & Engineering",
    desc: "Currently pursuing a Bachelor of Technology in Computer Science & Engineering at Vignana Bharathi Institute of Technology. Throughout my academic journey, I have developed a strong foundation in Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, and Software Engineering. Alongside academics, I actively build Full Stack web applications, AI-powered solutions, and modern software projects using MERN Stack, Next.js, Java, Spring Boot, and Salesforce technologies while continuously improving my problem-solving and development skills.",
  },
  {
    id: 1,
    img: srichaitanyaLogo,
    school: "Sri Chaitanya Junior Kalashala",
    date: "2021 - 2023",
    grade: "97.6%",
    degree: "Intermediate (MPC)",
    desc: "Completed Intermediate education in Mathematics, Physics, and Chemistry (MPC) with an outstanding score of 97.6%. This phase strengthened my analytical thinking, mathematical reasoning, logical problem-solving ability, and prepared me for pursuing Computer Science Engineering.",
  },
  {
    id: 2,
    img: hpsLogo,
    school: "Hayathnagar Public School",
    date: "2020 - 2021",
    grade: "10 GPA",
    degree: "Secondary School Certificate (SSC)",
    desc: "Completed Secondary School Certificate (SSC) with a perfect 10 GPA. During my schooling, I consistently excelled academically while developing discipline, communication skills, leadership qualities, and a strong passion for technology and continuous learning.",
  },
];
  
  export const projects = [
  {
    id: 0,
    title: "Smart Leads Dashboard",
    description:
      "A modern full-stack CRM dashboard built using the MERN Stack. It includes secure JWT authentication, lead management, analytics dashboard, charts, pagination, filtering, search functionality, responsive UI, and role-based access. The application helps businesses efficiently manage customer leads with a clean and intuitive interface.",
    image: smartLeadsLogo,
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
      "TypeScript",
    ],
    github:
      "https://github.com/Pranav-Reddy29/smart-leads-dashboard",
    webapp:
      "https://smart-leads-dashboard-p.vercel.app/",
  },

  {
    id: 1,
    title: "AI Career Coach",
    description:
      "An AI-powered career guidance platform that helps users improve resumes, prepare for interviews, receive personalized career suggestions, and practice technical questions using Generative AI technologies.",
    image: aiCareerLogo,
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Prisma",
      "AI",
      "Tailwind CSS",
    ],
    github:
      "https://github.com/Pranav-Reddy29/ai-career-coach",
    webapp:
      "https://ai-career-coach-psi-dun.vercel.app/",
  },

  {
    id: 2,
    title: "Speech To Text Application",
    description:
      "A modern speech recognition application that allows users to upload or record audio and convert speech into accurate text using AI-powered APIs. Includes transcription history, file uploads, and responsive UI.",
    image: speechLogo,
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Deepgram",
      "Tailwind CSS",
    ],
    github:
      "https://github.com/Pranav-Reddy29/speech-to-text-app",
    webapp: "#",
  },

  {
    id: 3,
    title: "ShopNest E-Commerce",
    description:
      "A complete MERN Stack e-commerce platform featuring secure authentication, product catalog, shopping cart, admin dashboard, order management, and responsive user experience.",
    image: shopnestLogo,
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    github:
      "https://github.com/Pranav-Reddy29",
    webapp: "#",
  },

  {
    id: 4,
    title: "Premium Portfolio Website",
    description:
      "A modern developer portfolio built using Next.js, TypeScript, Tailwind CSS, and Framer Motion. Features premium animations, glassmorphism UI, responsive layouts, dark mode, and project showcases.",
    image: portfolioLogo,
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    github:
      "https://github.com/Pranav-Reddy29",
    webapp: "#",
  },

  {
    id: 5,
    title: "SmartERP",
    description:
      "A cloud-based ERP system inspired by Tally, designed for inventory management, billing, accounting, GST management, and financial reporting. Built using Next.js, PostgreSQL, Prisma, and modern UI components.",
    image: smarterpLogo,
    tags: [
      "Next.js",
      "Prisma",
      "PostgreSQL",
      "TypeScript",
      "Tailwind CSS",
    ],
    github:
      "https://github.com/Pranav-Reddy29",
    webapp: "#",
  },
];