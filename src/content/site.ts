/*
  All facts below come from the Qatar Canadian portfolio (Dec 2023),
  "Projects List - Qatar Canadian Co. Dec 2023.xlsx" and "List of New Projects".
  Do not add figures, clients or quotes that are not in those sources.
*/

export const company = {
  name: "Qatar Canadian Co.",
  short: "Qatar Canadian",
  tagline: "Landscape Technology & Engineering Design",
  founded: 2003,
  city: "Doha, Qatar",
  phone: "+974 7449 1433",
  phoneHref: "tel:+97474491433",
  /** Enquiries from the website form go to both inboxes. */
  emails: ["sales@qatarcanadian.com", "info@qatarcanadian.com"],
};

/**
 * Board of directors, from the portfolio's "The Team" page (PDF p.4); roles from its org chart.
 * Colour photos for Hazem and Ahmed come from the Drive "BOARD TEAM" folder; the other two are
 * the portfolio's black-and-white portraits until colour ones arrive.
 */
export const team = [
  { name: "Abdullah Ghanem Al-Muhannadi", title: "Mr.", role: "Board of directors", photo: "/team/abdullah-al-muhannadi.webp" },
  { name: "Hazem Elgendy", title: "Eng.", role: "Chief executive officer", photo: "/team/hazem-elgendy-bw.webp" },
  { name: "Ahmed Farid", title: "Dr.", role: "General manager", photo: "/team/ahmed-farid-bw.webp" },
  { name: "Mahmoud Elgendy", title: "Mr.", role: "Board of directors", photo: "/team/mahmoud-elgendy.webp" },
];

/** Departments under the general manager, from the same org chart. */
export const departments = ["Engineering and operations", "Flowers branch", "Business development, sales and marketing", "Human resources", "Finance and accounts"];

export type Service = {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  /** Wide banner for the service page; falls back to image. */
  banner?: string;
  summary: string;
  scope: string[];
  /** Service page body; the first paragraph is set large. From the portfolio (pp. 3-21). */
  intro: string[];
  groups: { title: string; items: string[] }[];
  facts: { value: string; label: string }[];
  /** Project slugs where the service was delivered. */
  projects: string[];
  /** Gallery photo paths shown under "On site". */
  photos: string[];
};

const qrec = "/gallery/qatar-racing-equestrian-club";
const kharsaah = "/gallery/al-kharsaah-solar";
const luq = "/gallery/luqutifya-box-park";

