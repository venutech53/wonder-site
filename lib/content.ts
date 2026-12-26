export const poweredBy = {
  prefix: "Powered by ",
  name: "Venu Technologies",
  url: "https://about.venu.lk/",
};

export const nav = [
  { label: "Spaces", href: "/spaces" },
  { label: "Why Wonder", href: "/#why-us" },
  { label: "Host in Wonder", href: "/host" },
];

// Shared contact details (private hire enquiries, passes, tours).
export const contact = {
  email: "hello@wonder.lk",
  whatsappDisplay: "+94 76 644 2821",
  whatsappUrl: "https://wa.me/94766442821",
};

export const hero = {
  eyebrow: "Colombo 05 · Co-working",
  // Working headline. Alternates below are a one-line swap if needed.
  headline: "Your Productive Space Starts Here.",
  // headline: "Space to Think. Room to Grow.",
  // headline: "A Quieter Way to Work.",
  cta: "Book Now",
  image: "/images/hero-bg-woman.jpg",
};

export const scrollStatement = {
  tags: ["Work", "Connect", "Grow"],
  line: "Work is not forced here. It unfolds. A grounded space in the heart of Colombo, built for people who value focus over speed and clarity over chaos.",
};

export const spaces = {
  eyebrow: "Wonder · Colombo 05",
  heading: "Our Spaces",
  intro:
    "All spaces are air-conditioned, with power outlets under each desk and high-speed Wi-Fi throughout. Bookings start from one hour. Coffee & snacks are available at the bar.",
  items: [
    {
      key: "hot-desks",
      nav: "Hot Desks",
      heading: "Hot Desks",
      body: "Open-plan communal seating with four areas to choose from: the six-seater, the four-seater, the window seat and the wall desk. Settle in for as long as you need.",
      images: ["/images/hot-desks/hot-desks-1.jpg", "/images/hot-desks/hot-desks-2.jpg", "/images/hot-desks/hot-desks-3.jpg", "/images/hot-desks/hot-desks-4.jpg", "/images/hot-desks/hot-desks-5.jpg", "/images/hot-desks/hot-desks-6.jpg", "/images/hot-desks/hot-desks-7.jpg", "/images/hot-desks/hot-desks-8.jpg"],
      capacity: null, // seat count chosen per booking instead of a fixed capacity
      amenities: ["A seat for every mood", "Power at every seat", "Quiet workspace", "Communal seating"],
    },
    {
      key: "solo-pods",
      nav: "Solo Pods",
      heading: "Solo Pods",
      body: "An enclosed, soundproofed pod for one. Designed for calls, video meetings or an hour of uninterrupted work.",
      images: ["/images/solo-pods/solo-pods-1.jpg", "/images/solo-pods/solo-pods-2.jpg"],
      capacity: 1, // two pods, one person each
      amenities: ["Fully enclosed", "Soundproofed for calls"],
    },
    {
      key: "conversation-room",
      nav: "Conversation Room",
      heading: "Conversation Room",
      body: "A private room with a sofa setting for four and a separate desk. Use it for meetings and interviews, or as a private office for the day.",
      images: ["/images/conversation-room/conversation-room-1.jpg", "/images/conversation-room/conversation-room-2.jpg", "/images/conversation-room/conversation-room-3.jpg"],
      capacity: 5, // sofa for 4 + desk for 1
      amenities: ["Private, with a door", "Sofa seating for 4", "Desk for 1", "Whiteboard"],
    },
    {
      key: "board-room",
      nav: "Boardroom",
      heading: "Boardroom",
      body: "A boardroom for up to 8, with an interactive smart board for video calls, presentations and brainstorming.",
      images: ["/images/board-room/board-room-1.jpg", "/images/board-room/board-room-2.jpg", "/images/offer-private.jpg"],
      capacity: 8,
      amenities: ["Interactive smart screen", "Privacy blinds", "HDMI / Bluetooth connection", "8 seats"],
    },
  ],
};

