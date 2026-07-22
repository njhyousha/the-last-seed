export interface SceneInfo {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  location: string;
  time: string;
  description: string;
  loreQuote: string;
  author: string;
  status: 'available' | 'locked';
}

export const SCENES: SceneInfo[] = [
  {
    id: 'scene-1',
    number: 1,
    title: 'The Fallen Earth',
    subtitle: 'Chapter I — Ash and Iron',
    location: 'Sector 7, Neo-Veridia Ruins',
    time: '2184 A.D. — Post-Extinction Era',
    description: 'Amidst broken skyscrapers and burnt skeletal forests, the earth lies cracked and dormant under dark storm clouds. The air is heavy with smoke and ash.',
    loreQuote: '"When the sky turned black and the oceans burned, all life ceased to bloom. Only one fragment of green remained, sheltered from the decay."',
    author: 'The Archivist',
    status: 'available',
  },
  {
    id: 'scene-2',
    number: 2,
    title: 'The Journey',
    subtitle: 'Chapter II — The Overpass of Echoes',
    location: 'Interstate 90 Shattered Span & Fallen Satellite',
    time: '2184 A.D. — Twilight Hour',
    description: 'Through dust tempests and rusted vehicle carcasses, the traveler navigates broken bridges and crumbling megastructures, guided by the bioluminescent seed.',
    loreQuote: '"The asphalt crumbled into the abyss, but every step forward brought the spark of life closer to the sky."',
    author: 'The Traveler',
    status: 'available',
  },
  {
    id: 'scene-3',
    number: 3,
    title: 'The Last Launch',
    subtitle: 'Chapter III — Ascent into the Stars',
    location: 'Astraea Launch Facility, Pad 01',
    time: '2185 A.D. — Midnight Ignition',
    description: 'At an abandoned orbital facility, the traveler mounts the Last Seed into the star-bound payload. A final ignition pierces the dark atmosphere.',
    loreQuote: '"From the ash of a dead world, a single seed ascends to seed the cosmos."',
    author: 'The Prophecy',
    status: 'available',
  },
  {
    id: 'scene-4',
    number: 4,
    title: 'Journey Through the Galaxy',
    subtitle: 'Chapter IV — The Cosmic Veil',
    location: 'Deep Space // Sector Orion IX',
    time: '2185 A.D. — Interstellar Transit',
    description: 'The star-bound vessel travels through vibrant nebulas, asteroid belts, and cosmic phenomena toward an untouched sanctuary world.',
    loreQuote: '"Across light-years of silence, the glowing seed illuminates the path through star-born dust and swirling abysses."',
    author: 'The Stellar Charts',
    status: 'available',
  },
  {
    id: 'scene-5',
    number: 5,
    title: 'The New Planet',
    subtitle: 'Chapter V — Untouched Cradle',
    location: 'Exoplanet Aethelgard, Crystal Valley',
    time: '2186 A.D. — Dawn of Rebirth',
    description: 'An untouched planet of crystal lakes, floating ancient monoliths, and pristine mountain valleys. Beautiful yet lifeless, waiting for the seed to bloom.',
    loreQuote: '"Here, on the edge of a clean world, the traveler kneels upon the sacred soil, holding the seed ready for rebirth."',
    author: 'The New Genesis',
    status: 'available',
  },
  {
    id: 'scene-6',
    number: 6,
    title: 'The Last Seed',
    subtitle: 'Final Chapter — Rebirth of Life',
    location: 'Sanctuary Altar & Living Planet Aethelgard',
    time: '2186 A.D. — The First Sunrise',
    description: 'The traveler plants the seed. A wave of emerald energy surges across soil and sky, birthing forests, rivers, fauna, and a living blue-green world.',
    loreQuote: '"Hope begins with one small seed."',
    author: 'The Last Seed',
    status: 'available',
  }
];

