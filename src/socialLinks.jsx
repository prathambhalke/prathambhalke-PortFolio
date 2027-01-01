import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";
import { BsPersonLinesFill } from "react-icons/bs";

export const RESUME_URL = "/Prathamesh_Bhalke_Resume.pdf";

export const socialLinks = [
  { name: "LinkedIn", Icon: FaLinkedin, color: "bg-blue-600", link: "https://www.linkedin.com/in/prathameshb11" },
  { name: "GitHub", Icon: FaGithub, color: "bg-gray-600", link: "https://github.com/prathambhalke" },
  { name: "Mail", Icon: AiOutlineMail, color: "bg-red-600", link: "mailto:bhalkeprathamesh11@gmail.com" },
  { name: "Twitter", Icon: FaTwitter, color: "bg-blue-500", link: "https://twitter.com/prathambhalke" },
  { name: "Resume", Icon: BsPersonLinesFill, color: "bg-green-600", link: RESUME_URL },
];
