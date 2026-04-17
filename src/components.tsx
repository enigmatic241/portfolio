import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import {
    Sun, Moon, Menu, X, Github, Linkedin, Mail,
    ChevronDown, Sparkles, Code2, Layers, Cpu,
} from 'lucide-react';
import { ThemeContext } from './App';
import { navLinks, profile } from './data';

// ── Scroll Progress Bar ──────────────────────────────────────────────────────
export function ScrollProgressBar() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
    return (
        <motion.div
            className="fixed top-0 left-0 right-0 z-[100] h-[2px] origin-left"
            style={{
                scaleX,
                background: 'linear-gradient(90deg, #6366f1, #a855f7, #06b6d4)',
            }}
        />
    );
}

// ── Navbar ───────────────────────────────────────────────────────────────────
export function Navbar() {
    const { theme } = useContext(ThemeContext);
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const dark = theme === 'dark';

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => { setMenuOpen(false); }, [location]);

    return (
        <>
            <motion.nav
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                        ? dark
                            ? 'bg-[#030712]/80 backdrop-blur-2xl border-b border-white/[0.06] shadow-2xl'
                            : 'bg-white/80 backdrop-blur-2xl border-b border-black/[0.06] shadow-lg'
                        : 'bg-transparent'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="group flex items-center gap-2">
                        <motion.div
                            whileHover={{ rotate: 180, scale: 1.1 }}
                            transition={{ duration: 0.4, ease: 'easeOut' }}
                            className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center"
                        >
                            <span className="text-white text-sm font-bold font-display">M</span>
                        </motion.div>
                        <span className={`font-display font-semibold text-sm tracking-wide ${dark ? 'text-white' : 'text-slate-900'}`}>
                            Mrigank<span className="text-indigo-500">.</span>
                        </span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-6">
                        {navLinks.map((link) => {
                            const active = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`relative group py-1.5 text-sm font-medium transition-colors duration-200 ${active
                                            ? 'text-indigo-400'
                                            : dark
                                                ? 'text-slate-400 hover:text-white'
                                                : 'text-slate-600 hover:text-slate-900'
                                        }`}
                                >
                                    {link.label}
                                    {/* Underline — always full-width if active, expands L→R on hover if not */}
                                    <span
                                        className={`absolute left-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400 transition-all duration-300 ease-out ${active
                                                ? 'w-full opacity-100'
                                                : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                                            }`}
                                    />
                                </Link>
                            );
                        })}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <button
                            className={`md:hidden p-2 rounded-lg transition-colors ${dark ? 'text-slate-300 hover:bg-white/10' : 'text-slate-700 hover:bg-black/10'
                                }`}
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            {menuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className={`fixed top-16 left-0 right-0 z-40 ${dark
                                ? 'bg-[#0a0f1e]/95 backdrop-blur-2xl border-b border-white/[0.06]'
                                : 'bg-white/95 backdrop-blur-2xl border-b border-black/[0.06]'
                            } p-4 md:hidden`}
                    >
                        {navLinks.map((link, i) => (
                            <motion.div
                                key={link.path}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <Link
                                    to={link.path}
                                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${location.pathname === link.path
                                            ? 'text-indigo-400 bg-indigo-500/10'
                                            : dark
                                                ? 'text-slate-300 hover:text-white hover:bg-white/5'
                                                : 'text-slate-600 hover:text-slate-900 hover:bg-black/5'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

// ── Theme Toggle ─────────────────────────────────────────────────────────────
export function ThemeToggle() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const dark = theme === 'dark';
    return (
        <motion.button
            onClick={toggleTheme}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative w-14 h-7 rounded-full transition-colors duration-300 flex items-center px-1 ${dark ? 'bg-indigo-500/20 border border-indigo-500/30' : 'bg-amber-100 border border-amber-300'
                }`}
            aria-label="Toggle theme"
        >
            <motion.div
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                className={`w-5 h-5 rounded-full flex items-center justify-center ${dark ? 'bg-indigo-500 translate-x-7' : 'bg-amber-400 translate-x-0'
                    }`}
            >
                {dark
                    ? <Moon size={11} className="text-white" />
                    : <Sun size={11} className="text-white" />
                }
            </motion.div>
        </motion.button>
    );
}

// ── Section Wrapper ──────────────────────────────────────────────────────────
interface SectionProps {
    id?: string;
    className?: string;
    children: React.ReactNode;
    alt?: boolean;
    grow?: boolean;
}

export function Section({ id, className = '', children, alt = false, grow = false }: SectionProps) {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';
    return (
        <section
            id={id}
            style={grow ? { flex: '1 1 auto' } : undefined}
            className={`relative py-24 px-6 ${alt
                    ? dark ? 'bg-[#0a0f1e]' : 'bg-slate-50/80'
                    : dark ? 'bg-[#030712]' : 'bg-white'
                } ${className}`}
        >
            <div className="max-w-6xl mx-auto">{children}</div>
        </section>
    );
}

// ── Section Heading ──────────────────────────────────────────────────────────
interface HeadingProps {
    label: string;
    title: string;
    description?: string;
}

export function SectionHeading({ label, title, description }: HeadingProps) {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
        >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 mb-4">
                <Sparkles size={10} />
                {label}
            </span>
            <h2 className={`font-display text-4xl md:text-5xl font-bold mb-4 ${dark ? 'text-white' : 'text-slate-900'}`}>
                {title}
            </h2>
            {description && (
                <p className={`text-lg max-w-2xl mx-auto ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {description}
                </p>
            )}
        </motion.div>
    );
}

// ── Animated Card ────────────────────────────────────────────────────────────
interface CardProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    hover?: boolean;
    glow?: boolean;
}

export function Card({ children, className = '', delay = 0, hover = true, glow = false }: CardProps) {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
            whileHover={hover ? { y: -6, transition: { duration: 0.2 } } : {}}
            className={`rounded-2xl p-6 transition-all duration-300 ${dark
                    ? `glass-dark ${glow ? 'hover:shadow-[0_0_40px_rgba(99,102,241,0.25)]' : 'hover:border-white/[0.15]'}`
                    : `glass-light ${glow ? 'hover:shadow-[0_8px_40px_rgba(99,102,241,0.18)]' : 'hover:shadow-xl'}`
                } ${className}`}
        >
            {children}
        </motion.div>
    );
}

