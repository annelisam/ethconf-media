export const PRESS_EMAIL = "media@ethglobal.com";
export const LIVE_APPLICATION = "https://ethconf.com/apply/media";
export const EVENT_DATE = "June 14–15, 2027";
export const EVENT_CITY = "Javits Center, New York City";
export const TAGLINE = "World's largest institutional Ethereum event";

export const outlets = [
  "Bankless",
  "Boys Club",
  "Cointelegraph",
  "Milk Road",
  "The Block",
  "The Defiant",
  "WallStreetBets",
  "Coinage",
  "The Information",
] as const;

export const stats = [
  { value: "2,500+", label: "Attendees" },
  { value: "800+", label: "Companies" },
  { value: "150+", label: "Speakers" },
  { value: "53%", label: "C-suite attendees" },
  { value: "90%", label: "C-suite speakers" },
  { value: "60+", label: "Countries" },
  { value: "130+", label: "Sessions" },
] as const;

export const reasons = [
  {
    number: "01",
    title: "The room",
    body: "2,500+ attendees, 800+ companies, and 60+ countries. 53% of attendees are C-suite.",
  },
  {
    number: "02",
    title: "The program",
    body: "150+ speakers, with 90% of speakers at the C-suite, and 130+ sessions.",
  },
  {
    number: "03",
    title: "The setting",
    body: "June 14–15, 2027, at the Javits Center, 429 11th Avenue, New York, NY 10001.",
  },
  {
    number: "04",
    title: "The credential",
    body: "Accreditation is reserved for journalists and creators actively covering the Ethereum ecosystem. It is granted to outlets for editorial coverage.",
  },
] as const;

export const themeGroups = [
  {
    title: "Onchain capital markets",
    items: ["Stablecoins & Payments", "DeFi & 24/7 Markets", "Staking & Yield"],
  },
  {
    title: "Protocol & Infrastructure",
    items: ["Ethereum Roadmap", "Agentic Finance", "Privacy & Security"],
  },
  {
    title: "Institutions & Regulation",
    items: ["Banking Modernization", "Tokenization & RWA", "Digital Asset Policy"],
  },
] as const;

export const pastSpeakers = [
  { name: "Stani Kulechov", role: "CEO and Founder, Aave" },
  { name: "Hayden Adams", role: "Founder, Uniswap Labs" },
  {
    name: "Johnna Powell",
    role: "Managing Director and Head of Technology, Research and Innovation, DTCC",
  },
  { name: "Taylor Lindman", role: "Chief Counsel, Crypto Task Force, SEC" },
  { name: "Robbie Mitchnick", role: "Global Head of Digital Assets, BlackRock" },
  { name: "Joe Lubin", role: "CEO, Consensys" },
  { name: "Chris Giancarlo", role: "Former Chairman, CFTC" },
] as const;

export const rules = [
  {
    title: "Active coverage",
    body: "Accreditation is reserved for journalists and creators actively covering the Ethereum ecosystem.",
  },
  {
    title: "One pass per person",
    body: "Passes are non-transferable and tied to the applicant.",
  },
  {
    title: "No paid promotion",
    body: "Accreditation is for editorial coverage, not sponsored or paid content.",
  },
  {
    title: "Embargoes",
    body: "Any embargoed announcements shared on-site must be respected until the stated release time.",
  },
] as const;

export const steps = [
  {
    number: "01",
    title: "Submit the application",
    body: "The primary journalist or creator from the outlet submits the application. One pass per person.",
  },
  {
    number: "02",
    title: "Wait for review",
    body: "Review typically takes 2-4 weeks.",
  },
  {
    number: "03",
    title: "Receive a decision",
    body: "You will be notified by email with a decision.",
  },
  {
    number: "04",
    title: "Brief your colleagues",
    body: "Once accredited, you can share ticket codes with colleagues covering the event.",
  },
] as const;

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  span: "4" | "5" | "6" | "7" | "12";
};

