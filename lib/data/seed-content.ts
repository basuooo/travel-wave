import { slugify } from "@/lib/utils";

const franceSlug = slugify("France");
const sharmSlug = slugify("Sharm El Sheikh");

export const pageSeed = [
  {
    slug: "home",
    title: "Travel Wave | Premium Travel, Visa, Flight, and Hotel Services",
    subtitle: "Travel with clarity, speed, and confidence.",
    heroTitle: "Your Journey Begins with the Right Plan",
    heroText:
      "Visa services, international travel, domestic tourism, flights, and hotels — all in one professional travel experience built for confident travelers.",
    heroPrimary: "Start Your Journey",
    heroSecondary: "Contact Us",
    sections: {
      hero: {
        badge: "Premium Travel Planning",
        title: "Your Journey Begins with the Right Plan",
        subtitle:
          "Visa services, international travel, domestic tourism, flights, and hotels — all in one professional travel experience built for confident travelers.",
        primaryLabel: "Start Your Journey",
        primaryHref: "/contact",
        secondaryLabel: "Contact Us",
        secondaryHref: "/contact",
        backgroundImage: "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1600&q=80",
        overlayOpacity: 58
      },
      services: [
        {
          title: "Visa Services",
          description: "Professional document review, appointment guidance, and application support."
        },
        {
          title: "International Travel",
          description: "Well-planned leisure itineraries across Europe, Asia, the Gulf, and beyond."
        },
        {
          title: "Domestic Tourism",
          description: "Handpicked holidays in Egypt with beach, family, and culture-focused packages."
        },
        {
          title: "Flight Booking",
          description: "Flexible routing support, fare comparison, and traveler-friendly booking assistance."
        },
        {
          title: "Hotel Booking",
          description: "Reliable accommodation options from city hotels to premium beach resorts."
        },
        {
          title: "Custom Travel Packages",
          description: "Personalized travel planning tailored to budget, timing, and travel goals."
        }
      ],
      visaCategories: [
        {
          title: "European Union",
          description: "Schengen-focused planning for tourism, family visits, and business travel."
        },
        {
          title: "Arab Countries",
          description: "Fast-moving regional travel support for leisure, events, and short stays."
        },
        {
          title: "Asia",
          description: "Flexible packages and visa support for high-demand Asian destinations."
        },
        {
          title: "Other Countries",
          description: "Dedicated guidance for North America, Caucasus destinations, and more."
        }
      ],
      whyChooseUs: [
        { title: "Expert visa guidance", description: "Country-specific advice shaped by practical case experience." },
        { title: "Document review", description: "Clear checklists and pre-submission support to reduce mistakes." },
        { title: "Flight and hotel reservations", description: "End-to-end coordination beyond the visa stage." },
        { title: "Fast customer support", description: "Responsive follow-up for inquiries, updates, and next steps." },
        { title: "Tailored travel solutions", description: "Service combinations built around the traveler, not a template." }
      ],
      howItWorks: [
        { title: "Choose your destination", description: "Select the country, package, or travel service you need." },
        { title: "Submit inquiry", description: "Share dates, traveler count, and what kind of assistance you want." },
        { title: "Receive consultation", description: "Our team recommends the best route, requirements, and options." },
        { title: "Prepare documents or booking", description: "We organize your visa file, reservations, or itinerary details." },
        { title: "Travel with confidence", description: "Move forward with practical support from inquiry to departure." }
      ],
      flightsHotelsPromo: {
        title: "Flights and hotels planned around your trip, not added as an afterthought.",
        text: "From visa-linked reservations to family holiday accommodation and regional flight support, Travel Wave coordinates the details that make travel easier."
      },
      finalCta: {
        title: "Plan the next trip with a team that understands both paperwork and travel experience.",
        text: "Tell us where you want to go and how you want to travel. We will help you build the right route."
      }
    }
  },
  {
    slug: "flights",
    title: "Flights with Travel Wave",
    subtitle: "Smarter planning for every route.",
    heroTitle: "Flight booking support built for family travel, business trips, and visa-linked itineraries.",
    heroText:
      "We help travelers compare options, plan connections, and secure routes that align with visa timelines, budgets, and preferred airlines.",
    heroPrimary: "Request Flight Booking",
    heroSecondary: "Talk to an Advisor",
    sections: {
      reasons: [
        { title: "Practical route planning", description: "Options shaped around travel dates, baggage needs, and convenience." },
        { title: "Visa-aware reservations", description: "Support with bookings that match embassy and travel requirements." },
        { title: "Flexible traveler support", description: "Recommendations for families, honeymooners, and business travelers." }
      ],
      serviceTypes: [
        { title: "Round-trip booking", description: "Classic return travel for tourism and family visits." },
        { title: "Multi-city itineraries", description: "Coordinated routes for travelers visiting multiple destinations." },
        { title: "Group and family travel", description: "Support for linked bookings and shared schedules." }
      ],
      routes: ["Cairo to Paris", "Cairo to Dubai", "Alexandria to Jeddah", "Cairo to Istanbul", "Cairo to Bangkok", "Cairo to Toronto"],
      faqs: [
        { question: "Can you help before visa approval?", answer: "Yes. We can advise on reservation strategies that fit your application stage." },
        { question: "Do you only book international flights?", answer: "No. We can also support domestic and regional travel inside Egypt and nearby destinations." },
        { question: "Can you help with baggage and airline preferences?", answer: "Yes. Share your priorities and we will tailor the recommended options." }
      ],
      finalCta: {
        title: "Secure a route that fits your trip from the start.",
        text: "Share your dates and destination, and our team will guide you to the most suitable option."
      }
    }
  },
  {
    slug: "hotels",
    title: "Hotels with Travel Wave",
    subtitle: "Comfortable stays, thoughtfully matched.",
    heroTitle: "Trusted hotel booking support for city breaks, beach escapes, and business stays.",
    heroText:
      "Travel Wave helps travelers compare accommodation styles, choose practical locations, and secure hotels that match their trip goals.",
    heroPrimary: "Request Hotel Booking",
    heroSecondary: "Explore Destinations",
    sections: {
      reasons: [
        { title: "Destination-matched stays", description: "Recommendations shaped by purpose, location, and comfort level." },
        { title: "Premium resort options", description: "Beach resorts, family hotels, and boutique choices for leisure travel." },
        { title: "Reliable support", description: "Help coordinating hotels with flights, visas, and wider itineraries." }
      ],
      serviceTypes: [
        { title: "Beach resorts", description: "Ideal for Red Sea escapes and family breaks." },
        { title: "City hotels", description: "Well-located stays for short breaks and business travel." },
        { title: "Boutique stays", description: "Character-rich options for travelers wanting a more tailored experience." }
      ],
      featuredDestinations: ["Paris", "Dubai", "Sharm El Sheikh", "Hurghada", "Istanbul", "Luxor"],
      faqs: [
        { question: "Can you recommend hotels by budget?", answer: "Yes. We can suggest practical options across different budgets and trip styles." },
        { question: "Do you support all-inclusive stays?", answer: "Yes. We work with all-inclusive, bed-and-breakfast, and room-only preferences." },
        { question: "Can hotel bookings be combined with domestic packages?", answer: "Absolutely. We can connect stays to tours, transfers, and flight plans." }
      ],
      finalCta: {
        title: "Book a stay that supports the whole trip, not just the room.",
        text: "Tell us where you are heading and what kind of stay fits your plans."
      }
    }
  },
  {
    slug: "about",
    title: "About Travel Wave",
    subtitle: "A travel partner built around confidence and clarity.",
    heroTitle: "Travel Wave combines tourism expertise with practical visa and booking support.",
    heroText:
      "We help travelers move from early questions to confirmed plans with organized guidance, responsive communication, and detail-focused travel coordination.",
    heroPrimary: "Speak with Our Team",
    heroSecondary: "Explore Services",
    sections: {
      mission: "To make complex travel decisions feel clear, organized, and confidently managed.",
      vision: "To become the trusted travel planning partner for outbound travel, domestic holidays, and service-led tourism support in the region.",
      trustPoints: [
        { title: "Clear process", description: "We simplify requirements and next steps before asking clients to commit." },
        { title: "Integrated planning", description: "Visas, flights, stays, and packages are planned as one journey." },
        { title: "Client-first communication", description: "Travelers get practical answers, quick updates, and realistic advice." }
      ],
      serviceHighlights: [
        { title: "Overseas visas", description: "Support for Europe, the Gulf, Asia, and selected long-haul destinations." },
        { title: "Domestic Egypt packages", description: "Curated beach and culture itineraries for couples, families, and groups." },
        { title: "Travel booking support", description: "Flight and hotel coordination built around real traveler needs." }
      ],
      finalCta: {
        title: "Work with a travel team focused on guidance, detail, and service.",
        text: "Whether you need a visa file or a full itinerary, we are ready to help."
      }
    }
  },
  {
    slug: "contact",
    title: "Contact Travel Wave",
    subtitle: "Talk to a specialist.",
    heroTitle: "Share your travel plans and let our team guide the next step.",
    heroText:
      "Reach Travel Wave for visa questions, holiday planning, flights, hotels, and travel consultations tailored to your destination.",
    heroPrimary: "Send Inquiry",
    heroSecondary: "Call Our Team",
    sections: {
      contactCards: [
        { title: "Call us", description: "+20 100 123 4567" },
        { title: "Email", description: "hello@travelwave.com" },
        { title: "Office hours", description: "Saturday to Thursday, 10:00 AM to 7:00 PM" }
      ],
      quickHelp: [
        { question: "How quickly will I get a reply?", answer: "Most inquiries receive a response within one business day." },
        { question: "Can I ask about more than one service?", answer: "Yes. Use the notes field to combine visas, flights, hotels, or domestic trips." },
        { question: "Do you support customized travel plans?", answer: "Yes. We can build tailored packages around your dates and priorities." }
      ]
    }
  }
];

