export interface SiteConfig {
  title: string;
  slogan: string;
  description?: string;
  site: string;
  social: {
    github?: string;
    linkedin?: string;
    email?: string;
    rss?: boolean;
  };
  googleAnalysis?: string;
  search?: boolean;
}

export const siteConfig: SiteConfig = {
  site: "https://dinospacedive.com/",
  title: "Dino Space Dive",
  slogan: "Dino Space Dive",
  description:
    "Alejandro Hernández Padrón — Founding AI Engineer @ Bytefo (TravelRuter), Coding-Agent Harnesses (jeito), and 5 years Enterprise AppSec for Salesforce.",
  social: {
    github: "https://github.com/alehdezp",
    linkedin: "https://www.linkedin.com/in/alejandro-hernandez-padron/",
    email: "alehpadron@gmail.com",
    rss: true,
  },
  googleAnalysis: "",
  search: true,
};
// <reference types="astro/client" />
