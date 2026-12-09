export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  alt: string;
  duration: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
}

export interface ExpertItem {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  context: string;
  rating: number;
}

export interface SocialPostItem {
  id: string;
  image: string;
  alt: string;
  href: string;
}

export const IMAGES = {
  heroSalonInterior:
    'https://lh3.googleusercontent.com/aida/ALJJyrDhlkEqlRnjz5vh4YSexIqzHm9Ad5KYr5u1n0KvEyQYy7At2PigjHgj0VKZlPuWoojIW0QjxcwP2d2SWZzIYmt7dlEiM_dsCT5Qz9XiW5ekAbghcYWGR_jPg6GkipIvH8Q4Y3vM6xlgNpI-QUTwFxH-gSAQZP3u2H3YGYXf8d-yscQqr8qlcKcf0FU-dpeGUHoZuRP_kB1tr77unTwb_HuKQ67h-EDVcJHJo31hGCeSJNwiZndyxz86ueKjCdo',
  aboutSalonAtelier:
    'https://lh3.googleusercontent.com/aida/ALJJyrDlcLpGEQBpCi52lzM4g19KJHj5T86as9qCZPwypFqD4OUIbG-_FWChu_C1rneneU2j4RImU5_C6edpFMIkyhXEHUwLgwIV2SFzOoXqwnTfJ-pgrM3V7h_BJCpyY0Jn496lNWjJfNo9JEUg3ldolS5p3C16PSRe3AXLFd8T4bQa8vz86HdLAJA3R5o5jygxrTUOjCFIlLe5I3TcyqR4uRbtUEriZIfhLShPfu2SSu6GcKeKJkfuwajj8QVqLl8',
  serviceHaircuts:
    'https://lh3.googleusercontent.com/aida/ALJJyrDIeLrykl1vHkKOLlY2bKcBPsk_q931f-lkq5UE1yevcvzOBCfJVEPJwsGLhB1lff_cZGcwemCYKs89HaCRgJ-McB3mk4kjpJZMK6jnFEXETKhs9mQcXXnI4j_zanzUvELnyveHukZ0eHXUTK3Z03SCFXMk0vgke3-rgdxVfsepnDnumbWXz2M0qCSaxKMR7zhaCmPs_PaHNrKo2ibIAQc2m-pSuKjQqCesZAPUM54vLBCbxA0RUesBVJ-d',
  serviceColoring:
    'https://lh3.googleusercontent.com/aida/ALJJyrB_Vb-Fk64AY4fQy3BPbilBU2O28280VUq4Bpgh-QtNc_iXnRMK8F2RQczUM1S7IQDri4wJdMhF4O0VRdxp_WMEcusUsPLbkpyzMnMyGkfAOSwaPQ6F9BWzwhlFcMHj50vpAbYYY-rSVdO1CQI6d4AOYX-cu-jLP4PLFrAw0RuvQcYdp1Iyu3OeuGfA8qsM1qWeP8A-FHPSuGBymzP0PHoqBRws5VoLPV7l1Gq-lOXqoP_qmRlLoSK8Sjhy',
  serviceHairSpa:
    'https://lh3.googleusercontent.com/aida/ALJJyrAj8HL-AnSRgyenIa3U4qxeg07j0lVV5YZ-pTsjFYRznzXHo_gmlaHYpMjRYutPkGVy5gbTg1T2OInbGThpgp306x_-Q-_Z6tck00sbtdsjdFyEKjlvE0iDyaUWfe-dtHcJvttviUHGLOIN7jkNMnIoGyMXxfNliVo9TlEUrjmlsWC2nAD5fAVHsdG5jUL-YSp3CeM6PIwXDTs_0HOa0sUl-PiesyX30femQMHlYkPUgSRFWfAzhtwzoME',
  serviceBridal:
    'https://lh3.googleusercontent.com/aida/ALJJyrCRVTVocjCDVPT9YIbLsxsOqyeivLmfQfvUaCf7OETBGlbUDGolNqRcVWH-bjZu_kRonglR2OBFBnFdgJUVy4nIguwGB9_FBY4RQUMqCPFk-AfDbnwniDcnQZq4LXdC0HD3mwWdEbWmfcEeaWAWyrVlx1Yf9NxUoZG5tHcYN_nQtOE5HZpr6K0O-wX-4yyWjY4B_iGzMlLGegH2Zvk4tZ4lvrCVo4Une16Nn7Pktn5zW8_ffOcuIQjt',
  serviceParty:
    'https://lh3.googleusercontent.com/aida/ALJJyrC7QBy03ZsO6boF6GieIT5S3nYw5XJrR38u5W2JFQNZ-0xpb1vqmvhSb2RA0NGosO7yEA8jRFLOvAxOqqPLCYHRW59e-H6rgryN_chm0fe3SaNsjcLT5HZpsezphE4e-q0uo7IL_VUR7p6jMgX_QUVRd0uueryB-3yNMTkg6mUUKTKqe2rDT4yk-AlGAe1W4p2CgkSom8Fs2cZ_H-GBOgXxZFn1jiXUYuO-hPc6fMNDQUFZpS4UkdDu',
  serviceFacial:
    'https://lh3.googleusercontent.com/aida/ALJJyrBT6y0uJ1h1qT3I2hHe8ULMf0eHlqGG_6_D7HccpocHw8Q-QHrm9Jp6aHhSIWZd-PK9vycbYfI7kqm63WWWv-Uo0jq2wDc9elq5KquZ1Dg62ubRuayB24D-wbOlxwQMNBzi4GBPMAD1I2iAbhRCQf9bcLWtMP0e7r_B1pYUl74qA8XNxP2RqzMXRpzRs2eb1GmJK5yA9rmsKgBaF1I8iEwug4i6XjdsK4P28yt2gh3zfZDM7wA_n6sPPg',
  serviceManiPedi:
    'https://lh3.googleusercontent.com/aida/ALJJyrAtTchF_V1LoK9VL2yMOAkWJb545G2P-vcUaf5XJ-iQSU3fp9sbvtAvkYr2f9fLLSQ5qHjTwv0i-fUqiB7kJAd1MaLUseSd30jfPGmtSvrxfE4qpFVbN2oHCqnvnidAXTPrP1dtwwUAN_MNYZSc41k873guvgo7j11hg9VsifeZtHQfRmoNS4ylmQ7M-fFjKuZV7FZFuRxbnkZjmZtdjxyHdfm0Q5aFpYK8FMQwmTgnfoE2t7IGGQm46jKVSw',
  serviceNailArt:
    'https://lh3.googleusercontent.com/aida/ALJJyrAcArEGJSChcbPIvg3IVTAAvbULbGOkH_XrJuzSq09DBZV9AP-ARBX0zKeq3uXordYsRQ2RBeR2BW07VaKY1JUlnLLUVB2CbqPFevu7_gNOqHmdcw0gP9X0z1gizfx70f8jKKj2Pxxr_cUCO3U06hGj2AN5AGH9V7XuTNHhHvbTBtwziX-PsbIb2mcFP3CmzMKBI6gNYZv6n3qhvLPG3M_Iwk9v4cg_c2Y5CYXzUp21vnzB8fm5Dz5bXLA',
  serviceWaxing:
    'https://lh3.googleusercontent.com/aida/ALJJyrBJU9-N2E4hA394FwxcFxgNqYazUk9-eiXmmAmPXd9CieksVnvp-0onlHvWWd6m961IXIpIdjf1vhRQE52IFcgHp1dyUsHBcOdz4PMves_Dq2lon6B6vgOKHIiHVZAs7gQgcas1mwRCNfJ0wW5MtJIufoy1kdOyc1qrz5CbzRzlxjKaLyKJDYSZZ3EeDeE_hh3fbm4UeDoFYDre60_xSJ5mI2fUc_3CYpobVlLZNF1WELxU6XEyJNIYIw',
  galleryTransformation:
    'https://lh3.googleusercontent.com/aida/ALJJyrAUPIiMqEKyE0eBq9ojiDWFJnj9p0COeV18jVORJaFDmro09La4frHEmqOY8z9amfuclcxqbLfnraacRyig3qqqjwXn-4NVQlrrgxSvVg0wS7KpwO0wGBUwyoKUCB6Yr-Tv3pBBjw9VXVeGzGPKZk7t200EKbNc9BOQdXtvIcn-Cb5wa92JB9vo0Ocjdyg_1_p9vd9KsPxfh6uwpgIOZRYLIhw9ZXhu8fDen4cJiIJ6GENpsBqI4vfOES_ZuJJwF8U',
  galleryBridalUpdo:
    'https://lh3.googleusercontent.com/aida/ALJJyrDmwZB8t-wmFwQZ4VPKqMBk25hyXZyi9pXA7HQo26zfhWISyU1jKUOc4Fo_ZP_yF-XPGVbVwFcOb2Tz-t5NIPVaVQIuHZ_4fCAuVMpoOv3NayMje47X4pPW31yqdtPiGgLCAkN8Io_lHfNGMoqYsX2yfwJCQOt8cMtA1LYdqRSrwqR0dtLrx4mH6FQJGc036dbRwQOkDH4crBYW6rYpTcfwQxq4tWLxm4TMouB7fJxKBryDncX3W07dzIJOeEeA',
  expertCamille:
    'https://lh3.googleusercontent.com/aida/ALJJyrDLp5SaxFRz9jZkrGn8vZ8qqr1rt4IiV5bDvEv8ZQcVkNMk3HlhRe1DR6wKa07YuJ6y8zJR--dQm8veodqdZ0Mgqvb-ZTocuvTQjDfb9BWYrx7wskOW0LrygE4XD4Lo3in6F88WZDLXT7eSxZNzLoxWyKJLOK28h-RPzBTTRPNuaGKmrZxSIgGYlr5SNuC6burm_-FxT91vJNQTviSL8iNcATwI76RK_tBE6gZNiKLsNfEfY1toFZXkMg',
  expertJulian:
    'https://lh3.googleusercontent.com/aida/ALJJyrBhDuFHneiDEQ4UWnCerKpfJtzFvK9-zBRLmG8KR1pJBS-Ob2m1ZeF4pHva2xbIQEgvqrXLjGWODLpvQYjXntf84_EnAHgY7-LE8AkRnKtvDoB8PE4zDcBPwm2LxmRbP4t2VIZm9e9kZBZzF1pooMShyckUkrUbeBzQH1frwE0eIjAi3N9vqa6me4K-2dN8mNe-hY03Pd20HDzzHINDDJMUBzbxGqPvvs8VVwBJRAHYKMP1GSyvmpA',
  expertAmara:
    'https://lh3.googleusercontent.com/aida/ALJJyrDSwo59NEBgk2tU9q1roCmHBc-RhFO28H5irJYMzMpmdWzf5nzdA0UW9ooKMCx-xnAGJG5fP9VsJunNzL6eRtwhN4gfg3sh_Lo8OXLdCGn6-xVw4y7Y3JhlanOlisu9JVxOwilSstXx4-SkpcktUR8al1GPgcBzK8OM0LVBTh4vCsJDCSl1EfCMbrK-BEfLeFAKW_EAoxa1GOuPwOppp7zGZBzdCo84A5ArPk3Cea1Qy36wKkhs',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'team', label: 'Our Team', href: '#team' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_PILLARS = [
  {
    icon: 'workspace_premium',
    title: 'Experienced Beauty Experts',
    description: 'Internationally trained stylists, master colorists, and bridal artists.',
  },
  {
    icon: 'eco',
    title: 'Premium-Quality Products',
    description: 'Clean, botanical European formulations chosen for lasting radiance.',
  },
  {
    icon: 'favorite',
    title: 'Personalized Experiences',
    description: 'Every appointment begins with an unhurried, one-on-one consultation.',
  },
  {
    icon: 'verified_user',
    title: 'Impeccable Hygiene',
    description: 'Hospital-grade sterilization and single-use luxury linens for every guest.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'haircuts',
    name: 'Haircuts & Styling',
    price: 'From $120',
    duration: '60 min',
    description: 'Precision tailoring and signature silk blowouts designed for effortless movement.',
    image: IMAGES.serviceHaircuts,
    alt: 'Haircuts and Parisian blowout styling',
  },
  {
    id: 'coloring',
    name: 'Hair Coloring & Highlights',
    price: 'From $240',
    duration: '150 min',
    description: 'Bespoke balayage, glossing, and dimensional highlights with ammonia-free formulas.',
    image: IMAGES.serviceColoring,
    alt: 'Luminous dimensional balayage hair coloring',
  },
  {
    id: 'hair-spa',
    name: 'Hair Spa & Treatments',
    price: 'From $150',
    duration: '75 min',
    description: 'Deep keratin infusion, aromatic scalp massage, and steamed botanical hydration.',
    image: IMAGES.serviceHairSpa,
    alt: 'Botanical hair spa and restorative oil ritual',
  },
  {
    id: 'bridal',
    name: 'Bridal Makeup',
    price: 'From $450',
    duration: '120 min',
    description: 'Timeless, camera-ready radiance with private trial consultation and touch-up kit.',
    image: IMAGES.serviceBridal,
    alt: 'Luminous bridal makeup artistry',
  },
  {
    id: 'party',
    name: 'Party Makeup',
    price: 'From $180',
    duration: '75 min',
    description: 'Red-carpet sculpting, soft metallic lids, and long-wear satin finishes for any gala.',
    image: IMAGES.serviceParty,
    alt: 'Sophisticated evening party makeup',
  },
  {
    id: 'facial',
    name: 'Facials & Skincare',
    price: 'From $195',
    duration: '90 min',
    description: 'Sculptural lymphatic massage, 24K gold peptide serums, and gentle resurfacing.',
    image: IMAGES.serviceFacial,
    alt: 'Luxury facial and botanical skincare treatment',
  },
  {
    id: 'mani-pedi',
    name: 'Manicure & Pedicure',
    price: 'From $110',
    duration: '75 min',
    description: 'Detailed cuticle care, warm paraffin conditioning, and sheer couture polish.',
    image: IMAGES.serviceManiPedi,
    alt: 'Minimalist luxury manicure and pedicure lounge',
  },
  {
    id: 'nail-art',
    name: 'Nail Art',
    price: 'From $85',
    duration: '60 min',
    description: 'Micro-French tips, champagne gold leaf accents, and bespoke minimalist artistry.',
    image: IMAGES.serviceNailArt,
    alt: 'Minimalist gold leaf French manicure nail art',
  },
  {
    id: 'waxing',
    name: 'Waxing & Grooming',
    price: 'From $65',
    duration: '45 min',
    description: 'Gentle chamomile hard wax, brow architecture, and soothing botanical aftercare.',
    image: IMAGES.serviceWaxing,
    alt: 'Private serene waxing and grooming suite',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'interiors',
    title: 'Luxury Salon Interiors',
    category: 'Atelier',
    image: IMAGES.heroSalonInterior,
    alt: 'Luxury Salon Interiors',
  },
  {
    id: 'transformations',
    title: 'Hair Transformations',
    category: 'Hair Artistry',
    image: IMAGES.galleryTransformation,
    alt: 'Hairstyles and Hair Transformations',
  },
  {
    id: 'bridal',
    title: 'Bridal Makeup',
    category: 'Bridal',
    image: IMAGES.galleryBridalUpdo,
    alt: 'Bridal Makeup and Styling',
  },
  {
    id: 'party',
    title: 'Party Makeup',
    category: 'Editorial',
    image: IMAGES.serviceParty,
    alt: 'Evening Party Makeup',
  },
  {
    id: 'nail-art',
    title: 'Nail Art',
    category: 'Couture Nails',
    image: IMAGES.serviceNailArt,
    alt: 'Couture Gold Leaf Nail Art',
  },
  {
    id: 'treatments',
    title: 'Beauty Treatments',
    category: 'Skincare',
    image: IMAGES.serviceFacial,
    alt: 'Restorative Beauty Treatments',
  },
];

export const EXPERTS: ExpertItem[] = [
  {
    id: 'camille',
    name: 'Camille Laurent',
    role: 'Creative Hair Director',
    bio: 'Trained in Paris with 14 years crafting architectural cuts and effortless, lived-in silk blowouts.',
    image: IMAGES.expertCamille,
    alt: 'Camille Laurent, Creative Hair Director',
  },
  {
    id: 'julian',
    name: 'Julian Mercer',
    role: 'Master Colorist',
    bio: 'Renowned for sun-lit champagne balayage, seamless glossing, and gentle botanical color correction.',
    image: IMAGES.expertJulian,
    alt: 'Julian Mercer, Master Colorist',
  },
  {
    id: 'amara',
    name: 'Amara Vance',
    role: 'Bridal & Skincare Director',
    bio: 'Editorial makeup artist and holistic aesthetician specializing in luminous bridal skin preparation.',
    image: IMAGES.expertAmara,
    alt: 'Amara Vance, Bridal & Skincare Director',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'elena',
    quote:
      'An extraordinary sanctuary. My bridal makeup and dimensional balayage felt completely bespoke, and the calm suite made the entire morning unforgettable.',
    author: 'Elena Vance',
    context: 'Bridal Client',
    rating: 5,
  },
  {
    id: 'claire',
    quote:
      'The attention to hygiene, quiet hospitality, and artistry is unmatched. Camille gave me the most effortless haircut I have ever had.',
    author: 'Claire Beaumont',
    context: 'Haircuts & Styling',
    rating: 5,
  },
  {
    id: 'nadia',
    quote:
      'Their botanical facial and gold-leaf French manicure are my monthly ritual. Every detail feels thoughtful, unhurried, and deeply restorative.',
    author: 'Nadia Al-Mansoor',
    context: 'Skincare & Nail Art',
    rating: 5,
  },
];

export const SOCIAL_POSTS: SocialPostItem[] = [
  {
    id: 'ig-1',
    image: IMAGES.serviceColoring,
    alt: 'Champagne balayage on Instagram',
    href: 'https://instagram.com/maisondoree.salon',
  },
  {
    id: 'ig-2',
    image: IMAGES.serviceBridal,
    alt: 'Bridal glow on Instagram',
    href: 'https://instagram.com/maisondoree.salon',
  },
  {
    id: 'ig-3',
    image: IMAGES.serviceNailArt,
    alt: 'Gold leaf manicure on Instagram',
    href: 'https://instagram.com/maisondoree.salon',
  },
  {
    id: 'ig-4',
    image: IMAGES.aboutSalonAtelier,
    alt: 'Private suite on Instagram',
    href: 'https://instagram.com/maisondoree.salon',
  },
  {
    id: 'ig-5',
    image: IMAGES.serviceHairSpa,
    alt: 'Botanical hair spa on Instagram',
    href: 'https://instagram.com/maisondoree.salon',
  },
  {
    id: 'ig-6',
    image: IMAGES.galleryBridalUpdo,
    alt: 'Bridal chignon on Instagram',
    href: 'https://instagram.com/maisondoree.salon',
  },
];

export const TIME_SLOTS = ['09:30 AM', '11:00 AM', '01:00 PM', '03:00 PM', '05:00 PM'];

export const SALON_CONTACT = {
  address: '428 Via Rodeo Atelier Suite, Beverly Hills, CA 90210',
  shortAddress: '428 Via Rodeo Atelier Suite, Beverly Hills',
  phoneDisplay: '+1 (555) 019-2834',
  phoneHref: 'tel:+15550192834',
  whatsappNumber: '15550192834',
  email: 'concierge@maisondoree.salon',
  coordinates: '34.0696° N, 118.4018° W',
  hoursLine1: 'Tue – Fri: 9:00 AM – 8:00 PM',
  hoursLine2: 'Sat: 9:00 AM – 7:00 PM · Sun: 10:00 AM – 5:00 PM',
  mapsUrl: 'https://maps.google.com/?q=Beverly+Hills+CA+90210',
};
