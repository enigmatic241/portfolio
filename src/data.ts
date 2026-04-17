// ── TypeScript Interfaces ────────────────────────────────────────────────────

export interface Experience {
    id: string;
    role: string;
    company: string;
    period: string;
    type: string;
    highlights: string[];
    tags: string[];
}

export interface Project {
    id: string;
    title: string;
    description: string;
    tags: string[];
    featured?: boolean;
    category: string;
}

export interface SkillGroup {
    category: string;
    color: string;
    skills: string[];
}

export interface Award {
    id: string;
    title: string;
    year: string;
    description: string;
    icon: string;
}

export interface Education {
    degree: string;
    field: string;
    institution: string;
    cgpa: string;
    period: string;
}

export interface Stat {
    label: string;
    value: string;
    suffix?: string;
}

// ── Portfolio Data ────────────────────────────────────────────────────────────

export const profile = {
    name: 'Mrigank Mourya',
    title: 'Senior Software Engineer',
    subtitle: 'AI Systems · Full Stack · Platform Engineering',
    tagline: 'Building scalable systems at the intersection of AI and engineering.',
    summary:
        'Senior Software Engineer at nference with expertise in scalable backend systems, enterprise authentication, AI agents, RAG pipelines, full-stack platforms, and data-intensive applications. Passionate about crafting systems that are as elegant as they are powerful.',
    email: 'mrigank.mourya@gmail.com',
    linkedin: 'https://linkedin.com/in/mrigank-mourya',
    github: 'https://github.com/mrigank-mourya',
    location: 'Bengaluru, India',
};

export const stats: Stat[] = [
    { label: 'Years of Experience', value: '4', suffix: '+' },
    { label: 'Systems Built', value: '15', suffix: '+' },
    { label: 'Awards Won', value: '3' },
    { label: 'Efficiency Gained', value: '80', suffix: '%' },
];

export const experiences: Experience[] = [
    {
        id: 'swe-senior',
        role: 'Senior Software Engineer',
        company: 'nference',
        period: 'Jan 2025 – Present',
        type: 'Full-time',
        highlights: [
            'Leading enterprise authentication platform with SSO, MFA, and federated identity management across multiple tenants',
            'Architected scalable Django + PostgreSQL + Redis backend systems serving thousands of enterprise users',
            'Designing and shipping AI agents for automated test generation, intelligent bug logging, Swagger auditing, and performance workflows',
            'Building RAG pipelines for document intelligence enabling semantic search over biomedical corpora',
            'Developing access control dashboards and full-stack enterprise applications',
        ],
        tags: ['Django', 'PostgreSQL', 'Redis', 'AI Agents', 'RAG', 'SSO', 'MFA', 'React'],
    },
    {
        id: 'swe-intern',
        role: 'Software Engineer / Intern',
        company: 'nference',
        period: 'Jan 2022 – Dec 2024',
        type: 'Full-time → Intern',
        highlights: [
            'Improved system efficiency by 80% via strategic caching and PostgreSQL query optimization',
            'Built onboarding workflows and middleware integrations reducing setup friction significantly',
            'Contributed to biomedical knowledge graph systems processing large-scale clinical data',
            'Developed middleware integrations and API layers connecting disparate enterprise services',
            'Shipped multiple full-stack features across the platform with React + Django stack',
        ],
        tags: ['Python', 'Django', 'PostgreSQL', 'React', 'Redis', 'Knowledge Graphs', 'Middleware'],
    },
];

