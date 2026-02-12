import TEMPLATE_ONE_IMG from "../assets/template-one.jpg";
import TEMPLATE_TWO_IMG from "../assets/template-two.jpg";
import TEMPLATE_THREE_IMG from "../assets/template-three.png";

export const resumeTemplates = [
  {
    id: "01",
    thumbnailImg: TEMPLATE_ONE_IMG,
    colorPaletteCode: "themeOne",
  },
  {
    id: "02",
    thumbnailImg: TEMPLATE_TWO_IMG,
    colorPaletteCode: "themeTwo",
  },
  {
    id: "03",
    thumbnailImg: TEMPLATE_THREE_IMG,
    colorPaletteCode: "themeThree",
  },
];

export const themeColorPalette = {
  themeOne: [
    ["#EBFDFF", "#A1F4FD", "#CEFAFE", "#00B8DB", "#4A5565"],

    ["#E9FBF8", "#BAEFE7", "#93E2DA", "#2AC9A0", "#3D4C5A"],
    ["#F5F4FF", "#E0DBFF", "#C9C2F8", "#8579D1", "#4B4B5C"],
    ["#F0FAFF", "#D6F0FF", "#AFDEFF", "#3399FF", "#445361"],
    ["#FFF5F7", "#FFE0EC", "#FAC6D4", "#F6729C", "#5A5A5A"],
    ["#F9FAFB", "#E4E7EB", "#CBD5E0", "#7F9CF5", "#2D3748"],

    ["#F4FFFD", "#D3FDF2", "#B0E9D4", "#34C79D", "#384C48"],
    ["#FFF7F0", "#FFE6D9", "#FFD2BA", "#FF9561", "#4C4743"],
    ["#F9FCFF", "#E3F0F9", "#C0DDEE", "#6CA6CF", "#46545E"],
    ["#FFFDF6", "#FFF4D7", "#FFE7A0", "#FFD000", "#57534E"],
    ["#EFFCFF", "#C8F0FF", "#99E0FF", "#007BA7", "#2B3A42"],

    ["#F7F7F7", "#E4E4E4", "#CFCFCF", "#4A4A4A", "#222222"],
    ["#E3F2FD", "#90CAF9", "#a8d2f4", "#1E88E5", "#0D47A1"],
  ],
};

export const DUMMY_RESUME_DATA = {
  profileInfo: {
    profileImg: null,
    previewUrl: "",
    fullName: "Towkeer Ahmad",
    designation: "Senior-Software Engineer",
    summary:
      "Passionate and results-driven developer with 6+ years of experience ",
  },
  contactInfo: {
    email: "towkeerahmad@gmail.com",
    phone: "8898398392",
    location: "Rainaware Srinagar",
    linkedin: "https://linkedin.com/towkeerahmad",
    github: "https://github.com/towkweer",
    website: "https://portfolio.com",
  },
  workExperience: [
    {
      company: "Google",
      role: "Senior Frontend Developer",
      startDate: "2022-03",
      endDate: "2025-04",
      description: "Leading in front the team of frontend engineers",
    },
    {
      company: "Microsoft",
      role: "Senior Frontend Developer",
      startDate: "2022-03",
      endDate: "2025-04",
      description: "Leading in front the team of frontend engineers",
    },
    {
      company: "Gold Sach",
      role: "Senior Frontend Developer",
      startDate: "2022-03",
      endDate: "2025-04",
      description: "Leading in front the team of frontend engineers",
    },
  ],
  education: [
    {
      degree: "Btech",
      institution: "Tech University",
      startDate: "2022-03",
      endDate: "2025-04",
    },
    {
      degree: "M.Sc",
      institution: "Tech University",
      startDate: "2025-03",
      endDate: "2028-04",
    },
    {
      degree: "HighSchool Diploma",
      institution: "Tech University",
      startDate: "2018-03",
      endDate: "2022-04",
    },
  ],
  skills: [
    { name: "Java", progress: 95 },
    { name: "JavaScript", progress: 90 },
    { name: "React", progress: 85 },
    { name: "Node js", progress: 99 },
    { name: "MongoDb", progress: 90 },
  ],
  projects: [
    {
      title: "Project Manager App",
      description: "A task and team Mangement App",
      github: "github.com",
    },
    {
      title: "Resume Builder app",
      description: "A resume builder App",
      github: "github.com",
    },
  ],
  certifications: [
    {
      title: "Python",
      issuer: "Microsoft",
      year: "2024",
    },
    {
      title: "C#",
      issuer: "Google",
      year: "2025",
    },
    {
      title: "PHP",
      issuer: "Microsoft",
      year: "2023",
    },
  ],
  languages: [
    { name: "English", progress: 100 },
    { name: "Urdu", progress: 100 },
    { name: "Kashmiri", progress: 100 },
  ],
  interests: ["reading", "OSC", "Gaming"],
};