// ── Tag Badge ────────────────────────────────────────────────────────────────
interface TagProps {
    label: string;
    color?: 'indigo' | 'cyan' | 'violet' | 'sky' | 'purple';
}

const tagColorMap = {
    indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    violet: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    sky: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
};

const tagColorMapLight = {
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    cyan: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    violet: 'bg-violet-50 text-violet-700 border-violet-200',
    sky: 'bg-sky-50 text-sky-700 border-sky-200',
    purple: 'bg-purple-50 text-purple-700 border-purple-200',
};

export function Tag({ label, color = 'indigo' }: TagProps) {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';
    return (
        <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-medium border ${dark ? tagColorMap[color] : tagColorMapLight[color]
            }`}>
            {label}
        </span>
    );
}

// ── Skill Badge ──────────────────────────────────────────────────────────────
interface SkillBadgeProps {
    skill: string;
    color: string;
    index: number;
}

const skillColorDark: Record<string, string> = {
    indigo: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20 hover:bg-indigo-500/20',
    violet: 'bg-violet-500/10 text-violet-300 border-violet-500/20 hover:bg-violet-500/20',
    cyan: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20 hover:bg-cyan-500/20',
    purple: 'bg-purple-500/10 text-purple-300 border-purple-500/20 hover:bg-purple-500/20',
    sky: 'bg-sky-500/10 text-sky-300 border-sky-500/20 hover:bg-sky-500/20',
};

const skillColorLight: Record<string, string> = {
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100',
    violet: 'bg-violet-50 text-violet-700 border-violet-200 hover:bg-violet-100',
    cyan: 'bg-cyan-50 text-cyan-700 border-cyan-200 hover:bg-cyan-100',
    purple: 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100',
    sky: 'bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100',
};

export function SkillBadge({ skill, color, index }: SkillBadgeProps) {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';
    return (
        <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            whileHover={{ scale: 1.08, y: -2 }}
            animate={{
                y: [0, -4, 0],
                transition: { duration: 3 + index * 0.3, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 },
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border cursor-default transition-colors duration-200 ${dark ? skillColorDark[color] || skillColorDark.indigo : skillColorLight[color] || skillColorLight.indigo
                }`}
        >
            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
            {skill}
        </motion.span>
    );
}

// ── Stat Counter ─────────────────────────────────────────────────────────────
interface StatCardProps {
    value: string;
    suffix?: string;
    label: string;
    delay?: number;
}