// Passes: shown on the Spaces page, booked by getting in touch (not online).
export const passes = {
  eyebrow: "Packages",
  heading: "Passes for Regulars",
  intro: "Working with us often? Our passes give you more time at Wonder for less.",
  disclaimer: "Passes can't be booked online. Get in touch with us directly to book one.",
  cta: "Get in Touch",
  items: [
    { name: "Pulse Pass", image: "/images/passes/pulse.jpg", term: "10 hrs / week", price: 7000, body: "10 hours to use across one week, at your own pace." },
    { name: "Drift Pass", image: "/images/passes/drift.jpg", term: "Weekly unlimited", price: 19500, body: "One week of full-time access. Includes 1 hr in the Solo Pods." },
    { name: "Flex-12 Pass", image: "/images/passes/flex-12.jpg", term: "12 days / month", price: 38000, body: "12 days in a month, full-time access throughout. Includes 2 hrs in the Solo Pods." },
    {
      name: "Season Pass", image: "/images/passes/season.jpg",
      term: "Monthly unlimited",
      price: 55500,
      body: "One month of full-time access. Includes 4 hrs each in the Solo Pods, Conversation Room and Boardroom.",
    },
  ],
};

// Shared pricing tiers across every space. "Moment" is priced per hour (see
// SPACE_PRICING.moment as a rate); "Cycle" (morning or evening slot) and "Sojourn"
// are flat prices for their fixed blocks. Times must match the Venu packages
// (see PACKAGE_NAMES in lib/booking-rules.ts). Open 8:30am–6:30pm.
export const packageTiers = [
  { value: "moment", label: "Moment — Hourly", short: "Moment", hours: 0 },
  { value: "cycle-morning", label: "Cycle — Morning, 8:30am–1:30pm (5 hrs)", short: "Cycle · Morning", hours: 5 },
  { value: "cycle-evening", label: "Cycle — Evening, 1:30pm–6:30pm (5 hrs)", short: "Cycle · Evening", hours: 5 },
  { value: "sojourn", label: "Sojourn — Full-Day, 8:30am–6:30pm (10 hrs)", short: "Sojourn", hours: 10 },
];

// Rates (LKR) per space, from the Wonder website copy (Dec 2026).
// moment = per-hour rate, cycle/sojourn = flat price for that fixed block; null = not offered.
export const SPACE_PRICING: Record<string, { moment: number; cycle: number | null; sojourn: number | null }> = {
  "hot-desks": { moment: 800, cycle: 3000, sojourn: 4500 },
  "solo-pods": { moment: 1200, cycle: null, sojourn: null }, // hourly only
  "conversation-room": { moment: 2500, cycle: 8500, sojourn: 16500 },
  "board-room": { moment: 4000, cycle: 14500, sojourn: 27500 },
};

// Packages a space can be booked with (Solo Pods are hourly only).
export function tiersFor(spaceKey: string) {
  const pricing = SPACE_PRICING[spaceKey];
  if (!pricing) return [];
  return packageTiers.filter((t) =>
    t.value === "moment" ? true : t.value === "sojourn" ? pricing.sojourn !== null : pricing.cycle !== null
  );
}

// Price of one unit (seat or room). The server sends the cart total as expected_total so
// venu-admin prices that drift from these figures are rejected instead of silently charged.
export function tierPrice(spaceKey: string, tier: string, hours: number) {
  const pricing = SPACE_PRICING[spaceKey];
  if (!pricing) return 0;
  if (tier === "moment") return pricing.moment * hours;
  if (tier === "cycle-morning" || tier === "cycle-evening") return pricing.cycle ?? 0;
  if (tier === "sojourn") return pricing.sojourn ?? 0;
  return 0;
}

// wholeTable: choosing every seat books the table itself as ONE booking (Venu: whole_space on the table).
// images: shown on the Book Now page once this seat type is picked (one image = no slider).
export const hotDeskSeatTypes = [
  { value: "four-seater", label: "4-Seater Table", maxSeats: 4, wholeTable: true, images: ["/images/hot-desks/hot-desks-4.jpg"] },
  { value: "six-seater", label: "6-Seater Table", maxSeats: 6, wholeTable: true, images: ["/images/hot-desks/hot-desks-6.jpg"] },
  {
    value: "window-seats",
    label: "Window Seats",
    maxSeats: 4,
    wholeTable: false,
    images: ["/images/hot-desks/hot-desks-9.jpg", "/images/hot-desks/hot-desks-10.jpg", "/images/hot-desks/hot-desks-1.jpg", "/images/hot-desks/hot-desks-2.jpg", "/images/hot-desks/hot-desks-3.jpg"],
  },
  // Seat count is a placeholder until confirmed by Wonder.
  { value: "wall-desk", label: "Wall Desk", maxSeats: 3, wholeTable: false, images: ["/images/hot-desks/hot-desks-5.jpg"] },
];