export const services: Service[] = [
  {
    slug: "landscape-design",
    title: "Landscape design",
    subtitle: "Master plans, planting and hardscape design",
    image: "/images/svc-design.webp",
    alt: "Rendered aerial of the Luqutifya Box Park landscape design",
    banner: `${luq}/03.webp`,
    summary:
      "Outdoor and indoor landscape architecture, from concept master plans to construction drawings, with sustainable planting aligned to GORD-GSAS criteria.",
    scope: [
      "Outdoor and indoor landscape design",
      "Sustainable green landscape and eco-system design",
      "Landscape and hardscape architecture",
      "Water features",
      "Green roof gardens",
    ],
    intro: [
      "Our design department brings landscape architecture, irrigation engineering and drainage engineering together in one team, and stays on the project through construction and project management.",
      "We apply sustainable architecture to every scheme. Qatar Canadian was the first company in Qatar to introduce green landscape aligned with the GORD-GSAS design criteria, and we favour local plant species that suit the climate and support the wider ecosystem.",
      "Indoors, we design green interiors that make living and working spaces healthier, reducing CO₂ and improving air quality.",
    ],
    groups: [
      {
        title: "Design fields",
        items: [
          "Outdoor landscape",
          "Indoor landscape",
          "Green roof gardens",
          "Eco-system landscape architecture",
          "Sustainable green landscape",
          "Irrigation engineering systems",
          "Landscape drainage systems",
          "Softscape and hardscape architecture",
          "Water features",
        ],
      },
    ],
    facts: [
      { value: "9", label: "Design fields covered in-house" },
      {
        value: "GSAS",
        label: "Green landscape aligned with GORD-GSAS criteria",
      },
      { value: "2003", label: "Designing landscapes in Qatar since" },
    ],
    projects: ["luqutifya-box-park"],
    photos: [
      `${luq}/04.webp`,
      `${luq}/07.webp`,
      `${luq}/09.webp`,
      `${luq}/01.webp`,
      `${luq}/05.webp`,
      `${luq}/10.webp`,
    ],
  },
  {
    slug: "landscape-contracting",
    title: "Landscape contracting",
    subtitle: "Soft and hard landscape, delivered turnkey",
    image: "/images/svc-contracting.webp",
    alt: "Aerial of the rebuilt Qatar Racing & Equestrian Club circuit and park",
    banner: `${qrec}/02.webp`,
    summary:
      "Complete soft and hard landscape works as main contractor or specialist subcontractor, including earthworks, grading, planting and handover.",
    scope: [
      "Excavation, backfilling and grading",
      "Trees, palms, shrubs and ground cover",
      "Carpet grass and sprig installation",
      "Hardscape, paving and site furniture",
    ],
    intro: [
      "Our green landscape division builds soft and hard landscape, outdoors and indoors, as main contractor or as specialist subcontractor to the main contractor.",
      "Every scheme starts from landscape ecology: what the soil, groundwater and climate on site will support, and which species will thrive there. That is how a landscape survives Qatar's extreme heat long after handover.",
      "Plants, trees and carpet grass come from our own farms and nurseries, so supply and installation run on one programme.",
    ],
    groups: [
      {
        title: "Our methodology",
        items: [
          "Soil and growth media classification",
          "Ecological environment management",
          "Geographic impact",
          "Desertification protection",
          "Natural groundwater depletion",
          "Selection of plant species",
          "Irrigation system",
          "Landscape drainage system",
          "Heat island effect analysis",
        ],
      },
      {
        title: "Works we deliver",
        items: [
          "Excavation, disposal, backfilling and grading",
          "Trees, palms, shrubs and ground cover",
          "Carpet grass and sprig installation",
          "Irrigation networks",
          "Hardscape, paving and site furniture",
          "Maintenance until handover",
        ],
      },
    ],
    facts: [
      { value: "60+", label: "Governmental and private projects delivered" },
      {
        value: "Main & sub",
        label: "We work as main contractor or specialist subcontractor",
      },
      {
        value: "250,000 m²",
        label: "Of our own farms and nurseries supplying the work",
      },
    ],
    projects: [
      "qatar-racing-equestrian-club",
      "al-maha-island",
      "luqutifya-box-park",
      "al-bidda-park",
      "al-khor-heritage-park",
      "al-jazeera-headquarters",
      "kahramaa-awareness-park",
      "the-pearl-porto-arabia",
    ],
    photos: [
      `${qrec}/07.webp`,
      `${qrec}/09.webp`,
      `${qrec}/08.webp`,
      `${qrec}/03.webp`,
      `${qrec}/10.webp`,
      `${qrec}/01.webp`,
    ],
  },
  {
    slug: "carpet-grass",
    title: "Carpet grass supply",
    subtitle: "Seashore Paspalum from our own farms",
    image: "/images/svc-grass.webp",
    alt: "Newly established Paspalum turf inside the QREC racecourse",
    banner: `${qrec}/14.webp`,
    summary:
      "Seashore Paspalum carpet grass and sprigs grown on our Al-Khor and Umm Birka farms, with capacity for 1,000,000 m² a year.",
    scope: [
      "Seashore Paspalum carpet grass",
      "Paspalum grass sprigs",
      "Supply and installation",
      "Establishment maintenance until handover",
    ],
    intro: [
      "We grow certified Seashore Paspalum carpet grass on our own farms and have supplied it to projects across Qatar since 2003.",
      "Our grass fields cover 140,000 m² at Al-Khor and 80,000 m² at Umm Birka, giving us capacity for 1,000,000 m² of carpet grass a year. That is enough to supply and install schemes on the scale of the Lusail Palaces, where we delivered 500,000 m² of carpet grass and 250,000 m² of sprigs.",
      "We supply other contractors as well as our own projects, and can install and maintain the grass until handover.",
    ],
    groups: [
      {
        title: "What we supply",
        items: [
          "Seashore Paspalum carpet grass",
          "Paspalum grass sprigs",
          "Supply only, or supply and installation",
          "Establishment maintenance until handover",
        ],
      },
      {
        title: "Our grass farms",
        items: [
          "Al-Khor: 140,000 m² of carpet grass",
          "Umm Birka: 80,000 m² of carpet grass",
          "Capacity: 1,000,000 m² a year",
        ],
      },
    ],
    facts: [
      { value: "1M m²", label: "Paspalum carpet grass grown a year" },
      {
        value: "220,000 m²",
        label: "Of grass fields at Al-Khor and Umm Birka",
      },
      {
        value: "750,000 m²",
        label: "Grass and sprigs installed at the Lusail Palaces",
      },
    ],
    projects: [
      "lusail-palaces",
      "al-bidda-park",
      "qatar-racing-equestrian-club",
      "al-sadd-stadium",
      "kahramaa-awareness-park",
      "the-pearl-porto-arabia",
    ],
    photos: [`${qrec}/07.webp`, `${qrec}/10.webp`, `${qrec}/04.webp`],
  },
  {
    slug: "irrigation-drainage",
    title: "Irrigation & drainage",
    subtitle: "Engineered networks that save water",
    image: "/images/svc-irrigation.webp",
    alt: "Drip irrigation lines feeding newly planted shrubs at Al Kharsaah",
    banner: `${kharsaah}/01.webp`,
    summary:
      "Irrigation engineering and landscape drainage designed, supplied and installed by our own team, then maintained for the life of the landscape.",
    scope: [
      "Irrigation network design",
      "Supply and installation of irrigation systems",
      "Landscape drainage",
      "System maintenance",
    ],
    intro: [
      "The right irrigation system depends on the site: its size and location, underground utilities, environmental regulations, and the planting itself, from flowers and shrubs to trees and the type of grass.",
      "Our core team designs, installs and maintains all four main system types. For drainage, we use sustainable materials that keep groundwater in its natural cycle and reduce depletion, including permeable concrete in hardscape areas.",
    ],
    groups: [
      {
        title: "Irrigation systems",
        items: [
          "Drip irrigation",
          "Mobile systems",
          "Overhead (sprinkler) systems",
          "Underground lawn irrigation",
        ],
      },
      {
        title: "Drainage",
        items: [
          "Landscape drainage design",
          "Supply and installation",
          "Permeable concrete for hardscape areas",
          "Maintenance of drainage systems",
        ],
      },
    ],
    facts: [
      { value: "4", label: "Irrigation system types we design and install" },
      {
        value: "In-house",
        label: "Irrigation and drainage engineering, design to maintenance",
      },
    ],
    projects: [
      "qatar-racing-equestrian-club",
      "al-maha-island",
      "luqutifya-box-park",
      "al-bidda-park",
      "al-khor-heritage-park",
      "the-pearl-porto-arabia",
      "al-kharsaah-solar",
    ],
    photos: [
      `${kharsaah}/02.webp`,
      `${kharsaah}/10.webp`,
      `${kharsaah}/03.webp`,
      `${kharsaah}/11.webp`,
      `${kharsaah}/06.webp`,
    ],
  },
  {
    slug: "tree-transplanting",
    title: "Tree transplanting",
    subtitle: "Removing and relocating mature trees",
    image: "/images/svc-transplant.webp",
    alt: "Qatar Canadian team beside a large tree prepared for transplanting",
    banner: `${kharsaah}/05.webp`,
    summary:
      "Removal, pruning and transplanting of existing trees on infrastructure sites, including transport and aftercare at the receiving farm.",
    scope: [
      "Site surveys of existing trees",
      "Excavation, pruning and removal",
      "Transport and replanting",
      "Aftercare for transplanted trees",
    ],
    intro: [
      "Infrastructure sites often sit on land with established trees. We remove them safely, keep the ones that can be saved, and replant them where they will thrive.",
      "At the Al Kharsaah Solar Power Plant we cleared the trees and bushes across the site, delivered the wood to the Ministry of Municipality and Environment, and transplanted suitable trees to the Ministry's farms, with full aftercare.",
    ],
    groups: [
      {
        title: "How the work runs",
        items: [
          "Survey of existing trees and bushes",
          "Excavation, pruning and removal",
          "Transport of timber to the authority's site",
          "Replanting at the receiving farm",
          "Irrigation and aftercare until established",
        ],
      },
    ],
    facts: [
      {
        value: "2021",
        label: "Al Kharsaah Solar Power Plant transplanting completed",
      },
      { value: "Siraj", label: "Client, with PowerChina as main contractor" },
    ],
    projects: ["al-kharsaah-solar"],
    photos: [
      `${kharsaah}/07.webp`,
      `${kharsaah}/08.webp`,
      `${kharsaah}/09.webp`,
      `${kharsaah}/04.webp`,
      `${kharsaah}/06.webp`,
    ],
  },
  {
    slug: "landscape-lighting",
    title: "Landscape lighting",
    subtitle: "Lighting design for gardens and public space",
    image: "/images/svc-lighting-porto.webp",
    alt: "Lamp posts lining the planted podium garden at Porto Arabia, The Pearl",
    summary:
      "Architectural landscape lighting that extends the use of outdoor areas into the night and highlights planting and hardscape.",
    scope: [
      "Lighting design",
      "Low-voltage garden lighting",
      "Fibre lighting",
      "Maintenance",
    ],
    intro: [
      "Light, shadow and sound give a landscape its character after dark. Our lighting team designs balanced, sustainable architectural lighting in traditional and contemporary themes.",
      "Good landscape lighting extends the use of gardens and outdoor areas well into the night, and brings out the textures of planting and hardscape that would otherwise be lost.",
    ],
    groups: [
      {
        title: "Lighting scope",
        items: [
          "Landscape lighting design and layouts",
          "Line-voltage and low-voltage circuits",
          "Uplighting for trees and planting",
          "Fountain and water-feature lighting",
          "Fibre lighting",
          "Lighting maintenance",
        ],
      },
    ],
    facts: [
      { value: "2", label: "Themes: traditional and contemporary" },
      { value: "Design to O&M", label: "One team from layout to maintenance" },
    ],
    projects: [],
    photos: [],
  },
  {
    slug: "hardscape",
    title: "Hardscape works",
    subtitle: "Paving, parking and shaded areas",
    image: "/images/svc-shade.webp",
    alt: "Rebuilt parking and shade structures at the Qatar Racing & Equestrian Club",
    banner: `${qrec}/05.webp`,
    summary:
      "Paving, stamped concrete, parking, shade structures and site furniture, coordinated with the soft landscape around them.",
    scope: [
      "Paving and stamped concrete",
      "Parking and shade areas",
      "Granite benches and fountains",
      "Planters and stone",
    ],
    intro: [
      "We build and supply the hard elements that frame a landscape, and coordinate them with the planting, irrigation and drainage around them.",
      "At the Qatar Racing & Equestrian Club this meant re-installing the parking and shading areas alongside the new club park. We also supply hardscape accessories from our own range.",
    ],
    groups: [
      {
        title: "Works",
        items: [
          "Paving and stamped concrete",
          "Parking and shade areas",
          "Permeable concrete for drainage",
          "Site furniture",
        ],
      },
      {
        title: "Accessories we supply",
        items: [
          "Granite benches",
          "Fountains",
          "Stamped concrete",
          "Flower pots",
          "Fibre lighting",
          "Stone",
        ],
      },
    ],
    facts: [
      { value: "6", label: "Hardscape accessory lines in our range" },
      {
        value: "QREC",
        label: "Parking and shading re-installed at the racing club",
      },
    ],
    projects: ["qatar-racing-equestrian-club", "luqutifya-box-park"],
    photos: [`${qrec}/06.webp`, `${qrec}/05.webp`, `${qrec}/14.webp`],
  },
  {
    slug: "landscape-maintenance",
    title: "Landscape maintenance",
    subtitle: "Keeping landscapes healthy after handover",
    image: `${qrec}/04.webp`,
    alt: "Panorama of the maintained QREC racecourse turf and club park",
    banner: `${qrec}/04.webp`,
    summary:
      "Scheduled maintenance of planting, lawns, irrigation, drainage, lighting and green roofs, outdoors and indoors.",
    scope: [
      "Lawn and carpet grass care",
      "Pruning and seasonal planting",
      "Irrigation and drainage upkeep",
      "Indoor plant maintenance",
    ],
    intro: [
      "Landscape maintenance keeps a site healthy, clean, safe and attractive long after handover. We have provided it in Qatar since 2003.",
      "Our teams plan seasonal planting, weeding and fertilising, lawn care, pruning, and the upkeep of paths, lighting, runoff drainage and irrigation. Indoors, we have maintained the plants across eleven buildings for the Supreme Education Council.",
    ],
    groups: [
      {
        title: "Planting and lawns",
        items: [
          "Lawn and carpet grass care",
          "Weeding and fertilising",
          "Shrub and tree pruning",
          "Seasonal planting",
          "Indoor plant maintenance",
        ],
      },
      {
        title: "Systems",
        items: [
          "Green roofs",
          "Landscape irrigation",
          "Landscape drainage",
          "Landscape lighting",
        ],
      },
    ],
    facts: [
      { value: "2003", label: "Maintaining landscapes in Qatar since" },
      {
        value: "11",
        label:
          "Buildings with indoor plant maintenance for the Supreme Education Council",
      },
    ],
    projects: ["lusail-palaces"],
    photos: [],
  },
];