export const heroPhoto: Photo = {
  src: "/photos/xhvh6.jpg",
  alt: "Three people seated for a filmed interview in the ETHConf media area, with a camera in the foreground and an ETHConf backdrop.",
  caption: "Interview set in the ETHConf media area",
  width: 2000,
  height: 1333,
  span: "7",
};

export const whyPhoto: Photo = {
  src: "/photos/5hhyw.jpg",
  alt: "A journalist interviewing a guest in the ETHConf media area.",
  caption: "Interview in the ETHConf media area",
  width: 2000,
  height: 1334,
  span: "5",
};

export const gallery: Photo[] = [
  { ...heroPhoto, span: "7" },
  { ...whyPhoto, span: "5" },
  {
    src: "/photos/main-stage-crowd.jpg",
    alt: "A full main stage house at ETHConf, with a speaker and the ETHConf wordmark on the screen.",
    caption: "Main stage at the Javits Center",
    width: 2000,
    height: 1333,
    span: "7",
  },
  {
    src: "/photos/fireside-main-stage.jpg",
    alt: "Two speakers in a fireside conversation on the main stage, in front of the ETHConf wordmark.",
    caption: "Fireside conversation on the main stage",
    width: 1600,
    height: 1067,
    span: "5",
  },
  {
    src: "/photos/main-hall.jpg",
    alt: "Wide view of the ETHConf hall, with attendees seated and a speaker on the main stage.",
    caption: "The hall during a main stage session",
    width: 2000,
    height: 1333,
    span: "12",
  },
  {
    src: "/photos/speaker-main-stage.jpg",
    alt: "A speaker on the ETHConf main stage, with June 2027 and New York City on the screen.",
    caption: "Speaker on the main stage",
    width: 2000,
    height: 1333,
    span: "4",
  },
  {
    src: "/photos/speaker-wordmark.jpg",
    alt: "A speaker with a microphone in front of the ETHConf wordmark.",
    caption: "Speaker in front of the ETHConf wordmark",
    width: 1600,
    height: 1067,
    span: "4",
  },
  {
    src: "/photos/panel-main-stage.jpg",
    alt: "Three panelists seated on the ETHConf main stage.",
    caption: "Panel on the main stage",
    width: 2000,
    height: 1125,
    span: "4",
  },
  {
    src: "/photos/audience-laughing.jpg",
    alt: "Attendees seated in the audience, smiling during a session.",
    caption: "Attendees in the audience",
    width: 1600,
    height: 1067,
    span: "6",
  },
  {
    src: "/photos/audience-rows.jpg",
    alt: "Rows of attendees seated during a main stage session.",
    caption: "Attendees during a main stage session",
    width: 2000,
    height: 1334,
    span: "6",
  },
  {
    src: "/photos/media-area-interview.jpg",
    alt: "Two people in armchairs talking in the ETHConf media area.",
    caption: "Conversation in the ETHConf media area",
    width: 1600,
    height: 1066,
    span: "5",
  },
  {
    src: "/photos/panel-close.jpg",
    alt: "A panelist seated on stage during a discussion.",
    caption: "Panelist on stage",
    width: 2000,
    height: 1333,
    span: "7",
  },
  {
    src: "/photos/javits-banner.jpg",
    alt: "Close view of the ETHConf banner at the Javits Center.",
    caption: "ETHConf banner at the Javits Center",
    width: 2000,
    height: 1333,
    span: "12",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
  placeholder?: boolean;
};

export const faqs: FaqItem[] = [
  {
    question: "When and where is ETHConf?",
    answer:
      "June 14–15, 2027, at the Javits Center, 429 11th Avenue, New York, NY 10001. ETHConf is a two-day conference in New York City.",
  },
  {
    question: "What are the hours?",
    answer:
      "Doors open at 8:30 AM. Programming runs until 6:00 PM daily. Networking events continue into the evening.",
  },
  {
    question: "Who produces ETHConf?",
    answer:
      "ETHConf is a two-day Ethereum conference produced by ETHGlobal. It is the world's largest institutional Ethereum event.",
  },
  {
    question: "Who can apply for a press credential?",
    answer:
      "Accreditation is reserved for journalists and creators actively covering the Ethereum ecosystem. Traditional Media covers staff and freelance journalists at an established outlet (newspaper, magazine, wire, TV, radio). New Media covers independent creators, podcasters, video hosts, and newsletter writers covering the Ethereum ecosystem.",
  },
  {
    question: "How does accreditation work?",
    answer:
      "Media accreditation is granted to outlets. The primary journalist or creator from the outlet should submit the application. Review typically takes 2-4 weeks. You will be notified by email with a decision. Once accredited, you can share ticket codes with colleagues covering the event.",
  },
  {
    question: "Are passes transferable?",
    answer:
      "No. Passes are non-transferable and tied to the applicant. One pass per person.",
  },
  {
    question: "Can accredited media publish sponsored content?",
    answer:
      "No. Accreditation is for editorial coverage, not sponsored or paid content.",
  },
  {
    question: "How are embargoes handled?",
    answer:
      "Any embargoed announcements shared on-site must be respected until the stated release time.",
  },
  {
    question: "Has the 2027 speaker lineup been announced?",
    answer:
      "The 2027 speaker lineup is to be announced. ETHConf lists 150+ speakers. Past speakers are published on ethconf.com/speakers.",
  },
  {
    question: "Is the schedule published?",
    answer: "The schedule is coming soon.",
  },
  {
    question: "What does a credential include on site?",
    answer:
      "Placeholder. On-site facilities and access details have not been published on this page.",
    placeholder: true,
  },
  {
    question: "Is there a fee for media credentials?",
    answer: "Placeholder. A fee policy has not been published on this page.",
    placeholder: true,
  },
  {
    question: "Where is the press kit?",
    answer: "Placeholder: press kit coming soon. A one-page press kit is not available on this page yet.",
    placeholder: true,
  },
  {
    question: "Who do I contact?",
    answer:
      "Write to media@ethglobal.com. The live application is at ethconf.com/apply/media.",
  },
];

export const cities = [
  "New York, United States",
  "Los Angeles, United States",
  "San Francisco, United States",
  "Washington, United States",
  "Chicago, United States",
  "Boston, United States",
  "Miami, United States",
  "Austin, United States",
  "Seattle, United States",
  "London, United Kingdom",
  "Paris, France",
  "Berlin, Germany",
  "Frankfurt, Germany",
  "Zurich, Switzerland",
  "Geneva, Switzerland",
  "Amsterdam, Netherlands",
  "Brussels, Belgium",
  "Dublin, Ireland",
  "Lisbon, Portugal",
  "Madrid, Spain",
  "Milan, Italy",
  "Stockholm, Sweden",
  "Copenhagen, Denmark",
  "Oslo, Norway",
  "Vienna, Austria",
  "Warsaw, Poland",
  "Dubai, United Arab Emirates",
  "Abu Dhabi, United Arab Emirates",
  "Tel Aviv, Israel",
  "Singapore, Singapore",
  "Hong Kong, Hong Kong",
  "Tokyo, Japan",
  "Seoul, South Korea",
  "Taipei, Taiwan",
  "Shanghai, China",
  "Beijing, China",
  "Mumbai, India",
  "Bengaluru, India",
  "Sydney, Australia",
  "Melbourne, Australia",
  "Toronto, Canada",
  "São Paulo, Brazil",
  "Mexico City, Mexico",
  "Buenos Aires, Argentina",
  "Lagos, Nigeria",
  "Nairobi, Kenya",
];

export const socials = [
  { label: "ETHConf on X", href: "https://x.com/ethconf" },
  { label: "ETHGlobal on LinkedIn", href: "https://www.linkedin.com/company/ethglobal/" },
  { label: "ETHGlobal on YouTube", href: "https://www.youtube.com/@ETHGlobal/playlists" },
  { label: "ETHGlobal on Instagram", href: "https://www.instagram.com/ethglobalcom/" },
] as const;
