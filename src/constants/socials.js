import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { MdEmail } from "react-icons/md";

export const emailHref =
  "https://mail.google.com/mail/?view=cm&fs=1&to=nsaivignesh2005@gmail.com";

export const socials = [
  {
    icon: MdEmail,
    label: "Email",
    href: emailHref,
  },
  {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vignesh-naramgari-205177291",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    href: "https://github.com/vigneshnaramgari",
  },
  {
    icon: SiLeetcode,
    label: "LeetCode",
    href: "https://leetcode.com/vignesh_2210/",
  },
];
