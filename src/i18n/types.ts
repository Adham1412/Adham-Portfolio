import type { AcademicSubjectId, BeyondLinkKey, CreativeItemId } from '../data/personal';
import type { ProjectCategory, ProjectId, ProjectStatusKey } from '../data/projects';
import type { ExpertiseId, TechCategoryId } from '../data/technologies';

export type Language = 'uz' | 'en' | 'ru';

export interface ProjectTranslation {
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  implemented?: string[];
  planned?: string[];
}

export interface TranslationDictionary {
  seo: {
    title: string;
    description: string;
  };
  a11y: {
    skipToContent: string;
    languageSelector: string;
    primaryNav: string;
    mobileNav: string;
    openProjectDetails: string;
    closeModal: string;
    copyEmail: string;
    copied: string;
    visitWebsite: string;
    viewGithub: string;
    switchToLight: string;
    themeSelector: string;
    themeLight: string;
    themeGlass: string;
    autoThemeClock: string;
    authorPhotoAlt: string;
  };
  nav: {
    home: string;
    projects: string;
    about: string;
    contact: string;
  };
  hero: {
    label: string;
    headline: string;
    description: string;
    philosophy: string;
    ctaProjects: string;
    ctaConnect: string;
    locationLine: string;
    signature: {
      modes: {
        ai: { label: string; caption: string; focus: string };
        automation: { label: string; caption: string; focus: string };
        products: { label: string; caption: string; focus: string };
      };
      workspaceTag: string;
    };
  };
  projects: {
    sectionTitle: string;
    sectionSubtitle: string;
    designPreviewLabel: string;
    liveScreenshotLabel: string;
    allTab: string;
    categories: Record<ProjectCategory, string>;
    statuses: Record<ProjectStatusKey, string>;
    showAll: string;
    showLess: string;
    details: {
      overview: string;
      highlights: string;
      implemented: string;
      planned: string;
      stack: string;
      links: string;
      scanQr: string;
      noExternalLinks: string;
      previewNotice: string;
    };
    items: Record<ProjectId, ProjectTranslation>;
  };
  about: {
    sectionTitle: string;
    headline: string;
    bio: string;
    vibeCodingLead: string;
    capabilitiesTitle: string;
    capabilities: string[];
    helpTitle: string;
    helpItems: string[];
    facts: {
      locationLabel: string;
      locationValue: string;
      educationLabel: string;
      educationValue: string;
      experienceLabel: string;
      experienceValue: string;
      focusLabel: string;
      focusValue: string;
      approachLabel: string;
      approachValue: string;
    };
  };
  tour: {
    agentButtonLabel: string;
    agentAriaLabel: string;
    activeBadge: string;
    movingTo: string;
    introBadge: string;
    introTitle: string;
    introSubtitle: string;
    introStageIdentity: string;
    introStageVibeCoding: string;
    introStageCapabilities: string;
    introStageTransition: string;
    stageMedia: string;
    stageOverview: string;
    stageDetails: string;
    stageLinks: string;
    play: string;
    pause: string;
    previousProject: string;
    nextProject: string;
    closeTour: string;
    switchProjectHint: string;
    toggleSubtitles: string;
    liveExplanation: string;
    introJumpLabel: string;
    closingBadge: string;
    closingTitle: string;
    closingJumpLabel: string;
    closingStagePlatforms: string;
    closingStageOfficial: string;
    closingStageReferrals: string;
    closingStageSocials: string;
    socialChannelsHeading: string;
  };
  expertise: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: Record<ExpertiseId, { title: string; description: string }>;
  };
  stack: {
    sectionTitle: string;
    sectionSubtitle: string;
    categories: Record<TechCategoryId, string>;
  };
  creative: {
    sectionTitle: string;
    sectionSubtitle: string;
    officialBadge: string;
    officialVerificationNote: string;
    items: Record<
      CreativeItemId,
      {
        label: string;
        title: string;
        description: string;
        links?: Array<{ key: BeyondLinkKey; prefix: string; label: string }>;
        referralNote?: string;
        referralLinks?: Array<{ key: BeyondLinkKey; label: string }>;
      }
    >;
  };
  education: {
    sectionTitle: string;
    university: string;
    faculty: string;
    field: string;
    status: string;
    subjectsHeading: string;
    subjects: Record<AcademicSubjectId, string>;
  };
  contact: {
    headline: string;
    description: string;
    channelsTitle: string;
    emailLabel: string;
    githubLabel: string;
    telegramLabel: string;
    instagramLabel: string;
    youtubeLabel: string;
    linkedinLabel: string;
    websiteLabel: string;
    notConfiguredHint: string;
    copyEmailBtn: string;
    emailCopied: string;
    brief: {
      title: string;
      topicLabel: string;
      topics: string[];
      namePlaceholder: string;
      messagePlaceholder: string;
      copyBrief: string;
      copiedBrief: string;
      sendEmail: string;
    };
  };
  footer: {
    copyright: string;
    location: string;
    backToTop: string;
  };
}
