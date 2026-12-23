import type { StaticImageData } from "next/image";

import timebusImage from "@/assets/projects/timebus.png";
import entranceCafeImage from "@/assets/projects/the-entrance-cafe.png";
import genzAiImage from "@/assets/projects/genz-ai.png";
import showaraImage from "@/assets/projects/showara.png";
import cafeParisienneImage from "@/assets/projects/cafe-parisienne.png";
import poweronImage from "@/assets/projects/poweron.png";
import h2oTattooImage from "@/assets/projects/h2o-tattoo-studio.png";
import rareMomentsImage from "@/assets/projects/rare-moments-photography.png";
import bangaloreSmilesImage from "@/assets/projects/bangalore-smiles-dental-care.png";
import gridformImage from "@/assets/projects/gridform-studio.png";
import graficImage from "@/assets/projects/grafic.png";
import magnificoImage from "@/assets/projects/magnifico.png";

export type ProjectCategory = "web-app" | "website" | "wordpress";

export type Project = {
  /** URL-safe id used by the showcase and project detail routes. */
  slug: string;
  name: string;
  type: string;
  category: ProjectCategory;
  year: string;
  status: string;
  /** One line shown on the project card */
  summary: string;
  description: string;
  tags: string[];
  /** Public demo. Leave out when the project is not publicly hosted. */
  liveUrl?: string;
  repositoryUrl?: string;
  image: StaticImageData;
  imageAlt: string;
  featured?: boolean;
  /**
   * Optional demo video served from /public, for example "/videos/timebus.mp4".
   * Only set it once the file exists; until then the screenshot is shown.
   */
  video?: string;
};

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "web-app", label: "Web Apps" },
  { id: "website", label: "Websites" },
  { id: "wordpress", label: "WordPress" },
];