export const STORY_NODES_MAP: Record<string, { timecode: string; title: string; text: string }[]> = {
  'scene-1': [
    {
      timecode: '0:05',
      title: 'The Silent Ruins',
      text: 'Shattered spires of glass and steel pierce the orange-black sky. Humanity’s proudest monoliths now stand as hollow sepulchres.',
    },
    {
      timecode: '0:15',
      title: 'The Dead Canopy',
      text: 'Twisted trees, scorched by toxic tempests, reach skyward like petrified bones. No bird sings; no wind carries scent.',
    },
    {
      timecode: '0:30',
      title: 'The Lone Traveler',
      text: 'High above the shattered asphalt on a jagged rock promontory stands Kael. He carries the world’s last hope in his hands.',
    },
    {
      timecode: '0:45',
      title: 'The Last Seed',
      text: 'Encased inside a crystalline bio-capsule, the seed pulse-glows with vibrant emerald energy, casting a protective warmth against the dark tempest.',
    }
  ],
  'scene-2': [
    {
      timecode: '0:05',
      title: 'Highway of Ghosts',
      text: 'The ruined suspension bridge hangs precariously over the abyss. Rusted vehicles lie buried under decades of dust and sand.',
    },
    {
      timecode: '0:18',
      title: 'Fallen Orbiters',
      text: 'A giant solar satellite lies crashed among empty high-rises. Emergency beacons flicker faintly in the howling gale.',
    },
    {
      timecode: '0:32',
      title: 'The Unwavering Spark',
      text: 'Through flying dust and toxic particulate, the green capsule casts long emerald shadows across the asphalt, lighting the journey forward.',
    }
  ],
  'scene-3': [
    {
      timecode: '0:05',
      title: 'Astraea Spaceport',
      text: 'A monumental launch gantry looms against the cosmic nebula. In its center stands the titan orbital vessel, dormant for a century.',
    },
    {
      timecode: '0:20',
      title: 'The Payload Core',
      text: 'Kael inserts the crystalline capsule into the rocket’s bio-genesis chamber. Holographic telemetry screens ignite with life.',
    },
    {
      timecode: '0:40',
      title: 'Ascent to the Stars',
      text: 'Thrusters ignite in a brilliant column of plasma. The vessel pierces the ash clouds, carrying the Last Seed into the quiet cosmos.',
    }
  ],
  'scene-4': [
    {
      timecode: '0:05',
      title: 'The Cosmic Sea',
      text: 'Millions of distant stars and glowing dust trails frame the vessel as it speeds into deep space.',
    },
    {
      timecode: '0:20',
      title: 'Swirling Nebulas & Singularities',
      text: 'Vibrant magenta-cyan cosmic clouds and a distant glowing accretion disk wrap the interstellar corridor.',
    },
    {
      timecode: '0:40',
      title: 'The Destination Beckons',
      text: 'The Last Seed capsule within the vessel glows with increasingly intense emerald luminescence as the target star system approaches.',
    }
  ],
  'scene-5': [
    {
      timecode: '0:05',
      title: 'The Untouched World',
      text: 'Pristine crystal lakes reflect a double-moon sky amidst quiet mountain ridges and empty valleys.',
    },
    {
      timecode: '0:20',
      title: 'Monoliths of Aethelgard',
      text: 'Ancient anti-gravity stones float serenely above the valley floor, bathed in soft twilight glow.',
    },
    {
      timecode: '0:40',
      title: 'The Sacred Altar',
      text: 'The traveler approaches the central stone pedestal, kneeling softly with the glowing seed in hand, prepared for planting.',
    }
  ],
  'scene-6': [
    {
      timecode: '0:00',
      title: 'The Sacred Planting',
      text: 'The traveler kneels and gently presses the bio-luminescent seed into the ancient soil. Everything becomes silent.',
    },
    {
      timecode: '0:10',
      title: 'The Rebirth Surge',
      text: 'An explosion of emerald light surges through the planet. Grass sprouts, flowers bloom, and giant ancient trees rise.',
    },
    {
      timecode: '0:25',
      title: 'Nature Unleashed',
      text: 'Rivers cut through the valley, waterfalls cascade, birds fill the skies, and butterflies dance in the warm morning breeze.',
    },
    {
      timecode: '0:45',
      title: 'A Living World',
      text: 'The camera ascends into the heavens, revealing a vibrant, thriving living planet glowing in the starlight.',
    }
  ]
};

export const STORY_NODES = STORY_NODES_MAP['scene-1'];
