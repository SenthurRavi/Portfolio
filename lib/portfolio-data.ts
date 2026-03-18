export type ExperienceItem = {
  company: string;
  role: string;
  duration: string;
  icon: string;
  details: string[];
};

export type ProjectItem = {
  title: string;
  stack: string[];
  description: string;
  bullets: string[];
  impact: string;
  metric: string;
  featured?: boolean;
};

export type ValuePropItem = {
  title: string;
  description: string;
  icon: string;
};

export const aboutHighlights = [
  "Production systems for thousands of users",
  "40% database performance improvements",
  "Cloud-native backend and data pipelines",
  "AI-ready automation workflows"
];

export const experiences: ExperienceItem[] = [
  {
    company: "University of Texas at Dallas",
    role: "Master's in Computer Science",
    duration: "Jan 2025 - Dec 2026",
    icon: "MS",
    details: [
      "Pursuing advanced coursework in software engineering, distributed systems, and machine learning.",
      "Focused on practical backend architecture and data-intensive system design for real-world products."
    ]
  },
  {
    company: "University of Texas at Dallas",
    role: "Teaching Assistant - Computer Science",
    duration: "Aug 2025 - Present",
    icon: "TA",
    details: [
      "Assisted in teaching Java and Data Structures to undergraduate students.",
      "Designed assignments and helped students debug complex programming problems.",
      "Strengthened student understanding of algorithms, system design, and coding practices."
    ]
  },
  {
    company: "iamNEO.AI",
    role: "Software Engineer",
    duration: "Feb 2023 - Oct 2023",
    icon: "SE",
    details: [
      "Built and maintained 10+ REST APIs supporting 5K+ users and high-frequency traffic.",
      "Improved PostgreSQL query performance by 40% using indexing and query optimization.",
      "Reduced invalid data records by about 30% through automated validation pipelines.",
      "Containerized applications with Docker and improved deployment efficiency by 50%.",
      "Designed backend workflows for student analytics and data-driven decision systems."
    ]
  },
  {
    company: "iamNEO.AI",
    role: "Software Engineer & Technical Educator Intern",
    duration: "Apr 2022 - Feb 2023",
    icon: "IN",
    details: [
      "Delivered hands-on training in DSA, DBMS, and backend systems to 150+ learners.",
      "Designed optimized database schemas and query workflows for real-world applications.",
      "Built backend modules supporting assessments, tracking, and analytics pipelines."
    ]
  },
  {
    company: "Anna University",
    role: "Bachelor's of Technology in Information Technology",
    duration: "2018 - 2022",
    icon: "BS",
    details: [
      "Built strong foundations in data structures, algorithms, DBMS, computer networks, and operating systems.",
      "Completed core software engineering coursework with a focus on backend development and system-level thinking."
    ]
  }
];

export const projects: ProjectItem[] = [
  {
    title: "Netflix Data Analytics Pipeline",
    stack: [
      "AWS S3",
      "Kafka",
      "PySpark",
      "Snowflake",
      "dbt",
      "LLM"
    ],
    description:
      "End-to-end data platform processing 100K+ records per run.",
    bullets: [
      "Built scalable ingestion pipelines using AWS S3 and Kafka for streaming data.",
      "Processed large datasets using PySpark with schema normalization and deduplication.",
      "Designed Snowflake warehouse with dbt transformations for analytics.",
      "Automated KPI reporting using LLM-based insights generation."
    ],
    impact:
      "Reduced reporting time from days to hours and enabled faster decision-making.",
    metric: "100K+ records per run",
    featured: true
  },
  {
    title: "Cloud-Native Invoice Management Platform",
    stack: ["Java", "Spring Boot", "PostgreSQL", "RBAC + JWT", "Docker", "CI/CD"],
    description:
      "Secure backend system for high-volume financial workflows.",
    bullets: [
      "Designed REST APIs with RBAC and JWT-based authentication.",
      "Handled 1000+ invoices per day with optimized database operations.",
      "Improved query performance by 25% through indexing and tuning.",
      "Built audit logging for compliance and traceability."
    ],
    impact:
      "Improved system reliability and reduced operational overhead.",
    metric: "1000+ invoices per day",
    featured: true
  },
  {
    title: "LLM Data Publishing Pipeline",
    stack: ["Python", "SQL", "Snowflake", "S3", "Validation", "RAG"],
    description:
      "AI-ready data system for automated Q&A and summaries.",
    bullets: [
      "Transformed structured datasets into LLM-ready formats with rich metadata.",
      "Implemented validation pipelines to ensure clean and reliable data.",
      "Enabled automated FAQ generation and intelligent summary workflows."
    ],
    impact:
      "Reduced manual effort in knowledge extraction and improved data usability.",
    metric: "Automated FAQ and summary generation"
  }
];

export const skillGroups = [
  {
    title: "Backend",
    skills: ["Java", "Spring Boot", "REST APIs", "Spring Security", "Microservices"]
  },
  {
    title: "Data Engineering",
    skills: ["PySpark", "Kafka", "Snowflake", "dbt", "SQL", "Data Modeling"]
  },
  {
    title: "Cloud and DevOps",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Monitoring"]
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL"]
  },
  {
    title: "Core Computer Science",
    skills: [
      "Data Structures and Algorithms",
      "DBMS",
      "Computer Networks",
      "Operating Systems",
      "System Design"
    ]
  },
  {
    title: "AI and Automation",
    skills: ["LLMs", "RAG", "NLP", "Prompt Engineering", "AI Workflows"]
  }
];

export const valueProps: ValuePropItem[] = [
  {
    title: "Scalable Backend Architecture",
    description: "Designing systems that handle real-world scale efficiently.",
    icon: "AR"
  },
  {
    title: "Strong Data Engineering Foundation",
    description: "Building pipelines that ensure data quality, reliability, and performance.",
    icon: "DE"
  },
  {
    title: "Cloud-Native Thinking",
    description: "Deploying and managing systems using modern cloud infrastructure.",
    icon: "CL"
  },
  {
    title: "AI and Automation Integration",
    description: "Combining backend platforms with intelligent automation workflows.",
    icon: "AI"
  },
  {
    title: "Performance Optimization Mindset",
    description: "Continuously improving speed, efficiency, and reliability.",
    icon: "PF"
  }
];

export const contactLinks = {
  linkedin: "https://www.linkedin.com/in/senthur-r-7777-r/",
  github: "https://www.github.com/SenthurRavi",
  email: "mailto:senthurravi2001@gmail.com"
};
