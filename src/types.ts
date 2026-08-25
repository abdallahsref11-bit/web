export interface Project {
  id: string;
  title: string;
  titleEn: string;
  category: string;
  categoryEn: string;
  description: string;
  descriptionEn: string;
  url: string;
  image: string;
  features: string[];
  techStack: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  role: string;
  clientType: string;
  completionYear: string;
  highlights: string;
  disclaimer?: string;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  idealFor: string;
  deliveryTime: string;
}

export interface Benefit {
  id: string;
  icon: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  impactMetric: string;
  impactLabel: string;
}
