export type HeroSection = {
  eyebrow?: string;
  title: string;
  text: string;
  primaryLabel?: string;
  secondaryLabel?: string;
};

export type FeatureItem = {
  title: string;
  description: string;
  icon?: string;
  href?: string;
};

export type ListItem = {
  title: string;
  description?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type PackageItem = {
  title: string;
  price: string;
  duration: string;
  description: string;
};

export type GalleryItem = {
  image: string;
  title: string;
};