export type Project = {
  slug: string;
  name: string;
  short: string;
  client: string;
  /** Omitted where the portfolio prints none. */
  contractor?: string;
  /** Year from the project record; omitted where none is recorded. */
  completed?: string;
  location?: string;
  type: "Governmental" | "Private";
  headline: string;
  scope: string;
  description: string;
  image: string;
  alt: string;
  wide: string;
  wideAlt: string;
  /** Printed quantities, shown beside the scope. */
  figures: { value: string; label: string }[];
  /** Itemised works, from the portfolio scope text. */
  works: string[];
};

export const featuredProjects: Project[] = [
  {
    slug: "qatar-racing-equestrian-club",
    name: "Qatar Racing & Equestrian Club",
    short: "QREC",
    client: "Ashghal",
    contractor: "Al Jaber Holding",
    completed: "December 2023",
    type: "Governmental",
    headline: "Club circuit, park, parking and shading",
    scope: "Full irrigation and landscape works, soft and hard",
    description:
      "Under Ashghal's framework agreement for landscaping, irrigation and ancillary works, Qatar Canadian completed the full landscape works for the club: rebuilding the club circuit, constructing a new club park and re-installing the parking and shading areas.",
    image: "/images/prj-qrec.webp",
    alt: "Aerial of the QREC racecourse oval after landscape works",
    wide: "/images/hero.webp",
    wideAlt: "Panorama of the QREC racecourse, club park and Doha skyline",
    location: "Doha",
    figures: [],
    works: [
      "Rebuilding the club circuit",
      "Construction of a new club park",
      "Re-installation of parking and shading areas",
      "Full irrigation works",
      "Soft and hard landscape works",
    ],
  },
  {
    slug: "luqutifya-box-park",
    name: "Luqutifya Box Park",
    short: "Luqutifya",
    client: "Ariane Real Estate",
    contractor: "Qatar Canadian Co.",
    completed: "September 2022",
    type: "Private",
    headline: "Design-and-build as main contractor",
    scope:
      "Supply, design and installation of soft and hard landscape and irrigation",
    description:
      "As main contractor, Qatar Canadian delivered the full landscape package: excavation, disposal, backfilling and grading, supply and installation of palms, trees, shrubs, grass and ground cover, and a complete irrigation system.",
    image: "/images/prj-luqutifya.webp",
    alt: "Rendered view of the Luqutifya Box Park lawns, palms and pavilions",
    wide: "/images/svc-design.webp",
    wideAlt: "Rendered aerial of the Luqutifya Box Park layout",
    figures: [],
    works: [
      "Landscape design",
      "Excavation, disposal, backfilling and grading",
      "Supply and installation of palm trees, trees and shrubs",
      "Grass and ground cover",
      "Full irrigation system",
      "Hard landscape areas",
    ],
  },
  {
    slug: "al-kharsaah-solar",
    name: "Al Kharsaah Solar Power Plant",
    short: "Al Kharsaah",
    client: "Siraj (QP and QEWC)",
    contractor: "PowerChina (Guizhou Engineering, Sinohydro)",
    completed: "March 2021",
    type: "Governmental",
    headline: "Site-wide tree removal and transplanting",
    scope: "Transplanting and landscape works",
    description:
      "Qatar Canadian removed the trees and bushes across the solar plant site, transported the wood to the Ministry of Municipality and Environment, and transplanted suitable trees to the Ministry's farms with full aftercare.",
    image: "/images/prj-kharsaah.webp",
    alt: "Qatar Canadian and client team at the Al Kharsaah transplanting site",
    wide: "/images/svc-irrigation.webp",
    wideAlt: "Transplanted shrubs on drip irrigation at Al Kharsaah",
    location: "Al Kharsaah",
    figures: [],
    works: [
      "Removal of trees and bushes across the whole site",
      "Excavating, cutting and pruning",
      "Transport of wood to the Ministry of Municipality and Environment",
      "Transplanting suitable trees to the Ministry's farms",
      "Full maintenance of the transplanted trees",
    ],
  },
];

