export type Social = { label: string; href: string };
export type Stat = { value: string; label: string };

export type Profile = {
  name: string;
  /** Part of `name` rendered in blue in the hero. Must appear in `name`. */
  highlight: string;
  tagline: string;
  /** Hero subtext; keep it under ~20 words. */
  bio: string;
  photo: string;
  github: string;
  email?: string;
  /** Path to a PDF in public/, e.g. "/cv.pdf". The CV button only shows when set. */
  cv?: string;
  socials: Social[];
  /** 2-4 real numbers shown under the hero. */
  stats: Stat[];
};

export const profile: Profile = {
  name: "Akhlaqul Muhammad Fadwa",
  highlight: "Fadwa",
  tagline: "// HALO, SAYA",
  bio: "Mahasiswa Teknik Informatika Universitas Riau dan Co-Founder Wibusoft. Berpengalaman mengembangkan REST API dan aplikasi web dengan TypeScript, PHP, Laravel, dan Next.js.",
  photo: "/profile-img.jpg",
  github: "https://github.com/zennn08",
  email: "am.fadwa15@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/akhlaqul-muhammad-fadwa/" },
    { label: "Instagram", href: "https://instagram.com/a_muhammad_f15" },
  ],
  stats: [
    { value: "130K+", label: "pengguna Wibusoft" },
    { value: "110K+", label: "unduhan npm" },
  ],
};
