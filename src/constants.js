// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import reduxLogo from "./assets/tech_logo/redux.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
import springbootLogo from "./assets/tech_logo/springboot.png";
import nodejsLogo from "./assets/tech_logo/nodejs.png";
import mysqlLogo from "./assets/tech_logo/mysql.png";
import javaLogo from "./assets/tech_logo/java.png";
import pythonLogo from "./assets/tech_logo/python.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import vercelLogo from "./assets/tech_logo/vercel.png";

// Experience Section Logo's

// Education Section Logo's

// Project Section Logo's
import careercrafter from "./assets/project_logo/career_crafter.png";
import wildalert from "./assets/project_logo/wildalert.png";
import agrigaurd from "./assets/project_logo/agriguard.png";
import cricket from "./assets/project_logo/cricket.png";
import onlinefood from "./assets/project_logo/onlinefood.png";
import llm from "./assets/project_logo/llm.png";

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Springboot", logo: springbootLogo },
      { name: "Node JS", logo: nodejsLogo },
      { name: "MySQL", logo: mysqlLogo },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "Java", logo: javaLogo },
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: javascriptLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Vercel", logo: vercelLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    role: "Java React Full Stack Developer",
    date: "July 2025 - Sep 2025",
    desc: "The Java React Full Stack Development training was an intensive program that equipped participants with skills in Core Java, SQL, Spring Boot, JWT and RESTful API development, combined with front-end technologies like HTML, CSS, JavaScript and React 18 with Bootstrap. The course emphasized practical, project-based learning. I have developed a web application called CareerCrafter-Job Portal, where i developed a complete job portal system with backend APIs, frontend user interfaces, and secure deployment, where i gained a hands-on experience in full stack web application development. Key skills acquired included object-oriented programming, API development, security using JWT, frontend React development, state management, DevOps practices with Docker and AWS, and software quality techniques like logging. Overall, this training prepared me to build scalable, production-ready web applications with modern Java and React technology stacks.",
    skills: [
      "MySQL",
      "Core Java",
      "Spring Boot",
      "Rest API",
      "Spring Security",
      "Node JS",
      "Logging",
      "HTML",
      "CSS",
      "JavaScript",
      "React js",
      "DevOps & Cloud",
    ],
  },
  {
    id: 1,
    role: "Java Developer Trainee",
    date: "Mar 2025 - Jul 2025",
    desc: "The Java Foundation training provides a comprehensive introduction to programming concepts and Java language fundamentals. It covers core topics such as algorithms, data structures (arrays, linked lists, stacks, queues, trees), sorting and searching techniques, and Agile software development methodologies. The course also delves into SQL database management including data manipulation and normalization alongside control statements, loops, and object-oriented programming principles like classes, objects, inheritance, encapsulation, and polymorphism. Additional key areas include exception handling, JDBC for database connectivity, unit testing with JUnit, and version control with Git. The training emphasizes hands-on practice, coding challenges, mentor sessions, and project project, equipping learners with a solid foundation in Java programming, problem-solving, and software development best practices to prepare them for further advanced training or professional roles in software development.",
    skills: [
      "DSA",
      "Java",
      "Oops",
      "MySQL",
      "JDBC",
      "Agile",
      "Unit Testing",
      "HTML",
      "CSS",
      "Cloud",
    ],
  },
  {
    id: 2,
    role: "Data Science Intern",
    company: "Coders Cave",
    date: "Dec 2023 - Jan 2024",
    desc: "I gained a hands-on experience on projecting with real-world data to extract meaningful insights and support data-driven decision-making. Interns learn to collect, clean, analyze, and visualize data using tools like Python and machine learning frameprojects. The role involves building predictive models, conducting exploratory data analysis, and collaborating with teams to apply data science solutions to business problems. This internship is designed to develop technical skills, analytical thinking, and an understanding of practical applications of data science in industry.",
    skills: [
      "Python",
      "EDA",
      "Pandas",
      "NumPy",
      "Scikit-Learn",
      "Data Visualtization",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: null,
    school: "Panimalar Engineering College, Chennai",
    date: "Nov 2021 - Apr 2025",
    grade: "7.97 CGPA",
    desc: "I have completed my Bachelor's degree (B.Tech) in Artificial Intelligence and Data Science from Panimalar Engineering College, Chennai. During my B.Tech, I built a solid foundation in programming, data science, and full stack development. I studied core subjects including data structures, machine learning and web development. This academic journey involved both theoretical learning and hands-on projects which helped deepen my practical knowledge. I actively engaged in co-curricular activities, which enhanced my leadership and teamproject skills. Overall, my B.Tech experience was instrumental in strengthening my technical expertise and preparing me for a career growth.",
    degree: "B.Tech in Artificial Intelligence and Data Science",
  },
  {
    id: 1,
    img: null,
    school: "Narayana Junior College, Nellore",
    date: "Sept 2018 - Aug 2021",
    grade: "86.3%",
    desc: "I completed my Intermediate in Mathematics, Physics, Chemistry (M.P.C) from Narayana Junior College, Nellore.",
  },
  {
    id: 2,
    img: null,
    school: "Dr. K.K.R Gowtham E.M High School, Nellore",
    date: "Jun 2018 - Mar 2019",
    grade: "9.0",
    desc: "I completed my class 10 standard from Dr. K.K.R Gowtham E.M High School, Nellore under the State board of Andhra Pradesh.",
  },
];

