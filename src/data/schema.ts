// Structured data (schema.org), which tells search engines who Tim is and what
// each page is about. Nothing here shows on the page. Every fact below also
// appears on the site or in the résumé, so update it when those change.
import { links } from './site';

interface PageInfo {
  url: string;
  title: string;
  description: string;
  image: string;
}

const language = 'en-GB';
const ids = (url: string) => {
  const home = new URL('/', url).href;
  return { home, person: `${home}#person`, website: `${home}#website` };
};

const person = (url: string) => ({
  '@type': 'Person',
  '@id': ids(url).person,
  name: 'Tim Chege',
  url: ids(url).home,
  jobTitle: 'Senior AI Product Designer',
  description: 'AI design expert creating valuable products that meet user needs and deliver business goals.',
  sameAs: [links.linkedin],
  knowsAbout: [
    'Product design',
    'User experience design',
    'AI agents',
    'UX research',
    'UI design',
    'Design systems',
    'Prototyping',
    'Usability testing',
    'Design leadership',
  ],
  alumniOf: ['Royal Melbourne Institute of Technology', 'The Glasgow School of Art', 'Liverpool John Moores University'].map(
    (name) => ({ '@type': 'CollegeOrUniversity', name }),
  ),
});

const website = (url: string) => ({
  '@type': 'WebSite',
  '@id': ids(url).website,
  url: ids(url).home,
  name: 'Tim Chege',
  alternateName: 'Tim Chege portfolio',
  inLanguage: language,
  publisher: { '@id': ids(url).person },
});

// "<" is escaped so text can never close the script element early.
const print = (...graph: object[]) => JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');

export const homeSchema = ({ url, title, description }: PageInfo) =>
  print(website(url), person(url), {
    '@type': 'ProfilePage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: language,
    isPartOf: { '@id': ids(url).website },
    mainEntity: { '@id': ids(url).person },
  });

export const caseStudySchema = ({ url, title, description, image }: PageInfo) => {
  const headline = title.replace(' | Tim Chege', '');
  return print(
    website(url),
    person(url),
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline,
      description,
      image,
      inLanguage: language,
      author: { '@id': ids(url).person },
      publisher: { '@id': ids(url).person },
      isPartOf: { '@id': ids(url).website },
      mainEntityOfPage: url,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Projects', item: ids(url).home },
        { '@type': 'ListItem', position: 2, name: headline, item: url },
      ],
    },
  );
};
