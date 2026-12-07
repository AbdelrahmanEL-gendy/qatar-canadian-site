/**
 * Client logo wall, cut from the company portfolio (page 23, "Our Clients").
 * Files live in public/clients; w/h are display sizes balanced for equal visual weight.
 */
export type ClientLogo = { slug: string; name: string; w: number; h: number };

export const clientLogos: ClientLogo[] = [
  { slug: "al-jazeera", name: "Al Jazeera Media Network", w: 39, h: 64 },
  { slug: "qatar-olympic-committee", name: "Qatar Olympic Committee", w: 64, h: 64 },
  { slug: "ashghal", name: "Ashghal, Public Works Authority", w: 77, h: 64 },
  { slug: "larsen-toubro", name: "Larsen & Toubro", w: 153, h: 33 },
  { slug: "ucc-holding", name: "UCC Holding", w: 104, h: 48 },
  { slug: "hbk", name: "HBK Contracting", w: 117, h: 43 },
  { slug: "aspire-zone", name: "Aspire Zone", w: 80, h: 63 },
  { slug: "ministry-public-health", name: "Ministry of Public Health", w: 62, h: 64 },
  { slug: "kahramaa", name: "Kahramaa", w: 94, h: 53 },
  { slug: "al-ali-engineering", name: "Al Ali Engineering", w: 131, h: 38 },
  { slug: "al-mana", name: "Al Mana", w: 105, h: 48 },
  { slug: "jp", name: "J&P", w: 88, h: 57 },
  { slug: "four-seasons", name: "Four Seasons Hotel Doha", w: 89, h: 56 },
  { slug: "ezdan-mall", name: "Ezdan Mall", w: 133, h: 38 },
  { slug: "supreme-education-council", name: "Supreme Education Council", w: 138, h: 36 },
  { slug: "bin-omran", name: "Bin Omran Trading & Contracting", w: 92, h: 54 },
  { slug: "bojamhoor", name: "Bojamhoor", w: 86, h: 58 },
  { slug: "sinohydro", name: "Sinohydro", w: 57, h: 64 },
  { slug: "sheraton-grand", name: "Sheraton Grand Doha", w: 81, h: 61 },
  { slug: "ministry-municipality-environment", name: "Ministry of Municipality and Environment", w: 64, h: 64 },
  { slug: "udc", name: "United Development Company", w: 92, h: 55 },
  { slug: "dicotech", name: "Dicotech", w: 122, h: 41 },
  { slug: "aljaber-engineering", name: "Aljaber Engineering", w: 115, h: 43 },
  { slug: "al-darwish-engineering", name: "Al Darwish Engineering", w: 48, h: 64 },
];
