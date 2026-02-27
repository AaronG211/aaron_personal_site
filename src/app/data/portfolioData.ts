import {
  BrainCircuit,
  Code2,
  Database,
  FileText,
  Github,
  Globe,
  Linkedin,
  Mail,
  Twitter,
} from "lucide-react";
import rawData from "./portfolioData.json";

const iconMap: Record<string, any> = {
  BrainCircuit,
  Code2,
  Database,
  FileText,
  Github,
  Globe,
  Linkedin,
  Mail,
  Twitter,
};

// Single source of truth for portfolio content loaded from JSON.
// Icon strings from JSON are mapped to actual React components here.
export const portfolioData = {
  ...rawData,
  hero: {
    ...rawData.hero,
    socialLinks: rawData.hero.socialLinks.map((link: any) => ({
      ...link,
      icon: iconMap[link.icon as string] || Github,
    })),
  },
  about: {
    ...rawData.about,
    skills: rawData.about.skills.map((skill: any) => ({
      ...skill,
      icon: iconMap[skill.icon as string] || Code2,
    })),
  },
  contact: {
    ...rawData.contact,
    socialLinks: rawData.contact.socialLinks.map((link: any) => ({
      ...link,
      icon: iconMap[link.icon as string] || Github,
    })),
  },
};
