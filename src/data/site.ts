// Shared links and the project list. The project order here drives the footer
// and the previous/next buttons on every case study.

export const links = {
  email: 'mailto:timchege3@gmail.com',
  linkedin: 'https://linkedin.com/in/timchege',
  // One-page version, "Brief Résumé" in the header.
  resume: 'https://drive.google.com/file/d/1FuAphmK_IQ_HylKuNgiamXPwbx06kqSw/view?usp=sharing',
  // The design has no address for the full CV yet. Add it here and the header
  // item becomes a working link on every page.
  fullCv: undefined as string | undefined,
  industrialDesign: 'https://drive.google.com/file/d/1q0KF0kQzJtI1CfebJN4cA3iVanqCTsvG/view?usp=sharing',
};

export const projects = [
  { name: 'Microsoft AI Agents and Autopilots', href: '/microsoft-ai-agents' },
  { name: 'Microsoft 365 Companions', href: '/microsoft-365-companions' },
  { name: 'Office 365 Search', href: '/microsoft-search' },
  { name: 'FieldPro App', href: '/fieldpro-mobile-app' },
  { name: 'FieldPro Digital Marketing', href: '/fieldpro-digital-marketing' },
  { name: 'Wowzi Digital Marketing', href: '/wowzi-digital-marketing' },
] as const;

export type ProjectHref = (typeof projects)[number]['href'];

/** The address visitors see: /microsoft-search, not /microsoft-search.html. */
export const cleanPath = (pathname: string) =>
  pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1');
