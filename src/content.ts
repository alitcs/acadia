export const business = {
  name: 'Acadia Drywall',
  phone: '647.210.0253',
  telephone: '+16472100253',
  url: 'https://acadiadrywall.ca',
  // Publish a city/service radius only after the owner confirms it.
  serviceArea: '',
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

export type Category = 'All work' | 'Residential' | 'Commercial' | 'Industrial';
export const categories: Category[] = ['All work', 'Residential', 'Commercial', 'Industrial'];

export const projects = [
  { id: 'residential-1', category: 'Residential', title: 'Every curve. Every corner.', description: 'Detailed ceilings, arched openings and interior wall finishing.', alt: 'Residential interior with arched windows, curved drywall ceilings and taped wall joints' },
  { id: 'commercial-9', category: 'Commercial', title: 'Spaces that mean business.', description: 'Sculpted ceiling details and finished commercial interiors.', alt: 'Completed commercial reception area with circular ceiling features and a textured wall' },
  { id: 'industrial-2', category: 'Industrial', title: 'Good work starts underneath.', description: 'Metal stud framing and partition construction.', alt: 'Interior corridor with exposed metal stud framing before drywall installation' },
  { id: 'residential-3', category: 'Residential', title: 'Made for the way you live.', description: 'Finished residential ceilings and architectural details.', alt: 'Finished residential room with arched windows and a feature ceiling above a chandelier' },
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

export const faqs = [
  { question: 'What kind of projects do you take on?', answer: 'Acadia’s portfolio includes residential, commercial and industrial interiors. Our listed specializations include medical centres, dental offices, retail spaces and business offices. Tell us about your project so we can discuss the right scope.' },
  { question: 'Can you handle more than drywall?', answer: 'Yes. Our interior services include wood and metal framing, taping and plastering, T-bar ceilings, demising walls and home insulation. Include the services you need in your inquiry and we’ll discuss them together.' },
  { question: 'What do you need to prepare an estimate?', answer: 'Start with your project location and a short description of the work. If you know the approximate size, services needed or preferred start date, include those too. We can discuss drawings and any site visit requirements when we follow up.' },
  { question: 'Do you work with general contractors?', answer: 'Yes. Get in touch about tender invitations, subcontracting opportunities or an upcoming interior build-out. Include your company, scope and bid deadline. You can also ask for the insurance, WSIB or other prequalification documents your project requires.' },
  { question: 'Do you work in my area?', answer: 'Include the city or town where your project is located, or call 647.210.0253. We’ll confirm whether we can take on the work in your area before you spend time preparing a detailed brief.' },
];
