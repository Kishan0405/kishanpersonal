export interface PersonalInfo {
  name: string;
  role: string;
  bio: string;
  photo: string;
  cvLink: string;
  github?: string;
  linkedin?: string;
  email?: string;
}

export const personalInfo: PersonalInfo = {
  name: "Kishan Raj",
  role: "BT & AI Enthusiast • Web Developer",
  bio: "3rd-year B.Tech student pursuing Biotechnology Engineering and passionate about creating optimized web (static & dynamic), AI-Service based web technology. My creative goal to bring changes in the biological sciences and technology.",
  photo: "/profile.jpeg",
  cvLink: "/resume.pdf",
  github: "https://github.com/Kishan0405",
  linkedin: "https://www.linkedin.com/in/kishanbantakal/",
  email: "kishanbantakal@gmail.com",
};