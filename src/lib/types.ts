export type Project = {
  title: string;
  /** Short, punchy one-liner shown on cards and lists. */
  tagline: string;
  description: string;
  image: string;
  category: string;
  role: string;
  stack: string[];
  size: string;
  link: string;
  featured?: boolean;
};