export const testimonialSeed = [
  {
    name: "Mariam Hassan",
    role: "Schengen traveler",
    quote:
      "Travel Wave turned a confusing France visa process into a clear checklist and a calm experience. The team was responsive, practical, and extremely organized.",
    rating: 5,
    location: "Cairo"
  },
  {
    name: "Ahmed El Sherif",
    role: "Family holiday client",
    quote:
      "We booked Sharm El Sheikh with flights and resort support through Travel Wave. The package felt polished and the communication was excellent from start to finish.",
    rating: 5,
    location: "Alexandria"
  },
  {
    name: "Nour Salem",
    role: "Business traveler",
    quote:
      "I needed quick flight support and hotel recommendations for Dubai. They gave me options that matched my schedule and budget without wasting time.",
    rating: 5,
    location: "Giza"
  }
].map((item, index) => ({ ...item, sortOrder: index + 1 }));

export const visaSeed = [
  {
    slug: franceSlug,
    countryName: "France",
    categorySlug: "european-union",
    categoryName: "European Union",
    excerpt: "France visa support for tourism, family visits, and short business travel.",
    heroTitle: "France Visa Support with clear planning, organized documents, and practical guidance.",
    heroText:
      "Travel Wave helps travelers prepare a stronger France visa file with structured document review, appointment preparation, and end-to-end support.",
    overview:
      "France remains one of the most requested Schengen destinations for tourism, culture, shopping, and family visits. Our France visa service helps applicants understand the process, gather the right documents, and submit with confidence.",
    highlights: [
      "Tourism, family visit, and short business travel guidance",
      "Clear document checklist before submission",
      "Practical support with travel reservations and cover letters",
      "Advice tailored to first-time and repeat Schengen applicants"
    ],
    requiredDocuments: [
      "Valid passport with sufficient remaining validity",
      "Recent passport-size photos matching embassy standards",
      "Completed application form",
      "Bank statement and proof of financial capacity",
      "Employment letter or commercial documents when applicable",
      "Travel insurance covering Schengen requirements",
      "Flight reservation and hotel booking or invitation details"
    ],
    steps: [
      "Share your travel purpose, dates, and traveler profile with our team.",
      "Receive a document checklist tailored to your case.",
      "Complete pre-submission review and finalize supporting documents.",
      "Proceed with appointment and application submission.",
      "Track progress and prepare for travel once approved."
    ],
    services: [
      "Case review and destination suitability discussion",
      "Checklist preparation and supporting document guidance",
      "Reservation support for flights and hotels when needed",
      "Cover letter guidance and final file review before submission"
    ],
    processingTime: "Usually 15 to 30 calendar days after biometrics, depending on case volume and season.",
    fees: "Government and service fees vary by applicant type. Travel Wave service fees are provided transparently during consultation.",
    faqs: [
      {
        question: "Is France part of the Schengen area?",
        answer: "Yes. A France short-stay visa is processed under Schengen visa rules for eligible travel cases."
      },
      {
        question: "Do you guarantee approval?",
        answer: "No agency can guarantee approval, but we help strengthen preparation and reduce avoidable mistakes."
      },
      {
        question: "Can you assist with hotel and flight reservations?",
        answer: "Yes. We can support travel-related reservations as part of the visa preparation process."
      }
    ],
    ctaTitle: "Start your France visa plan with an organized, supportive process.",
    ctaText: "Tell us about your travel dates and our team will guide the right next step.",
    metaTitle: "France Visa Services | Travel Wave",
    metaDescription: "Professional France visa support with document review, step-by-step guidance, and travel planning help.",
    featured: true,
    sortOrder: 1
  },
  ...[
    ["Germany", "european-union", "European Union"],
    ["Italy", "european-union", "European Union"],
    ["Spain", "european-union", "European Union"],
    ["Netherlands", "european-union", "European Union"],
    ["Greece", "european-union", "European Union"],
    ["UAE", "arab-countries", "Arab Countries"],
    ["Qatar", "arab-countries", "Arab Countries"],
    ["Bahrain", "arab-countries", "Arab Countries"],
    ["Saudi Arabia", "arab-countries", "Arab Countries"],
    ["Kuwait", "arab-countries", "Arab Countries"],
    ["Turkey", "asia", "Asia"],
    ["Thailand", "asia", "Asia"],
    ["Malaysia", "asia", "Asia"],
    ["Indonesia", "asia", "Asia"],
    ["China", "asia", "Asia"],
    ["USA", "other-countries", "Other Countries"],
    ["Canada", "other-countries", "Other Countries"],
    ["Georgia", "other-countries", "Other Countries"],
    ["Armenia", "other-countries", "Other Countries"]
  ].map(([countryName, categorySlug, categoryName], index) => ({
    slug: slugify(countryName),
    countryName,
    categorySlug,
    categoryName,
    excerpt: `${countryName} visa assistance with clear document preparation and travel planning support.`,
    heroTitle: `${countryName} Visa Services tailored for confident travel planning.`,
    heroText:
      `Travel Wave supports ${countryName} visa applicants with practical guidance, structured checklists, and responsive consultation.`,
    overview:
      `${countryName} remains a popular destination for leisure, family visits, and short-term travel. This page is structured so your final business content can be expanded later through the dashboard.`,
    highlights: [
      "Country-focused application guidance",
      "Document review support",
      "Travel planning coordination",
      "Consultation before submission"
    ],
    requiredDocuments: [
      "Valid passport",
      "Photographs matching embassy standards",
      "Application form",
      "Financial proof",
      "Employment or business documents",
      "Travel reservations",
      "Supporting documents based on the traveler profile"
    ],
    steps: [
      "Initial consultation",
      "Document checklist and review",
      "Application readiness support",
      "Submission guidance",
      "Post-submission follow-up"
    ],
    services: [
      "Country-specific consultation",
      "Supporting document review",
      "Travel reservation coordination",
      "Final application preparation"
    ],
    processingTime: "Processing time depends on embassy workload, season, and applicant profile.",
    fees: "Government and service fees are shared during consultation based on your case.",
    faqs: [
      {
        question: `Can Travel Wave help with ${countryName} visa planning?`,
        answer: "Yes. We help applicants organize documents, understand next steps, and prepare with more confidence."
      },
      {
        question: "Is approval guaranteed?",
        answer: "Approval depends on the reviewing authority, but proper preparation can help reduce avoidable issues."
      }
    ],
    ctaTitle: `Plan your ${countryName} visa application with expert support.`,
    ctaText: "Send an inquiry and we will guide the next step.",
    metaTitle: `${countryName} Visa Services | Travel Wave`,
    metaDescription: `${countryName} visa support, document review, and travel consultation from Travel Wave.`,
    featured: ["Germany", "Italy", "UAE", "USA", "Canada"].includes(countryName),
    sortOrder: index + 2
  }))
];

