export type Service = {
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  alt: string;
  areas: string[];
};

export const services: Service[] = [
  {
    title: 'Residential Cleaning',
    shortTitle: 'Homes',
    description: 'Keep your home fresh, comfortable, and ready for the people and moments that matter.',
    image: 'https://images.pexels.com/photos/8146213/pexels-photo-8146213.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Bright modern living room with warm sunlight',
    areas: ['Living rooms', 'Bedrooms', 'Kitchens', 'Bathrooms', 'Floors and surfaces'],
  },
  {
    title: 'Move-In / Move-Out',
    shortTitle: 'Moving',
    description: 'Make the transition easier with a detailed reset before you arrive or after you leave.',
    image: 'https://images.pexels.com/photos/7061333/pexels-photo-7061333.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Clean open plan interior ready for new occupants',
    areas: ['Empty rooms', 'Cabinets', 'Countertops', 'Bathrooms', 'Floors'],
  },
  {
    title: 'Deep Cleaning',
    shortTitle: 'Details',
    description: 'Give overlooked areas extra care with a more detailed clean for a noticeably refreshed space.',
    image: 'https://images.pexels.com/photos/6195111/pexels-photo-6195111.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Cleaner wiping a modern kitchen counter',
    areas: ['Baseboards', 'Kitchen details', 'Bathroom surfaces', 'Hard-to-reach areas', 'Built-up grime'],
  },
  {
    title: 'Standard Cleaning',
    shortTitle: 'Routine',
    description: 'Stay on top of everyday mess with dependable maintenance for the rooms you use most.',
    image: 'https://images.pexels.com/photos/12277631/pexels-photo-12277631.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Minimal home interior with a clean, organized feel',
    areas: ['Dusting', 'Surface cleaning', 'Kitchen upkeep', 'Bathroom maintenance', 'General tidying'],
  },
  {
    title: 'Commercial Cleaning',
    shortTitle: 'Business',
    description: 'Maintain a polished, professional environment for your customers, teams, and daily operations.',
    image: 'https://images.pexels.com/photos/6794970/pexels-photo-6794970.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Spacious contemporary commercial workspace',
    areas: ['Common areas', 'Floors and surfaces', 'Restrooms', 'Shared spaces', 'General upkeep'],
  },
  {
    title: 'Office Cleaning',
    shortTitle: 'Workplace',
    description: 'Create a cleaner, more welcoming workplace with thoughtful care for your shared spaces.',
    image: 'https://images.pexels.com/photos/7534173/pexels-photo-7534173.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Bright modern office with clean desks and wood accents',
    areas: ['Workstations', 'Meeting rooms', 'Reception areas', 'Office floors', 'Restrooms'],
  },
];

export const galleryItems = [
  { title: 'Sunlit living room', category: 'Residential Cleaning', image: 'https://images.pexels.com/photos/8146213/pexels-photo-8146213.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Sunlit modern living room' },
  { title: 'Kitchen refresh', category: 'Deep Cleaning', image: 'https://images.pexels.com/photos/6197121/pexels-photo-6197121.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Professional cleaners refreshing a kitchen' },
  { title: 'Bathroom details', category: 'Deep Cleaning', image: 'https://images.pexels.com/photos/6653891/pexels-photo-6653891.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Clean white bathroom with gold faucet' },
  { title: 'Office reset', category: 'Office Cleaning', image: 'https://images.pexels.com/photos/7534208/pexels-photo-7534208.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Clean contemporary office space' },
  { title: 'Move-ready space', category: 'Move-In / Move-Out', image: 'https://images.pexels.com/photos/7061335/pexels-photo-7061335.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Bright open room ready for moving day' },
  { title: 'A polished workspace', category: 'Commercial Cleaning', image: 'https://images.pexels.com/photos/20390772/pexels-photo-20390772.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Modern conference room with clean surfaces' },
  { title: 'The finishing touch', category: 'Standard Cleaning', image: 'https://images.pexels.com/photos/9462100/pexels-photo-9462100.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Woman cleaning a window with a microfiber cloth' },
  { title: 'Fresh kitchen surfaces', category: 'Residential Cleaning', image: 'https://images.pexels.com/photos/8629124/pexels-photo-8629124.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Kitchen sink being cleaned' },
];

export const faqs = [
  { question: 'What areas do you serve?', answer: 'Marivella’s Cleaning Service is based in Pflugerville, Texas. Contact us with your location and cleaning needs so we can discuss whether your space is a fit.' },
  { question: 'How do I request a quote?', answer: 'Call (512) 540-8908 or use the quote request page to share a few details about your property and the service you need.' },
  { question: 'Do you clean homes and businesses?', answer: 'Yes. Services are available for residential properties, move-in and move-out needs, offices, and commercial spaces.' },
  { question: 'Can I ask for a specific cleaning focus?', answer: 'Absolutely. Share the rooms or areas that need the most attention when you contact us so the conversation can be tailored to your space.' },
];
