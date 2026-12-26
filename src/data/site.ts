// Shared links and the project list. The project order here drives the footer,
// the previous/next buttons on every case study, and the sitemap.
// `share` is the image in src/assets/images/ shown when a project's link is shared.

export const links = {
  email: 'mailto:timchege3@gmail.com',
  linkedin: 'https://linkedin.com/in/timchege',
  // These two files are in public/. To update one, replace the file and keep its
  // name, so links people already have keep working.
  resume: '/tim-chege-resume.pdf',
  fullCv: '/tim-chege-full-cv.pdf',
  // The names people see when the two files download.
  resumeName: 'Tim_Chege_Senior_AI_Product_Designer_1_Pager_Resume_Dec_2026.pdf',
  fullCvName: 'Tim_Chege_Senior_AI_Product_Designer_Full_CV_Dec_2026.pdf',
  microsoft: 'https://microsoft.design',
  optimetriks: 'https://fieldproapp.com',
  honePd: 'https://honepd.com',
  industrialDesign: 'https://drive.google.com/uc?export=download&id=1q0KF0kQzJtI1CfebJN4cA3iVanqCTsvG',
};

export const projects = [
  {
    name: 'Copilot Agents and Autopilots',
    href: '/microsoft-ai-agents',
    share: { file: 'ag-researcher.jpg', alt: 'The Researcher agent showing its progress above the Windows 11 taskbar' },
  },
  {
    name: 'Microsoft 365 Companions',
    href: '/microsoft-365-companions',
    share: { file: 'co-desktop.jpg', alt: 'The People, Files and Calendar companions open side by side on a Windows 11 desktop' },
  },
  {
    name: 'Office 365 Search',
    href: '/microsoft-search',
    share: { file: 'se-monitor.webp', alt: 'The Office is becoming Microsoft 365 welcome page on a desktop monitor' },
  },
  {
    name: 'FieldPro App',
    href: '/fieldpro-mobile-app',
    share: { file: 'app-phones.webp', alt: 'Three phones showing the FieldPro customers, workflows and stock check screens' },
  },
  {
    name: 'FieldPro Digital Marketing',
    href: '/fieldpro-digital-marketing',
    share: { file: 'fp-macbook.webp', alt: 'FieldPro marketing website on a laptop' },
  },
  {
    name: 'Wowzi Digital Marketing',
    href: '/wowzi-digital-marketing',
    share: { file: 'wz-macbook.webp', alt: 'Wowzi marketing website on a laptop' },
  },
] as const;

export type ProjectHref = (typeof projects)[number]['href'];

/** The address visitors see: /microsoft-search, not /microsoft-search.html. */
export const cleanPath = (pathname: string) =>
  pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1');
