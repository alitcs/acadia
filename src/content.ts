import type { Category, Client, Project } from './models';
export type { Category } from './models';

export const business = {
  name: 'Acadia Drywall',
  phone: '647-210-0253',
  telephone: '+16472100253',
  url: 'https://acadiadrywall.ca',
  // Current coverage confirmed by the user; expand only as coverage changes.
  serviceArea: 'Newmarket, Ontario',
};

export const services = [
  {
    id: 'drywall',
    title: 'Drywall & interior walls',
    description: 'The foundation of a well-finished space. Interior wall installation for residential, commercial and industrial projects.',
    detail: 'Interior partitions · Demising walls',
    icon: 'wall',
  },
  {
    id: 'finishing',
    title: 'Taping & plastering',
    description: 'Careful joint work and smooth surfaces that let the finished space speak for itself.',
    detail: 'Joint finishing · Plaster work',
    icon: 'finish',
  },
  {
    id: 'framing',
    title: 'Wood & metal framing',
    description: 'Interior framing that gives your layout its shape, from new partitions to a complete interior build-out.',
    detail: 'Wood framing · Steel studs',
    icon: 'frame',
  },
  {
    id: 'ceilings',
    title: 'T-bar & feature ceilings',
    description: 'From suspended T-bar systems to detailed drywall ceilings, a thoughtful finish overhead.',
    detail: 'Suspended ceilings · Drywall details',
    icon: 'ceiling',
  },
  {
    id: 'insulation',
    title: 'Home insulation',
    description: 'Insulation as part of your interior project. Talk to us about the needs of your space and the scope of your renovation.',
    detail: 'Residential insulation',
    icon: 'insulation',
  },
];

export const categories: Category[] = ['All work', 'Residential', 'Commercial', 'Industrial'];

const projectArchive = [
  { id: 'residential-1', category: 'Residential', title: 'Architectural ceilings', description: 'Detailed ceilings, arched openings and interior wall finishing.', alt: 'Residential interior with arched windows, curved drywall ceilings and taped wall joints' },
  { id: 'commercial-9', category: 'Commercial', title: 'Commercial reception', description: 'Sculpted ceiling details and finished commercial interiors.', alt: 'Completed commercial reception area with circular ceiling features and a textured wall' },
  { id: 'industrial-2', category: 'Industrial', title: 'Metal stud framing', description: 'Metal stud framing and partition construction.', alt: 'Interior corridor with exposed metal stud framing before drywall installation' },
  { id: 'residential-3', category: 'Residential', title: 'Residential interiors', description: 'Finished residential ceilings and architectural details.', alt: 'Finished residential room with arched windows and a feature ceiling above a chandelier' },
  { id: 'commercial-7', category: 'Commercial', title: 'Detail, carried through.', description: 'Interior partitions and integrated ceiling features.', alt: 'Finished commercial corridor with circular lighted ceiling details and interior partitions' },
  { id: 'industrial-4', category: 'Industrial', title: 'Ready for what comes next.', description: 'Interior walls, finished ceilings and practical workspaces.', alt: 'Finished interior workspace with drywall partitions, cabinets and suspended ceiling lighting' },
  { id: 'residential-2', category: 'Residential', title: 'Taking shape.', description: 'A circular ceiling feature during taping and finishing.', alt: 'Circular drywall ceiling feature with visible taped joints during construction' },
  { id: 'residential-4', category: 'Residential', title: 'A considered finish.', description: 'Decorative ceiling details in a residential interior.', alt: 'Finished circular residential ceiling detail above a crystal chandelier' },
  { id: 'residential-5', category: 'Residential', title: 'Room to make it your own.', description: 'Interior finishing and a layered ceiling design.', alt: 'Residential room with a layered drywall ceiling and arched windows' },
  { id: 'commercial-1', category: 'Commercial', title: 'Built around the details.', description: 'Curved bulkheads and detailed commercial ceiling work.', alt: 'Commercial interior under construction with curved drywall bulkheads' },
  { id: 'commercial-2', category: 'Commercial', title: 'A different perspective.', description: 'Shaped drywall ceilings during interior construction.', alt: 'Circular recessed ceiling features in a commercial space during construction' },
  { id: 'commercial-3', category: 'Commercial', title: 'From plans to partitions.', description: 'Interior wall and ceiling installation in progress.', alt: 'Interior renovation with newly installed drywall partitions and ceiling features' },
  { id: 'commercial-4', category: 'Commercial', title: 'Form meets function.', description: 'Suspended circular ceiling details.', alt: 'Large circular drywall ceiling features below exposed mechanical services' },
  { id: 'commercial-5', category: 'Commercial', title: 'The work above.', description: 'Architectural ceiling construction.', alt: 'Circular ceiling installation and exposed services in a commercial project' },
  { id: 'commercial-6', category: 'Commercial', title: 'Structure with intention.', description: 'Drywall ceiling installation in a commercial space.', alt: 'Rectangular suspended drywall ceiling feature during construction' },
  { id: 'commercial-8', category: 'Commercial', title: 'Built for daily use.', description: 'A completed dental-office interior.', alt: 'Completed dental office treatment room with finished walls and ceilings' },
  { id: 'industrial-1', category: 'Industrial', title: 'Connected spaces.', description: 'Finished interior partitions and suspended ceilings.', alt: 'Finished corridor with interior doors, drywall walls and T-bar ceiling' },
  { id: 'industrial-3', category: 'Industrial', title: 'The bigger picture.', description: 'Interior build-out and ceiling finishing.', alt: 'Large interior build-out with finished walls and a suspended ceiling' },
] as const;

