import {
  faFacebookF,
  faGithub,
  faInstagram,
  faLinkedinIn,
  faTwitter,
  type IconDefinition,
} from "@fortawesome/free-brands-svg-icons";

/** Everything the site says. Edit this file to change the wording. */

export const site = {
  name: "Kabeer Chaturvedi",
  url: "https://kabeerchaturvedi.com",
  description:
    "Portfolio of Kabeer Chaturvedi: experience, projects, technologies and contact details.",
  email: "kbrchaturvedi@gmail.com",
  cv: "https://drive.google.com/file/d/15v6zyd1mdJZtUGKgvh4oXbxYpILkchlV/view?usp=sharing",
  whatsapp: "https://api.whatsapp.com/send?phone=919680119178&text=Hi%20Kabeer",
};

export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "lang", label: "Technologies" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const socials: { label: string; href: string; icon: IconDefinition }[] = [
  { label: "GitHub", href: "https://github.com/kabeerchaturvedi", icon: faGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kabeerchaturvedi", icon: faLinkedinIn },
  { label: "Facebook", href: "https://www.facebook.com/ChaturvediKabeer", icon: faFacebookF },
  { label: "Twitter", href: "https://twitter.com/ckabeer07", icon: faTwitter },
  { label: "Instagram", href: "https://www.instagram.com/kabeerchaturvedi/", icon: faInstagram },
];

export const experience = [
  {
    role: "Internship",
    company: "Ernst & Young",
    dates: "May to July 2017",
    points: [
      "Created a project from scratch which generates a SPA from JSON mapped to MySQL to fetch and store data with custom events and validations which increased the efficiency of application by 30%.",
      "JavaScript, HTML5, NodeJS along with MySQL were used to create the project.",
    ],
  },
  {
    role: "Senior Analyst",
    company: "Capgemini",
    dates: "September 2018 to 2022",
    points: [
      "Developed and implemented innovative UAC features, exceeding industry standards, achieving 100% compliance, and boosting customer satisfaction by 27%.",
      "Streamlined frontend by rewriting common components, saving 25% of development time. Utilized Angular 5, JavaScript, and HTML5 for validations, enhancements, and bug fixes.",
    ],
  },
  {
    role: "Senior Associate Consultant",
    company: "Infosys",
    dates: "May 2022 to present",
    points: [
      "Developed a user-friendly and visually appealing UI by implementing it from scratch.",
      "Successfully resolved bugs, implemented validations, and implemented enhancements to ensure smooth functioning of the application.",
      "Utilized React, SharePoint, PNP/SPFx, REST API, and TypeScript.",
    ],
  },
];

export const education = [
  {
    degree: "10th Degree",
    school: "St. Anselm's School",
    dates: "2012",
    text: "I am a 10th passed student of St. Anselm's School from CBSE board with a CGPA of 8.0.",
  },
  {
    degree: "12th Degree",
    school: "St. Anselm's School",
    dates: "2014",
    text: "I completed my 12th from St. Anselm's School.",
  },
  {
    degree: "Bachelor Degree",
    school: "SKIT",
    dates: "2014 to 2018",
    text: "I did my Bachelors in Information Technology Engineering from SKIT in 2018.",
  },
];

export const technologies = [
  { name: "Angular", logo: "angular.svg" },
  { name: "React", logo: "react.webp" },
  { name: "MongoDB", logo: "mongodb.webp" },
  { name: "NodeJS", logo: "nodejs.webp" },
  { name: "Webpack", logo: "webpack.webp" },
  { name: "Gulp", logo: "gulp.webp" },
  { name: "Grunt", logo: "grunt.webp" },
  { name: "Bower", logo: "bower.webp" },
  { name: "HTML 5", logo: "html5.webp" },
  { name: "JavaScript", logo: "javascript.webp" },
  { name: "CSS3", logo: "css3.webp" },
  { name: "Bootstrap", logo: "bootstrap.webp" },
  { name: "Materialize", logo: "materialize.webp" },
  { name: "MySQL", logo: "mysql.webp" },
  { name: "OracleDB", logo: "oracledb.webp" },
  { name: "GitHub", logo: "github.webp" },
];

export const projects = [
  {
    title: "Corona tracker",
    text: "This project was made on ReactJS, along with the help of NodeJS in which the user could select different countries and see the live status of covid patients. The data is fetched from the API and we'll create cards displaying the statistics as well as charts.",
    stack: ["ReactJS", "Charts.js", "Material UI"],
    link: "https://kabeerchaturvedi.github.io/Corona-tracker/",
    image: { src: "/images/corona-tracker.webp", alt: "Covid tracker showing case counts and a chart", width: 850, height: 850 },
  },
  {
    title: "Data dashboard",
    text: "The data was represented in different forms of charts and was displayed according to the data present in the backend.",
    stack: ["NodeJS", "Express", "MySQL"],
    image: { src: "/images/data-dashboard.webp", alt: "Dashboard with charts and a map of India", width: 1273, height: 770 },
  },
];

export const contact = [
  "I'm a result oriented individual with hunger and passion to achieve greater height by creating value to the users.",
  "I'm currently open for new opportunities. Would you like to discuss any new opportunity?",
];