export const whyUs = {
  eyebrow: "Work in Wonder",
  heading: "A tropical response to the modern office.",
  intro:
    "Wonder is a biophilic co-working café on Park Road, Colombo 05. Every detail, from the lighting to the air quality, is designed to help you think clearly and work well.",
  items: [
    {
      icon: "leaf",
      title: "Biophilic by Design",
      body: "Plants, natural light, terracotta floors and clean air. A calm, cool room designed to help you focus.",
    },
    {
      icon: "coffee",
      title: "In-House Coffee Shop",
      body: "Great coffee, snacks & more served all day.",
    },
    {
      icon: "calendar",
      title: "Adaptability & Flexibility",
      body: "By the hour, day, week or month — flexible packages and spaces to suit your needs. Hot desks, solo pods, a conversation room and a boardroom for up to 8.",
    },
    {
      icon: "map-pin",
      title: "Central Colombo 05",
      body: "On Park Road, Colombo 05 — easy to reach and easy to fit into your day.",
    },
  ],
  slides: [
    "/images/whyus-slide-1.jpg",
    "/images/whyus-slide-2.jpg",
    "/images/whyus-slide-3.jpg",
    "/images/whyus-slide-4.jpg",
    "/images/whyus-slide-5.jpg",
    "/images/whyus-slide-6.jpg",
    "/images/hot-desks/hot-desks-8.jpg",
    "/images/conversation-room/conversation-room-3.jpg",
  ],
};

// Founder's note, shown on the home page after Work in Wonder.
export const founderNote = {
  eyebrow: "Our Story",
  heading: "Why I built Wonder",
  paragraphs: [
    "I've always found it hard to find the right place to work. The lighting, the noise, the scent of a room, even the wrong music could make it impossible for me to focus. When I found this space on Park Road, I set out to create the workspace I had always been looking for.",
    "Wonder has been designed mindfully and intentionally around biophilic principles. My aim was simple: that anyone who comes here to work naturally settles into a calm, focused state. A regulated nervous system is the foundation of focus and good work, and biophilic design is built on that same understanding. So I paid attention to everything: the light, the air quality, the terracotta floors that keep the room cool, the playlist, and the cup of coffee you start your session with.",
    "None of it followed a mood board. It came together slowly and organically, one piece at a time. Along the way, I was guided by two people: Geoffrey Bawa, the father of tropical modernism, and Robert Propst, who invented the open-plan office and spent his life regretting what it became. Wonder is my response to both: a tropicalized workspace that feels human again.",
  ],
  signature: "Dima Akram",
  role: "Founder",
};

export const findUs = {
  headingLines: ["Find Us @", "250 Park Rd,", "Colombo 05"],
  script: "Good coffee. Better ideas.",
  support: "Drop by, take a tour, or just come work for the day — we're easy to find and easier to settle into.",
  address: "250 Park Rd, Colombo 00500",
  hours: "8:30am–6:30pm, Mon–Sat",
  email: "hello@wonder.lk",
  phone: "+94 11 2 500 286",
  cta: "Get Directions",
  images: {
    large: "/images/findus-large.jpg",
    small1: "/images/findus-small-1.jpg",
    small2: "/images/findus-small-2.jpg",
  },
};


export const footer = {
  image: "/images/findus-large.jpg",
  script: "Work in Wonder",
  address: "250 Park Rd, Colombo 00500",
  email: "hello@wonder.lk",
  phone: "+94 11 2 500 286",
  ctaBody: "Come see the space for yourself. We'll show you around, no obligation.",
  ctaButton: "Book Now",
  copyright: "© 2026 Wonder Pvt Ltd · Reg. No PV 00324453269",
  site: "workinwonder.com",
};

