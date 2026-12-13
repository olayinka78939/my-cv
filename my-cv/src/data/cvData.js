'use strict';

const cvData = {
  profile: {
    name: 'Olayinka Hazeez',
    initials: 'OH',
    title: 'Senior DevOps Engineer | Cloud Platforms, Development Enablement & CI/CD Automation',
    shortRole: 'Senior DevOps & Platform Engineer',
    location: 'Luton, United Kingdom',
    email: 'hazeezkehinde@yahoo.com',
    linkedin: 'https://www.linkedin.com/in/olayinka-hazeez-414427114',
    linkedinLabel: 'linkedin.com/in/olayinka-hazeez-414427114',
    github: 'https://github.com/olayinka789',
    githubLabel: 'github.com/olayinka789',
    cvDownloadFilename: 'Olayinka_Hazeez_DevOps_CV.docx',
    availability: 'Open to Senior DevOps & Platform Engineering Roles',
    summary: [
      "Senior DevOps Engineer with 5+ years' experience designing, automating, and operating secure, scalable, and resilient cloud platforms in enterprise and governance-driven environments. Expert in Development Enablement, platform engineering, and developer experience aligned with the UK Gov DDaT Senior DevOps Engineer Framework. Strong expertise in implementing GitLab CI/CD pipelines and Azure DevOps and Kubernetes (AKS) infrastructure modules.",
      'Provides technical leadership, line management, and empathetic mentorship to junior engineers, building capabilities across multidisciplinary agile teams. Ability to iteratively create sustainable technical solutions based on complex user requirements. Experience with full-stack observability (Azure Monitor, Application Insights, Log Analytics, ELK Stack), live service incident resolution (IAM, Private Endpoints, encryption), and zero-trust security controls. Dedicated to driving continuous improvement, operational resilience, and quality service delivery across the complete software lifecycle.'
    ]
  },
  metrics: [
    { value: '5+ yrs', label: 'DevOps & Cloud Platforms' },
    { value: '100+', label: 'Engineers Enabled' },
    { value: '12+', label: 'Product Delivery Teams' },
    { value: '99.95%', label: 'Service Availability' },
    { value: '60%', label: 'Provisioning Lead-Time Cut' },
    { value: '45%', label: 'MTTR & Telemetry Gain' }
  ],
  competencies: [
    {
      id: 'enablement',
      title: 'Development Enablement & Platform Engineering',
      badge: 'DDaT Core',
      summary: 'Supported 100+ multidisciplinary engineers across 12+ product delivery teams with self-service developer platforms, reusable tooling, deployment APIs, and developer experience (DevEx).',
      tags: ['Self-Service Platforms', 'DevEx', 'Reusable Tooling', 'Deployment APIs', 'UK Gov DDaT']
    },
    {
      id: 'cloud',
      title: 'Cloud Native & Container Platforms',
      badge: 'Multi-Cloud',
      summary: 'Microsoft Azure (AKS, Virtual Machines, VNets, Private Endpoints, Storage Accounts, Azure Functions), AWS (EC2, VPC, S3, IAM, CloudWatch), Kubernetes (AKS, Helm charts, Ingress, RBAC, HPA, cluster scaling), Docker.',
      tags: ['Azure AKS', 'AWS', 'Kubernetes', 'Helm', 'Docker', 'Private Endpoints', 'HPA']
    },
    {
      id: 'iac',
      title: 'Infrastructure as Code (IaC) & Automation',
      badge: 'GitOps',
      summary: 'HashiCorp Terraform (modular, reusable, team-consumed modules, remote state locking), ARM / Bicep, Git-based workflows, automated environment provisioning, drift detection.',
      tags: ['Terraform', 'ARM / Bicep', 'Remote State Locking', 'Drift Detection', 'Pre-flight Linting']
    },
    {
      id: 'cicd',
      title: 'CI/CD & Release Engineering',
      badge: 'Automation',
      summary: 'Azure DevOps Pipelines (multi-stage YAML), GitLab CI/CD, Jenkins, automated testing integration, release quality gates, automated rollouts, repeatable and resilient deployments.',
      tags: ['Azure DevOps YAML', 'GitLab CI/CD', 'Jenkins', 'Quality Gates', 'Automated Rollouts']
    },
    {
      id: 'observability',
      title: 'Observability, Resilience & Live Service Support',
      badge: 'SRE & Ops',
      summary: 'Azure Monitor, Application Insights, Log Analytics workspaces, Prometheus, Grafana, ELK Stack (Elasticsearch, Logstash, Kibana), proactive alerting, SLI/SLO dashboards, Root Cause Analysis (RCA), blameless post-mortems.',
      tags: ['Azure Monitor', 'Application Insights', 'Prometheus & Grafana', 'ELK Stack', 'SLI/SLO', 'RCA']
    },
    {
      id: 'security',
      title: 'Security & Risk Controls (DevSecOps)',
      badge: 'Zero-Trust',
      summary: 'Identity & Access Management (IAM), Role-Based Access Control (RBAC), least-privilege principles, Azure Key Vault secrets management, network segmentation, encryption at rest and in transit, compliance governance.',
      tags: ['IAM & RBAC', 'Azure Key Vault', 'Policy-as-Code', 'Network Segmentation', 'Encryption']
    },
    {
      id: 'leadership',
      title: 'Engineering Leadership & Scripting',
      badge: 'Leadership',
      summary: 'Technical leadership, line management of junior colleagues, pair programming, code reviews, collaborative prototyping, DDaT capability building, Scrum / Kanban delivery. Scripting in Python, PowerShell, Bash / Shell, YAML, JSON.',
      tags: ['Line Management', 'Mentorship', 'Python', 'PowerShell', 'Bash / Shell', 'Scrum / Kanban']
    }
  ],
  timeline: [
    {
      id: 'cude-labs',
      category: 'experience',
      period: 'Mar 2025 – Present',
      role: 'Senior DevOps Engineer – Platform & Development Enablement',
      organisation: 'CUDE LABS LTD',
      location: 'Birmingham, UK',
      overview: 'Provide technical leadership and hands-on platform engineering within an enablement model, designing self-service DevOps tooling, automated CI/CD pipelines, and secure Azure infrastructure to empower cross-functional product delivery teams.',
      highlights: [
        'DevOps Tooling & Development Enablement: Deployed code safely, efficiently, and independently using shared DevOps tooling and reusable scaffolding, enabling 12+ product delivery teams.',
        'CI/CD Pipeline & Release Engineering: Automated build, test, and release processes using Azure DevOps and GitLab CI for repeatable, scalable, resilient, and highly available services.',
        'Infrastructure as Code Standardisation: Developed a modular, version-controlled Terraform codebase that automates pre-flight linting, policy checks, and state locking to reduce manual provisioning across Azure environments.',
        'Cloud Native & Container Management: Designed and implemented granular RBAC, configured Ingress routing, and managed microservice deployments with Helm.',
        'Technical Leadership & Line Management: Lead platform engineering through one-on-one coaching, pair programming, code reviews, and structured capability building.',
        'Collaborative Prototyping & Agile Delivery: Partnered with product managers, developers, user researchers, and operational colleagues to explore architectural options and iterate toward user-centered solutions.',
        'Observability, Reliability & Incident Response: Developed actionable SLI/SLO dashboards through Azure Monitor, Application Insights, and Log Analytics.',
        'Security Controls & Risk Mitigation: Implemented defense-in-depth security controls using Azure Key Vault secrets management and least-privilege IAM policies.',
        'Continuous Improvement & Governance: Managed service components to meet agreed service levels, performance targets, and public sector governance requirements.'
      ],
      impacts: [
        '60% Reduction in Provisioning Lead Time: Utilized Terraform modules to reduce environment provisioning time to under 30 minutes.',
        '99.95% Service Availability & Resilience: Ensured robust uptime across Kubernetes and Azure with automated scaling and health probes.',
        '45% Improvement in MTTR & Telemetry: Centralized logging and performance dashboards in Azure Monitor to accelerate live service issue resolution.',
        'Successful Junior Line Management & Mentorship: Mentored four junior engineers into independent contributors, boosting squad agile maturity.',
        'Zero Critical Security Deficiencies: Attained 100% compliance with corporate and data protection standards using policy-as-code.'
      ],
      stack: ['Azure AKS', 'Terraform', 'Azure DevOps', 'GitLab CI', 'Helm', 'Azure Key Vault', 'Azure Monitor']
    },
    {
      id: 'msc-northumbria',
      category: 'education',
      period: '2023 – 2025',
      role: 'MSc in Cybersecurity Technology',
      organisation: 'Northumbria University',
      location: 'London, UK',
      overview: 'Postgraduate degree focused on secure cloud architectures, DevSecOps engineering, and threat-resilient delivery pipelines.',
      highlights: [
        'Core Focus: Secure Cloud Architectures, DevSecOps, Infrastructure Automation, Threat Modeling, Cryptography & Secure SDLC.'
      ],
      impacts: [
        'Applied zero-trust, threat modeling, and automated policy-as-code principles directly to enterprise Azure and Kubernetes platforms.'
      ],
      stack: ['Secure Cloud', 'DevSecOps', 'Threat Modeling', 'Cryptography', 'Secure SDLC']
    },
    {
      id: 'tuns-tuns',
      category: 'experience',
      period: 'Jan 2020 – Apr 2022',
      role: 'DevOps & Cloud Security Engineer',
      organisation: 'Tuns Tuns Nig. Ltd',
      location: 'Lagos, Nigeria',
      overview: 'Automated hybrid cloud infrastructure, managed continuous integration and deployment pipelines, enforced network security, and ensured operational platform stability.',
      highlights: [
        'Infrastructure Automation with IaC: Automated multi-environment infrastructure provisioning across cloud and on-premise systems using Terraform and PowerShell.',
        'CI/CD Pipeline Maintenance & Support: Built and maintained continuous deployment pipelines using GitLab CI and Jenkins with automated testing, security scans, and build packaging.',
        'Containerisation & Microservice Delivery: Packaged applications using Docker, managed container registries, and configured multi-stage builds to optimize image sizes and runtime security.',
        'Centralised Observability & Monitoring: Deployed and configured the ELK Stack (Elasticsearch, Logstash, Kibana) for centralized logging, log aggregation, and real-time monitoring.',
        'Cloud Network Security & Access Controls: Designed secure network architectures (virtual networks, subnets, firewall rules, private connectivity) with IAM least privilege and encryption at rest and in transit.',
        'Operational Incident Resolution: Investigated live service issues, diagnosed network and platform bottlenecks, and authored operational runbooks for emergency recovery.',
        'Cross-Functional Collaboration: Worked closely with software engineers, DBAs, and operational stakeholders in agile sprints to streamline release schedules.'
      ],
      impacts: [
        '60% Acceleration in Server Deployment: Replaced manual configuration procedures with version-controlled Terraform modules and PowerShell scripts.',
        '99.9% Production Infrastructure Availability: Established proactive health monitoring and automated alerts via ELK.',
        '40% Decrease in Build Pipeline Failures: Optimized pipeline caching mechanisms and script modularity.',
        'Zero Data Compromise: Implemented automated snapshot lifecycle policies, strict firewall filtering, and encrypted backup procedures.'
      ],
      stack: ['Terraform', 'PowerShell', 'GitLab CI', 'Jenkins', 'Docker', 'ELK Stack', 'IAM & Firewalls']
    },
    {
      id: 'bsc-funaab',
      category: 'education',
      period: '2014 – 2019',
      role: 'BSc in Aquaculture & Fisheries Management',
      organisation: 'Federal University of Agriculture',
      location: 'Nigeria',
      overview: 'Undergraduate bachelor degree building analytical, quantitative, and systems-level problem-solving foundations.',
      highlights: [
        'Completed 5-year BSc programme with strong emphasis on data analysis, environmental systems management, and research methodology.'
      ],
      impacts: [],
      stack: ['Systems Analysis', 'Research', 'Data Modeling']
    }
  ],
  showcases: [
    {
      id: 'self-service-idp',
      category: 'platform',
      title: 'Self-Service Developer Enablement Platform',
      subtitle: 'CUDE LABS LTD • 100+ Engineers • 12+ Delivery Teams',
      metric: '60% Faster Provisioning (<30m)',
      summary: 'Designed reusable Terraform modules, scaffolding templates, and deployment APIs so multidisciplinary squads ship infrastructure independently with pre-flight linting, policy checks, and remote state locking.',
      architecture: [
        'Modular version-controlled Terraform registry with remote state locking',
        'Automated pre-flight linting & policy-as-code compliance gates (0 critical deficiencies)',
        'Self-service scaffolding empowering 12+ product delivery squads'
      ],
      tags: ['Terraform', 'Azure', 'Policy-as-Code', 'DevEx', 'DDaT']
    },
    {
      id: 'aks-helm-cicd',
      category: 'cicd',
      title: 'AKS Microservices & Multi-Stage CI/CD Mesh',
      subtitle: 'Azure DevOps • GitLab CI • Kubernetes (AKS)',
      metric: '99.95% Service Availability',
      summary: 'Engineered multi-stage YAML pipelines and production AKS workloads featuring Helm chart releases, granular RBAC, Ingress routing, Horizontal Pod Autoscaling (HPA), and health probes.',
      architecture: [
        'Multi-stage Azure DevOps YAML & GitLab CI pipelines with automated quality gates',
        'AKS clusters hardened with RBAC, Private Endpoints, and Azure Key Vault secrets',
        'Automated scaling (HPA) and liveness/readiness probes sustaining 99.95% uptime'
      ],
      tags: ['Kubernetes (AKS)', 'Helm', 'Azure DevOps', 'GitLab CI', 'RBAC']
    },
    {
      id: 'sli-slo-observability',
      category: 'observability',
      title: 'Full-Stack Observability & Zero-Trust Controls',
      subtitle: 'Azure Monitor • App Insights • ELK Stack',
      metric: '45% Faster MTTR',
      summary: 'Unified telemetry, proactive alerting, and SLI/SLO dashboards across Azure Monitor, Application Insights, Log Analytics, Prometheus/Grafana, and ELK Stack paired with least-privilege IAM.',
      architecture: [
        'Centralized log aggregation and actionable SLI/SLO dashboards',
        'Blameless post-mortems, Root Cause Analysis (RCA), and emergency runbooks',
        'Network segmentation, firewall filtering, and encryption at rest & in transit'
      ],
      tags: ['Azure Monitor', 'ELK Stack', 'Prometheus', 'Grafana', 'Key Vault']
    },
    {
      id: 'hybrid-docker-ci',
      category: 'cicd',
      title: 'Hybrid Cloud IaC & Multi-Stage Container Delivery',
      subtitle: 'Tuns Tuns Nig. Ltd • Terraform • Docker • Jenkins',
      metric: '40% Fewer Build Failures',
      summary: 'Replaced manual server configuration with version-controlled Terraform and PowerShell automation, paired with multi-stage Docker builds and cached GitLab CI / Jenkins pipelines.',
      architecture: [
        'Multi-stage Docker builds reducing image footprint and runtime attack surface',
        'Pipeline caching and modular scripts cutting build failures by 40%',
        'Automated snapshot lifecycles and encrypted backup protection (0 data compromise)'
      ],
      tags: ['Docker', 'Jenkins', 'PowerShell', 'Terraform', 'Network Security']
    }
  ]
};

module.exports = { cvData };
