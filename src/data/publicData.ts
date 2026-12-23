import { createInitialSeedStore, IMG } from '../../server/data/seedData';

// Public demo content keeps the brochure site useful on static hosting.
// Authenticated actions still require the separately hosted API.
const seed = createInitialSeedStore();

const serviceImages = [
  IMG.heroVilla,
  IMG.commercialOffice,
  IMG.renovationLiving,
  IMG.bathroomSpa,
  IMG.modularKitchen,
  IMG.aboutArchitects,
];

export const publicServices = seed.services
  .filter((service) => service.active)
  .sort((a, b) => a.displayOrder - b.displayOrder)
  .map((service, index) => ({
    ...service,
    image: serviceImages[index % serviceImages.length],
  }));

export const publicProjects = seed.projects.map((project, index) => ({
  ...project,
  images: [
    serviceImages[index % serviceImages.length],
    serviceImages[(index + 2) % serviceImages.length],
    serviceImages[(index + 4) % serviceImages.length],
  ],
  beforeImage: project.beforeImage || serviceImages[(index + 3) % serviceImages.length],
  afterImage: project.afterImage || serviceImages[index % serviceImages.length],
}));

export const publicReviews = seed.reviews;
export const publicSiteContent = seed.siteContent;
