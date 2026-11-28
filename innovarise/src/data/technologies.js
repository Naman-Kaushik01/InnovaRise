
import {
  Monitor,
  Server,
  Smartphone,
  BrainCircuit,
  Cloud,
  Database,
  Workflow,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

export const technologies = [
  {
    id: "frontend",
    title: "Frontend Development",
    category: "Development",
    icon: Monitor,
    description:
      "Modern, responsive, and user-focused digital experiences built with contemporary frontend technologies.",
    tools: [
      "React.js",
      "Next.js",
      "Angular",
      "Vue.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    category: "Development",
    icon: Server,
    description:
      "Scalable backend systems, business logic, APIs, and enterprise application architectures.",
    tools: [
      "Java",
      "Spring Boot",
      "Node.js",
      "Python",
      "Django",
      "FastAPI",
      ".NET",
      "REST APIs",
      "Microservices",
    ],
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    category: "Mobile",
    icon: Smartphone,
    description:
      "Native and cross-platform mobile technologies for intuitive digital experiences.",
    tools: [
      "Flutter",
      "React Native",
      "Kotlin",
      "Swift",
      "Android",
      "iOS",
      "Dart",
    ],
  },
  {
    id: "ai",
    title: "Artificial Intelligence & ML",
    category: "AI & Data",
    icon: BrainCircuit,
    description:
      "Intelligent applications, generative AI, machine learning, and business automation solutions.",
    tools: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "LangChain",
      "OpenAI API",
      "Gemini API",
      "LLMs",
      "RAG",
    ],
  },
  {
    id: "cloud",
    title: "Cloud Computing",
    category: "Cloud & DevOps",
    icon: Cloud,
    description:
      "Flexible cloud infrastructure and scalable deployment architectures for modern applications.",
    tools: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "Amazon EC2",
      "Amazon S3",
      "AWS Lambda",
      "Cloud Computing",
    ],
  },
  {
    id: "database",
    title: "Database Technologies",
    category: "AI & Data",
    icon: Database,
    description:
      "Reliable data storage, database architecture, and efficient data management solutions.",
    tools: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Oracle Database",
      "SQL Server",
      "Firebase",
      "Vector Databases",
    ],
  },
  {
    id: "devops",
    title: "DevOps & Automation",
    category: "Cloud & DevOps",
    icon: Workflow,
    description:
      "Automated development workflows, containerization, continuous integration, and deployment.",
    tools: [
      "Docker",
      "Kubernetes",
      "Jenkins",
      "GitHub Actions",
      "Git",
      "Linux",
      "Terraform",
      "CI/CD",
      "Nginx",
    ],
  },
  {
    id: "security",
    title: "Application Security",
    category: "Security",
    icon: ShieldCheck,
    description:
      "Security-focused application development, identity management, and access control.",
    tools: [
      "Spring Security",
      "OAuth 2.0",
      "JWT",
      "OpenID Connect",
      "IAM",
      "HTTPS",
      "RBAC",
    ],
  },
  {
    id: "data",
    title: "Data Engineering & Analytics",
    category: "AI & Data",
    icon: BarChart3,
    description:
      "Data processing, analytics, and business intelligence technologies supporting informed decisions.",
    tools: [
      "Apache Kafka",
      "Apache Spark",
      "Pandas",
      "NumPy",
      "Power BI",
      "Tableau",
      "ETL",
    ],
  },
];

export const technologyCategories = [
  "All Technologies",
  "Development",
  "Mobile",
  "AI & Data",
  "Cloud & DevOps",
  "Security",
];

export default technologies;