export const destinationSeed = [
  {
    slug: sharmSlug,
    name: "Sharm El Sheikh",
    region: "South Sinai",
    excerpt: "Red Sea escapes with premium resorts, diving, and family-friendly holiday planning.",
    heroTitle: "Sharm El Sheikh holidays designed for relaxation, marine adventure, and smooth planning.",
    heroText:
      "Travel Wave helps travelers enjoy Sharm El Sheikh with resort recommendations, flight coordination, curated packages, and practical local planning.",
    overview:
      "Sharm El Sheikh is one of Egypt's most popular holiday destinations, known for its clear waters, luxury resorts, desert experiences, and easy family-friendly atmosphere. Our packages are structured for couples, families, and groups seeking a polished Red Sea escape.",
    highlights: [
      "Premium beachfront resorts and family stays",
      "Diving, snorkeling, and marine excursions",
      "Desert safari and evening experiences",
      "Flexible stays for weekend or longer holidays"
    ],
    packages: [
      {
        title: "Seaside Escape",
        price: "From EGP 8,900",
        duration: "3 nights / 4 days",
        description: "Ideal for couples or small families wanting a short premium break."
      },
      {
        title: "Family Resort Holiday",
        price: "From EGP 13,500",
        duration: "4 nights / 5 days",
        description: "A resort-focused package with leisure time, transfers, and family-friendly pacing."
      },
      {
        title: "Red Sea Adventure",
        price: "From EGP 15,200",
        duration: "5 nights / 6 days",
        description: "Combines resort comfort with snorkeling, desert safari, and optional yacht activities."
      }
    ],
    includedItems: [
      "Accommodation based on package type",
      "Breakfast or all-inclusive basis depending on resort",
      "Round-trip transfers",
      "Dedicated booking assistance",
      "Optional activity coordination"
    ],
    excludedItems: [
      "Personal expenses",
      "Optional tours unless selected",
      "Early check-in or late check-out unless confirmed",
      "Special holiday supplements when applicable"
    ],
    itinerary: [
      "Arrival, hotel check-in, and resort orientation.",
      "Free leisure time with optional beach or pool access.",
      "Optional snorkeling trip or marine excursion.",
      "Optional desert safari and evening entertainment.",
      "Relaxed final day with transfer coordination."
    ],
    gallery: [
      { image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80", title: "Resort coastline" },
      { image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", title: "Sea view escape" },
      { image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80", title: "Red Sea adventure" }
    ],
    faqs: [
      {
        question: "Can you help with flights to Sharm El Sheikh?",
        answer: "Yes. We can combine domestic flight support with resort and transfer planning."
      },
      {
        question: "Do you offer honeymoon or couple-focused packages?",
        answer: "Yes. We can tailor resort, room type, and activity suggestions for couples."
      },
      {
        question: "Can families request child-friendly resorts?",
        answer: "Absolutely. We can recommend hotels based on family size and travel style."
      }
    ],
    ctaTitle: "Plan a smooth Sharm El Sheikh holiday with the right mix of comfort and flexibility.",
    ctaText: "Tell us your preferred dates and travel style to receive tailored options.",
    featured: true,
    sortOrder: 1
  },
  ...["Hurghada", "Marsa Alam", "Dahab", "North Coast", "Luxor & Aswan"].map((name, index) => ({
    slug: slugify(name),
    name,
    region: "Egypt",
    excerpt: `${name} travel packages with curated stays, guided planning, and flexible booking support.`,
    heroTitle: `${name} trips planned for comfort, timing, and memorable local experiences.`,
    heroText:
      `Travel Wave can tailor your ${name} holiday with hotel recommendations, transport coordination, and package planning.`,
    overview:
      `${name} is presented here as a scalable destination template. Final descriptions, seasonal offers, and destination-specific packages can be updated later through the dashboard.`,
    highlights: [
      "Flexible travel packages",
      "Accommodation support",
      "Optional tours and experiences",
      "Traveler-focused planning"
    ],
    packages: [
      {
        title: "Classic Stay",
        price: "From EGP 7,500",
        duration: "3 nights / 4 days",
        description: "A flexible short-break package for leisure travelers."
      }
    ],
    includedItems: ["Accommodation", "Booking support", "Optional transfers"],
    excludedItems: ["Personal expenses", "Optional tours", "Special supplements"],
    itinerary: ["Arrival and check-in.", "Free day or optional excursion.", "Relaxed departure planning."],
    gallery: [
      {
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
        title: `${name} scenery`
      }
    ],
    faqs: [
      {
        question: `Can Travel Wave customize ${name} packages?`,
        answer: "Yes. Travel dates, hotel standard, and included experiences can be adjusted."
      }
    ],
    ctaTitle: `Explore ${name} with a package designed around your priorities.`,
    ctaText: "Send your travel dates and we will suggest the right option.",
    featured: ["Hurghada", "Marsa Alam", "Dahab"].includes(name),
    sortOrder: index + 2
  }))
];

export const blogSeed = [
  {
    slug: "best-time-to-apply-for-a-schengen-visa",
    title: "Best time to apply for a Schengen visa",
    excerpt: "How early planning can reduce stress, improve document readiness, and align your travel timeline.",
    coverImage: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80",
    category: "Visa Tips",
    publishedAt: new Date("2026-02-12"),
    authorName: "Travel Wave Editorial",
    readTime: "6 min read",
    featured: true,
    content: [
      {
        heading: "Start before peak travel months",
        paragraphs: [
          "Schengen processing becomes more pressured around school holidays, summer travel windows, and festive seasons. Planning early gives travelers more room to correct missing items and compare travel options calmly.",
          "A practical starting point is to begin preparing well before you hope to travel, especially if this is your first Schengen application."
        ]
      },
      {
        heading: "Build your file before you book everything",
        paragraphs: [
          "Many travelers rush into reservations before their file is fully organized. A better approach is to understand the destination, financial proof requirements, and supporting documents first.",
          "Working backward from your intended travel date helps you avoid unnecessary pressure."
        ]
      }
    ]
  },
  {
    slug: "common-visa-rejection-reasons",
    title: "Common visa rejection reasons and how to prepare better",
    excerpt: "A practical look at weak documentation, unclear travel purpose, and avoidable presentation issues.",
    coverImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
    category: "Visa Advice",
    publishedAt: new Date("2026-01-30"),
    authorName: "Travel Wave Editorial",
    readTime: "7 min read",
    featured: true,
    content: [
      {
        heading: "Incomplete or inconsistent supporting documents",
        paragraphs: [
          "One of the most common issues is inconsistency between the applicant profile and the supporting documents provided.",
          "A structured review process can help catch mismatches in financial proof, employment details, travel dates, or accommodation arrangements."
        ]
      }
    ]
  },
  {
    slug: "travel-tips-before-flying",
    title: "Travel tips before flying internationally",
    excerpt: "A simple checklist for smoother departures, better packing, and fewer airport surprises.",
    coverImage: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    category: "Travel Tips",
    publishedAt: new Date("2026-01-16"),
    authorName: "Travel Wave Editorial",
    readTime: "5 min read",
    featured: false,
    content: [
      {
        heading: "Confirm the essentials early",
        paragraphs: [
          "Before departure, review passport validity, travel insurance, booking references, and baggage policies.",
          "If you are flying for a visa-supported trip, keep printed and digital copies of key reservations and supporting documents."
        ]
      }
    ]
  },
  {
    slug: "best-domestic-destinations-in-egypt",
    title: "Best domestic destinations in Egypt for your next holiday",
    excerpt: "From the Red Sea to Upper Egypt, discover destination types that suit different travel goals.",
    coverImage: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1200&q=80",
    category: "Domestic Tourism",
    publishedAt: new Date("2025-12-22"),
    authorName: "Travel Wave Editorial",
    readTime: "6 min read",
    featured: true,
    content: [
      {
        heading: "Choose the destination by travel style",
        paragraphs: [
          "Sharm El Sheikh and Hurghada suit beach and resort escapes, while Luxor and Aswan reward travelers looking for culture and heritage.",
          "Your best destination depends on whether you want quiet relaxation, marine adventure, family resort comfort, or historical immersion."
        ]
      }
    ]
  }
];
