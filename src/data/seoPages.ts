/**
 * Service pages and guides written for the searches travel businesses actually make (Google, AI Overviews,
 * ChatGPT, Perplexity). Each page opens with a short direct answer, then lists, steps, a comparison table
 * where it helps, real projects and FAQs. Everything here is shown on the page; the structured data
 * (Service, Article, FAQPage, BreadcrumbList) is built from the same text in src/lib/seo.ts.
 *
 * Facts only: no prices, rankings or statistics we can't stand behind.
 */

export type QA = { q: string; a: string };
export type Item = { t: string; d: string };
export type Table = { caption: string; head: string[]; rows: string[][] };

export type ServicePage = {
  slug: string;
  label: string; // short name, for breadcrumbs and menus
  title: string; // <title>
  description: string; // meta description
  h1: string;
  answer: string; // the direct answer, first thing on the page
  forWho: string[];
  gets: Item[];
  steps?: Item[];
  table?: Table;
  work: { name: string; what: string }[];
  faq: QA[];
  serviceType: string;
  related: string[]; // other service slugs
  guides: string[]; // guide slugs
};

export type GuideSection = { h: string; p?: string[]; list?: Item[]; numbered?: boolean; table?: Table };
export type Guide = {
  slug: string;
  label: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  published: string;
  updated: string;
  readMins: number;
  sections: GuideSection[];
  faq: QA[];
  services: string[]; // related service slugs
};

/** The same six steps every project follows (also on the home page). */
const PROCESS: Item[] = [
  { t: "Free first chat", d: "We learn your business, guests and goals. No cost and no obligation to buy." },
  { t: "Written proposal", d: "Scope, price and launch date on paper, yours to keep whether you go ahead or not." },
  { t: "Signed agreement", d: "Only if you decide to go ahead: everything we promised, signed by both sides." },
  { t: "Design and build", d: "Screens designed for your guests and tested code, with weekly updates." },
  { t: "Launch", d: "A smooth go-live, with training for your team." },
  { t: "Warranty and support", d: "A signed warranty certificate from a registered company, and a team that answers." },
];

const ABOUT_US =
  "Trex Labs (Pvt) Ltd is a registered technology company in Nugegoda, Sri Lanka, building technology since 2018 for 287+ clients in Sri Lanka, the United Kingdom, Australia and New Zealand.";

