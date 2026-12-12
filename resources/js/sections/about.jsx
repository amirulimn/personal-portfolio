import { motion } from 'motion/react';

import {
    UserRound,
    GraduationCap,
    Award,
    MapPin,
    Camera,
    Code2,
    Layers
} from 'lucide-react';

import {
    FaPython,
    FaJava,
    FaPhp,
    FaJs,
    FaHtml5,
    FaCss3Alt,
    FaReact,
    FaLaravel,
    FaNodeJs,
    FaGitAlt,
    FaGithub,
    FaFigma,
    FaJira,
    FaBootstrap,
    FaDatabase
} from 'react-icons/fa';

import {
    SiTailwindcss,
    SiMysql,
    SiMariadb,
    SiPandas,
    SiNumpy,
    SiScikitlearn,
    SiOpencv,
    SiJupyter,
    SiAnaconda,
    SiFlask,
    SiRaspberrypi,
    SiLaragon
} from 'react-icons/si';

import { BiBarChartAlt2 } from 'react-icons/bi';
import { VscVscode } from 'react-icons/vsc';

const interests = [
    'Artificial Intelligence',
    'Software Development',
    'Data Analytics',
    'Quality Assurance',
    'Big Data',
    'Data Scientist',
];

const techStack = [
    {
        category: 'Programming Languages',
        technologies: [
            { name: 'Python', icon: FaPython, color: '#3776AB' },
            { name: 'Java', icon: FaJava, color: '#ED8B00' },
            { name: 'PHP', icon: FaPhp, color: '#777BB4' },
            { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
            { name: 'SQL', icon: FaDatabase, color: '#60A5FA' },
        ],
    },
    {
        category: 'Web Development',
        technologies: [
            { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
            { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
            { name: 'React', icon: FaReact, color: '#61DAFB' },
            { name: 'Laravel', icon: FaLaravel, color: '#FF2D20' },
            { name: 'Bootstrap', icon: FaBootstrap, color: '#7952B3' },
            { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
            { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
            { name: 'Flask', icon: SiFlask, color: '#FFFFFF' },
        ],
    },
    {
        category: 'Artificial Intelligence & Data Analytics',
        technologies: [
            { name: 'Pandas', icon: SiPandas, color: '#A5B4FC' },
            { name: 'NumPy', icon: SiNumpy, color: '#4DABCF' },
            { name: 'Scikit-learn', icon: SiScikitlearn, color: '#F7931E' },
            { name: 'OpenCV', icon: SiOpencv, color: '#5C9CFF' },
            { name: 'Jupyter', icon: SiJupyter, color: '#F37626' },
            { name: 'Anaconda', icon: SiAnaconda, color: '#44A833' },
            { name: 'Power BI', icon: BiBarChartAlt2, color: '#F2C811' },
        ],
    },
    {
        category: 'Database Management',
        technologies: [
            { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
            { name: 'MariaDB', icon: SiMariadb, color: '#C49A6C' },
        ],
    },
    {
        category: 'Development & Testing Tools',
        technologies: [
            { name: 'Git', icon: FaGitAlt, color: '#F05032' },
            { name: 'GitHub', icon: FaGithub, color: '#FFFFFF' },
            { name: 'VS Code', icon: VscVscode, color: '#007ACC' },
            { name: 'Laragon', icon: SiLaragon, color: '#0E83CD' },
            { name: 'Jira', icon: FaJira, color: '#0052CC' },
            { name: 'Figma', icon: FaFigma, color: '#F24E1E' },
        ],
    },
    {
        category: 'IoT & Embedded Systems',
        technologies: [
            {
                name: 'Raspberry Pi',
                icon: SiRaspberrypi,
                color: '#C51A4A'
            },
        ],
    },
];

const cardStyle = `
    bg-zinc-900/60
    border border-white/10
    rounded-2xl
    p-6 sm:p-8
    hover:border-indigo-400/40
    hover:bg-zinc-900
    transition-colors duration-300
`;

function BentoCard({ children, className = '' }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4 }}
            className={`${cardStyle} ${className}`}
        >
            {children}
        </motion.div>
    );
}

function TechBadge({ technology }) {

    const Icon = technology.icon;

    return (
        <motion.div
            whileHover={{
                y: -4,
                scale: 1.05
            }}
            whileTap={{
                scale: 0.95
            }}
            transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20
            }}
            className="group relative inline-flex
                       items-center gap-2.5
                       px-3.5 py-2.5
                       rounded-xl
                       bg-white/5
                       border border-white/10
                       hover:border-indigo-400/40
                       hover:bg-white/10
                       transition-colors duration-300"
        >

            <Icon
                size={23}
                style={{ color: technology.color }}
                className="shrink-0 group-hover:scale-110
                           transition-transform duration-300"
            />

            <span className="text-xs sm:text-sm
                             font-medium text-zinc-300
                             group-hover:text-white
                             transition-colors">

                {technology.name}

            </span>

        </motion.div>
    );
}

export default function About() {
    return (
        <section
            id="about"
            className="py-20 sm:py-24 lg:py-32"
        >
            <div className="max-w-7xl mx-auto
                            px-5 sm:px-8 lg:px-12">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-10 sm:mb-14"
                >
                    <p className="text-indigo-400 text-sm
                                  font-medium tracking-widest mb-4">
                        01 / ABOUT ME
                    </p>

                    <h2 className="text-3xl sm:text-4xl
                                   lg:text-5xl font-bold
                                   tracking-tight mb-4">
                        A little about myself
                        <span className="text-indigo-400">.</span>
                    </h2>

                    <p className="text-zinc-400">
                        The person behind the code.
                    </p>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1
                                sm:grid-cols-2 lg:grid-cols-3
                                gap-4 sm:gap-5">

                    {/* Personal Introduction */}
                    <BentoCard className="sm:col-span-2">

                        <UserRound
                            size={28}
                            className="text-indigo-400 mb-5"
                        />

                        <h3 className="text-xl font-semibold mb-4">
                            Who I am
                        </h3>

                        <p className="text-zinc-400 leading-relaxed mb-4">
                            I'm Amirul Iman, a Computer Science
                            (Artificial Intelligence) graduate from
                            the National Defence University of Malaysia
                            (UPNM).
                        </p>

                        <p className="text-zinc-400 leading-relaxed">
                            I have hands-on experience in software
                            testing, artificial intelligence,
                            data analytics and web development.
                            I enjoy exploring new technologies,
                            solving problems and transforming ideas
                            into practical digital solutions.
                        </p>

                    </BentoCard>

                    {/* Profile Photograph */}
                    <BentoCard className="relative overflow-hidden
                                          min-h-80 !p-0">

                        <img
                            src="/images/profile.png"
                            alt="Amirul Iman"
                            loading="lazy"
                            className="absolute inset-0 w-full h-full
                                       object-cover object-center"
                        />

                        <div className="absolute inset-0
                                        bg-gradient-to-t
                                        from-black/80
                                        to-transparent" />

                        <div className="absolute bottom-0
                                        left-0 p-6">

                            <h3 className="text-xl font-semibold">
                                Amirul Iman
                            </h3>

                            <p className="text-zinc-300 text-sm">
                                Computer Science & AI Graduate
                            </p>

                        </div>

                    </BentoCard>

                    {/* Academic Achievement */}
                    <BentoCard>

                        <GraduationCap
                            size={28}
                            className="text-indigo-400 mb-5"
                        />

                        <h3 className="text-4xl font-bold mb-2">
                            3.88
                        </h3>

                        <p className="font-medium mb-2">
                            Final CGPA
                        </p>

                        <p className="text-zinc-400 text-sm">
                            First Class Honours
                        </p>

                    </BentoCard>

                    {/* Vice-Chancellor's Award */}
                    <BentoCard>

                        <Award
                            size={28}
                            className="text-amber-400 mb-5"
                        />

                        <h3 className="text-2xl font-bold mb-2">
                            Gold Medal
                        </h3>

                        <p className="font-medium mb-2">
                            Vice-Chancellor's Award
                        </p>

                        <p className="text-zinc-400 text-sm">
                            Academic Excellence · 2026
                        </p>

                    </BentoCard>

                    {/* Location */}
                    <BentoCard>

                        <MapPin
                            size={28}
                            className="text-indigo-400 mb-5"
                        />

                        <h3 className="text-2xl font-bold mb-2">
                            Malaysia
                        </h3>

                        <p className="text-zinc-400 text-sm mb-4">
                            Based in Selangor
                        </p>

                        <div className="flex items-center gap-2">

                            <span className="w-2 h-2 rounded-full
                                             bg-emerald-400
                                             animate-pulse" />

                            <span className="text-sm text-emerald-400">
                                Open to opportunities
                            </span>

                        </div>

                    </BentoCard>

                    {/* Professional Interests */}
                    <BentoCard className="sm:col-span-2">

                        <Code2
                            size={28}
                            className="text-indigo-400 mb-5"
                        />

                        <h3 className="text-xl font-semibold mb-5">
                            What I'm interested in
                        </h3>

                        <div className="flex flex-wrap gap-3">

                            {interests.map((interest) => (
                                <span
                                    key={interest}
                                    className="px-4 py-2
                                               bg-white/5
                                               border border-white/10
                                               rounded-lg text-sm
                                               text-zinc-300
                                               hover:text-indigo-400
                                               hover:border-indigo-400/40
                                               transition-colors"
                                >
                                    {interest}
                                </span>
                            ))}

                        </div>

                    </BentoCard>

                    {/* Personal Interests */}
                    <BentoCard>

                        <Camera
                            size={28}
                            className="text-indigo-400 mb-5"
                        />

                        <h3 className="text-xl font-semibold mb-3">
                            Beyond coding
                        </h3>

                        <p className="text-zinc-400 text-sm
                                      leading-relaxed">
                            Outside of technology, I enjoy
                            photography and capturing meaningful
                            moments through a creative perspective.
                        </p>

                    </BentoCard>

                    {/* Tech Stack */}
                    <BentoCard className="sm:col-span-2 lg:col-span-3">

                        {/* Card Heading */}
                        <Layers
                            size={28}
                            className="text-indigo-400 mb-5"
                        />

                        <h3 className="text-2xl font-semibold mb-3">
                            My Tech Stack
                        </h3>

                        <p className="text-zinc-400 text-sm sm:text-base
                                    leading-relaxed mb-8">

                            Technologies, frameworks and tools I work with
                            to build intelligent systems, develop digital
                            solutions and turn data into meaningful insights.

                        </p>

                        {/* Technology Categories */}
                        <div className="grid grid-cols-1
                                        lg:grid-cols-2
                                        gap-8 lg:gap-10">

                            {techStack.map((group) => (

                                <div key={group.category}>

                                    {/* Category Name */}
                                    <h4 className="text-xs sm:text-sm
                                                uppercase tracking-wider
                                                font-semibold text-zinc-500
                                                mb-4">

                                        {group.category}

                                    </h4>

                                    {/* Technology Badges */}
                                    <div className="flex flex-wrap gap-2.5">

                                        {group.technologies.map((technology) => (

                                            <TechBadge
                                                key={technology.name}
                                                technology={technology}
                                            />

                                        ))}

                                    </div>

                                </div>

                            ))}

                        </div>

                        {/* Continuous Learning */}
                        <div className="mt-8 pt-6
                                        border-t border-white/10
                                        flex items-center gap-3">

                            <span className="relative flex h-2.5 w-2.5 shrink-0">

                                <span className="animate-ping absolute
                                                inline-flex h-full w-full
                                                rounded-full bg-emerald-400
                                                opacity-75" />

                                <span className="relative inline-flex
                                                rounded-full h-2.5 w-2.5
                                                bg-emerald-400" />

                            </span>

                            <p className="text-sm text-zinc-400">
                                Always learning, exploring and expanding my technical skills.
                            </p>

                        </div>

                    </BentoCard>

                </div>

            </div>
        </section>
    );
}