export const booking = {
  eyebrow: "Wonder · Colombo 05",
  heading: "Book Your Space",
  intro: "Choose a space, a date, and how long you're staying. Add another booking any time — one visit, every space you need.",
  spaceLabel: "Space",
  spacePlaceholder: "Choose a space",
  seatTypeLabel: "Seat Type",
  seatTypePlaceholder: "Choose a seat type",
  seatTypeHintEmpty: "Choose a seat type first",
  packageLabel: "Package",
  packagePlaceholder: "Choose a package",
  // Open 8:30am–6:30pm (CLOSING_MINUTES in lib/booking-rules.ts): starts every half hour,
  // the last one an hour before closing.
  hourlyStartTimes: [
    "8:30 AM", "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM",
    "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
  ],
  addAnotherLabel: "Add Another Booking",
  summaryTitle: "Your booking",
  summaryEmpty: "Choose a space, date and package to see your booking summary.",
  reviewTitle: "Almost there",
  reviewBody: "Sign in or create an account to complete your booking. Your selection is saved below.",
  reviewContinueLabel: "Continue to sign up",
  reviewBackLabel: "Edit booking",
  reviewSoonNote: "Online sign-up is coming soon. Nothing has been booked yet.",
  bookingTotalLabel: "Booking Total",
  grandTotalLabel: "Grand Total",
  confirmLabel: "Book Now",
  submittingLabel: "Booking…",
  confirmedTitle: "Booking Confirmed",
  confirmedBody: "Your space is reserved. We've emailed the confirmation to {email}.",
  refLabel: "Booking ref",
  // Payment gateway pending (client is choosing a provider): bookings are confirmed now and paid at Wonder.
  paymentPendingNote: "Payment is settled at Wonder on arrival — online payment is coming soon.",
  momentUnavailable: "Not available at this time — try another start time or duration.",
  seatsFree: "{count} free for this package",
  wholeTableHint: "All {count} seats — the whole table, in one booking.",
  optionFullyBooked: "Fully booked",
  optionOnlyFree: "Only {count} free",
  optionUnavailable: "Unavailable",
  errors: {
    name: "Please enter your full name.",
    email: "Please enter a valid email address.",
    phone: "Please enter a valid phone number.",
    date: "Choose an upcoming date — Wonder is closed on Sundays.",
    invalid: "Something in your booking isn't valid. Please review it and try again.",
    notBookable: "{item} isn't available for that package or time. Nothing was booked.",
    taken: "{item} is no longer available{left}. Nothing was booked — please adjust and try again.",
    priceChanged: "Prices have changed since you opened this page. Nothing was booked — please refresh and try again.",
    rateLimited: "Too many booking attempts — please try again in a minute.",
    unreachable: "We couldn't reach the booking system. Nothing was booked — please try again.",
  },
};