/** Further portfolio case studies (portfolio pp. 36-53), with years from the project record. */
export const moreProjects: Project[] = [
  {
    slug: "al-maha-island",
    name: "Al Maha Island, Lusail Winter Wonderland",
    short: "Al Maha Island",
    client: "Estithmar Ventures",
    contractor: "UrbaCon (UCC)",
    completed: "October 2022",
    type: "Private",
    headline: "Island-wide planting and irrigation",
    scope: "Irrigation and landscape works, soft and hard",
    description:
      "Qatar Canadian completed the landscape works for Al Maha Island, including supply and installation of the irrigation networks and of the trees, shrubs, ground cover and carpet grass.",
    image: "/images/prj-almaha-beach.webp",
    alt: "Aerial of the beach, palm rows and tree-lined planting at Al Maha Island, Lusail",
    wide: "/images/prj-almaha-beach-wide.webp",
    wideAlt: "Al Maha Island beachfront from the air, with palm rows along the promenade and tree-planted car parks behind",
    location: "Lusail",
    figures: [],
    works: [
      "Supply and installation of irrigation networks",
      "Supply and installation of trees and shrubs",
      "Ground cover planting",
      "Carpet grass supply and installation",
      "Hard landscape works",
    ],
  },
  {
    slug: "lusail-palaces",
    name: "Lusail Palaces",
    short: "Lusail Palaces",
    client: "Private Engineering Office (PEO)",
    contractor: "UrbaCon (UCC)",
    completed: "2021",
    location: "Lusail",
    type: "Governmental",
    headline: "Carpet grass and sprigs across the palace grounds",
    scope:
      "Supply and installation of Paspalum carpet grass and sprigs, with site maintenance until handover",
    description:
      "Qatar Canadian supplied and installed 500,000 m² of Paspalum carpet grass and 250,000 m² of Paspalum grass sprigs, covering every green area inside and outside the palaces, and maintained the site until handover.",
    image: "/gallery/lusail-palaces/pf-01.webp",
    alt: "Lawn with granite stepping stones and planting in a palace garden",
    wide: "/gallery/lusail-palaces/pf-01.webp",
    wideAlt:
      "Lawn with granite stepping stones and planting in a palace garden",
    figures: [
      {
        value: "500,000 m²",
        label: "Paspalum carpet grass supplied and installed",
      },
      {
        value: "250,000 m²",
        label: "Paspalum grass sprigs supplied and installed",
      },
    ],
    works: [
      "Supply of Paspalum carpet grass from our farms",
      "Installation of carpet grass",
      "Supply and planting of Paspalum sprigs",
      "Site maintenance until handover",
    ],
  },
  {
    slug: "al-sadd-stadium",
    name: "Al-Sadd Stadium",
    short: "Al-Sadd",
    client: "Al Diwan Al Amiri",
    type: "Governmental",
    location: "Doha",
    headline: "Pitch rehabilitation with Tifway grass",
    scope: "Landscaping and rehabilitation services for the stadium",
    description:
      "Qatar Canadian solved a grass cultivation problem on the football pitch, relaying the playing surface with 10 m long rolls of Tifway grass.",
    image: "/gallery/al-sadd-stadium/pf-01.webp",
    alt: "Striped football pitch inside Al-Sadd Stadium seen from the stands",
    wide: "/gallery/al-sadd-stadium/pf-03.webp",
    wideAlt: "Wide view of the Al-Sadd Stadium pitch and main stand",
    figures: [
      {
        value: "10 m",
        label: "Length of each Tifway grass roll laid on the pitch",
      },
    ],
    works: [
      "Diagnosis of the pitch grass problem",
      "Supply of Tifway grass in 10 m rolls",
      "Relaying the football pitch",
      "Landscaping and rehabilitation services",
    ],
  },
  {
    slug: "al-bidda-park",
    name: "Al-Bidaa Park, phases 1 and 2",
    short: "Al-Bidaa Park",
    client: "Ashghal",
    contractor: "Generic Engineering Co.",
    completed: "2015–2017",
    location: "Doha",
    type: "Governmental",
    headline: "Carpet grass and landscape works across both phases",
    scope:
      "Supply and installation of 200,000 m² of Paspalum carpet grass, with landscape works",
    description:
      "Qatar Canadian completed landscape works for the Al-Bidaa Park redevelopment, from supplying and installing more than 200,000 m² of Paspalum carpet grass to fixing the entire irrigation network.",
    image: "/gallery/al-bidda-park/pf-01.webp",
    alt: "White arched pavilion sculpture on a lawn in Al-Bidaa Park with the Doha skyline behind",
    wide: "/gallery/al-bidda-park/pf-02.webp",
    wideAlt:
      "Al-Bidaa Park lawn with trees, palms, a flower bed and the sea beyond",
    figures: [
      {
        value: "200,000 m²",
        label: "Paspalum carpet grass supplied and installed",
      },
    ],
    works: [
      "Supply and installation of Paspalum carpet grass",
      "Seasonal flowers",
      "Palm trees",
      "Full irrigation system",
    ],
  },
  {
    slug: "kahramaa-awareness-park",
    name: "Kahramaa Awareness Park",
    short: "Kahramaa Park",
    client: "Kahramaa",
    contractor: "Sinohydro Co.",
    completed: "2014",

    type: "Governmental",
    headline: "Full landscape works around the awareness centre",
    scope: "Landscaping works for the Kahramaa Awareness Park",
    description:
      "Qatar Canadian completed the full landscape works for the Kahramaa Awareness Park, from installing Paspalum carpet grass to planting palm trees and seasonal flowers and fixing the entire irrigation network.",
    image: "/gallery/kahramaa-awareness-park/pf-02.webp",
    alt: "Aerial render of the Kahramaa Awareness Park building with its tower and palm trees",
    wide: "/gallery/kahramaa-awareness-park/pf-01.webp",
    wideAlt:
      "Kahramaa Awareness Park building behind a lawn and a bed of purple flowers",
    figures: [],
    works: [
      "Paspalum carpet grass installation",
      "Palm trees",
      "Seasonal flowers",
      "Full irrigation network",
    ],
  },
  {
    slug: "al-jazeera-headquarters",
    name: "Al Jazeera Channel Headquarters",
    short: "Al Jazeera HQ",
    client: "Al Jazeera Channel",
    contractor: "Qatar Canadian Co.",
    completed: "2005",
    location: "Doha",
    type: "Private",
    headline: "Landscape works as main contractor",
    scope: "Landscaping works for the Al Jazeera Channel headquarters",
    description:
      "As main contractor, Qatar Canadian completed the landscape works for the Al Jazeera headquarters, from installing Paspalum carpet grass to planting palm trees, cactus and seasonal flowers and fixing the entire irrigation network.",
    image: "/gallery/al-jazeera-headquarters/pf-01.webp",
    alt: "Al Jazeera Channel headquarters entrance with the gold logo, paved forecourt and palm trees",
    wide: "/gallery/al-jazeera-headquarters/pf-01.webp",
    wideAlt:
      "Al Jazeera Channel headquarters entrance with the gold logo, paved forecourt and palm trees",
    figures: [],
    works: [
      "Paspalum carpet grass installation",
      "Palm trees",
      "Cactus and succulent gardens",
      "Seasonal flowers",
      "Full irrigation network",
    ],
  },
  {
    slug: "al-khor-heritage-park",
    name: "Al-Khor Heritage Park",
    short: "Al-Khor Park",
    client: "Al-Khor Municipality",
    contractor: "Qatar Canadian Co.",
    completed: "2014",
    location: "Al Khor",
    type: "Governmental",
    headline: "Full landscape works as main contractor",
    scope: "Landscaping works for the Al-Khor Heritage Park",
    description:
      "As main contractor, Qatar Canadian completed the full landscape works for the Al-Khor Heritage Park, from installing Paspalum carpet grass to planting trees, palms and seasonal flowers and fixing the entire irrigation network.",
    image: "/gallery/al-khor-heritage-park/pf-01.webp",
    alt: "Large mature tree on a green lawn in Al-Khor Heritage Park",
    wide: "/gallery/al-khor-heritage-park/pf-02.webp",
    wideAlt:
      "Wooden pergola with trellis panels and benches beside a wide lawn in Al-Khor Heritage Park",
    figures: [],
    works: [
      "Paspalum carpet grass installation",
      "Trees and palm trees",
      "Seasonal flowers",
      "Rubber walkway",
      "Full irrigation system",
    ],
  },
  {
    slug: "the-pearl-porto-arabia",
    name: "The Pearl, Porto Arabia towers PA4 and PA5",
    short: "The Pearl",
    client: "UDC",
    contractor: "Dicotech Co.",
    completed: "2015",
    location: "Porto Arabia, The Pearl",
    type: "Private",
    headline: "Podium gardens and rooftop pool landscapes",
    scope: "Landscaping works for towers PA4 and PA5, Porto Arabia",
    description:
      "Qatar Canadian completed the full landscape works for towers PA4 and PA5 at Porto Arabia, from installing Paspalum carpet grass to planting palm trees and seasonal flowers and fixing the entire irrigation network, including the landscape around the swimming pools on the towers' top floors.",
    image: "/gallery/the-pearl-porto-arabia/pf-01.webp",
    alt: "Sunset over a canal in Porto Arabia, The Pearl, lined with colourful buildings",
    wide: "/gallery/the-pearl-porto-arabia/pf-02.webp",
    wideAlt:
      "Tower podium garden at Porto Arabia with pool, flower beds and lawn",
    figures: [],
    works: [
      "Paspalum carpet grass installation",
      "Palm trees",
      "Seasonal flowers",
      "Full irrigation network",
      "Rooftop swimming pool landscapes",
    ],
  },
];

