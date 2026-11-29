
import {
  Monitor,
  HeartPulse,
  Landmark,
  ShoppingCart,
  Factory,
  GraduationCap,
  Truck,
  Building2,
} from "lucide-react";

export const industries = [
  {
    id: "information-technology",
    number: "01",
    title: "Information Technology",
    icon: Monitor,
    description:
      "Helping technology-driven organizations build scalable applications, strengthen engineering teams, and accelerate digital innovation.",
    solutions: [
      "Software Development",
      "IT Staffing",
      "Cloud & DevOps Solutions",
      "AI Engineering",
      "Technology Consulting",
    ],
    relatedServices: [
      "/services/software-development",
      "/services/it-staffing",
      "/services/ai-engineering",
    ],
  },
  {
    id: "healthcare",
    number: "02",
    title: "Healthcare & Life Sciences",
    icon: HeartPulse,
    description:
      "Supporting healthcare organizations through specialized staffing, digital healthcare applications, and technology-driven operational solutions.",
    solutions: [
      "Healthcare Staffing",
      "Healthcare Management Systems",
      "Digital Healthcare Applications",
      "Healthcare IT Solutions",
      "Workflow Automation",
    ],
    relatedServices: [
      "/services/healthcare-staffing",
      "/services/software-development",
      "/services/app-development",
    ],
  },
  {
    id: "banking-finance",
    number: "03",
    title: "Banking & Financial Services",
    icon: Landmark,
    description:
      "Supporting financial institutions and fintech businesses through modern applications, technology expertise, and security-focused digital solutions.",
    solutions: [
      "Fintech Application Development",
      "Banking Software Solutions",
      "Data Analytics",
      "Business Process Automation",
      "Technology Staffing",
    ],
    relatedServices: [
      "/services/software-development",
      "/services/technology-consulting",
      "/services/ai-engineering",
    ],
  },
  {
    id: "retail-ecommerce",
    number: "04",
    title: "Retail & E-commerce",
    icon: ShoppingCart,
    description:
      "Helping retail businesses create engaging digital experiences, streamline operations, and connect with customers through modern technology.",
    solutions: [
      "E-commerce Development",
      "Mobile Shopping Applications",
      "Inventory Management",
      "AI-Powered Recommendations",
      "Customer Experience Solutions",
    ],
    relatedServices: [
      "/services/software-development",
      "/services/app-development",
      "/services/ai-engineering",
    ],
  },
  {
    id: "manufacturing",
    number: "05",
    title: "Manufacturing",
    icon: Factory,
    description:
      "Supporting manufacturing businesses through digital modernization, workforce solutions, and technology-enabled operational improvements.",
    solutions: [
      "Enterprise Software Solutions",
      "Process Automation",
      "Workforce Solutions",
      "Production Management Systems",
      "Data Analytics",
    ],
    relatedServices: [
      "/services/workforce-solutions",
      "/services/software-development",
      "/services/technology-consulting",
    ],
  },
  {
    id: "education",
    number: "06",
    title: "Education & EdTech",
    icon: GraduationCap,
    description:
      "Enabling educational institutions and EdTech businesses to create accessible, engaging, and technology-driven learning experiences.",
    solutions: [
      "Learning Management Systems",
      "Educational Mobile Applications",
      "AI-Powered Learning Solutions",
      "Institution Management Software",
      "Technology Consulting",
    ],
    relatedServices: [
      "/services/app-development",
      "/services/software-development",
      "/services/ai-engineering",
    ],
  },
  {
    id: "logistics",
    number: "07",
    title: "Logistics & Supply Chain",
    icon: Truck,
    description:
      "Helping logistics and supply chain businesses improve operational visibility, resource coordination, and digital workflows.",
    solutions: [
      "Logistics Management Software",
      "Shipment Tracking Applications",
      "Supply Chain Automation",
      "Data Analytics",
      "Workforce Management",
    ],
    relatedServices: [
      "/services/software-development",
      "/services/app-development",
      "/services/workforce-solutions",
    ],
  },
  {
    id: "professional-services",
    number: "08",
    title: "Professional Services",
    icon: Building2,
    description:
      "Empowering consulting firms, service providers, and growing businesses through customized technology and strategic workforce solutions.",
    solutions: [
      "Business Application Development",
      "Talent Acquisition",
      "IT Consulting",
      "Workflow Automation",
      "Digital Transformation",
    ],
    relatedServices: [
      "/services/talent-acquisition",
      "/services/technology-consulting",
      "/services/workforce-solutions",
    ],
  },
];

export default industries;
