import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

import {
    motion,
    AnimatePresence,
    useReducedMotion
} from 'motion/react';

import {
    Trophy,
    Medal,
    Globe2
} from 'lucide-react';

import TimelineCard from '../components/TimeLineCard';

import { achievements } from '../data/achievements';


const categories = [
    'All',
    'Academic Excellence',
    'Innovation & Research',
    'International Engagement',
];


const statistics = [
    {
        label: 'Gold Medals',
        type: 'gold',
        icon: Trophy,
        color: '#FBBF24',
        lightColor: '#B45309',
    },
    {
        label: 'Silver Medals',
        type: 'silver',
        icon: Medal,
        color: '#CBD5E1',
        lightColor: '#64748B',
    },
    {
        label: 'Bronze Medals',
        type: 'bronze',
        icon: Medal,
        color: '#CD7F32',
        lightColor: '#A16207',
    },
    {
        label: 'International Exchange',
        type: 'international',
        icon: Globe2,
        color: '#818CF8',
        lightColor: '#4F46E5',
    },
];


export default function Achievements() {

    const { isDark } = useTheme();

    const [activeCategory, setActiveCategory] = useState('All');

    const reduceMotion = useReducedMotion();

    const filteredAchievements = achievements.filter(
        (achievement) =>
            activeCategory === 'All'
            || achievement.category === activeCategory
    );


    return (
        <section
            id="achievements"
            className="py-20 sm:py-24 lg:py-32"
        >

            <div className="max-w-7xl mx-auto
                            px-5 sm:px-8 lg:px-12">

                {/* Section Heading */}
                <motion.div
                    initial={reduceMotion ? false : {
                        opacity: 0,
                        y: 20
                    }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-10 sm:mb-14"
                >

                    <p className="text-accent text-sm
                                  font-medium tracking-widest mb-4">

                        04 / ACHIEVEMENTS & ACTIVITIES

                    </p>

                    <h2 className="text-3xl sm:text-4xl
                                   lg:text-5xl font-bold
                                   text-[color:var(--foreground)]
                                   tracking-tight mb-4">

                        Milestones worth remembering
                        <span className="text-accent">.</span>

                    </h2>

                    <p className="text-[color:var(--secondary)]
                                  max-w-2xl leading-relaxed">

                        A collection of academic achievements,
                        innovation awards and meaningful experiences
                        that have contributed to my personal
                        and professional growth.

                    </p>

                </motion.div>


                {/* Achievement Statistics */}
                <div className="grid grid-cols-2
                                lg:grid-cols-4
                                gap-3 sm:gap-5 mb-10">

                    {statistics.map((stat, index) => {

                        const Icon = stat.icon;

                        const statColor = isDark
                            ? stat.color
                            : stat.lightColor;

                        const count = achievements.filter(
                            (achievement) => achievement.type === stat.type
                        ).length;

                        return (

                            <motion.div
                                key={stat.type}
                                initial={reduceMotion ? false : {
                                    opacity: 0,
                                    y: 20
                                }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.4,
                                    delay: reduceMotion ? 0 : index * 0.1
                                }}
                                whileHover={reduceMotion ? undefined : {
                                    y: -5
                                }}
                                className="rounded-2xl
                                           bg-surface
                                           border border-line
                                           hover:border-accent/40
                                           hover:bg-surface-hover
                                           p-5 sm:p-7
                                           transition-colors duration-300"
                            >

                                <div
                                    style={{
                                        color: statColor,
                                        backgroundColor: `${statColor}15`,
                                    }}
                                    className="w-12 h-12
                                               rounded-xl
                                               flex items-center
                                               justify-center mb-5"
                                >

                                    <Icon size={25} />

                                </div>

                                <h3
                                    style={{ color: statColor }}
                                    className="text-3xl sm:text-4xl
                                               font-bold mb-2"
                                >

                                    {String(count).padStart(2, '0')}

                                </h3>

                                <p className="text-[color:var(--secondary)]
                                              text-xs sm:text-sm">

                                    {stat.label}

                                </p>

                            </motion.div>

                        );
                    })}

                </div>


                {/* Category Filters */}
                <div className="flex flex-wrap gap-2
                                sm:gap-3 mb-10">

                    {categories.map((category) => (

                        <button
                            type="button"
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            aria-pressed={activeCategory === category}
                            className={`
                                px-4 py-2.5 rounded-xl
                                text-xs sm:text-sm
                                font-medium border
                                transition-all duration-300

                                ${activeCategory === category
                                    ? 'bg-indigo-600 text-white border-indigo-600'
                                    : 'bg-surface-alt text-[color:var(--secondary)] border-line hover:border-accent/40 hover:text-accent hover:bg-surface-hover'
                                }
                            `}
                        >

                            {category}

                        </button>

                    ))}

                </div>


                {/* Achievements Timeline */}
                <div className="relative pl-10 sm:pl-16">

                    {/* Timeline Line */}
                    <div className="absolute left-4 sm:left-6
                                    top-5 bottom-5 w-px
                                    bg-gradient-to-b
                                    from-amber-600
                                    dark:from-amber-400
                                    via-accent/40
                                    to-transparent" />


                    <AnimatePresence mode="wait">

                        <motion.div
                            key={activeCategory}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.2
                            }}
                        >

                            {filteredAchievements.map((achievement) => (

                                <TimelineCard
                                    key={achievement.id}
                                    achievement={achievement}
                                />

                            ))}

                        </motion.div>

                    </AnimatePresence>

                </div>

            </div>

        </section>
    );
}