// Display order on the site
export const projects: Project[] = [
  {
    slug: "timebus",
    name: "TimeBus",
    type: "Online Bus Ticket Booking Platform",
    category: "web-app",
    year: "2026",
    status: "Completed",
    summary: "Bus booking prototype with route search, seat selection, QR tickets and simulated tracking.",
    description:
      "A responsive bus booking frontend that takes passengers from route search and seat selection to a simulated checkout. It generates QR tickets and lets visitors review bookings and try a bus tracking simulation.",
    tags: ["HTML5", "CSS3", "Tailwind CSS", "Vanilla JavaScript", "localStorage"],
    liveUrl: "https://timebus-web-nine.vercel.app/",
    repositoryUrl: "https://github.com/rmuralikumar/timebus-web",
    image: timebusImage,
    imageAlt: "TimeBus online bus ticket booking platform home page",
  },
  {
    slug: "the-entrance-cafe",
    name: "The Entrance Cafe",
    type: "Cafe Website",
    category: "website",
    year: "2026",
    status: "Completed",
    summary: "Image-led cafe website with a hero slider, menu, gallery, reviews and click-to-call.",
    description:
      "An image-led website for a cafe in Kilpauk, Chennai. Visitors can browse the menu and gallery, check opening hours and price range, then find directions or call from the site.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Responsive Design"],
    liveUrl: "https://the-entrance-cafe-murex.vercel.app/",
    image: entranceCafeImage,
    imageAlt: "The Entrance Cafe website hero with the cafe building at dusk",
  },
  {
    slug: "genz-ai",
    name: "GENZ-AI",
    type: "Conversational AI Web App",
    category: "web-app",
    year: "2026",
    status: "Completed",
    summary: "AI chat app with real-time streaming, web search, image generation and voice.",
    description:
      "A conversational AI workspace with streamed chat responses, web search, image generation, document and image analysis, and voice interaction in one interface.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "AI"],
    liveUrl: "https://genz-ai-chi.vercel.app/",
    repositoryUrl: "https://github.com/rmuralikumar/genz-ai",
    image: genzAiImage,
    imageAlt: "GENZ-AI conversational AI workspace landing page",
  },
  {
    slug: "showara",
    name: "Showara",
    type: "Movie Ticket Booking Platform",
    category: "web-app",
    year: "2026",
    status: "Completed",
    summary: "Movie discovery and ticket booking with TMDB listings, showtimes and seat holds.",
    description:
      "A movie booking app that combines TMDB-powered discovery with cinema showtimes and interactive seat selection. Users can filter listings, hold seats while booking, and review their booking history after Google sign-in.",
    tags: ["Next.js", "React", "TMDB API", "Google Sign-In", "Responsive UI"],
    repositoryUrl: "https://github.com/rmuralikumar/showara-web",
    image: showaraImage,
    imageAlt: "Showara movie ticket booking platform with featured film listings",
  },
  {
    slug: "cafe-parisienne",
    name: "Cafe Parisienne",
    type: "Cafe Website Concept",
    category: "website",
    year: "2026",
    status: "Concept / Preview",
    summary: "Website concept for a London cafe with ordering calls to action and review ratings.",
    description:
      "A website concept for a family-run cafe in Battersea, London. Its awning-style header and photo collage introduce the cafe, while menu navigation and delivery calls to action help visitors explore ordering options.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Responsive Design"],
    liveUrl: "https://cafeparisienneuk.vercel.app/",
    image: cafeParisienneImage,
    imageAlt: "Cafe Parisienne website concept with an awning-style header and photo collage",
  },
  {
    slug: "poweron",
    name: "PowerOn",
    type: "Gym & Fitness Website / WordPress",
    category: "wordpress",
    year: "2026",
    status: "Completed",
    summary: "High-energy gym website with training programs, membership tiers and consultations.",
    description:
      "A WordPress gym website built with Elementor. Visitors can browse training programs, compare membership tiers, and find the consultation option. Fitness tickers support the club’s promotional layout.",
    tags: ["WordPress", "Elementor", "CSS3", "Jeg Elementor Kit", "Responsive Design"],
    liveUrl: "https://muralikumar-poweron.wasmer.app/",
    image: poweronImage,
    imageAlt: "PowerOn gym and fitness club WordPress website hero",
  },
  {
    slug: "h2o-tattoo-studio",
    name: "H2O Tattoo Studio",
    type: "Tattoo Studio Website",
    category: "website",
    year: "2026",
    status: "Completed",
    summary: "Dark, editorial studio website with a work showcase, reviews and appointment booking.",
    description:
      "An editorial website for a tattoo studio in Aminjikarai, Chennai. Its work and styles showcase helps visitors explore tattoo examples before checking studio hours or arranging an appointment.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Responsive Design"],
    liveUrl: "https://h2o-tattoo-studio-eosin.vercel.app/",
    image: h2oTattooImage,
    imageAlt: "H2O Tattoo Studio website with bold editorial typography",
  },
  {
    slug: "rare-moments-photography",
    name: "Rare Moments Photography",
    type: "Photography Studio Website",
    category: "website",
    year: "2026",
    status: "Completed",
    summary: "Photography studio website with a gallery, testimonials and session booking.",
    description:
      "A website for a family photography studio in Krishnarajapuram, Bengaluru. Visitors can review galleries and services, take a studio tour, and book a session or contact the studio directly.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Responsive Design"],
    liveUrl: "https://rare-moments-photography-six.vercel.app/",
    image: rareMomentsImage,
    imageAlt: "Rare Moments Photography website homepage showcasing the studio’s work",
  },
  {
    slug: "bangalore-smiles-dental-care",
    name: "Bangalore Smiles Dental Care",
    type: "Dental Clinic Website",
    category: "website",
    year: "2026",
    status: "Completed",
    summary: "Trust-focused clinic website with services, a smile gallery and consultation booking.",
    description:
      "A dental practice website for Hegde Nagar, Bengaluru. The design organizes services, patient information and a smile gallery around consultation booking and WhatsApp contact.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Responsive Design"],
    liveUrl: "https://bangalore-smiles-dental-care.vercel.app/",
    image: bangaloreSmilesImage,
    imageAlt: "Bangalore Smiles Dental Care clinic website in a dark green and gold theme",
  },
  {
    slug: "gridform-studio",
    name: "Gridform Studio",
    type: "Digital Studio / WordPress",
    category: "wordpress",
    year: "2026",
    status: "Completed",
    summary: "Digital studio website built on modular typography and precise responsive layouts.",
    description:
      "A responsive WordPress website presenting Gridform Studio’s work in web design, brand systems and digital products. The frontend uses modular typography and grid-based layouts to structure the studio’s offering.",
    tags: ["HTML5", "CSS3", "JavaScript", "WordPress", "Responsive Design"],
    image: gridformImage,
    imageAlt: "Gridform Studio website with the headline about sites that hold their shape",
    featured: true,
  },
  {
    slug: "grafic",
    name: "Grafic",
    type: "Agency Website / WordPress",
    category: "wordpress",
    year: "2026",
    status: "Completed",
    summary: "Creative agency website with custom Elementor layouts and a clear content hierarchy.",
    description:
      "A WordPress website that presents a creative agency’s services and visual work. Custom Elementor layouts, theme adjustments and CSS establish a clear hierarchy for the agency’s content.",
    tags: ["WordPress", "Elementor", "Theme Customization", "CSS3"],
    image: graficImage,
    imageAlt: "Grafic creative agency WordPress website hero",
  },
  {
    slug: "magnifico",
    name: "Magnifico",
    type: "SaaS Landing Page",
    category: "website",
    year: "2026",
    status: "Completed",
    summary: "SaaS landing page presenting product features, integrations and social proof.",
    description:
      "A responsive product landing page for a team collaboration and project management concept. Its HTML, CSS and JavaScript frontend organizes product features, integrations and social proof into distinct sections.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Layouts"],
    image: magnificoImage,
    imageAlt: "Magnifico team collaboration SaaS landing page",
  },
];

/** Host name shown in the mock browser bar, e.g. "timebus-web.vercel.app" */
export function projectHost(project: Project): string {
  if (!project.liveUrl) return project.name;
  try {
    return new URL(project.liveUrl).host;
  } catch {
    return project.name;
  }
}

export function projectPath(slug: string) {
  return `/projects/${slug}`;
}
