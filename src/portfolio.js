/* -----------------------------
   Personal Portfolio Configuration
   Created for Vollala Pravalika
--------------------------------*/

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

// ================== Splash Screen ==================
const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000
};

// ================== Illustration Section ==================
const illustration = { animated: true };

// ================== Greeting Section ==================
const greeting = {
  username: "Vollala Pravalika",
  title: "Hi there, I'm Pravalika 👩‍💻",
  subTitle: emoji(
    "An innovative and detail-oriented Information Technology student passionate about Artificial Intelligence and Machine Learning..."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1EK5b_W8rGGPnSathHZhfSlhuV6XLMLDb/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true
};


// ================== Social Media Links ==================
const socialMediaLinks = {
  github: "https://github.com/Pravalika-26",
  linkedin: "https://www.linkedin.com/in/pravalika-vollala/",
  gmail: "pravalikavollala08@gmail.com",
  
  display: true
};

// ================== Skills Section ==================
const skillsSection = {
  title: "What I Do",
  subTitle: "AI & ML Developer | Software Engineer | Data Enthusiast",
  skills: [
    emoji("⚡ Build machine learning and deep learning models for intelligent decision-making"),
    emoji("⚡ Design and develop AI-driven web and software applications"),
    emoji("⚡ Perform data preprocessing, model optimization, and result visualization"),
    emoji("⚡ Develop predictive systems for real-world use cases like code understanding and RUL estimation")
  ],
  softwareSkills: [
    { skillName: "Python", fontAwesomeClassname: "fab fa-python" },
    { skillName: "Java", fontAwesomeClassname: "fab fa-java" },
    { skillName: "SQL", fontAwesomeClassname: "fas fa-database" },
    { skillName: "Scikit-Learn", fontAwesomeClassname: "fas fa-brain" },
    { skillName: "Pandas", fontAwesomeClassname: "fas fa-table" },
    { skillName: "NumPy", fontAwesomeClassname: "fas fa-square-root-alt" },
    { skillName: "Matplotlib", fontAwesomeClassname: "fas fa-chart-line" },
    { skillName: "TensorFlow", fontAwesomeClassname: "fas fa-network-wired" },
    { skillName: "HTML5", fontAwesomeClassname: "fab fa-html5" },
    { skillName: "CSS3", fontAwesomeClassname: "fab fa-css3-alt" },
    { skillName: "JavaScript", fontAwesomeClassname: "fab fa-js" },
    { skillName: "VS Code", fontAwesomeClassname: "fas fa-code" }
  ],
  display: true
};

// ================== Education Section ==================
const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Chaitanya Bharathi Institute of Technology, Hyderabad",
      logo: require("./assets/images/cbitLogo.png"),
      subHeader: "Bachelor of Engineering in Information Technology",
      duration: "2022 - 2026",
      desc: "CGPA: 9.04. Gaining strong theoretical and practical knowledge in AI, ML, and software development.",
      descBullets: [
        "Worked on academic projects focusing on AI-driven systems and predictive modeling.",
        "Actively participated in research-based initiatives and machine learning projects."
      ]
    }
  ]
};

// ================== Tech Stack Section ==================
const techStack = {
  viewSkillBars: true,
  experience: [
    { Stack: "Machine Learning / Deep Learning", progressPercentage: "90%" },
    { Stack: "Software Development", progressPercentage: "85%" },
    { Stack: "Data Analysis & Visualization", progressPercentage: "80%" }
  ],
  displayCodersrank: false
};

// ================== Work Experience ==================
const workExperiences = {
  display: true,
  experience: [
    {
      role: "Project Intern",
      company: "DRDO - Research Centre Imarat (RCI)",
      companylogo: require("./assets/images/drdoLogo.png"),
      date: "Jun 2025 – Jul 2025",
      desc: "Designed and implemented AI-driven models for predictive analysis and data optimization in a collaborative environment.",
      descBullets: [
        "Enhanced model accuracy by 10–15% through feature engineering and algorithm tuning.",
        "Developed robust ML pipelines for data processing, training, and deployment."
      ]
    },
    {
      role: "Web Developer Intern",
      company: "Code Sprint",
      companylogo: require("./assets/images/codeSprintLogo.png"),
      date: "Jan 2023 – Mar 2023",
      desc: "Developed a MERN-stack web application for plant disease prediction using integrated ML models with 98% accuracy."
    }
  ]
};