export function StatCard({ value, suffix = '', label, delay = 0 }: StatCardProps) {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            className={`text-center px-6 py-4 rounded-2xl ${dark ? 'bg-white/[0.03] border border-white/[0.06]' : 'bg-white border border-slate-200 shadow-sm'
                }`}
        >
            <div className="font-display text-4xl font-bold gradient-text">
                {value}{suffix}
            </div>
            <div className={`text-sm mt-1 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{label}</div>
        </motion.div>
    );
}

// ── Footer ───────────────────────────────────────────────────────────────────
export function Footer() {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';
    return (
        <footer
            style={{ marginTop: 'auto' }}
            className={`py-10 px-6 border-t ${dark ? 'border-white/[0.06] bg-[#030712]' : 'border-slate-200 bg-white'}`}
        >
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
                        <span className="text-white text-xs font-bold font-display">M</span>
                    </div>
                    <span className={`font-display text-sm font-semibold ${dark ? 'text-white' : 'text-slate-900'}`}>
                        Mrigank Mourya
                    </span>
                </div>
                <p className={`text-xs ${dark ? 'text-slate-600' : 'text-slate-400'}`}>
                    © {new Date().getFullYear()} · Built with React + Framer Motion
                </p>
                <div className="flex items-center gap-3">
                    <SocialLink href={profile.github} icon={<Github size={16} />} />
                    <SocialLink href={profile.linkedin} icon={<Linkedin size={16} />} />
                    <SocialLink href={`mailto:${profile.email}`} icon={<Mail size={16} />} />
                </div>
            </div>
        </footer>
    );
}

// ── Social Link ──────────────────────────────────────────────────────────────
export function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';
    return (
        <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`p-2 rounded-xl transition-colors duration-200 ${dark
                    ? 'text-slate-400 hover:text-white hover:bg-white/10'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`}
        >
            {icon}
        </motion.a>
    );
}

// ── CTA Button ───────────────────────────────────────────────────────────────
interface CTAButtonProps {
    children: React.ReactNode;
    href?: string;
    to?: string;
    variant?: 'primary' | 'secondary';
    icon?: React.ReactNode;
}

export function CTAButton({ children, href, to, variant = 'primary', icon }: CTAButtonProps) {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';

    const baseClass = `relative inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-200 overflow-hidden group`;

    const primaryClass = `bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98]`;

    const secondaryClass = dark
        ? `border border-white/15 text-slate-300 hover:text-white hover:border-indigo-500/50 hover:bg-indigo-500/10`
        : `border border-slate-300 text-slate-700 hover:text-slate-900 hover:border-indigo-400 hover:bg-indigo-50`;

    const content = (
        <>
            {variant === 'primary' && (
                <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-violet-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    aria-hidden
                />
            )}
            <span className="relative z-10 flex items-center gap-2">
                {children}
                {icon && <span className="transition-transform group-hover:translate-x-0.5">{icon}</span>}
            </span>
        </>
    );

    if (href) {
        return (
            <motion.a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className={`${baseClass} ${variant === 'primary' ? primaryClass : secondaryClass}`}
            >
                {content}
            </motion.a>
        );
    }

    if (to) {
        return (
            <motion.div whileTap={{ scale: 0.97 }} className="inline-flex">
                <Link to={to} className={`${baseClass} ${variant === 'primary' ? primaryClass : secondaryClass}`}>
                    {content}
                </Link>
            </motion.div>
        );
    }

    return (
        <motion.button
            whileTap={{ scale: 0.97 }}
            className={`${baseClass} ${variant === 'primary' ? primaryClass : secondaryClass}`}
        >
            {content}
        </motion.button>
    );
}

// ── Page Hero Blobs ──────────────────────────────────────────────────────────
export function HeroBlobs() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
                className="hero-bg-blob w-[600px] h-[600px] bg-indigo-600 top-[-100px] left-[-100px]"
                style={{ animationDelay: '0s' }}
            />
            <div
                className="hero-bg-blob w-[500px] h-[500px] bg-violet-600 top-[100px] right-[-50px]"
                style={{ animationDelay: '-3s' }}
            />
            <div
                className="hero-bg-blob w-[400px] h-[400px] bg-cyan-500 bottom-[-50px] left-[30%]"
                style={{ animationDelay: '-6s' }}
            />
        </div>
    );
}

// ── Scroll Indicator ─────────────────────────────────────────────────────────
export function ScrollIndicator() {
    const { theme } = useContext(ThemeContext);
    const dark = theme === 'dark';
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
            <span className={`text-xs font-mono tracking-widest ${dark ? 'text-slate-600' : 'text-slate-400'}`}>
                SCROLL
            </span>
            <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className={`text-slate-500`}
            >
                <ChevronDown size={16} />
            </motion.div>
        </motion.div>
    );
}

// ── Page Icons map ───────────────────────────────────────────────────────────
export const categoryIconMap: Record<string, React.ReactNode> = {
    'Platform': <Layers size={14} />,
    'AI/ML': <Cpu size={14} />,
    'Data': <Code2 size={14} />,
    'Full Stack': <Code2 size={14} />,
};

// ── Animated Page Wrapper ────────────────────────────────────────────────────
export const pageVariants = {
    initial: { opacity: 0, y: 24 },
    enter: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
    exit: { opacity: 0, y: -16, transition: { duration: 0.3, ease: 'easeIn' as const } },
};

export function PageWrapper({ children }: { children: React.ReactNode }) {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    return (
        <motion.div
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            style={{
                display: 'flex',
                flexDirection: 'column',
                minHeight: '100vh',
                width: '100%',
            }}
        >
            {children}
        </motion.div>
    );
}