/** Large programmes that appear in the "delivered for" carousel. */
export const programmes = [
  {
    client: "Private Engineering Office",
    project: "The Lusail Palaces",
    year: "2021",
    figure: "750,000 m²",
    figureLabel: "Grass installed",
    text: "500,000 m² of Paspalum carpet grass and 250,000 m² of sprigs, covering every green area inside and outside the palaces, maintained until handover. Main contractor: UCC.",
  },
  {
    client: "Ashghal",
    project: "Al Bidda Park, phase 2",
    year: "2017",
    figure: "200,000 m²",
    figureLabel: "Grass cultivation",
    text: "Grass cultivation for the redevelopment of Doha's Al Bidda Park with Generic Engineering, following complete landscape works on phase 1 in 2015.",
  },
  {
    client: "Ashghal",
    project: "Doha North Sewage Treatment Works",
    year: "2015",
    figure: "130,000 m²",
    figureLabel: "Grass cultivation",
    text: "Grass cultivation across the treatment works site, delivered with Rabia Qatar as main contractor.",
  },
  {
    client: "Supreme Education Council",
    project: "Headquarters and institute towers",
    year: "2015–2016",
    figure: "11",
    figureLabel: "Buildings maintained",
    text: "Indoor plant maintenance across the council's main tower, the Education and Evaluation Institute towers and eight further buildings.",
  },
];

