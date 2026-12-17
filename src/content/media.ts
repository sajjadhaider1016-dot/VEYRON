/**
 * Self-hosted photography and video. Every file in /public/media is listed here and in
 * MEDIA_CREDITS.md with its source and licence. All are stock media under the Unsplash
 * or Pexels licence: free for commercial use, no attribution required, but credited anyway.
 * None of them show VYRON staff, clients or offices.
 */

export type Photo = { src: string; width: number; height: number; alt: string; source: string };

export const photos = {
  towersUpward: { src: "/media/towers-upward.jpg", width: 2000, height: 1333, alt: "Glass office towers seen from street level against a pale sky", source: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab" },
  cityRiverDusk: { src: "/media/city-river-dusk.jpg", width: 2000, height: 1599, alt: "City river lined with high-rise buildings at dusk", source: "https://images.unsplash.com/photo-1519999482648-25049ddd37b1" },
  officeGlassCorridor: { src: "/media/office-glass-corridor.jpg", width: 2000, height: 1335, alt: "Empty modern office corridor with glass-walled meeting rooms", source: "https://images.unsplash.com/photo-1497366754035-f200968a6e72" },
  officeLoft: { src: "/media/office-loft.jpg", width: 2000, height: 1335, alt: "Empty open-plan office with a long meeting table and tall windows", source: "https://images.unsplash.com/photo-1497366811353-6870744d04b2" },
  dashboardScreens: { src: "/media/dashboard-screens.jpg", width: 2000, height: 1439, alt: "Screen showing business metrics and charts", source: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74" },
  analyticsLaptop: { src: "/media/analytics-laptop.jpg", width: 2000, height: 1333, alt: "Laptop displaying an analytics dashboard with charts", source: "https://images.unsplash.com/photo-1551288049-bebda4e38f71" },
  codeDarkLaptop: { src: "/media/code-dark-laptop.jpg", width: 2000, height: 1333, alt: "Source code on a laptop screen in a dark room", source: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b" },
  codeCloseup: { src: "/media/code-closeup.jpg", width: 2000, height: 1335, alt: "Close-up of Python source code on a monitor", source: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4" },
  circuitGlass: { src: "/media/circuit-glass.jpg", width: 2000, height: 1335, alt: "Illuminated circuit pattern on a glass surface", source: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b" },
  circuitBoard: { src: "/media/circuit-board.jpg", width: 2000, height: 1335, alt: "Close-up of a green circuit board with chips", source: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0" },
  serverRack: { src: "/media/server-rack.jpg", width: 2000, height: 1123, alt: "Server racks with network cabling in a data room", source: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31" },
  cardCatalog: { src: "/media/card-catalog.jpg", width: 2000, height: 1388, alt: "Wall of wooden card-catalogue drawers", source: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d" },
  documentPages: { src: "/media/document-pages.jpg", width: 2000, height: 1334, alt: "Scattered printed document pages", source: "https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14" },
  signingDocuments: { src: "/media/signing-documents.jpg", width: 2000, height: 1335, alt: "Person signing a paper document with a pen", source: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85" },
  modernHouseDusk: { src: "/media/modern-house-dusk.jpg", width: 2000, height: 1333, alt: "Modern house with lit windows at dusk", source: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c" },
  teamDeskOverhead: { src: "/media/team-desk-overhead.jpg", width: 2000, height: 1333, alt: "Overhead view of a shared desk with laptops and notebooks", source: "https://images.unsplash.com/photo-1519389950473-47ba0277781c" },
  agencyDesk: { src: "/media/agency-desk.jpg", width: 2000, height: 1281, alt: "Desk with a laptop, notebook and marketing book seen from above", source: "https://images.unsplash.com/photo-1533750516457-a7f992034fec" },
  darkDesk: { src: "/media/dark-desk.jpg", width: 2000, height: 1370, alt: "Minimal desk with a monitor in a dark room", source: "https://images.unsplash.com/photo-1510519138101-570d1dca3d66" },
  facadeNight: { src: "/media/facade-night.jpg", width: 2000, height: 1333, alt: "Modern building facade with repeating windows at night", source: "https://images.unsplash.com/photo-1501883824620-a2c97e2e319c" },
  archiveHall: { src: "/media/archive-hall.jpg", width: 2000, height: 1333, alt: "Grand arched hall with a high glass roof", source: "https://images.unsplash.com/photo-1522035508726-d50692a3bc87" },
  earthNight: { src: "/media/earth-night.jpg", width: 2000, height: 1331, alt: "Earth at night seen from orbit, with city lights", source: "https://images.unsplash.com/photo-1451187580459-43490279c0fa" },
} satisfies Record<string, Photo>;

export type Video = { src: string; poster: string; width: number; height: number; label: string; source: string };

export const videos = {
  towerClouds: { src: "/media/tower-clouds.mp4", poster: "/media/tower-clouds-poster.jpg", width: 1600, height: 900, label: "Aerial view looking down on skyscrapers through low cloud", source: "https://www.pexels.com/video/2818546/" },
  cityNight: { src: "/media/hero-city-night.mp4", poster: "/media/hero-city-night-poster.jpg", width: 1920, height: 1080, label: "Aerial view of a city at night", source: "https://www.pexels.com/video/27099636/" },
  engineerCode: { src: "/media/engineer-code.mp4", poster: "/media/engineer-code-poster.jpg", width: 1920, height: 1080, label: "Hands typing code on a laptop in a dark room", source: "https://www.pexels.com/video/13522186/" },
} satisfies Record<string, Video>;

/** Photo used for each service across the site. */
export const servicePhoto: Record<string, Photo> = {
  "ai-automation": photos.dashboardScreens,
  "ai-agents": photos.serverRack,
  "document-intelligence": photos.cardCatalog,
  "custom-ai-development": photos.codeDarkLaptop,
};

/** Photo used for each industry across the site. */
export const industryPhoto: Record<string, Photo> = {
  "business-operations": photos.cityRiverDusk,
  "professional-services": photos.officeGlassCorridor,
  startups: photos.teamDeskOverhead,
  "digital-agencies": photos.agencyDesk,
  "real-estate": photos.modernHouseDusk,
};

/** Photo used for each product page. */
export const productPhoto: Record<string, Photo> = {
  "vyron-ops": photos.dashboardScreens,
  insightdocs: photos.documentPages,
  pdfora: photos.signingDocuments,
};
