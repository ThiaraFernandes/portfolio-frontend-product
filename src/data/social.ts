import { Github, Linkedin, Mail } from "lucide-react";

export const EMAIL = "thiararfernandes@gmail.com";
export const GITHUB_URL = "https://github.com/ThiaraFernandes";
export const LINKEDIN_URL = "https://linkedin.com/in/thiarafernandes";

export const socials = [
  { label: "GitHub (abre em nova aba)", href: GITHUB_URL, Icon: Github },
  { label: "LinkedIn (abre em nova aba)", href: LINKEDIN_URL, Icon: Linkedin },
  { label: "Enviar e-mail", href: `mailto:${EMAIL}`, Icon: Mail },
];
