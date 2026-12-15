import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

import { motion, useReducedMotion } from 'motion/react';

import {
    Medal,
    Globe2,
    Trophy,
    ImageIcon,
    ArrowUpRight,
    CalendarDays
} from 'lucide-react';


const awardStyles = {
    gold: {
        color: '#FBBF24',
        lightColor: '#B45309',
        icon: Trophy,
    },
    silver: {
        color: '#CBD5E1',
        lightColor: '#64748B',
        icon: Medal,
    },
    bronze: {
        color: '#CD7F32',
        lightColor: '#A16207',
        icon: Medal,
    },
    international: {
        color: '#818CF8',
        lightColor: '#4F46E5',
        icon: Globe2,
    },
};


export default function TimelineCard({ achievement }) {

    const { isDark } = useTheme();

    const [imageFailed, setImageFailed] = useState(false);

    const reduceMotion = useReducedMotion();

    const style = awardStyles[achievement.type]
        || awardStyles.international;

    const Icon = style.icon;

    const awardColor = isDark
        ? style.color
        : style.lightColor;


    return (
        <motion.article
            initial={reduceMotion ? false : {
                opacity: 0,
                y: 25
            }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="relative mb-6 sm:mb-8"
        >

            {/* Timeline Marker */}
            <div
                style={{
                    color: awardColor,
                    borderColor: `${awardColor}60`,
                }}
                className="absolute -left-10 sm:-left-16
                           top-6 w-8 h-8 sm:w-12 sm:h-12
                           rounded-xl bg-surface border
                           flex items-center justify-center
                           transition-colors duration-300"
            >

                <Icon size={20} />

            </div>


            {/* Achievement Card */}
            <div
                className="group rounded-2xl overflow-hidden
                           border border-line
                           bg-surface
                           hover:border-accent/30
                           transition-colors duration-300"
            >

                <div className="grid grid-cols-1 lg:grid-cols-3">

                    {/* Achievement Information */}
                    <div className="lg:col-span-2
                                    p-5 sm:p-7 lg:p-8">

                        <div className="flex flex-wrap
                                        items-center gap-3 mb-4">

                            {/* Award Type */}
                            <span
                                style={{
                                    color: awardColor,
                                    backgroundColor: `${awardColor}12`,
                                    borderColor: `${awardColor}30`,
                                }}
                                className="inline-flex items-center
                                           gap-2 px-3 py-1.5
                                           rounded-full border
                                           text-xs font-medium
                                           transition-colors duration-300"
                            >

                                <Icon size={14} />

                                {achievement.role}

                            </span>

                            {/* Year */}
                            <span className="flex items-center
                                             gap-1.5 text-xs
                                             text-[color:var(--muted)]">

                                <CalendarDays size={14} />

                                {achievement.year}

                            </span>

                        </div>


                        {/* Title */}
                        <h3 className="text-xl sm:text-2xl
                                       font-bold leading-snug mb-3
                                       text-[color:var(--foreground)]">

                            {achievement.title}

                        </h3>


                        {/* Organisation */}
                        <p className="text-accent
                                      text-sm font-medium mb-4">

                            {achievement.organisation}

                        </p>


                        {/* Associated Project */}
                        {achievement.project && (

                            <div className="mb-4 p-3 rounded-lg
                                            bg-surface-alt
                                            border border-line
                                            transition-colors duration-300">

                                <p className="text-xs
                                              text-[color:var(--muted)]
                                              mb-1">

                                    Associated Project

                                </p>

                                <p className="text-sm font-medium
                                              text-[color:var(--foreground)]">

                                    {achievement.project}

                                </p>

                            </div>

                        )}


                        {/* Description */}
                        <p className="text-[color:var(--secondary)]
                                      text-sm sm:text-base
                                      leading-relaxed">

                            {achievement.description}

                        </p>


                        {/* Certificate Link */}
                        {achievement.certificate && (

                            <a
                                href={achievement.certificate}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center
                                           gap-2 mt-5 text-sm
                                           font-medium text-accent
                                           hover:underline
                                           underline-offset-4
                                           transition-colors"
                            >

                                View Certificate

                                <ArrowUpRight size={16} />

                            </a>

                        )}

                    </div>


                    {/* Achievement Photograph */}
                    <div className="relative min-h-56
                                    lg:min-h-full
                                    overflow-hidden
                                    bg-surface-alt">

                        {!imageFailed && achievement.image ? (

                            <img
                                src={achievement.image}
                                alt={achievement.title}
                                loading="lazy"
                                onError={() => setImageFailed(true)}
                                className="absolute inset-0
                                           w-full h-full
                                           object-cover
                                           motion-safe:group-hover:scale-105
                                           transition-transform
                                           duration-700"
                            />

                        ) : (

                            <div className="absolute inset-0
                                            flex flex-col
                                            items-center justify-center
                                            gap-3
                                            text-[color:var(--muted)]">

                                <ImageIcon size={36} />

                                <span className="text-xs">
                                    Photograph coming soon
                                </span>

                            </div>

                        )}

                    </div>

                </div>

            </div>

        </motion.article>
    );
}