// ================== Open Source ==================
const openSource = {
  showGithubProfile: "true",
  display: true
};

// ================== Big Projects ==================
const bigProjects = {
  title: "Projects",
  subtitle: "A selection of projects highlighting my AI & ML expertise",
  projects: [
    {
      image: require("./assets/images/codeCommentLogo.png"),
      projectName: "AI-Driven Code Comment Generator",
      projectDesc:
        "A machine learning-based system that generates context-aware comments for Java code.",
      footerLink: [
        { name: "GitHub", url: "https://github.com/Pravalika-26/code-comment-generator" }
      ]
    },
    {
      image: require("./assets/images/plantDiseaseLogo.png"),
      projectName: "Plant Disease Prediction Web App",
      projectDesc:
        "MERN stack web app that predicts plant diseases using trained ML models for real-time detection.",
      footerLink: [
        { name: "GitHub", url: "https://github.com/Pravalika-26/plant-disease-prediction" }
      ]
    },
    {
      image: require("./assets/images/rulLogo.png"),
      projectName: "Remaining Useful Life (RUL) Prediction",
      projectDesc:
        "Implemented CNN-LSTM models to predict machine component lifespan using NASA CMAPSS dataset.",
      footerLink: [
        { name: "GitHub", url: "https://github.com/Pravalika-26/rul-prediction" }
      ]
    },
    {
      image: require("./assets/images/authorPredictionLogo.png"),
      projectName: "Java Author Prediction System",
      projectDesc:
        "An ensemble ML model that predicts authorship of Java programs using extracted lexical and AST features.",
      footerLink: [
        { name: "GitHub", url: "https://github.com/Pravalika-26/java-author-prediction" }
      ]
    }
  ],
  display: true
};

// ================== Achievements Section ==================
const achievementSection = {
  title: emoji("Achievements & Certifications 🏆"),
  subtitle: "Courses and certifications reflecting my interest in AI, ML, and IoT.",
  achievementsCards: [
    {
      title: "AWS Cloud Technology Consultant",
      subtitle: "Completed Coursera specialization (Jan 2025)",
      image: require("./assets/images/awsLogo.png"),
      imageAlt: "AWS Logo",
      footerLink: [
        {
          name: "View Certificate",
          url: "https://coursera.org/share/cc0d359f43bcbe4e02dff0508a223530"
        }
      ]
    },
    {
      title: "Industrial IoT Markets and Security",
      subtitle: "Coursera certification (Apr 2025)",
      image: require("./assets/images/iotLogo.png"),
      imageAlt: "IoT Logo",
      footerLink: [
        {
          name: "View Certificate",
          url: "https://coursera.org/share/31b4f4cedc39f2b01eaf19817f2d25ad"
        }
      ]
    }
  ],
  display: true
};

// ================== Blogs Section ==================
const blogSection = {
  title: "Blogs",
  subtitle:
    "I enjoy documenting my learnings in AI, machine learning, and software development.",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

// ================== Talks Section ==================
const talkSection = { title: "Talks", subtitle: "", talks: [], display: false };

// ================== Podcast Section ==================
const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "Sharing thoughts on AI, coding, and innovation.",
  podcast: [],
  display: false
};

// ================== Resume Section ==================
const resumeSection = {
  title: "Resume",
  subtitle: "view my latest résumé below.",
  display: true
};

// ================== Contact Info ==================
const contactInfo = {
  title: emoji("Reach Out to Me ☎️"),
  subtitle:
    "Let’s collaborate on exciting AI and software projects — or just say hello!",
  number: "+91 9676606581", // ← Replace with your actual number
  email_address: "pravalikavollala08@gmail.com", // ← Replace with your real email
  linkedin: "www.linkedin.com/in/pravalika-vollala-53468b28b", // ← Replace with your LinkedIn profile
  github: "https://github.com/Pravalika-26", // Optional but recommended
  location: "Hyderabad, India" // Optional
};


// ================== Twitter Section ==================
const twitterDetails = { userName: "", display: false };

// ================== Hireable Flag ==================
const isHireable = true;

// ================== Export ==================
export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