export const projects = [
  {
    id: 0,
    image: careercrafter,
    title: "CareerCrafter-JobPortal",
    description:
      "CareerCrafter is a comprehensive job portal platform designed to bridge the gap between job seekers and employers efficiently. The portal allows job seekers to register, create detailed profiles, upload resumes, browse, and apply for job opportunities filtered by parameters like location, industry, experience, and salary. Employers can register, post job vacancies, manage listings, search candidate profiles, and communicate directly with potential applicants. An admin module oversees platform operations, manages user roles, and ensures data integrity. The platform is built using modern full-stack technologies including Java Spring Boot for the backend APIs and React for the frontend interface. It integrates database management for storing user data, job listings, and application statuses. The system also prioritizes user experience with responsive design, authentication, and role-based access control. The CareerCrafter job portal features real-time notifications, dashboards for tracking applications, and aims to streamline the recruitment process by providing a user-friendly, scalable, and secure solution for both candidates and recruiters.",
    tags: [
      "Java",
      "Spring Boot",
      "RESTful API",
      "JWT",
      "React JS",
      "MySQL",
      "Logging",
      "Bootstrap",
      "AWS",
    ],
    github:
      "https://github.com/SutejReddyPudiparthi/CareerCrafter-JobPortal.git",
  },
  {
    id: 1,
    image: cricket,
    title: "Cricket Team Management System",
    description:
      "The Cricket Team Management System project is a full-stack application designed to manage cricket team player information efficiently. The system allows users to view, add, update, and delete player details through a user-friendly interface and RESTful APIs. Player data includes player ID, name, jersey number, role (e.g., batsman, bowler), total matches played, team name, country/state name, and a brief description. The backend is developed using technologies like Java Spring Boot or .NET Core, featuring REST API endpoints for CRUD operations with proper validation and error handling. The frontend is built using modern JavaScript frameprojects such as React, Angular, or Vue.js, emphasizing responsive design, form validation, routing, and interactive UI elements to enhance user experience.",
    tags: [
      "Java",
      "Spring Boot",
      "RESTful API",
      "React JS",
      "MySQL",
      "Bootstrap",
    ],
    github: "https://github.com/SutejReddyPudiparthi/Sutej_CodeChallenge.git",
  },
  {
    id: 2,
    image: onlinefood,
    title: "Online Food Delivery System",
    description:
      "This is a CLI-based Online Food Delivery System built with Java, JDBC, MySQL, and Maven.",
    tags: ["Java", "MySQL", "JDBC", "Maven", "Junit & Mockito"],
    github:
      "https://github.com/SutejReddyPudiparthi/Online-Food-Delivery-System.git",
  },
  {
    id: 3,
    image: wildalert,
    title:
      "WILDALERT: Smart Wildlife Detection and IoT-Integrated Deterrence System",
    description:
      "WILDALERT is a smart wildlife detection and deterrence system that uses YOLOv8 for real-time animal recognition and Arduino-based IoT hardware to send SMS alerts and trigger sound-based deterrents. Built with a Streamlit web interface, it enables secure monitoring through image, video, or live webcam inputs. This system provides a cost-effective, non-lethal, and automated solution to reduce human-wildlife conflicts.",
    tags: ["Python", "YoloV8", "Streamlit", "OpenCV", "SQLite", "Arduino"],
    github: "https://github.com/SutejReddyPudiparthi/WILDALERT.git",
  },
  {
    id: 4,
    image: agrigaurd,
    title: "AGRIGUARD: Plant Disease Detection and Management System",
    description:
      "AGRIGUARD is a real-time plant disease detection system built using Convolutional Neural Netprojects (CNN). Designed to support farmers and agricultural professionals, this web-based application allows users to upload plant leaf images for instant and accurate disease diagnosis. It also provides treatment suggestions and generates detailed disease reports to help manage plant health more effectively.",
    tags: ["Python", "Flask", "CNN", "OpenCV", "NumPy", "Pandas"],
    github:
      "https://github.com/SUTEJREDDYPUDIPARTHI/AGRIGUARD-Plant-Disease-Detection-and-Management-System",
  },
  {
    id: 9,
    image: llm,
    title: "Mixture of Agents LLM App",
    description:
      "This project aggregates responses from multiple open-source models to answer user queries. It uses the Together API to communicate with different AI models and provide a more refined answer.",
    tags: ["Python", "Streamlit", "Asyncio", "Together"],
    github:
      "https://github.com/SutejReddyPudiparthi/Mixture_of_Agents_LLM_App.git",
  },
];
