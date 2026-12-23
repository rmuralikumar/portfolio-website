import { projects } from "./projects";

type CaseStudy = {
  purpose: string;
  features: string[];
  implementation: string;
};

// Published case studies need a distinct purpose, concrete features, and implementation detail.
export const caseStudies: Readonly<Partial<Record<string, CaseStudy>>> = {
  timebus: {
    purpose:
      "TimeBus models the passenger journey from finding a bus to retrieving a digital ticket. The booking frontend brings together route comparison, seat choice and the information a passenger needs after confirming a trip.",
    features: [
      "Search for routes and narrow the results with bus filters, then choose seats from an interactive layout.",
      "Enter passenger details, apply a coupon, and move through the simulated payment flow.",
      "Open a QR-coded ticket, manage saved bookings, and view the bus tracking interface.",
    ],
    implementation:
      "The frontend uses HTML, Tailwind CSS and vanilla JavaScript for search, forms and seat selection. LocalStorage keeps booking data in the browser. The payment step is a simulation.",
  },
  "the-entrance-cafe": {
    purpose:
      "The Entrance Cafe website helps visitors decide what to order and plan a visit to the cafe on Taylors Road in Kilpauk, Chennai. Its opening view introduces the venue through photography, while practical information is available on the same site.",
    features: [
      "A full-screen photo slider and gallery show the cafe space.",
      "Menu, price range, hours and reviews support planning before a visit.",
      "Map and click-to-call links help visitors find the cafe or contact it from a phone.",
    ],
    implementation:
      "Next.js, React and TypeScript support the responsive cafe frontend. Tailwind CSS handles the layout of the image-heavy hero, gallery and practical visit information.",
  },
  "genz-ai": {
    purpose:
      "GENZ-AI places chat, research and creative tasks in one workspace. A conversation can start with a text question, then move to web search, an uploaded document or an image without leaving the interface.",
    features: [
      "Read responses as they stream and use web search from the conversation.",
      "Generate images and submit documents or images for analysis.",
      "Use voice interaction and tools from the same chat workspace.",
    ],
    implementation:
      "The portfolio work is the Next.js, React and TypeScript web interface, styled with Tailwind CSS. It presents streamed responses and lets users choose among text, attachments and voice while staying in the conversation.",
  },
  showara: {
    purpose:
      "Showara connects movie discovery to the cinema booking flow. Visitors can move from a movie listing to a showtime and see which seats they are selecting before making a booking.",
    features: [
      "Browse TMDB-powered listings by language, genre and format.",
      "Choose a cinema showtime and select seats with a timed hold.",
      "Sign in with Google and review booking history.",
    ],
    implementation:
      "The Next.js and React frontend combines TMDB film data with showtime and seat-selection screens. The timed seat hold is part of the booking workflow, and Google sign-in provides access to booking history.",
  },
  "cafe-parisienne": {
    purpose:
      "This website concept explores how a family-run cafe in Battersea can present its menu and help visitors find ordering and delivery options. The visual direction draws on the cafe setting, with a storefront-inspired awning and a collage of food and venue imagery.",
    features: [
      "Menu and services dropdowns organize the cafe information.",
      "A photo collage and awning-style header give the concept a distinctive storefront feel.",
      "Ordering and delivery calls to action sit alongside Google and Tripadvisor ratings.",
    ],
    implementation:
      "The Next.js and React prototype uses TypeScript and Tailwind CSS to organize the navigation, imagery and calls to action for different screen sizes. The project is a concept and preview.",
  },
  poweron: {
    purpose:
      "PowerOn gives prospective gym members a place to explore training programs, review membership tiers and find a path to a consultation. The site puts those decisions alongside a visual introduction to the fitness club.",
    features: [
      "Training program sections explain the types of workouts on offer.",
      "Membership tiers let visitors compare their options before contacting the club.",
      "Fitness tickers and a consultation section support the promotional and enquiry flows.",
    ],
    implementation:
      "The WordPress frontend uses Elementor, Jeg Elementor Kit and custom CSS for the club's program, membership and consultation layouts. The existing screenshot documents the design.",
  },
  "h2o-tattoo-studio": {
    purpose:
      "The H2O Tattoo Studio website lets visitors browse examples of the studio's work before arranging an appointment in Aminjikarai, Chennai. Its editorial design puts tattoo imagery and style categories at the center of the visit.",
    features: [
      "A work and styles showcase helps visitors explore examples before booking.",
      "Studio hours, location and reviews provide practical details for a visit.",
      "An appointment booking entry point connects the showcase to the next step.",
    ],
    implementation:
      "Next.js, React, TypeScript and Tailwind CSS support the dark website and its responsive work showcase. Large typography and image-led layouts carry through from the landing view to the appointment information.",
  },
  "rare-moments-photography": {
    purpose:
      "The Rare Moments Photography website helps families explore baby, themed and family photography before booking a session at the Krishnarajapuram studio in Bengaluru. The gallery and studio tour let prospective visitors see the work and setting first.",
    features: [
      "Review photo galleries, services and testimonials before choosing a session.",
      "Find the location or explore the studio tour.",
      "Use the session booking flow or reach the studio through WhatsApp, Instagram or a call.",
    ],
    implementation:
      "The Next.js, React and TypeScript frontend uses Tailwind CSS for responsive photo presentation and floating contact controls. Service information and booking appear alongside the photography so visitors can act after browsing.",
  },
  "bangalore-smiles-dental-care": {
    purpose:
      "The Bangalore Smiles Dental Care site helps visitors find patient information and request a consultation with the Hegde Nagar practice in Bengaluru. It brings services, visual examples and contact options together in the clinic's dark green and gold layout.",
    features: [
      "A services dropdown and patient information sections help visitors orient themselves.",
      "The smile gallery gives the practice a dedicated space for visual examples.",
      "Consultation booking and WhatsApp provide separate ways to make an enquiry.",
    ],
    implementation:
      "Next.js, React and TypeScript power the clinic frontend, with Tailwind CSS for its responsive navigation, gallery and contact layout. The portfolio documents the website design and functionality.",
  },
};

export const caseStudySlugs = projects.filter(({ slug }) => caseStudies[slug]).map(({ slug }) => slug);
