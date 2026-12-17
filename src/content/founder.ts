/**
 * Founder profile for /about. Left empty on purpose: nothing about the founder is
 * published until the founder supplies it. Fill in the fields below (and add a
 * licensed portrait under /public if wanted) and the About page shows the profile.
 */
export type Founder = {
  name: string;
  role: string;
  bio: string[];
  photo: { src: string; alt: string } | null;
  links: { label: string; href: string }[];
};

export const founder: Founder | null = null;