export const projects: Project[] = [
    {
        id: 'auth-platform',
        title: 'Enterprise Auth Platform',
        description:
            'A multi-tenant authentication system with SSO, MFA, federated identity, and fine-grained access control — serving thousands of enterprise users across regulated industries.',
        tags: ['Django', 'PostgreSQL', 'Redis', 'SSO', 'SAML', 'OAuth2'],
        featured: true,
        category: 'Platform',
    },
    {
        id: 'ai-agents',
        title: 'AI Agent Suite',
        description:
            'A collection of intelligent agents: automated test generation from code diffs, smart bug logging with context enrichment, Swagger spec auditing, and performance regression detection.',
        tags: ['Python', 'LLMs', 'FastAPI', 'AI Agents', 'RAG'],
        featured: true,
        category: 'AI/ML',
    },
    {
        id: 'rag-pipeline',
        title: 'Document Intelligence RAG',
        description:
            'End-to-end RAG pipeline for biomedical document intelligence — ingestion, chunking, embedding, retrieval, and generation with citation tracking over large clinical corpora.',
        tags: ['Python', 'RAG', 'Embeddings', 'Vector DB', 'LLMs'],
        featured: true,
        category: 'AI/ML',
    },
    {
        id: 'knowledge-graph',
        title: 'Biomedical Knowledge Graph',
        description:
            'Contributed to large-scale knowledge graph infrastructure for clinical data, enabling complex relationship traversal and semantic querying across biomedical entities.',
        tags: ['Python', 'Graph DB', 'PostgreSQL', 'Data Engineering'],
        category: 'Data',
    },
    {
        id: 'query-optimizer',
        title: 'Backend Performance Overhaul',
        description:
            'Deep optimization of Django ORM queries, Redis caching strategy, and database indexing — achieving 80% improvement in API response times across critical endpoints.',
        tags: ['Django', 'PostgreSQL', 'Redis', 'Performance', 'Profiling'],
        category: 'Platform',
    },
    {
        id: 'access-dashboard',
        title: 'Access Control Dashboard',
        description:
            'Full-stack enterprise dashboard for managing roles, permissions, and audit trails across tenant boundaries — with real-time policy evaluation and compliance reporting.',
        tags: ['React', 'TypeScript', 'Django', 'RBAC', 'Analytics'],
        category: 'Full Stack',
    },
];

export const skillGroups: SkillGroup[] = [
    {
        category: 'Languages',
        color: 'indigo',
        skills: ['Python', 'C++', 'JavaScript', 'TypeScript', 'Golang'],
    },
    {
        category: 'Frameworks',
        color: 'violet',
        skills: ['Django', 'Flask', 'FastAPI', 'React', 'Next.js'],
    },
    {
        category: 'Infrastructure',
        color: 'cyan',
        skills: ['PostgreSQL', 'Redis', 'MongoDB', 'Docker', 'Linux'],
    },
    {
        category: 'AI / ML',
        color: 'purple',
        skills: ['RAG Pipelines', 'AI Agents', 'LLMs', 'Embeddings', 'Vector DBs'],
    },
    {
        category: 'Platform',
        color: 'sky',
        skills: ['SSO / SAML', 'OAuth2 / OIDC', 'MFA', 'RBAC', 'Query Optimization'],
    },
];

export const awards: Award[] = [
    {
        id: 'ngenious-2026',
        title: 'nGenious Award',
        year: '2026',
        description: 'Recognized for exceptional innovation and technical impact in building AI-powered systems at nference.',
        icon: '🏆',
    },
    {
        id: 'supersquad-2024',
        title: 'Super Squad',
        year: '2024',
        description: 'Awarded for outstanding team collaboration and delivery on mission-critical platform engineering projects.',
        icon: '⚡',
    },
    {
        id: 'acerace-2023',
        title: 'Ace in The Race',
        year: '2023',
        description: 'Recognized for rapid execution, technical excellence, and consistently exceeding expectations across deliverables.',
        icon: '🚀',
    },
];

export const education: Education = {
    degree: 'B.Tech',
    field: 'Information Technology',
    institution: 'IIIT Lucknow',
    cgpa: '8.53',
    period: '2018 – 2022',
};

export const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Experience', path: '/experience' },
    { label: 'Projects', path: '/projects' },
    { label: 'Skills', path: '/skills' },
    { label: 'Awards', path: '/awards' },
    { label: 'Contact', path: '/contact' },
];