// Private hire page (/host). Copy from the client's "private hire tab" document.
export const host = {
  eyebrow: "Private Hire",
  heading: "Host in Wonder",
  intro: "A refreshing, grounded venue in the heart of Colombo 5. Plants, natural light and a cosy atmosphere for your next event.",
  subIntro: "Wonder lends itself to small, intimate gatherings: workshops, launches, talks and celebrations, each one hosted personally.",
  priceNote: "Whole-venue hire from LKR 20,000 per hour",
  ctaEnquire: "Send an Enquiry",
  // Placeholder until the client's event photos arrive.
  image: "/images/findus-large.jpg",
  eventTypesHeading: "Made for gatherings",
  eventTypes: [
    { icon: "presentation", label: "Workshops and masterclasses" },
    { icon: "sparkles", label: "Launches and brand activations" },
    { icon: "users", label: "Team offsites and strategy days" },
    { icon: "mic", label: "Talks, panels and community evenings" },
    { icon: "camera", label: "Photo and film shoots" },
    { icon: "party", label: "Private celebrations" },
  ],
  space: {
    heading: "The space",
    body: "1,450 sq ft of versatile air conditioned space. Our furniture moves to suit your event, whether that's rows for a talk, tables for a workshop or an open floor for mingling.",
    stats: [
      { value: "1,450", label: "sq ft" },
      { value: "24", label: "seated" },
      { value: "35", label: "standing" },
    ],
  },
  rates: {
    heading: "Rates and booking",
    body: "Whole-venue hire starts from LKR 20,000 per hour. Coffee, snacks and extras are quoted separately for each event.",
    workshops:
      "Workshops and masterclasses are priced to suit your class. We can agree a flat fee or a percentage of ticket sales. Tell us your ticket price, expected numbers and budget, and we'll work out what's fair together.",
    when: "Any day of the week, with at least two weeks' notice.",
  },
  // Moving strip of photos under "The space" and "Rates and booking".
  marquee: [
    "/images/hot-desks/hot-desks-8.jpg",
    "/images/conversation-room/conversation-room-2.jpg",
    "/images/whyus-slide-2.jpg",
    "/images/solo-pods/solo-pods-1.jpg",
    "/images/hot-desks/hot-desks-9.jpg",
    "/images/board-room/board-room-1.jpg",
    "/images/conversation-room/conversation-room-3.jpg",
    "/images/hot-desks/hot-desks-10.jpg",
    "/images/whyus-slide-5.jpg",
    "/images/hot-desks/hot-desks-7.jpg",
  ],
  steps: {
    heading: "How it works",
    items: [
      "Send us your date, guest numbers and an idea of the event.",
      "We get back to you with availability and a tailored quote.",
      "Come and see the space if you'd like, then confirm with a 50% deposit through our secure online payment.",
    ],
  },
  gallery: {
    eyebrow: "Past Events",
    heading: "Hosted at Wonder",
    // Placeholders until the client's event photos arrive.
    images: [
      "/images/conversation-room/conversation-room-1.jpg",
      "/images/whyus-slide-2.jpg",
      "/images/board-room/board-room-1.jpg",
      "/images/whyus-slide-4.jpg",
      "/images/hot-desks/hot-desks-6.jpg",
      "/images/whyus-slide-5.jpg",
    ],
  },
  faq: {
    heading: "FAQ",
    items: [
      {
        q: "How many guests can you host?",
        a: "Up to 24 seated in our main communal space (the boardroom and conversation room are also available on request, free of charge) or around 35 standing.",
      },
      {
        q: "Can we bring our own catering?",
        a: "We serve coffee, drinks and snacks from our bar. For more food, you're welcome to bring your own caterer.",
      },
      {
        q: "Can we decorate or bring our own branding?",
        a: "Yes. Banners, product displays and styling are welcome as long as nothing damages the plants, walls or floor. Tell us your plans when you enquire.",
      },
      {
        q: "Is there a screen for presentations?",
        a: "Yes. The boardroom has an interactive touchscreen for slides, video calls and whiteboarding. Additional screens, projectors and other equipment can be rented at a separate fee.",
      },
      { q: "Is there parking?", a: "Yes, in our building's car park and on the roadside." },
      { q: "Can guests smoke?", a: "Wonder is smoke-free. Guests can smoke downstairs outside the building." },
      {
        q: "How do we pay?",
        a: "A 50% deposit secures your date through our online payment link. The balance is due 48 hours before your event, by card or bank transfer. We also take a refundable security deposit of 30% of the invoice, to cover any damage to the space. If you cancel in writing at least 48 hours before the event, we refund 75% of what you've paid.",
      },
    ],
  },
  form: {
    heading: "Tell us about your event",
    eventTypes: ["Workshop", "Launch or activation", "Team offsite", "Talk or community event", "Shoot", "Private celebration", "Other"],
    spaceOptions: ["Whole venue", "Boardroom", "Conversation room", "Open floor only"],
    cateringOptions: ["Yes", "No", "Not sure yet"],
    noticeDays: 14,
    submit: "Send Enquiry",
    submitting: "Sending…",
    confirmTitle: "Thank you.",
    confirmBody: "We've received your enquiry and will be in touch soon.",
    confirmWhatsapp: "Can't wait? Message us on WhatsApp at",
    error: "We couldn't send your enquiry just now. Please message us on WhatsApp instead, or try again in a moment.",
    closing: "Prefer to see it first? Call us to book a guided tour of our space, any weekday between 08:30 and 18:30.",
  },
};