export const whyRows = [
  {
    title: "Our own supply",
    icon: "leaf" as const,
    text: "250,000 m² of farms and nurseries at Al-Khor, Umm Birka and Abu Samra grow up to 1,000,000 m² of Paspalum a year, so programmes don't wait on imported stock.",
  },
  {
    title: "Engineering-led design",
    icon: "compass" as const,
    text: "Irrigation, drainage, lighting and green roofs are engineered in-house. We were the first company in Qatar to introduce green landscape aligned with GORD-GSAS design criteria.",
  },
  {
    title: "Care after handover",
    icon: "wrench" as const,
    text: "Maintenance management for planting, irrigation, drainage, lighting and green roofs keeps a landscape performing long after the main contractor has left site.",
  },
];

export const faqs = [
  {
    q: "What kinds of projects does Qatar Canadian take on?",
    a: "Governmental and private landscape projects across Qatar: parks, palaces, schools, hotels, stadiums, infrastructure and energy sites. Since 2003 we have delivered more than 60, from Al Bidda Park to the Qatar Racing & Equestrian Club.",
  },
  {
    q: "Do you work as main contractor or as a subcontractor?",
    a: "Both. We were main contractor on Luqutifya Box Park, Al-Khor Heritage Park and the Al Jazeera headquarters, and landscape subcontractor to UCC, Al Jaber Holding, PowerChina, Sinohydro and Larsen & Toubro.",
  },
  {
    q: "Can you supply carpet grass and plants to other contractors?",
    a: "Yes. We grow Seashore Paspalum carpet grass and sprigs on our own farms, and supply trees, palms, shrubs, indoor plants, hardscape accessories, fertilisers and machinery.",
  },
  {
    q: "Do you design to GSAS sustainability criteria?",
    a: "Yes. Our design engineering team plans sustainable green landscapes, irrigation and drainage aligned with GORD-GSAS criteria, and we were the first company in Qatar to introduce green landscape on that basis.",
  },
  {
    q: "Do you maintain landscapes after handover?",
    a: "Yes. Maintenance management covers planting, irrigation, drainage, lighting and green roofs, from establishment through long-term care, including indoor plant maintenance for office towers.",
  },
];

