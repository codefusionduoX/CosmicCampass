import type { Planet } from './types';

export const planets: Planet[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    description: 'The smallest planet in our solar system and nearest to the Sun, Mercury is only slightly larger than Earth\'s Moon. It is the fastest planet, zipping around the Sun every 88 Earth days.',
    overview: {
      diameter: '4,879 km',
      mass: '3.285 × 10^23 kg',
      orbitalPeriod: '88 Earth days',
      gravity: '3.7 m/s²',
      avgTemp: '167 °C'
    },
    image: 'mercury-main',
    texture: 'https://picsum.photos/seed/mercury_texture/2048/1024',
    normalMap: 'https://picsum.photos/seed/mercury_normal/2048/1024',
    gallery: [
      { id: 'mercury-1', imageHint: 'mercury surface' },
      { id: 'mercury-2', imageHint: 'mercury impression' }
    ],
    discoveries: [
      { year: '1631', event: 'First telescopic observations by Thomas Harriot and Galileo Galilei.' },
      { year: '1974', event: 'Mariner 10 becomes the first spacecraft to visit Mercury.' },
      { year: '2011', event: 'MESSENGER becomes the first spacecraft to orbit Mercury.' }
    ],
    distanceFromSun: 0.39,
    diameterKm: 4879,
    orbitalPeriodDays: 88
  },
  {
    id: 'venus',
    name: 'Venus',
    description: 'Venus spins slowly in the opposite direction from most planets. A thick, toxic atmosphere traps heat in a runaway greenhouse effect, making it the hottest planet in our solar system.',
    overview: {
      diameter: '12,104 km',
      mass: '4.867 × 10^24 kg',
      orbitalPeriod: '225 Earth days',
      gravity: '8.87 m/s²',
      avgTemp: '464 °C'
    },
    image: 'venus-main',
    texture: 'https://picsum.photos/seed/venus_texture/2048/1024',
    cloudTexture: 'https://picsum.photos/seed/venus_clouds/2048/1024',
    gallery: [
      { id: 'venus-1', imageHint: 'venus surface' },
      { id: 'venus-2', imageHint: 'venus clouds' }
    ],
    discoveries: [
      { year: '1610', event: 'Galileo Galilei observes the phases of Venus, a landmark of heliocentrism.' },
      { year: '1970', event: 'Soviet Venera 7 becomes the first spacecraft to soft-land on another planet.' },
      { year: '1990', event: 'The Magellan spacecraft maps 98% of the planet\'s surface using radar.' }
    ],
    distanceFromSun: 0.72,
    diameterKm: 12104,
    orbitalPeriodDays: 225
  },
  {
    id: 'earth',
    name: 'Earth',
    description: 'Our home planet is the only place we know of so far that’s inhabited by living things. It\'s also the only planet in our solar system with liquid water on the surface.',
    overview: {
      diameter: '12,742 km',
      mass: '5.972 × 10^24 kg',
      orbitalPeriod: '365.25 Earth days',
      gravity: '9.8 m/s²',
      avgTemp: '15 °C'
    },
    image: 'earth-main',
    texture: 'https://picsum.photos/seed/earth_texture/2048/1024',
    normalMap: 'https://picsum.photos/seed/earth_normal/2048/1024',
    gallery: [
      { id: 'earth-1', imageHint: 'earth rainforest' },
      { id: 'earth-2', imageHint: 'earth night' }
    ],
    discoveries: [
      { year: '1957', event: 'Sputnik 1, the first artificial satellite, is launched.' },
      { year: '1961', event: 'Yuri Gagarin becomes the first human to orbit Earth.' },
      { year: '1990', event: 'Voyager 1 takes the "Pale Blue Dot" photograph.' }
    ],
    distanceFromSun: 1,
    diameterKm: 12742,
    orbitalPeriodDays: 365.25
  },
  {
    id: 'mars',
    name: 'Mars',
    description: 'The fourth planet from the Sun, Mars is a dusty, cold, desert world with a very thin atmosphere. Mars is also a dynamic planet with seasons, polar ice caps, canyons, and extinct volcanoes.',
    overview: {
      diameter: '6,779 km',
      mass: '6.39 × 10^23 kg',
      orbitalPeriod: '1.88 Earth years',
      gravity: '3.72 m/s²',
      avgTemp: '-65 °C'
    },
    image: 'mars-main',
    texture: 'https://picsum.photos/seed/mars_texture/2048/1024',
    normalMap: 'https://picsum.photos/seed/mars_normal/2048/1024',
    gallery: [
      { id: 'mars-1', imageHint: 'mars surface' },
      { id: 'mars-2', imageHint: 'mars volcano' }
    ],
    discoveries: [
      { year: '1610', event: 'First observed through a telescope by Galileo Galilei.' },
      { year: '1965', event: 'Mariner 4 performs the first successful flyby.' },
      { year: '2012', event: 'Curiosity rover lands in Gale Crater to search for signs of past life.' },
    ],
    distanceFromSun: 1.52,
    diameterKm: 6779,
    orbitalPeriodDays: 687
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    description: 'Jupiter is more than twice as massive than the other planets of our solar system combined. The giant planet\'s Great Red Spot is a centuries-old storm bigger than Earth.',
    overview: {
      diameter: '139,820 km',
      mass: '1.898 × 10^27 kg',
      orbitalPeriod: '11.86 Earth years',
      gravity: '24.79 m/s²',
      avgTemp: '-145 °C'
    },
    image: 'jupiter-main',
    texture: 'https://picsum.photos/seed/jupiter_texture/2048/1024',
    gallery: [
      { id: 'jupiter-1', imageHint: 'jupiter clouds' },
      { id: 'jupiter-2', imageHint: 'jupiter moon' }
    ],
    discoveries: [
      { year: '1610', event: 'Galileo Galilei discovers Jupiter\'s four largest moons (Io, Europa, Ganymede, and Callisto).' },
      { year: '1979', event: 'Voyager 1 and 2 discover Jupiter\'s faint rings and volcanic activity on Io.' },
      { year: '2016', event: 'Juno spacecraft begins orbiting Jupiter to study its composition and magnetic field.' }
    ],
    distanceFromSun: 5.2,
    diameterKm: 139820,
    orbitalPeriodDays: 4333
  },
  {
    id: 'saturn',
    name: 'Saturn',
    description: 'Adorned with a dazzling, complex system of icy rings, Saturn is unique in our solar system. The other giant planets have rings, but none are as spectacular as Saturn\'s.',
    overview: {
      diameter: '116,460 km',
      mass: '5.683 × 10^26 kg',
      orbitalPeriod: '29.45 Earth years',
      gravity: '10.44 m/s²',
      avgTemp: '-178 °C'
    },
    image: 'saturn-main',
    texture: 'https://picsum.photos/seed/saturn_texture/2048/1024',
    ringTexture: 'https://picsum.photos/seed/saturn_rings/2048/1024',
    gallery: [
      { id: 'saturn-1', imageHint: 'saturn rings' },
      { id: 'saturn-2', imageHint: 'saturn storm' }
    ],
    discoveries: [
      { year: '1610', event: 'Galileo Galilei is the first to observe Saturn\'s rings, though he couldn\'t identify them as such.' },
      { year: '1655', event: 'Christiaan Huygens discovers Titan and describes the nature of Saturn\'s rings.' },
      { year: '2005', event: 'The Huygens probe lands on Titan, the first landing in the outer solar system.' }
    ],
    distanceFromSun: 9.58,
    diameterKm: 116460,
    orbitalPeriodDays: 10759
  },
  {
    id: 'uranus',
    name: 'Uranus',
    description: 'The seventh planet from the Sun, Uranus is a blue-green ice giant. It rotates at a nearly 90-degree angle from the plane of its orbit, making it appear to spin on its side.',
    overview: {
      diameter: '50,724 km',
      mass: '8.681 × 10^25 kg',
      orbitalPeriod: '84 Earth years',
      gravity: '8.69 m/s²',
      avgTemp: '-224 °C'
    },
    image: 'uranus-main',
    texture: 'https://picsum.photos/seed/uranus_texture/2048/1024',
    gallery: [
      { id: 'uranus-1', imageHint: 'uranus surface' },
      { id: 'uranus-2', imageHint: 'uranus impression' }
    ],
    discoveries: [
      { year: '1781', event: 'Discovered by William Herschel, the first planet found with a telescope.' },
      { year: '1977', event: 'Uranus\'s rings are discovered by observers on Earth.' },
      { year: '1986', event: 'Voyager 2 makes its closest approach to Uranus, providing detailed photos and data.' }
    ],
    distanceFromSun: 19.22,
    diameterKm: 50724,
    orbitalPeriodDays: 30687
  },
  {
    id: 'neptune',
    name: 'Neptune',
    description: 'Dark, cold, and whipped by supersonic winds, ice giant Neptune is the eighth and most distant planet in our solar system. It was the first planet located through mathematical prediction.',
    overview: {
      diameter: '49,244 km',
      mass: '1.024 × 10^26 kg',
      orbitalPeriod: '164.8 Earth years',
      gravity: '11.15 m/s²',
      avgTemp: '-214 °C'
    },
    image: 'neptune-main',
    texture: 'https://picsum.photos/seed/neptune_texture/2048/1024',
    gallery: [
      { id: 'neptune-1', imageHint: 'neptune surface' },
      { id: 'neptune-2', imageHint: 'neptune impression' }
    ],
    discoveries: [
      { year: '1846', event: 'Discovered by Johann Galle based on calculations by Urbain Le Verrier and John Couch Adams.' },
      { year: '1989', event: 'Voyager 2 becomes the first and only spacecraft to visit Neptune, observing its Great Dark Spot.' },
      { year: '2011', event: 'Neptune completes its first full orbit since its discovery in 1846.' }
    ],
    distanceFromSun: 30.05,
    diameterKm: 49244,
    orbitalPeriodDays: 60190
  },
];