export const SERVICES_PAGES: ServicePage[] = [
  {
    slug: "tourism-website-development-sri-lanka",
    label: "Tourism website development",
    title: "Tourism Website Development in Sri Lanka · Trex Labs",
    description:
      "Tourism websites for Sri Lankan tour operators, DMCs, hotels and travel agencies: fast on phones, found on Google and AI search, with packages, prices and one-tap WhatsApp booking.",
    h1: "Tourism website development in Sri Lanka",
    answer:
      "Trex Labs designs and builds tourism websites for Sri Lankan tour operators, DMCs, hotels and travel agencies. Each site is made to be found by foreign travellers on Google and AI search, to load fast on a phone, and to turn a visit into a WhatsApp inquiry or a direct booking. Scope, price and launch date are agreed in writing first, and every site ships with a signed warranty.",
    forWho: [
      "Inbound tour operators and DMCs selling Sri Lanka to travellers from Europe, Australia, Asia and beyond",
      "Hotels, villas, boutique stays and Ayurveda or wellness resorts",
      "Travel agencies, transfer and cab companies, safari and activity providers",
      "Overseas travel brands that sell Sri Lanka and want a site that converts",
    ],
    gets: [
      { t: "Built for phones first", d: "Most travellers find you on a phone. Pages load fast and every button is easy to tap." },
      { t: "Packages, prices and itineraries", d: "Day-by-day tours, clear prices or 'from' prices, and photos that sell the trip." },
      { t: "One-tap WhatsApp and inquiry forms", d: "Guests reach you in the app they already use, with the tour they were viewing already in the message." },
      { t: "Search and AI-ready from day one", d: "Clean page structure, fast loading, structured data and answers to the questions travellers ask." },
      { t: "Reviews and trust", d: "Guest reviews, licences, registration details and real photos, placed where they reassure." },
      { t: "Direct booking options", d: "From a simple request form to a full booking engine with live availability and online payment." },
      { t: "Your team can update it", d: "Change tours, prices and photos yourself, or ask us to do it." },
      { t: "Signed warranty", d: "Bug fixes, security updates and support, written into your project agreement." },
    ],
    steps: PROCESS,
    table: {
      caption: "What a tourism website needs, and why it matters",
      head: ["Feature", "Why it matters for a Sri Lanka travel business"],
      rows: [
        ["Fast mobile pages", "Foreign travellers browse on phones, often on hotel or roaming data."],
        ["Package pages with prices", "Travellers compare quickly; a clear price wins the inquiry."],
        ["WhatsApp button on every tour", "It is how most guests prefer to ask before they book."],
        ["Destination and FAQ content", "It is what Google and AI assistants quote when travellers ask questions."],
        ["Reviews and registration details", "Trust is the deciding factor when booking with a company abroad."],
        ["Direct booking or request form", "Every booking you take directly avoids an OTA commission."],
      ],
    },
    work: [
      { name: "Ceylon Loop", what: "Airport transfers, safaris, cooking classes and village tours, with instant pricing and WhatsApp booking." },
      { name: "Fast Track Travels", what: "Tour packages, destination pages and a vehicle fleet gallery with one-tap WhatsApp." },
      { name: "Roll Trips Tours", what: "Private guided tours and 5–14 day packages with reviews and a WhatsApp flow." },
      { name: "Seth Arana Ayurveda", what: "A wellness centre site for treatments, doctors, branches and articles." },
    ],
    faq: [
      {
        q: "How long does it take to build a tourism website in Sri Lanka?",
        a: "It depends on the number of tours, pages and features. We agree the launch date in the written proposal before any work starts, so you know exactly when your site goes live.",
      },
      {
        q: "How much does a tourism website cost?",
        a: "The price depends on what the site needs to do: a few package pages and a WhatsApp flow cost far less than a full booking engine with payments. You get a written proposal with a fixed scope and price after a free first chat, with no obligation to go ahead.",
      },
      {
        q: "Will my tourism website rank on Google?",
        a: "We build every site with clean structure, fast pages, structured data and content that answers travellers' questions, which is what Google and AI assistants look for. No honest company can promise a specific ranking, but these foundations give your site the best chance, and we offer ongoing SEO if you want to grow further.",
      },
      {
        q: "Can guests book and pay online?",
        a: "Yes. We can add a booking engine with live availability and online payment, or keep it simple with a request form and WhatsApp. Many Sri Lankan operators start with WhatsApp and add online payment later.",
      },
      {
        q: "Do you build websites for travel businesses outside Sri Lanka?",
        a: "Yes. We work with clients in the United Kingdom, Australia and New Zealand as well as Sri Lanka, and deliver remotely end to end.",
      },
      {
        q: "What happens after the website launches?",
        a: "You receive a signed warranty certificate covering bug fixes, security updates and support as agreed in your project agreement, and a team you can reach on WhatsApp.",
      },
    ],
    serviceType: "Website development",
    related: ["hotel-tour-booking-engine-sri-lanka", "travel-seo-digital-marketing-sri-lanka", "ai-chatbot-whatsapp-hotels-tour-operators"],
    guides: ["tourism-website-checklist", "choose-web-design-company-sri-lanka"],
  },
  {
    slug: "hotel-tour-booking-engine-sri-lanka",
    label: "Booking engine",
    title: "Hotel & Tour Booking Engine for Sri Lanka · Trex Labs",
    description:
      "A direct booking engine for Sri Lankan hotels, villas, tour operators and activity providers: live availability, online payment, WhatsApp hand-off and no commission on your own bookings.",
    h1: "A booking engine for Sri Lankan hotels and tour operators",
    answer:
      "A booking engine lets guests check availability and book directly on your own website, instead of through an online travel agency that takes a commission. Trex Labs builds booking engines for Sri Lankan hotels, villas, tour operators and activity providers, with live availability, online payment, WhatsApp hand-off and a dashboard for your team.",
    forWho: [
      "Hotels, villas and boutique stays that want more direct bookings",
      "Tour operators selling day tours, safaris, transfers and multi-day packages",
      "Activity providers, from cooking classes to surf schools and courts",
      "Businesses already busy on WhatsApp that want fewer back-and-forth messages",
    ],
    gets: [
      { t: "Live availability", d: "Rooms, tours, vehicles or time slots, updated as bookings come in." },
      { t: "Online payment or deposit", d: "Take full payment, a deposit or pay-on-arrival, with your chosen payment provider." },
      { t: "Instant confirmation", d: "Guests get a confirmation by email and WhatsApp; your team gets it too." },
      { t: "WhatsApp hand-off", d: "Guests who prefer to talk can move to WhatsApp with their booking details attached." },
      { t: "Simple admin dashboard", d: "See, change and confirm bookings from one screen, on a phone or computer." },
      { t: "Connects to what you use", d: "Channel managers, payment providers and calendars, connected through APIs." },
    ],
    steps: PROCESS,
    table: {
      caption: "Direct booking engine compared with an online travel agency (OTA)",
      head: ["", "Your own booking engine", "OTA listing"],
      rows: [
        ["Commission on each booking", "None on your own bookings", "Charged on every booking"],
        ["Guest contact details", "Yours, for follow-ups and repeat bookings", "Often limited or masked"],
        ["Your brand", "Your website, your look", "Listed beside competitors"],
        ["Pricing control", "Packages, add-ons and offers as you choose", "Within the platform's rules"],
        ["Reach", "Grows with SEO and marketing", "Large ready audience"],
      ],
    },
    work: [
      { name: "Ceylon Loop", what: "Instant pricing and WhatsApp booking for transfers, safaris and tours." },
      { name: "Cricket Hub", what: "An indoor court booking system." },
      { name: "Roll Trips Tours", what: "Multi-day tour packages with a WhatsApp booking flow." },
    ],
    faq: [
      {
        q: "Should a Sri Lankan hotel stop using Booking.com or other OTAs?",
        a: "Usually not. OTAs bring reach. The aim of a booking engine is to win more bookings directly, from guests who already found you, so fewer of them pay commission. Most hotels use both.",
      },
      {
        q: "Can the booking engine take payments in foreign currency?",
        a: "Yes, through a payment provider that supports card payments from overseas guests. We help you choose and connect one that fits your business.",
      },
      {
        q: "Will it work with my channel manager?",
        a: "We connect through the channel manager's API where one is available, so availability stays in step. We check this in the free first chat before you commit.",
      },
      {
        q: "Can tour operators use a booking engine, not just hotels?",
        a: "Yes. We build booking flows for day tours, safaris, transfers, activities and multi-day packages, as well as rooms.",
      },
    ],
    serviceType: "Booking engine development",
    related: ["tourism-website-development-sri-lanka", "ai-chatbot-whatsapp-hotels-tour-operators", "salon-spa-booking-system-sri-lanka"],
    guides: ["booking-engine-vs-whatsapp-vs-otas", "direct-bookings-sri-lanka-tour-operators"],
  },
  {
    slug: "ai-chatbot-whatsapp-hotels-tour-operators",
    label: "AI chatbot and WhatsApp assistant",
    title: "AI Chatbot & WhatsApp Assistant for Hotels · Trex Labs",
    description:
      "An AI assistant that answers your guests on WhatsApp, web chat and email in seconds, 24/7, drafts quotes for your team to approve and hands over to a person when it should.",
    h1: "AI chatbot and WhatsApp assistant for hotels and tour operators",
    answer:
      "An AI travel assistant answers guest questions on WhatsApp, web chat and email within seconds, at any hour, in the guest's own language. Trex Labs builds AI assistants for Sri Lankan hotels and tour operators that know your packages and prices, draft quotes for your team to approve, and hand the conversation to a person whenever they should.",
    forWho: [
      "Tour operators and DMCs who get inquiries from overseas while they sleep",
      "Hotels answering the same questions about rooms, transfers and facilities every day",
      "Teams that lose inquiries because the first reply came too late",
      "Businesses that want AI help without losing the personal touch",
    ],
    gets: [
      { t: "Replies in seconds, 24/7", d: "Guests in Europe or Australia get an answer while your team is asleep." },
      { t: "Knows your business", d: "Trained on your packages, prices, policies and FAQs, and kept up to date." },
      { t: "Drafts quotes and itineraries", d: "Prepares a quote or day-by-day plan for your team to check and send." },
      { t: "Hands over to a person", d: "Passes the conversation to your team with the full history when a human is needed." },
      { t: "Speaks your guests' language", d: "Replies in the language the guest writes in." },
      { t: "Voice calls too", d: "With ConciergeCall, an AI call agent can answer the phone and take bookings." },
    ],
    steps: PROCESS,
    table: {
      caption: "Manual replies compared with an AI assistant",
      head: ["", "Team replies only", "With an AI assistant"],
      rows: [
        ["First reply to a 2 a.m. inquiry", "Next morning", "Within seconds"],
        ["Same question asked again", "Typed again", "Answered instantly"],
        ["Quote preparation", "From scratch", "Drafted, then checked by your team"],
        ["Complex or sensitive questions", "Handled by your team", "Still handled by your team"],
      ],
    },
    work: [
      { name: "StayGenie", what: "Our AI booking and concierge app." },
      { name: "ConciergeCall", what: "Our AI call agent that takes bookings." },
      { name: "AskCore", what: "A private knowledge assistant trained on a business's own documents." },
      { name: "TalkForge Studio", what: "A voice agent builder." },
    ],
    faq: [
      {
        q: "Will an AI chatbot give guests wrong information?",
        a: "It only answers from the information you approve, such as your packages, prices and policies, and hands over to your team when it is unsure. You can review its conversations and correct it at any time.",
      },
      {
        q: "Does it work with WhatsApp Business?",
        a: "Yes. We connect the assistant to WhatsApp through the official WhatsApp Business Platform, as well as to web chat and email.",
      },
      {
        q: "Will it replace my staff?",
        a: "No. It takes the repetitive first replies and quote drafts off your team, so your people can spend their time on the guests who are ready to book.",
      },
      {
        q: "Can it reply in languages other than English?",
        a: "Yes. It replies in the language the guest writes in, which helps with travellers from Europe, the Middle East and Asia.",
      },
    ],
    serviceType: "AI assistant development",
    related: ["tourism-website-development-sri-lanka", "hotel-tour-booking-engine-sri-lanka", "travel-seo-digital-marketing-sri-lanka"],
    guides: ["direct-bookings-sri-lanka-tour-operators", "booking-engine-vs-whatsapp-vs-otas"],
  },
  {
    slug: "travel-seo-digital-marketing-sri-lanka",
    label: "Travel SEO and digital marketing",
    title: "Travel SEO & Digital Marketing in Sri Lanka · Trex Labs",
    description:
      "SEO, AI-search optimisation and social campaigns for Sri Lankan tour operators, hotels and travel agencies: be found when foreign travellers search, and turn that attention into inquiries.",
    h1: "SEO and digital marketing for Sri Lanka travel businesses",
    answer:
      "Travel SEO makes your business appear when foreign travellers search Google or ask AI assistants such as ChatGPT about Sri Lanka tours, hotels and activities. Trex Labs combines SEO, AI-search optimisation and social campaigns for Sri Lankan tour operators, hotels and travel agencies, so more of the right travellers find you and contact you directly.",
    forWho: [
      "Tour operators and DMCs that rely too much on OTAs and agents",
      "Hotels and villas that want more direct bookings from their own website",
      "New travel businesses that need to be found from day one",
      "Overseas brands selling Sri Lanka in the UK, Australia and New Zealand",
    ],
    gets: [
      { t: "Technical SEO", d: "Fast pages, clean structure, structured data and a site search engines can read." },
      { t: "Content travellers search for", d: "Destination guides, itineraries and answers to the questions travellers actually ask." },
      { t: "AI search optimisation", d: "Pages structured so Google AI Overviews, ChatGPT and Perplexity can quote and recommend you." },
      { t: "Google Business Profile", d: "Set up and kept current so you show up on Maps and local results." },
      { t: "Social campaigns", d: "Posters, reels and ads that stop the scroll and lead to WhatsApp." },
      { t: "Reporting in plain words", d: "What brought inquiries, what didn't, and what we will do next." },
    ],
    steps: [
      { t: "Audit", d: "We review your site, search presence and competitors, and show you what is holding you back." },
      { t: "Plan", d: "A written plan with the searches to target, content to write and fixes to make." },
      { t: "Fix and build", d: "Technical fixes, new pages and structured data." },
      { t: "Publish and promote", d: "Guides, social content and campaigns on a steady schedule." },
      { t: "Measure", d: "Monthly reporting on visibility, inquiries and bookings." },
    ],
    table: {
      caption: "Where foreign travellers look, and what gets you seen there",
      head: ["Where travellers look", "What gets you seen"],
      rows: [
        ["Google search", "Fast, well-structured pages that answer the search"],
        ["Google AI Overviews and AI Mode", "Clear answers, lists and FAQs with structured data"],
        ["ChatGPT, Perplexity and other assistants", "Specific, factual pages and mentions on trusted sites"],
        ["Google Maps", "A complete, active Google Business Profile with reviews"],
        ["Instagram, TikTok and Facebook", "Short videos and posters that show the experience"],
      ],
    },
    work: [
      { name: "Social campaigns", what: "Posters and reels for tours, vehicles and seasonal offers." },
      { name: "Ceylon Loop", what: "Destination and activity pages built to be found by travellers." },
      { name: "Fast Track Travels", what: "Destination pages that support search visibility." },
    ],
    faq: [
      {
        q: "How long does SEO take to work for a travel business?",
        a: "Technical fixes can help within weeks, while content and authority build over months. We show progress in monthly reports so you can see what is changing.",
      },
      {
        q: "What is AI search optimisation (GEO or AEO)?",
        a: "It is making your pages easy for AI assistants and AI search results to understand, trust and quote: clear direct answers, lists, comparison tables, FAQs, structured data and accurate facts about your business. It builds on good SEO rather than replacing it.",
      },
      {
        q: "Can you guarantee first place on Google?",
        a: "No honest company can guarantee a ranking, because search engines decide. What we put in writing is the work we will do, how we will measure it and what you will receive.",
      },
      {
        q: "Do you manage social media ads?",
        a: "Yes. We create posters, reels and ad campaigns for travel businesses, aimed at inquiries rather than likes.",
      },
    ],
    serviceType: "Search engine optimisation and digital marketing",
    related: ["tourism-website-development-sri-lanka", "ai-chatbot-whatsapp-hotels-tour-operators", "hotel-tour-booking-engine-sri-lanka"],
    guides: ["direct-bookings-sri-lanka-tour-operators", "tourism-website-checklist"],
  },
  {
    slug: "mobile-app-development-sri-lanka",
    label: "Mobile app development",
    title: "Mobile App Development in Sri Lanka · Trex Labs",
    description:
      "iOS and Android apps built in Flutter and React Native by Trex Labs in Sri Lanka: booking apps, guest apps, staff apps and customer apps, designed, built and supported by one team.",
    h1: "Mobile app development in Sri Lanka",
    answer:
      "Trex Labs designs and builds mobile apps for iPhone and Android from Sri Lanka, using Flutter and React Native so one codebase serves both. We build booking apps, guest and concierge apps, staff and driver apps, and customer apps for travel, wellness and service businesses, with design, development, launch and support from the same team.",
    forWho: [
      "Travel and hospitality businesses that want a guest or booking app",
      "Salons, spas and wellness centres with repeat customers",
      "Operators who need a staff, driver or guide app",
      "Businesses with an idea that needs a first version built properly",
    ],
    gets: [
      { t: "iPhone and Android", d: "One codebase in Flutter or React Native, published to both app stores." },
      { t: "Design included", d: "UI and UX design, tested with real users before building." },
      { t: "Connected to your systems", d: "Bookings, payments, CRM and notifications through APIs." },
      { t: "App store launch", d: "We prepare and publish your app to the App Store and Google Play." },
      { t: "Support after launch", d: "Updates for new phone versions, fixes and improvements, under a signed warranty." },
    ],
    steps: PROCESS,
    work: [
      { name: "Salon Manali App", what: "A customization app with 3D previews." },
      { name: "StayGenie", what: "An AI booking and concierge app." },
      { name: "FixNow", what: "A property maintenance platform in New Zealand." },
    ],
    faq: [
      {
        q: "Should I build an app or a website first?",
        a: "Most travel businesses should start with a fast website, because travellers find you through search. An app makes sense when customers come back often, such as for bookings, loyalty or a guest concierge.",
      },
      {
        q: "Do you build apps for both iPhone and Android?",
        a: "Yes. We use Flutter or React Native, so one codebase runs on both, which keeps cost and maintenance lower.",
      },
      {
        q: "Who owns the app and its code?",
        a: "Ownership is set out in your signed project agreement before work starts.",
      },
    ],
    serviceType: "Mobile application development",
    related: ["ai-chatbot-whatsapp-hotels-tour-operators", "salon-spa-booking-system-sri-lanka", "hotel-tour-booking-engine-sri-lanka"],
    guides: ["choose-web-design-company-sri-lanka"],
  },
  {
    slug: "salon-spa-booking-system-sri-lanka",
    label: "Salon and spa booking system",
    title: "Salon & Spa Booking System in Sri Lanka · Trex Labs",
    description:
      "Online booking for Sri Lankan salons, spas and Ayurveda centres: appointments by service and stylist, reminders, a branded website or app, and WhatsApp for guests who prefer to message.",
    h1: "Salon and spa booking system in Sri Lanka",
    answer:
      "A salon booking system lets customers choose a service, a stylist or therapist and a time, and book online without calling. Trex Labs builds booking websites and apps for Sri Lankan salons, spas and Ayurveda centres, with appointment management for staff, reminders, and WhatsApp for customers who prefer to message.",
    forWho: [
      "Hair and beauty salons with several stylists",
      "Spas and Ayurveda centres serving local guests and tourists",
      "Wellness resorts that sell treatments to hotel guests",
      "Salon groups with more than one branch",
    ],
    gets: [
      { t: "Online appointments", d: "By service, stylist or therapist, and branch, with real availability." },
      { t: "Reminders", d: "Confirmation and reminder messages, so fewer customers forget." },
      { t: "Staff schedule", d: "Each person sees their day; managers see every branch." },
      { t: "A website or app in your brand", d: "Treatments, prices, team and reviews in one place." },
      { t: "Try-on and previews", d: "Visual previews of styles, as in the Salon Manali app with 3D previews." },
    ],
    steps: PROCESS,
    work: [
      { name: "Salon Manali", what: "A public website and a customization app with 3D previews." },
      { name: "Seth Arana Ayurveda", what: "A wellness centre site for treatments, doctors, branches and articles." },
    ],
    faq: [
      {
        q: "Can tourists book Ayurveda treatments online?",
        a: "Yes. We build treatment pages and booking flows that work for overseas guests, with WhatsApp for questions before they book.",
      },
      {
        q: "Does it work for more than one branch?",
        a: "Yes. Customers choose the branch, and managers see bookings across all branches.",
      },
      {
        q: "Can customers still book on WhatsApp?",
        a: "Yes. Online booking and WhatsApp work side by side, so customers can use whichever they prefer.",
      },
    ],
    serviceType: "Booking system development",
    related: ["mobile-app-development-sri-lanka", "hotel-tour-booking-engine-sri-lanka", "tourism-website-development-sri-lanka"],
    guides: ["booking-engine-vs-whatsapp-vs-otas"],
  },
];