export const projects: Project[] = projectArchive.map((project, order) => {
  const cover = {
    src: `/images/${project.id}.webp`,
    srcSet: `/images/${project.id}-small.webp 360w, /images/${project.id}.webp 600w`,
    alt: project.alt,
    width: 600,
    height: 450,
  };
  return { ...project, cover, images: [cover], published: true, order };
});

// Relationships recovered from the original Acadia homepage. Logo sources and
// historical artwork are documented in README.md. CMS uploads use the same shape.
export const clients: Client[] = [
  {
    id: 'servicemaster', name: 'ServiceMaster Restore', displayName: 'ServiceMaster', descriptor: 'RESTORE', wordmark: 'italic', published: true, order: 0,
    website: 'https://servicemasterrestore.ca/',
    logo: { src: '/images/clients/servicemaster.webp', alt: 'ServiceMaster Restore', width: 500, height: 151 },
  },
  {
    id: 'living', name: 'Living Realty', displayName: 'LIVING', descriptor: 'REALTY', wordmark: 'boxed', published: true, order: 1,
    website: 'https://news.livingrealtykw.com/',
    logo: { src: '/images/clients/living.webp', alt: 'Living Realty', width: 400, height: 200 },
  },
  {
    id: 'meridian', name: 'Meridian Construction', displayName: 'meridian', descriptor: 'CONSTRUCTION', wordmark: 'sans', published: true, order: 2,
    website: 'https://ca.linkedin.com/company/meridian-construction-inc-',
    logo: { src: '/images/clients/meridian.webp', alt: 'Meridian Construction', width: 200, height: 200 },
  },
  {
    id: 'del', name: 'DEL Property Management', displayName: 'DEL', descriptor: 'PROPERTY MANAGEMENT', wordmark: 'sans', published: true, order: 3,
    website: 'https://www.delpropertymanagement.com/',
    logo: { src: '/images/clients/del.svg', alt: 'DEL Property Management', width: 120, height: 120 },
  },
  {
    id: 'antham', name: 'Antham Construction Group', displayName: 'ANTHAM', descriptor: 'CONSTRUCTION GROUP', wordmark: 'serif', published: true, order: 4,
    website: 'https://anthamgroup.com/',
    logo: { src: '/images/clients/antham.webp', alt: 'Antham Construction Group', width: 500, height: 115 },
  },
  {
    id: 'ashbury', name: 'Ashbury', displayName: 'ASHBURY', wordmark: 'sans', published: true, order: 5,
    // Exact historical logo is known; no matching website or business profile is verified.
    logo: { src: '/images/clients/ashbury.webp', alt: 'Ashbury', width: 224, height: 82 },
  },
  {
    id: 'symposium', name: 'Symposium Café', displayName: 'Symposium', descriptor: 'CAFÉ · RESTAURANT', wordmark: 'serif', published: true, order: 6,
    website: 'https://symposiumcafe.com/',
    logo: { src: '/images/clients/symposium.svg', alt: 'Symposium Café', width: 268, height: 107 },
  },
  {
    id: 'cairn', name: 'Cairn Control Systems', displayName: 'CAIRN', descriptor: 'CONTROL SYSTEMS', wordmark: 'boxed', published: true, order: 7,
    website: 'https://ca.linkedin.com/company/cairn-control-systems-inc.',
    logo: { src: '/images/clients/cairn.webp', alt: 'Cairn Control Systems', width: 252, height: 92 },
  },
];
