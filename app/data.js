export const links = {
  email: "Pragash1001@gmail.com",
  phone: "+94 77 972 4396",
  linkedin: "https://www.linkedin.com/in/pragash-sasitharan/",
  github: "https://github.com/PPT1001",
  medium: "https://medium.com/@pragash1001",
  cv: "https://drive.google.com/uc?export=download&id=1QaTSnOflv_h1GKW_z4dCx4HH2l4S4UOS",
};

export const experience = [
  {
    company: "IFS R&D International",
    role: "Associate DevOps Engineer",
    date: "Jun 2025 — Present",
    text: "Key individual contributor driving cloud infrastructure migration, CI/CD pipeline automation and platform reliability initiatives. Supporting the company's strategic shift, operational readiness for new initiatives and continuous improvement of environment lifecycle workflows.",
    tags: ["Go", "Kubernetes", "Terraform", "Azure", "GitLab CI"],
  },
  {
    company: "IFS R&D International",
    role: "Undergraduate Trainee — DevOps",
    date: "Jun 2024 — May 2025",
    text: "Part of the Lifecycle Experience team. Worked on cloud infrastructure, automation and scripting, contributed to IaC implementations and troubleshooting, and helped with cost optimisation and deployment efficiency.",
    tags: ["Terraform", "Ansible", "Bash", "Kubernetes", "Azure"],
  },
  {
    company: "Axle Global",
    role: "Full Stack Developer · Freelance",
    date: "Jan 2024 — Present",
    text: "Building web products for clients with Next.js and React, from design hand-off to deployment.",
    tags: ["Next.js", "React", "Node.js"],
  },
  {
    company: "Axle Global",
    role: "Web Developer · Contract",
    date: "Nov 2023 — Jan 2024",
    text: "Turned design specifications into functional websites and worked closely with the team to manage and improve project outcomes.",
    tags: ["WordPress", "React", "Web"],
  },
];

export const projects = [
  {
    name: "ChaosMind",
    date: "2025 — 2026",
    text: "Final-year research: an automated chaos engineering framework for Kubernetes that combines Reinforcement Learning and LLMs to find weaknesses, generate fault-injection strategies and explain how systems behave under failure.",
    tags: ["Kubernetes", "Reinforcement Learning", "LLMs"],
  },
  {
    name: "Verisight",
    date: "2023 — 2024",
    text: "Browser extension using ML and community notes to judge the credibility of news articles. I built the NestJS + MongoDB backend, set up Azure VMs and Azure OpenAI, and deployed on AKS with Docker. 2nd place at Cutting Edge '24 and CodeSprint 8.",
    tags: ["NestJS", "MongoDB", "Azure", "AKS"],
    href: "https://chromewebstore.google.com/detail/verisight/hakkkgoancaobbmlmngfclkdggkdnolk",
    repo: "https://github.com/orgs/verisight/repositories",
  },
  {
    name: "Zero-Downtime Portfolio",
    date: "2025",
    text: "Blue-green deployments for this site: a Jenkins pipeline with SonarQube, Trivy and Nexus, Docker images on Kubernetes, infrastructure in Terraform and config in Ansible.",
    tags: ["Jenkins", "Kubernetes", "Terraform", "Ansible"],
    repo: "https://github.com/PPT1001/portfolio-nextjs",
  },
  {
    name: "Netflix Clone DevSecOps",
    date: "2024",
    text: "Containerised app shipped through a secure Jenkins pipeline on AWS, with SonarQube and Trivy scans, and Prometheus + Grafana monitoring.",
    tags: ["AWS", "Jenkins", "Docker", "Grafana"],
  },
  {
    name: "The FoodFlow",
    date: "2023",
    text: "Food redistribution platform tackling food waste and hunger. I built the responsive front-end and the information-flow logic. Web App Excellence and People's Choice awards at Idealize 2023.",
    tags: ["HTML", "Node.js", "JavaScript"],
    href: "https://thefoodflow.live/",
    repo: "https://github.com/PPT1001/TheFoodFlow",
  },
];

export const articles = [
  {
    title: "Who Watches the Watchman? Building an Outage Alarm That Survives the Outage",
    url: "https://medium.com/thrive360-architecture-stories/who-watches-the-watchman-building-an-outage-alarm-that-survives-the-outage-337409e12969",
  },
  {
    title: "Securing VM SSH Access with Cloudflare Zero Trust",
    url: "https://medium.com/thrive360-architecture-stories/securing-vm-ssh-access-with-cloudflare-zero-trust-98bb71759b04",
  },
  {
    title: "Native Kubernetes Sidecars: Migration and Operations",
    url: "https://medium.com/@pragash1001/native-kubernetes-sidecars-migration-and-operations-c2236bc247a7",
  },
  {
    title: "Deploying Applications to a VM with GitHub Actions and Self-Hosted Runners",
    url: "https://medium.com/devops-dev/deploying-applications-to-a-vm-with-github-actions-and-self-hosted-runners-5f2eca47d38b",
  },
  {
    title: "What Happens When Your System Fails on Black Friday?",
    url: "https://medium.com/devsecops-community/what-happens-when-your-system-fails-on-black-friday-be5ee38e6186",
  },
  {
    title: "Blue-Green Deployment Made Easy: A Beginner's Guide",
    url: "https://medium.com/devops-dev/blue-green-deployment-made-easy-a-beginners-guide-a2f57aebea2f",
  },
];

export const awards = [
  ["2025", "VibeFlow AI — 2nd Runners Up", "STEM Link"],
  ["2024", "Bashaway 2024 — Top 10 Finalists", "SLIIT FOSS Community"],
  ["2024", "hackX 9.0 — Semi-Finalists", "University of Kelaniya"],
  ["2024", "Cutting Edge '24 ProjExpo — 2nd Place", "Informatics Institute of Technology"],
  ["2024", "CodeSprint 8 — 2nd Runners Up", "IEEE Student Branch of IIT"],
  ["2024", "Sherlock — Winners", "IEEE WIE Affinity Group of IIT"],
  ["2023", "Innovation Nation SL — Top 10 Provincial", "IEEE Young Professionals Sri Lanka"],
  ["2023", "Idealize 2023 — People's Choice & Web App Excellence", "AIESEC University of Moratuwa"],
  ["2023", "The Aquathon — 1st Runners Up", "IEEE Student Branch of IIT"],
];

export const volunteering = [
  ["2023 — 2024", "Treasurer, IEEE Robotics and Automation Society of IIT"],
  ["2024 — 2025", "IEEE Sri Lanka Section Student Activities Committee"],
  ["2023 — 2024", "Innovation Nation Sri Lanka 2023"],
  ["2023", "IEEE Student Branch of IIT"],
];

export const skills = [
  "Kubernetes", "Terraform", "Ansible", "Docker", "Azure", "AWS", "GitLab CI",
  "Azure DevOps", "Jenkins", "Go", "Bash", "SonarQube", "Grafana", "Cloudflare",
  "Java", "Node.js", "NestJS", "React", "Next.js", "MongoDB", "AI-assisted coding",
];