export const GUIDES: Guide[] = [
  {
    slug: "direct-bookings-sri-lanka-tour-operators",
    label: "More direct bookings",
    title: "How Sri Lanka Tour Operators Get More Direct Bookings (2027)",
    description:
      "Twelve practical steps for Sri Lankan tour operators, DMCs and hotels to win more bookings directly from foreign travellers, from search and AI visibility to faster replies and repeat guests.",
    h1: "How Sri Lanka tour operators get more direct bookings in 2027: 12 steps",
    answer:
      "To get more direct bookings, a Sri Lankan tour operator needs to be found where foreign travellers search, earn their trust quickly, reply faster than competitors and make booking easy. The twelve steps below cover each stage, from Google and AI search to WhatsApp replies and repeat guests.",
    published: "2026-12-20",
    updated: "2026-12-20",
    readMins: 7,
    sections: [
      {
        h: "The 12 steps",
        numbered: true,
        list: [
          { t: "Show up on Google Maps", d: "Complete your Google Business Profile with photos, services, hours and your WhatsApp number, and ask happy guests for reviews." },
          { t: "Have a fast, mobile-first website", d: "Most travellers find you on a phone. A slow site loses them before they read a word." },
          { t: "Publish package pages with clear prices", d: "Give each tour its own page with a day-by-day plan, inclusions and a price or 'from' price." },
          { t: "Answer travellers' real questions", d: "Write pages on the questions people search and ask AI assistants: best time to visit, how many days, train or car, safari choices." },
          { t: "Add structured data", d: "Mark up your business, tours and FAQs so Google and AI search understand them." },
          { t: "Put WhatsApp on every page", d: "Pre-fill the message with the tour the guest was viewing, so the conversation starts with context." },
          { t: "Reply within minutes, at any hour", d: "The first company to reply often wins. An AI assistant can answer overnight and hand over to your team in the morning." },
          { t: "Show proof of trust", d: "Reviews, your company registration and licences, real photos of your vehicles and guides." },
          { t: "Make booking simple", d: "Offer a clear request form or a booking engine with a deposit, so guests can commit while they are keen." },
          { t: "Post short videos", d: "Reels of real tours on Instagram, TikTok and Facebook show the experience better than any description." },
          { t: "Follow up after every trip", d: "Ask for a review, share photos and offer a return or referral discount." },
          { t: "Measure what brings inquiries", d: "Track which pages, searches and posts lead to WhatsApp messages and bookings, and do more of what works." },
        ],
      },
      {
        h: "Where to start if you can only do three",
        p: [
          "If time is short, start with a complete Google Business Profile, a fast website with clear package pages, and WhatsApp replies within minutes. Those three cover being found, being trusted and being first to answer.",
        ],
      },
    ],
    faq: [
      {
        q: "Why do direct bookings matter for Sri Lankan tour operators?",
        a: "A direct booking avoids the commission charged by online travel agencies and gives you the guest's contact details for follow-ups, reviews and repeat trips.",
      },
      {
        q: "Is WhatsApp enough to take bookings?",
        a: "Many Sri Lankan operators take most bookings on WhatsApp. It works best alongside a fast website with clear packages, so guests arrive already knowing what they want.",
      },
      {
        q: "How do I appear in ChatGPT or Google AI answers about Sri Lanka tours?",
        a: "Publish specific, accurate pages that answer travellers' questions directly, use lists, tables and FAQs, add structured data, and keep your business details consistent across your website, Google Business Profile and directories.",
      },
    ],
    services: ["tourism-website-development-sri-lanka", "ai-chatbot-whatsapp-hotels-tour-operators", "travel-seo-digital-marketing-sri-lanka"],
  },
  {
    slug: "tourism-website-checklist",
    label: "Tourism website checklist",
    title: "Tourism Website Checklist for Sri Lanka (2027): 20 Must-haves",
    description:
      "A 20-point checklist for tour operator, hotel and travel agency websites in Sri Lanka: speed, packages, WhatsApp, trust, SEO, AI search, booking and analytics.",
    h1: "Tourism website checklist for Sri Lankan travel businesses (2027)",
    answer:
      "A good tourism website for a Sri Lankan travel business loads fast on phones, shows clear packages and prices, makes it easy to ask on WhatsApp or book, proves you can be trusted, and is built so Google and AI assistants can understand it. Use the 20 points below to check your current site.",
    published: "2026-12-20",
    updated: "2026-12-20",
    readMins: 6,
    sections: [
      {
        h: "Speed and mobile",
        list: [
          { t: "Loads quickly on a phone", d: "Test on mobile data, not office Wi-Fi." },
          { t: "Easy to use with one thumb", d: "Large buttons, readable text, no zooming." },
          { t: "Images sized for the web", d: "Sharp, but compressed in a modern format such as WebP." },
        ],
      },
      {
        h: "Packages and content",
        list: [
          { t: "A page for every tour or room", d: "With photos, inclusions and a day-by-day plan." },
          { t: "Prices or 'from' prices", d: "Travellers compare; a clear price earns the inquiry." },
          { t: "Destination pages", d: "Places you go, with useful detail, not just pretty photos." },
          { t: "Answers to common questions", d: "Visas, best time to visit, transport, what to pack." },
        ],
      },
      {
        h: "Contact and booking",
        list: [
          { t: "WhatsApp button on every page", d: "With the tour name already in the message." },
          { t: "A short inquiry form", d: "Name, dates, travellers, contact. Nothing more." },
          { t: "Online booking or deposit (optional)", d: "For guests ready to commit now." },
          { t: "Reply within minutes", d: "By your team or an AI assistant that hands over." },
        ],
      },
      {
        h: "Trust",
        list: [
          { t: "Guest reviews", d: "From Google or TripAdvisor, shown near your packages." },
          { t: "Company details", d: "Registration, address, phone and licences, easy to find." },
          { t: "Real photos", d: "Your team, vehicles and guests, not only stock images." },
          { t: "Secure site (https)", d: "With a clear privacy notice." },
        ],
      },
      {
        h: "Search and AI visibility",
        list: [
          { t: "One clear title and description per page", d: "Written for the search it should rank for." },
          { t: "Structured data", d: "For your business, tours, reviews and FAQs." },
          { t: "Google Business Profile linked", d: "With the same name, address and phone as your site." },
          { t: "Content that answers questions directly", d: "A short answer first, then detail, lists and tables." },
          { t: "Analytics with privacy consent", d: "So you know what brings inquiries." },
        ],
      },
    ],
    faq: [
      {
        q: "What is the most important feature of a tourism website?",
        a: "Speed on a phone, combined with clear packages and an easy way to ask on WhatsApp. Without those, the rest of the site rarely gets a chance.",
      },
      {
        q: "Do I need a blog on my travel website?",
        a: "You need pages that answer travellers' questions. Whether you call them a blog, guides or destination pages matters less than keeping them accurate, specific and up to date.",
      },
    ],
    services: ["tourism-website-development-sri-lanka", "travel-seo-digital-marketing-sri-lanka", "hotel-tour-booking-engine-sri-lanka"],
  },
  {
    slug: "booking-engine-vs-whatsapp-vs-otas",
    label: "Booking engine vs WhatsApp vs OTAs",
    title: "Booking Engine vs WhatsApp vs OTAs for Sri Lankan Hotels",
    description:
      "A clear comparison of direct booking engines, WhatsApp bookings and online travel agencies for Sri Lankan hotels and tour operators: cost, control, guest data, effort and when to use each.",
    h1: "Booking engine vs WhatsApp vs OTAs: which should you use?",
    answer:
      "Most Sri Lankan hotels and tour operators do best with all three working together: OTAs for reach, WhatsApp for personal conversations, and a booking engine on their own website to turn those conversations into direct, commission-free bookings. The table below compares them side by side.",
    published: "2026-12-20",
    updated: "2026-12-20",
    readMins: 5,
    sections: [
      {
        h: "Side-by-side comparison",
        table: {
          caption: "Booking engine, WhatsApp and OTAs compared",
          head: ["", "Booking engine on your site", "WhatsApp", "OTA (online travel agency)"],
          rows: [
            ["Commission", "None on your own bookings", "None", "Charged per booking"],
            ["Reach to new travellers", "Grows with SEO and marketing", "Only people who already have your number", "Large ready audience"],
            ["Guest contact details", "Yours", "Yours", "Often limited"],
            ["Speed to book", "Instant, any hour", "Depends on how fast you reply", "Instant"],
            ["Staff effort", "Low once set up", "High, message by message", "Low, but managed in their system"],
            ["Brand control", "Full", "Personal", "Limited"],
            ["Best for", "Guests ready to book directly", "Questions, custom tours, trust", "Being discovered"],
          ],
        },
      },
      {
        h: "When to use each",
        list: [
          { t: "Use OTAs", d: "To be discovered, especially in your first years or in quiet seasons." },
          { t: "Use WhatsApp", d: "For questions, tailor-made tours and building trust before a guest pays." },
          { t: "Use a booking engine", d: "To let guests who found you book directly, at any hour, without commission." },
        ],
      },
      {
        h: "How they work together",
        p: [
          "A guest finds you on an OTA or on Google, visits your website, asks a question on WhatsApp, and then books directly through your booking engine. Each tool does the job it is best at, and over time a larger share of bookings comes direct.",
        ],
      },
    ],
    faq: [
      {
        q: "Is it worth building a booking engine if I already use Booking.com?",
        a: "Often yes, because guests who already know your name can book directly without commission. Keep the OTA for reach, and use your own engine for the guests you have already won.",
      },
      {
        q: "Can WhatsApp and a booking engine work together?",
        a: "Yes. Guests can move from a WhatsApp conversation to a booking link with their details filled in, or from the booking page to WhatsApp with a question.",
      },
    ],
    services: ["hotel-tour-booking-engine-sri-lanka", "ai-chatbot-whatsapp-hotels-tour-operators", "tourism-website-development-sri-lanka"],
  },
  {
    slug: "choose-web-design-company-sri-lanka",
    label: "Choosing a web design company",
    title: "How to Choose a Web Design Company in Sri Lanka (2027)",
    description:
      "Ten questions to ask before you hire a web design company in Sri Lanka for a tourism, hotel or travel agency website: written scope, warranty, ownership, speed, SEO and support.",
    h1: "How to choose a web design company in Sri Lanka for your travel business",
    answer:
      "Choose a web design company that understands travel, shows you real tourism websites it has built, puts the scope, price and launch date in writing before work starts, gives you a written warranty, and explains who owns the site and how it will be supported. The ten questions below help you compare companies fairly.",
    published: "2026-12-20",
    updated: "2026-12-20",
    readMins: 5,
    sections: [
      {
        h: "10 questions to ask before you hire",
        numbered: true,
        list: [
          { t: "Have you built tourism websites before?", d: "Ask for live sites you can open on your phone, not only screenshots." },
          { t: "Will I get the scope, price and launch date in writing?", d: "Before you pay anything." },
          { t: "Is there a written warranty?", d: "What it covers, for how long, and whether it is part of a signed agreement." },
          { t: "Who owns the website and domain?", d: "It should be clear before work starts." },
          { t: "How fast will it load on a phone?", d: "Ask them to show the speed of sites they have built." },
          { t: "How will travellers find it?", d: "Ask about SEO, structured data and AI search, and what is included." },
          { t: "Can my team update tours and prices?", d: "Without paying for every small change." },
          { t: "How do guests contact or book?", d: "WhatsApp, inquiry forms and booking options." },
          { t: "Who supports it after launch?", d: "How quickly they answer, and how." },
          { t: "Is the company registered?", d: "A registered company gives you a contract you can rely on." },
        ],
      },
      {
        h: "Red flags",
        list: [
          { t: "Guaranteed first place on Google", d: "Nobody controls search rankings." },
          { t: "No written scope or price", d: "It leads to surprises later." },
          { t: "No examples you can open", d: "Only mock-ups or templates." },
        ],
      },
      {
        h: "How Trex Labs answers these questions",
        p: [
          `${ABOUT_US} Every project starts with a free chat and a written proposal with scope, price and launch date, and ships with a signed warranty certificate covering bug fixes, security updates and support as agreed in the project agreement.`,
        ],
      },
    ],
    faq: [
      {
        q: "What is the best web design company in Sri Lanka for travel businesses?",
        a: "The best choice is a company with live tourism websites you can test, written scope and pricing, a written warranty and support you can reach. Compare a few using the ten questions above.",
      },
      {
        q: "Should I hire a freelancer or a company?",
        a: "A freelancer can suit a small, simple site. A registered company is usually the safer choice when you need a contract, a warranty and support that does not depend on one person.",
      },
    ],
    services: ["tourism-website-development-sri-lanka", "travel-seo-digital-marketing-sri-lanka", "mobile-app-development-sri-lanka"],
  },
];

export const serviceBySlug = (s: string) => SERVICES_PAGES.find((x) => x.slug === s);
export const guideBySlug = (s: string) => GUIDES.find((x) => x.slug === s);
