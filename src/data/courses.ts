export interface Course {
  slug: string;
  name: string;
  title: string;
  subtitle: string;
  shortDesc: string;
  description: string;
  learningPoints: string[];
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  prerequisites: string[];
  whoShouldJoin: string[];
  outcomes: string[];
  faqs: { question: string; answer: string }[];
}

export const courses: Course[] = [
  {
    slug: 'cla-rhcsa',
    name: 'CLA / RHCSA',
    title: 'Linux Administration & Certified System Administrator',
    subtitle: 'Master the foundation of modern server infrastructure with Red Hat Enterprise Linux.',
    shortDesc: 'Complete Beginner to Professional Linux administration training.',
    description: 'The CLA / RHCSA course is designed for individuals who want to start their journey in the IT world. Linux is the backbone of Cloud and DevOps. This course covers everything from basic terminal commands to complex system administration tasks, preparing you for the Red Hat Certified System Administrator certification.',
    learningPoints: [
      'Understand Linux File System & Hierarchy',
      'Manage User Accounts & Permissions',
      'Configure Networking and Hostname Resolution',
      'Automate Tasks with Shell Scripting',
      'Manage Storage with LVM and VDO',
      'Secure Linux Systems with SELinux and Firewalls'
    ],
    duration: '8 Weeks',
    level: 'Beginner',
    category: 'Linux',
    prerequisites: ['Basic Computer Operations', 'Interest in Systems'],
    whoShouldJoin: ['Students', 'Aspiring System Admins', 'IT Professionals switching to Linux'],
    outcomes: ['Red Hat Certification Ready', 'Junior SysAdmin Roles', 'Solid Foundation for DevOps'],
    faqs: [
      { question: 'Is prior coding knowledge required?', answer: 'No, this course starts from the absolute basics.' },
      { question: 'Do we get lab access?', answer: 'Yes, we provide 24/7 access to our cloud-based Linux labs.' }
    ]
  },
  {
    slug: 'kucl-devops',
    name: 'KuCL 2.3 DevOps',
    title: 'KuCL 2.3 DevOps Diploma',
    subtitle: 'The Ultimate Career-Transforming DevOps Program.',
    shortDesc: 'A comprehensive diploma program covering the entire DevOps lifecycle.',
    description: 'KuCL 2.3 is our flagship DevOps diploma. It integrates culture, automation, and tools. You will learn to bridge the gap between development and operations using industry-standard tools and practices. This course focuses on real-world projects and CI/CD pipelines.',
    learningPoints: [
      'Master Git & GitHub for Version Control',
      'Build Robust CI/CD Pipelines with Jenkins',
      'Containerization with Docker',
      'Orchestration with Kubernetes',
      'Monitoring with Prometheus & Grafana',
      'Cloud Infrastructure Management'
    ],
    duration: '16 Weeks',
    level: 'Intermediate',
    category: 'DevOps',
    prerequisites: ['Basic Linux Knowledge', 'Understanding of SDLC'],
    whoShouldJoin: ['Developers', 'Operations Engineers', 'IT Managers'],
    outcomes: ['Full-stack DevOps Engineer', 'CI/CD Specialist', 'Cloud Architect Path'],
    faqs: [
      { question: 'Is this course project-based?', answer: 'Yes, it includes 4 major industry-standard projects.' }
    ]
  },
  {
    slug: 'cks',
    name: 'CKS',
    title: 'Certified Kubernetes Security Specialist',
    subtitle: 'Secure your containerized workloads like a pro.',
    shortDesc: 'Advanced security practices for Kubernetes clusters.',
    description: 'The CKS course focuses on securing container-based applications and Kubernetes platforms during build, deployment, and runtime. You will learn how to protect your infrastructure from vulnerabilities and attacks.',
    learningPoints: [
      'Cluster Setup & Hardening',
      'System Hardening & Vulnerability Scanning',
      'Minimize Microservice Vulnerabilities',
      'Supply Chain Security',
      'Monitoring, Logging & Runtime Security'
    ],
    duration: '6 Weeks',
    level: 'Advanced',
    category: 'Kubernetes',
    prerequisites: ['CKA Certification or Equivalent Knowledge'],
    whoShouldJoin: ['Security Engineers', 'K8s Administrators', 'Cloud Architects'],
    outcomes: ['CKS Certification', 'DevSecOps Specialist', 'Infrastructure Security Expert'],
    faqs: [
      { question: 'Do I need CKA first?', answer: 'It is highly recommended as CKS builds upon CKA concepts.' }
    ]
  },
  {
    slug: 'cca-cka',
    name: 'CCA + CKA',
    title: 'Certified Kubernetes Administrator & Application Developer',
    subtitle: 'Master the art of Kubernetes orchestration.',
    shortDesc: 'Complete guide to Kubernetes administration and application development.',
    description: 'This dual-track course prepares you for both CKA and CKAD certifications. You will learn how to design, build, and manage large-scale containerized applications using Kubernetes, the world\'s leading orchestration platform.',
    learningPoints: [
      'Kubernetes Architecture & Components',
      'Pod Scheduling & Lifecycle',
      'Advanced Networking & Services',
      'Storage Management with PV/PVC',
      'Troubleshooting Cluster Issues'
    ],
    duration: '10 Weeks',
    level: 'Intermediate',
    category: 'Kubernetes',
    prerequisites: ['Docker Basics', 'Linux Fundamentals'],
    whoShouldJoin: ['SREs', 'Cloud Engineers', 'Software Architects'],
    outcomes: ['CKA/CKAD Certified', 'Kubernetes Expert', 'Platform Engineer'],
    faqs: [
      { question: 'Will I get practical training?', answer: 'Yes, the entire course is 70% hands-on labs.' }
    ]
  },
  {
    slug: 'ansible-terraform',
    name: 'Ansible + Terraform',
    title: 'Infrastructure as Code (IaC) Masterclass',
    subtitle: 'Automate everything from server config to cloud provisioning.',
    shortDesc: 'Learn the two most popular automation tools in the DevOps world.',
    description: 'Infrastructure as Code is essential for modern IT. This course teaches you how to use Terraform to provision cloud infrastructure and Ansible to automate application deployment and configuration management.',
    learningPoints: [
      'Terraform State & Providers',
      'Infrastructure Provisioning on AWS/Azure',
      'Ansible Playbooks & Roles',
      'Configuration Management at Scale',
      'Integrating IaC into CI/CD'
    ],
    duration: '8 Weeks',
    level: 'Intermediate',
    category: 'Automation',
    prerequisites: ['Linux Basics', 'Cloud Fundamentals'],
    whoShouldJoin: ['System Admins', 'Cloud Engineers', 'Automation Enthusiasts'],
    outcomes: ['IaC Specialist', 'Automation Architect', 'DevOps Professional'],
    faqs: [
      { question: 'Which cloud providers are covered?', answer: 'We primarily focus on AWS, but the concepts apply to all major clouds.' }
    ]
  },
  {
    slug: 'mlops',
    name: 'MLOps',
    title: 'Machine Learning Operations',
    subtitle: 'The bridge between Data Science and DevOps.',
    shortDesc: 'Deploy and manage ML models at scale.',
    description: 'MLOps is an emerging field that applies DevOps principles to Machine Learning. This course covers the entire ML lifecycle, from data ingestion to model monitoring and retraining in production.',
    learningPoints: [
      'ML Pipeline Automation',
      'Model Versioning & Tracking with MLflow',
      'Kubeflow for Scalable ML',
      'Feature Stores & Data Governance',
      'Monitoring ML Model Performance'
    ],
    duration: '12 Weeks',
    level: 'Advanced',
    category: 'AI/ML',
    prerequisites: ['Basic Python', 'DevOps Knowledge', 'ML Basics'],
    whoShouldJoin: ['Data Scientists', 'DevOps Engineers', 'AI Researchers'],
    outcomes: ['MLOps Engineer', 'AI Platform Specialist', 'Data Ops Expert'],
    faqs: [
      { question: 'Is deep learning covered?', answer: 'We focus on the deployment and operational aspects of ML/DL models.' }
    ]
  }
];