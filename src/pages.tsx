import { useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowRight, MapPin, GraduationCap, Briefcase, Star,
    ExternalLink, Mail, Github, Linkedin,
    CheckCircle2, Calendar, Building2, Trophy,
} from 'lucide-react';
import { ThemeContext } from './App';
import {
    Section, SectionHeading, Card, Tag, SkillBadge, StatCard,
    CTAButton, Footer, HeroBlobs, ScrollIndicator, PageWrapper,
    SocialLink, categoryIconMap,
} from './components';
import {
    profile, stats, experiences, projects,
    skillGroups, awards, education,
} from './data';

// ════════════════════════════════════════════════════════════════════════════
// HOME PAGE
// ════════════════════════════════════════════════════════════════════════════
export function HomePage() {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';

    useEffect(() => { document.title = 'Mrigank Mourya — Senior Software Engineer'; }, []);

    return (
        <PageWrapper>
            {/* ── Hero ── */}
            <div className={`relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay ${dark ? 'bg-[#030712]' : 'bg-slate-50'}`}>
                <HeroBlobs />

                {/* Dot grid overlay */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-[0.03]"
                    style={{
                        backgroundImage: `radial-gradient(circle, ${dark ? '#ffffff' : '#000000'} 1px, transparent 1px)`,
                        backgroundSize: '32px 32px',
                    }}
                />

                <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24 pb-32">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono border mb-8 bg-indigo-500/10 border-indigo-500/25 text-indigo-400"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                        Available for exciting opportunities
                    </motion.div>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className={`font-display text-6xl sm:text-7xl md:text-8xl font-bold leading-[0.95] tracking-tight mb-6 ${dark ? 'text-white' : 'text-slate-900'}`}
                    >
                        <span className={dark ? 'gradient-text' : 'gradient-text-light'}>Mrigank</span>
                        <br />
                        <span>Mourya</span>
                    </motion.h1>

                    {/* Title */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.25 }}
                        className="flex flex-wrap items-center justify-center gap-2 mb-4"
                    >
                        {['Senior Software Engineer', 'AI Systems', 'Full Stack', 'Platform Engineering'].map((tag, i) => (
                            <span
                                key={tag}
                                className={`text-sm font-medium px-3 py-1 rounded-full border ${i === 0
                                    ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                                    : dark ? 'border-white/10 text-slate-400' : 'border-slate-300 text-slate-500'
                                    }`}
                            >
                                {tag}
                            </span>
                        ))}
                    </motion.div>

                    {/* Summary */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.35 }}
                        className={`text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}
                    >
                        {profile.tagline}
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.45 }}
                        className="flex flex-wrap items-center justify-center gap-3 mb-16"
                    >
                        <div className="relative">
                            <motion.div
                                className="absolute inset-0 rounded-xl bg-indigo-500/30 blur-xl"
                                animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
                                transition={{ duration: 2.5, repeat: Infinity }}
                            />
                            <CTAButton to="/projects" variant="primary" icon={<ArrowRight size={14} />}>
                                View My Work
                            </CTAButton>
                        </div>
                        <CTAButton to="/contact" variant="secondary">
                            Get in Touch
                        </CTAButton>
                        <CTAButton href={profile.github} variant="secondary" icon={<ExternalLink size={12} />}>
                            GitHub
                        </CTAButton>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.55 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto"
                    >
                        {stats.map((s, i) => (
                            <StatCard key={s.label} value={s.value} suffix={s.suffix} label={s.label} delay={0.6 + i * 0.08} />
                        ))}
                    </motion.div>
                </div>

                <ScrollIndicator />
            </div>

            {/* ── Featured Highlights ── */}
            <Section alt>
                <SectionHeading label="what i do" title="Engineering at Scale" description="From authentication platforms to AI agents — building systems that matter." />
                <div className="grid md:grid-cols-3 gap-5">
                    {[
                        { icon: '🔐', title: 'Platform Engineering', desc: 'Enterprise auth systems with SSO, MFA, federated identity. Scalable Django + PostgreSQL backends serving thousands.' },
                        { icon: '🤖', title: 'AI Systems & Agents', desc: 'RAG pipelines for document intelligence. AI agents for test generation, bug logging, and workflow automation.' },
                        { icon: '⚡', title: 'Performance & Scale', desc: '80% efficiency gains via caching strategy, query optimization, and thoughtful system architecture.' },
                    ].map((item, i) => (
                        <Card key={item.title} delay={i * 0.1} glow>
                            <div className="text-3xl mb-4">{item.icon}</div>
                            <h3 className={`font-display text-lg font-semibold mb-2 ${dark ? 'text-white' : 'text-slate-900'}`}>
                                {item.title}
                            </h3>
                            <p className={`text-sm leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{item.desc}</p>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* ── Quick Nav ── */}
            <Section>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {[
                        { label: 'Experience', to: '/experience', icon: '🏢' },
                        { label: 'Projects', to: '/projects', icon: '🛠' },
                        { label: 'Skills', to: '/skills', icon: '⚡' },
                        { label: 'Awards', to: '/awards', icon: '🏆' },
                        { label: 'About', to: '/about', icon: '👤' },
                        { label: 'Contact', to: '/contact', icon: '📬' },
                    ].map((item, i) => (
                        <motion.div
                            key={item.to}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.07 }}
                            whileHover={{ y: -4 }}
                        >
                            <Link
                                to={item.to}
                                className={`flex items-center gap-3 p-4 rounded-2xl border transition-all duration-200 group ${dark
                                    ? 'border-white/[0.07] bg-white/[0.02] hover:border-indigo-500/30 hover:bg-indigo-500/5'
                                    : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/50 shadow-sm'
                                    }`}
                            >
                                <span className="text-xl">{item.icon}</span>
                                <span className={`font-display font-medium text-sm ${dark ? 'text-slate-300 group-hover:text-white' : 'text-slate-700 group-hover:text-slate-900'}`}>
                                    {item.label}
                                </span>
                                <ArrowRight size={14} className={`ml-auto opacity-0 group-hover:opacity-100 transition-opacity ${dark ? 'text-indigo-400' : 'text-indigo-600'}`} />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </Section>

            <Footer />
        </PageWrapper>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// ABOUT PAGE
// ════════════════════════════════════════════════════════════════════════════
export function AboutPage() {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';

    useEffect(() => { document.title = 'About — Mrigank Mourya'; }, []);

    return (
        <PageWrapper>
            <Section className="pt-32" grow>
                <SectionHeading label="about me" title="The Engineer Behind the Code" />
                <div className="grid md:grid-cols-5 gap-10 items-start">
                    {/* Avatar column */}
                    <div className="md:col-span-2 flex flex-col items-center gap-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            {/* Glow ring */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                                className="absolute inset-[-3px] rounded-full"
                                style={{
                                    background: 'conic-gradient(from 0deg, #6366f1, #a855f7, #06b6d4, #6366f1)',
                                    padding: '3px',
                                }}
                            />
                            {/* Avatar */}
                            <div className={`relative w-48 h-48 rounded-full flex items-center justify-center z-10 ${dark ? 'bg-[#0a0f1e]' : 'bg-slate-100'}`}>
                                <div className="w-44 h-44 rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 flex items-center justify-center shadow-2xl">
                                    <span className="font-display text-6xl font-bold text-white">M</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Location & quick facts */}
                        <div className="flex flex-col items-center gap-2 text-center">
                            <div className={`flex items-center gap-1.5 text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                                <MapPin size={14} className="text-indigo-400" />
                                {profile.location}
                            </div>
                            <div className={`flex items-center gap-1.5 text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                                <Briefcase size={14} className="text-violet-400" />
                                Senior SWE @ nference
                            </div>
                        </div>

                        {/* Social links */}
                        <div className="flex items-center gap-2">
                            <SocialLink href={profile.github} icon={<Github size={18} />} />
                            <SocialLink href={profile.linkedin} icon={<Linkedin size={18} />} />
                            <SocialLink href={`mailto:${profile.email}`} icon={<Mail size={18} />} />
                        </div>
                    </div>

                    {/* Bio column */}
                    <div className="md:col-span-3 space-y-6">
                        {[
                            {
                                text: `I'm a Senior Software Engineer at nference, where I work at the intersection of enterprise software engineering and AI systems. Over 4 years, I've gone from shipping backend features to leading architectural decisions on authentication platforms used by real enterprise customers.`,
                            },
                            {
                                text: `My work spans the full stack — from optimizing PostgreSQL queries and designing Redis caching strategies to building React dashboards and RAG pipelines for biomedical document intelligence. I believe good engineering is about making thoughtful trade-offs, not just writing code.`,
                            },
                            {
                                text: `I'm particularly energized by problems at the intersection of AI and infrastructure — how do you make an AI agent reliable enough to ship? How do you build auth systems that are secure, scalable, and still a pleasure to use? Those questions keep me up at night (in a good way).`,
                            },
                        ].map((para, i) => (
                            <motion.p
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.12, duration: 0.5 }}
                                className={`text-base leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-700'}`}
                            >
                                {para.text}
                            </motion.p>
                        ))}

                        {/* Education card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className={`flex items-start gap-4 p-5 rounded-2xl border mt-2 ${dark ? 'bg-white/[0.03] border-white/[0.08]' : 'bg-slate-50 border-slate-200'
                                }`}
                        >
                            <div className="w-10 h-10 rounded-xl bg-indigo-500/15 flex items-center justify-center shrink-0 mt-0.5">
                                <GraduationCap size={18} className="text-indigo-400" />
                            </div>
                            <div>
                                <div className={`font-display font-semibold text-sm mb-0.5 ${dark ? 'text-white' : 'text-slate-900'}`}>
                                    {education.degree} in {education.field}
                                </div>
                                <div className={`text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                                    {education.institution}
                                </div>
                                <div className="flex items-center gap-3 mt-1.5">
                                    <span className={`text-xs font-mono ${dark ? 'text-slate-500' : 'text-slate-400'}`}>{education.period}</span>
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium border border-indigo-500/20">
                                        <Star size={9} /> CGPA {education.cgpa}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </Section>
            <Footer />
        </PageWrapper>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// EXPERIENCE PAGE
// ════════════════════════════════════════════════════════════════════════════
export function ExperiencePage() {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';

    useEffect(() => { document.title = 'Experience — Mrigank Mourya'; }, []);

    return (
        <PageWrapper>
            <Section className="pt-32" grow>
                <SectionHeading
                    label="career"
                    title="Work Experience"
                    description="4+ years building enterprise software at nference — from intern to senior engineer."
                />


                <div className="relative max-w-3xl mx-auto">
                    {/* Timeline vertical line */}
                    <div className={`absolute left-8 top-4 bottom-4 w-px ${dark ? 'bg-gradient-to-b from-indigo-500/60 via-violet-500/40 to-cyan-500/20' : 'bg-gradient-to-b from-indigo-400/50 via-violet-400/30 to-cyan-400/20'}`} />

                    <div className="space-y-10">
                        {experiences.map((exp, idx) => (
                            <motion.div
                                key={exp.id}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                                className="relative flex gap-8"
                            >
                                {/* Timeline dot */}
                                <div className="shrink-0 relative z-10">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.15 + 0.3, type: 'spring', stiffness: 300 }}
                                        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20"
                                    >
                                        <Building2 size={22} className="text-white" />
                                    </motion.div>
                                </div>

                                {/* Content */}
                                <div className={`flex-1 pb-2 rounded-2xl p-6 ${dark ? 'glass-dark' : 'glass-light'}`}>
                                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                                        <div>
                                            <h3 className={`font-display text-xl font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>
                                                {exp.role}
                                            </h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className={`text-sm font-medium ${dark ? 'text-indigo-400' : 'text-indigo-600'}`}>
                                                    {exp.company}
                                                </span>
                                                <span className={`text-xs px-2 py-0.5 rounded-full border ${dark ? 'border-white/10 text-slate-400' : 'border-slate-200 text-slate-500'
                                                    }`}>
                                                    {exp.type}
                                                </span>
                                            </div>
                                        </div>
                                        <div className={`flex items-center gap-1.5 text-xs font-mono ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
                                            <Calendar size={12} />
                                            {exp.period}
                                        </div>
                                    </div>

                                    {/* Highlights */}
                                    <ul className="space-y-2.5 mb-4">
                                        {exp.highlights.map((h, hi) => (
                                            <motion.li
                                                key={hi}
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: idx * 0.15 + hi * 0.06 + 0.3 }}
                                                className={`flex items-start gap-2.5 text-sm leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-700'}`}
                                            >
                                                <CheckCircle2 size={14} className="shrink-0 mt-0.5 text-indigo-400" />
                                                {h}
                                            </motion.li>
                                        ))}
                                    </ul>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-1.5">
                                        {exp.tags.map((tag) => (
                                            <Tag key={tag} label={tag} color="indigo" />
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Section>
            <Footer />
        </PageWrapper>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// PROJECTS PAGE
// ════════════════════════════════════════════════════════════════════════════
export function ProjectsPage() {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';

    useEffect(() => { document.title = 'Projects — Mrigank Mourya'; }, []);

    const featured = projects.filter((p) => p.featured);
    const rest = projects.filter((p) => !p.featured);

    return (
        <PageWrapper>
            <Section className="pt-32" grow>
                <SectionHeading
                    label="work"
                    title="Projects"
                    description="Systems built at scale — authentication platforms, AI agents, RAG pipelines, and more."
                />

                {/* Featured */}
                <div className="mb-8">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className={`text-xs font-mono tracking-widest mb-4 ${dark ? 'text-slate-500' : 'text-slate-400'}`}
                    >
                        — FEATURED
                    </motion.p>
                    <div className="grid md:grid-cols-3 gap-5">
                        {featured.map((p, i) => (
                            <motion.div
                                key={p.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                whileHover={{ y: -8 }}
                                className={`group relative rounded-2xl p-6 border transition-all duration-300 overflow-hidden ${dark
                                    ? 'bg-gradient-to-b from-white/[0.05] to-transparent border-white/[0.08] hover:border-indigo-500/40 hover:shadow-[0_0_50px_rgba(99,102,241,0.2)]'
                                    : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-[0_8px_40px_rgba(99,102,241,0.15)] shadow-sm'
                                    }`}
                            >
                                {/* Category badge */}
                                <div className="flex items-center justify-between mb-4">
                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-medium ${dark ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                                        }`}>
                                        {categoryIconMap[p.category] || null}
                                        {p.category}
                                    </span>
                                    <Star size={14} className="text-amber-400 fill-amber-400" />
                                </div>

                                <h3 className={`font-display text-lg font-semibold mb-2 ${dark ? 'text-white' : 'text-slate-900'}`}>
                                    {p.title}
                                </h3>
                                <p className={`text-sm leading-relaxed mb-4 ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                                    {p.description}
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {p.tags.map((tag) => (
                                        <Tag key={tag} label={tag} color="indigo" />
                                    ))}
                                </div>

                                {/* Hover glow effect */}
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Rest */}
                <div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className={`text-xs font-mono tracking-widest mb-4 ${dark ? 'text-slate-500' : 'text-slate-400'}`}
                    >
                        — MORE PROJECTS
                    </motion.p>
                    <div className="grid md:grid-cols-3 gap-4">
                        {rest.map((p, i) => (
                            <motion.div
                                key={p.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08, duration: 0.4 }}
                                whileHover={{ y: -4 }}
                                className={`rounded-2xl p-5 border transition-all duration-200 ${dark
                                    ? 'border-white/[0.07] bg-white/[0.02] hover:border-white/[0.15] hover:bg-white/[0.04]'
                                    : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/30 shadow-sm'
                                    }`}
                            >
                                <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg text-xs font-mono font-medium mb-3 ${dark ? 'bg-white/5 text-slate-400' : 'bg-slate-100 text-slate-500'
                                    }`}>
                                    {categoryIconMap[p.category] || null}
                                    {p.category}
                                </div>
                                <h3 className={`font-display font-semibold mb-1.5 ${dark ? 'text-white' : 'text-slate-900'}`}>
                                    {p.title}
                                </h3>
                                <p className={`text-xs leading-relaxed mb-3 ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                                    {p.description}
                                </p>
                                <div className="flex flex-wrap gap-1">
                                    {p.tags.slice(0, 3).map((tag) => (
                                        <Tag key={tag} label={tag} color="violet" />
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Section>
            <Footer />
        </PageWrapper>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// SKILLS PAGE
// ════════════════════════════════════════════════════════════════════════════
export function SkillsPage() {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';

    useEffect(() => { document.title = 'Skills — Mrigank Mourya'; }, []);

    return (
        <PageWrapper>
            <Section className="pt-32" grow>
                <SectionHeading
                    label="toolkit"
                    title="Skills & Technologies"
                    description="Languages, frameworks, and platforms I work with every day."
                />

                <div className="space-y-8">
                    {skillGroups.map((group, gi) => (
                        <motion.div
                            key={group.category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ delay: gi * 0.1, duration: 0.5 }}
                            className={`rounded-2xl p-6 border ${dark ? 'border-white/[0.07] bg-white/[0.02]' : 'border-slate-200 bg-white shadow-sm'}`}
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <div className={`w-2 h-2 rounded-full ${group.color === 'indigo' ? 'bg-indigo-500' :
                                    group.color === 'violet' ? 'bg-violet-500' :
                                        group.color === 'cyan' ? 'bg-cyan-500' :
                                            group.color === 'purple' ? 'bg-purple-500' :
                                                'bg-sky-500'
                                    }`} />
                                <h3 className={`font-display font-semibold text-sm tracking-wide uppercase ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                                    {group.category}
                                </h3>
                            </div>
                            <div className="flex flex-wrap gap-2.5">
                                {group.skills.map((skill, si) => (
                                    <SkillBadge
                                        key={skill}
                                        skill={skill}
                                        color={group.color}
                                        index={gi * 5 + si}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Proficiency note */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className={`mt-12 text-center text-sm ${dark ? 'text-slate-600' : 'text-slate-400'}`}
                >
                    <span className="font-mono">// Skills are tools, not trophies. The right one for the job wins.</span>
                </motion.div>
            </Section>
            <Footer />
        </PageWrapper>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// AWARDS PAGE
// ════════════════════════════════════════════════════════════════════════════
export function AwardsPage() {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';

    useEffect(() => { document.title = 'Awards — Mrigank Mourya'; }, []);

    return (
        <PageWrapper>
            <Section className="pt-32" grow>
                <SectionHeading
                    label="recognition"
                    title="Awards & Recognition"
                    description="Acknowledged for technical excellence, innovation, and team impact."
                />

                <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    {awards.map((award, i) => (
                        <motion.div
                            key={award.id}
                            initial={{ opacity: 0, y: 40, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className={`relative rounded-3xl p-8 border text-center overflow-hidden group cursor-default transition-all duration-300 ${dark
                                ? 'border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-transparent hover:border-indigo-500/40 hover:shadow-[0_0_60px_rgba(99,102,241,0.2)]'
                                : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-[0_8px_50px_rgba(99,102,241,0.2)] shadow-sm'
                                }`}
                        >
                            {/* Glow bg on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-violet-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl" />

                            {/* Icon */}
                            <motion.div
                                className="text-5xl mb-4 block"
                                whileHover={{ scale: 1.15, rotate: [-5, 5, 0] }}
                                transition={{ duration: 0.4 }}
                            >
                                {award.icon}
                            </motion.div>

                            {/* Year badge */}
                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono mb-3 ${dark ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                                }`}>
                                <Trophy size={9} />
                                {award.year}
                            </span>

                            <h3 className={`font-display text-xl font-bold mb-3 ${dark ? 'text-white' : 'text-slate-900'}`}>
                                {award.title}
                            </h3>
                            <p className={`text-sm leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                                {award.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* nference branding */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className={`mt-16 text-center`}
                >
                    <p className={`text-sm ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
                        All awards from{' '}
                        <span className={`font-semibold ${dark ? 'text-slate-300' : 'text-slate-700'}`}>nference</span>
                        {' '}— recognizing engineering excellence and team impact.
                    </p>
                </motion.div>
            </Section>
            <Footer />
        </PageWrapper>
    );
}

// ════════════════════════════════════════════════════════════════════════════
// CONTACT PAGE
// ════════════════════════════════════════════════════════════════════════════
export function ContactPage() {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';

    useEffect(() => { document.title = 'Contact — Mrigank Mourya'; }, []);

    return (
        <PageWrapper>
            <Section className="pt-32 pb-32" grow>
                {/* Background blobs */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="hero-bg-blob w-[400px] h-[400px] bg-indigo-600 top-[10%] left-[10%]" style={{ animationDelay: '0s' }} />
                    <div className="hero-bg-blob w-[300px] h-[300px] bg-violet-600 bottom-[10%] right-[10%]" style={{ animationDelay: '-4s' }} />
                </div>

                <div className="relative z-10 max-w-2xl mx-auto text-center">
                    <SectionHeading
                        label="get in touch"
                        title="Let's Build Something Great"
                        description="Open to interesting engineering challenges, AI systems roles, and founding engineer opportunities."
                    />

                    {/* Email CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-8"
                    >
                        <div className="relative inline-block">
                            <motion.div
                                className="absolute inset-0 rounded-2xl bg-indigo-500/20 blur-2xl"
                                animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            />
                            <a
                                href={`mailto:${profile.email}`}
                                className={`relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-display font-semibold text-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${dark
                                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-2xl shadow-indigo-500/30'
                                    : 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-500/25'
                                    }`}
                            >
                                <Mail size={20} />
                                {profile.email}
                            </a>
                        </div>
                    </motion.div>

                    {/* Divider */}
                    <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className={`w-24 h-px mx-auto mb-8 ${dark ? 'bg-white/10' : 'bg-slate-300'}`}
                    />

                    {/* Social links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-center gap-4 mb-12"
                    >
                        {[
                            { href: profile.github, icon: <Github size={20} />, label: 'GitHub' },
                            { href: profile.linkedin, icon: <Linkedin size={20} />, label: 'LinkedIn' },
                        ].map((s) => (
                            <motion.a
                                key={s.label}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                className={`flex items-center gap-2.5 px-5 py-3 rounded-xl border text-sm font-medium transition-all duration-200 ${dark
                                    ? 'border-white/10 text-slate-300 hover:text-white hover:border-indigo-500/40 hover:bg-indigo-500/10'
                                    : 'border-slate-300 text-slate-700 hover:text-slate-900 hover:border-indigo-400 hover:bg-indigo-50'
                                    }`}
                            >
                                {s.icon}
                                {s.label}
                            </motion.a>
                        ))}
                    </motion.div>

                    {/* Info cards */}
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { icon: '📍', label: 'Location', value: profile.location },
                            { icon: '⚡', label: 'Status', value: 'Open to opportunities' },
                        ].map((item, i) => (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                className={`p-4 rounded-2xl border text-sm ${dark ? 'border-white/[0.07] bg-white/[0.02]' : 'border-slate-200 bg-white shadow-sm'
                                    }`}
                            >
                                <div className="text-xl mb-1">{item.icon}</div>
                                <div className={`text-xs mb-0.5 ${dark ? 'text-slate-500' : 'text-slate-400'}`}>{item.label}</div>
                                <div className={`font-medium ${dark ? 'text-slate-300' : 'text-slate-700'}`}>{item.value}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Section>
            <Footer />
        </PageWrapper>
    );
}



