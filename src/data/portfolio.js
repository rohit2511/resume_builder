export const profile = {
  name: "Rohit Soni",
  title: "Senior Software Engineer",
  tagline: "Building Scalable Data Platforms & Cloud-Native Systems",
  summary: `Senior Software Engineer with 12+ years of experience building scalable data platforms,
  automation frameworks, and cloud-native applications. Expert in Python, FastAPI, and distributed
  systems with a proven track record of architecting enterprise solutions processing petabytes of data.
  Specialized in workflow orchestration (Airflow), search infrastructure (Elasticsearch), and
  infrastructure automation (Kubernetes, Ansible). Passionate about leveraging AI/ML to solve
  complex engineering challenges.`,
  location: "Austin, TX",
  email: "rohit.soni251189@gmail.com",
  phone: "346-259-8824",
  linkedin: "https://linkedin.com/in/rohit-soni-47a8875b",
  github: "https://github.com/raxx21"
};

export const skills = [
  { category: "Languages", items: ["Python", "JavaScript", "SQL", "Bash", "Perl", "C++"] },
  { category: "Frameworks & APIs", items: ["FastAPI", "Django", "Flask", "RESTful APIs", "Swagger/OpenAPI"] },
  { category: "Data & Search", items: ["PostgreSQL", "MySQL", "Elasticsearch", "SOLR", "Hive", "Impala", "Semantic Search"] },
  { category: "Cloud & Orchestration", items: ["AWS (SageMaker, EC2, S3)", "Apache Airflow", "Kubernetes", "OpenShift", "Hadoop"] },
  { category: "DevOps & Infrastructure", items: ["Docker", "Jenkins", "Ansible Tower", "CI/CD Pipelines", "Git"] },
  { category: "AI / ML", items: ["NLP (NLTK, spaCy)", "scikit-learn", "AWS SageMaker", "LLM Integration (Claude, GPT)"] }
];

export const experience = [
  {
    company: "CGI",
    client: "Evernorth / Cigna",
    role: "Senior Consultant",
    location: "Austin, TX",
    period: "Feb 2025 – Present",
    highlights: [
      "Architecting Apache Airflow orchestration platform from scratch, migrating legacy workflow scripts to DAG-based automation",
      "Building Elasticsearch infrastructure with semantic search capabilities across enterprise applications",
      "Developing high-performance FastAPI microservices with async capabilities for high-traffic applications",
      "Automating PostgreSQL database provisioning using Ansible Tower across production environments",
      "Designing Kubernetes-based deployment architecture on OpenShift with zero-downtime deployments",
      "Leveraging AI-powered development tools (Claude Code, Cursor) to accelerate feature development"
    ]
  },
  {
    company: "CGI",
    client: "Evernorth / Cigna",
    role: "Senior Consultant",
    location: "New York, NY",
    period: "Jun 2022 – Jan 2025",
    highlights: [
      "Led machine learning initiatives using AWS SageMaker, developing NLP models for automated metadata classification",
      "Designed and implemented RESTful APIs with Swagger/OpenAPI documentation for enterprise integration",
      "Architected PostgreSQL database solutions for high-volume data processing and analytics workloads",
      "Built and maintained CI/CD pipelines using Jenkins and Docker with automated testing workflows"
    ]
  },
  {
    company: "CGI",
    client: "Evernorth / Cigna",
    role: "Consultant",
    location: "New York, NY",
    period: "Oct 2019 – May 2022",
    highlights: [
      "Built NLP-powered metadata classification using NLTK, spaCy, and scikit-learn with 92% accuracy",
      "Developed decision tree model with spell-checker for physical-to-logical column translation",
      "Engineered SOLR-based metadata search framework with role-based access for enterprise users",
      "Created Python automation framework supporting sequential, parallel, and recursive query execution"
    ]
  },
  {
    company: "VSoft Consulting Group",
    client: "Cigna",
    role: "Programmer Analyst",
    location: "Lafayette, LA",
    period: "Feb 2017 – Feb 2018",
    highlights: [
      "Developed end-to-end ETL automation for data lake ingestion from 50+ sources with audit controls",
      "Integrated Python scripts with Hadoop ecosystem (Hive, Impala) for petabyte-scale processing",
      "Designed MySQL/Hive database solutions and test automation for data migration projects"
    ]
  },
  {
    company: "Wipro",
    client: "Hewlett Packard Enterprise",
    role: "Senior Software Engineer",
    location: "Houston, TX",
    period: "Oct 2015 – Feb 2017",
    highlights: [
      "Engineered Python automation framework for RAID operations using SSACLI across HPE server fleet",
      "Built automated OS deployment using RESTful/Redfish APIs, reducing provisioning time by 80%",
      "Developed Django web framework for infrastructure monitoring and RAID migration testing"
    ]
  }
];

export const projects = [
  {
    title: "ML-Powered Data Governance Platform",
    description:
      "Built automated metadata classification system achieving 92% accuracy, eliminating 1000+ hours of manual cataloging annually. Used NLTK, spaCy, scikit-learn with AWS SageMaker.",
    tags: ["Python", "NLP", "AWS SageMaker", "scikit-learn", "PostgreSQL"],
    highlight: "92% accuracy · 1000+ hrs saved/year",
    icon: "🧠"
  },
  {
    title: "Enterprise Airflow Orchestration Platform",
    description:
      "Architected Apache Airflow platform from scratch migrating legacy workflow scripts to DAG-based automation, enabling complex data pipeline management at enterprise scale.",
    tags: ["Apache Airflow", "Python", "Kubernetes", "OpenShift", "PostgreSQL"],
    highlight: "Zero-downtime · Enterprise scale",
    icon: "⚙️"
  },
  {
    title: "Elasticsearch Semantic Search Infrastructure",
    description:
      "Built Elasticsearch infrastructure with semantic search capabilities, dramatically improving data discovery and search performance across enterprise applications.",
    tags: ["Elasticsearch", "FastAPI", "Python", "Semantic Search", "Docker"],
    highlight: "Enterprise-wide search upgrade",
    icon: "🔍"
  },
  {
    title: "Ansible Tower Database Automation",
    description:
      "Reduced PostgreSQL database provisioning from days to minutes through Ansible Tower automation, ensuring consistent configuration across all production environments.",
    tags: ["Ansible Tower", "PostgreSQL", "DevOps", "CI/CD", "Kubernetes"],
    highlight: "Days → Minutes provisioning",
    icon: "🚀"
  },
  {
    title: "HPE Server Automation Framework",
    description:
      "Engineered Python automation framework for RAID operations and OS deployment using RESTful/Redfish APIs across HPE server fleet, reducing provisioning time by 80%.",
    tags: ["Python", "REST APIs", "Django", "Redfish", "Infrastructure"],
    highlight: "80% faster provisioning",
    icon: "🖥️"
  }
];

export const education = [
  {
    degree: "Bachelor of Technology in Information Technology",
    institution: "Jaypee University of Information Technology",
    location: "Solan, India",
    year: "2012"
  }
];

export const achievements = [
  { title: "ML-Powered Data Governance", metric: "92%", label: "Classification Accuracy" },
  { title: "Infrastructure Automation", metric: "80%", label: "Provisioning Time Reduced" },
  { title: "Career Growth", metric: "12+", label: "Years of Experience" },
  { title: "Data Scale", metric: "PB", label: "Petabyte-Scale Systems Built" }
];

