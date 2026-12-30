export type ProjectStatus =
  | "Public Source"
  | "Concept & Docs"
  | "Live & Docs";

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  approach: string;
  verifiedCapabilities: string[];
  currentStatus: string;
  scopeNote?: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  status: ProjectStatus;
  bannerSrc: string;
  bannerAlt: string;
  summary: string;
  tags: string[];
  primaryActionLabel: string;
  repoUrl: string;
  repoButtonLabel: string;
  liveUrl?: string;
  liveButtonLabel?: string;
  caseStudy: ProjectCaseStudy;
}

export interface SkillGroup {
  title: string;
  items: {
    name: string;
    level: "Learning" | "Practicing" | "Hands-on Experience";
  }[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  type: string;
  description: string;
  badge: string;
}

export interface LearningArea {
  step: number;
  title: string;
  focusLabel: string;
  description: string;
  topics: string[];
}

export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
  voicera: string;
}

export interface SiteDictionary {
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
  nav: {
    home: string;
    projects: string;
    about: string;
    skills: string;
    achievements: string;
    learning: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    supportingLine: string;
    description: string;
    metadata: string[];
    buttons: {
      exploreProjects: string;
      githubProfile: string;
      contactMe: string;
    };
    focusAreas: {
      label: string;
      value: string;
    }[];
  };
  projects: {
    sectionLabel: string;
    sectionTitle: string;
    sectionSubtitle: string;
    closeDetails: string;
    modalSections: {
      overview: string;
      problem: string;
      approach: string;
      verifiedCapabilities: string;
      currentStatus: string;
      technologies: string;
    };
    items: Project[];
  };
  about: {
    sectionLabel: string;
    sectionTitle: string;
    sectionSubtitle: string;
    paragraphs: string[];
    interestsTitle: string;
    interests: {
      title: string;
      desc: string;
    }[];
    cardCaption: {
      name: string;
      subtitle: string;
      location: string;
    };
  };
  skills: {
    sectionLabel: string;
    sectionTitle: string;
    sectionSubtitle: string;
    groups: SkillGroup[];
    note: string;
  };
  achievements: {
    sectionLabel: string;
    sectionTitle: string;
    sectionSubtitle: string;
    items: AchievementItem[];
  };
  learning: {
    sectionLabel: string;
    sectionTitle: string;
    sectionSubtitle: string;
    items: LearningArea[];
  };
  contact: {
    sectionLabel: string;
    sectionTitle: string;
    headline: string;
    subtext: string;
    emailButton: string;
    copyEmail: string;
    copied: string;
    channels: {
      name: string;
      type: "email" | "github" | "linkedin";
      label: string;
      description: string;
      actionText: string;
    }[];
  };
  footer: {
    designedBy: string;
    rights: string;
    backToTop: string;
    integrityNote: string;
  };
  common: {
    openMenu: string;
    closeMenu: string;
    skipToContent: string;
  };
}

export interface SiteData {
  identity: {
    fullName: string;
    displayName: string;
    githubUsername: string;
    college: string;
    gradYear: string;
    country: string;
  };
  links: SocialLinks;
  content: SiteDictionary;
}