export const farms = [
  {
    meta: ["Al-Khor", "150,000 m²"],
    title:
      "Our farm and nursery at Al-Khor grows carpet grass and ornamental plants",
    image: "/images/farm-palms.webp",
    alt: "Rows of date palms in full sun",
    href: "/supply",
  },
  {
    meta: ["Paspalum", "1,000,000 m² a year"],
    title:
      "Seashore Paspalum carpet grass, grown and harvested in Qatar since 2003",
    image: "/images/farm-turf-rolls.webp",
    alt: "Freshly cut rolls of carpet grass, stacked for delivery",
    href: "/supply",
  },
  {
    meta: ["Al Kharsaah", "Transplanting"],
    title: "Mature trees relocated from the solar plant site to Ministry farms",
    image: "/images/farm-kharsaah-planting.webp",
    alt: "Our team and the client planting a relocated tree at Al Kharsaah, with drip lines laid across the site",
    href: "/projects/al-kharsaah-solar",
  },
];

export const enquiryTypes = [
  "Landscape design",
  "Landscape contracting",
  "Carpet grass and plant supply",
  "Irrigation and drainage",
  "Maintenance",
  "Pre-qualification",
];

/** Every project with a case-study page. */
export const allProjects: Project[] = [...featuredProjects, ...moreProjects];

/* ---------- Navigation (built from the content above) ---------- */

export type NavLink = { label: string; href: string; note?: string };
export type NavItem = {
  label: string;
  href: string;
  menu?: { links: NavLink[]; footer: NavLink[] };
};

export const nav: NavItem[] = [
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    menu: {
      links: services.map((s) => ({
        label: s.title,
        href: `/services/${s.slug}`,
        note: s.subtitle,
      })),
      footer: [{ label: "All services", href: "/services" }],
    },
  },
  {
    label: "Projects",
    href: "/projects",
    menu: {
      links: allProjects.map((p) => ({
        label: p.short,
        href: `/projects/${p.slug}`,
        note: p.client,
      })),
      footer: [
        { label: "All projects", href: "/projects" },
        { label: "Photo gallery", href: "/gallery" },
      ],
    },
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Farms & supply", href: "/supply" },
];
