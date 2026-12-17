/**
 * EDIT HERE: verified founder information.
 *
 * Everything is intentionally empty. The About page renders a neutral
 * "founder-led" section until `name` is filled in, and then shows the full
 * profile. Only add information you can verify. `photo` should be a path in
 * /public (for example "/founder.jpg").
 */
export type Founder = {
  name: string | null;
  role: string;
  bio: string[];
  photo: string | null;
  location: string | null;
  links: { label: string; href: string }[];
};

export const founder: Founder = {
  name: null,
  role: "Founder",
  bio: [],
  photo: null,
  location: null,
  links: [],
};
