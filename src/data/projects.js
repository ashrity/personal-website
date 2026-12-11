import statifyShot from '../assets/projects/statify.webp'
import onedigestShot from '../assets/projects/onedigest.webp'

export const projects = [
  {
    title: 'Statify',
    description:
      'Projects weekly box-score stats for NFL quarterbacks, running backs, wide receivers and tight ends, then compares each projection with the sportsbook line. Every row opens into the exact arithmetic behind it.',
    tags: ['Python', 'Next.js', 'NFL Data'],
    github: 'https://github.com/ashrity/statify',
    live: 'https://ashrity.github.io/statify/',
    image: statifyShot,
    icon: '\u{1F3C8}',
  },
  {
    title: 'OneDigest',
    description:
      'Pick the topics you care about and get one email every morning that summarizes what was published about each of them in the previous 24 hours, with a link to every source.',
    tags: ['TypeScript', 'Next.js', 'AI'],
    github: 'https://github.com/ashrity/digesthub',
    live: 'https://onedigest.vercel.app',
    image: onedigestShot,
    icon: '\u{1F4F0}',
  },
  {
    title: 'AutoVerse',
    description:
      'An automotive encyclopedia for car enthusiasts. Browse thousands of vehicles, explore full technical specs, and view interactive 3D models.',
    tags: ['React', 'Python', 'JavaScript', '3D'],
    github: 'https://github.com/ashrity/autoverse',
    icon: '\u{1F3CE}️',
  },
  {
    title: 'Weather App',
    description:
      'A mobile weather application built with React Native that provides real-time weather data for your location with a clean, intuitive interface.',
    tags: ['JavaScript', 'React Native', 'API'],
    github: 'https://github.com/ashrity/Mobile-Weather-App',
    icon: '\u{26C5}',
  },
  {
    title: 'Car Dealership System',
    description:
      'A management system for car dealerships, handling inventory, transactions, and customer data.',
    tags: ['Software Design'],
    github: 'https://github.com/ashrity/CarDealershipSystem',
    icon: '\u{1F697}',
  },
]

export const allTags = [...new Set(projects.flatMap((p) => p.tags))]
