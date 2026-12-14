import { useState } from 'react';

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
        icon: Trophy,
    },
    silver: {
        color: '#CBD5E1',
        icon: Medal,
    },
    bronze: {
        color: '#CD7F32',
        icon: Medal,
    },
    international: {
        color: '#818CF8',
        icon: Globe2,
    },
};


export default function TimelineCard({ achievement }) {

    const [imageFailed, setImageFailed] = useState(false);

    const reduceMotion = useReducedMotion();

    const style = awardStyles[achievement.type]
        || awardStyles.international;

    const Icon = style.icon;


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
                    color: style.color,
                    borderColor: `${style.color}60`,
                }}
                className="absolute -left-10 sm:-left-16
                           top-6 w-8 h-8 sm:w-12 sm:h-12
                           rounded-xl bg-zinc-900 border
                           flex items-center justify-center"
            >

                <Icon size={20} />

            </div>


            {/* Achievement Card */}
            <div
                className="group rounded-2xl overflow-hidden
                           border border-white/10
                           bg-zinc-900/60
                           hover:border-white/20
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
                                    color: style.color,
                                    backgroundColor: `${style.color}12`,
                                    borderColor: `${style.color}30`,
                                }}
                                className="inline-flex items-center
                                           gap-2 px-3 py-1.5
                                           rounded-full border
                                           text-xs font-medium"
                            >

                                <Icon size={14} />

                                {achievement.role}

                            </span>

                            {/* Year */}
                            <span className="flex items-center
                                             gap-1.5 text-xs
                                             text-zinc-500">

                                <CalendarDays size={14} />

                                {achievement.year}

                            </span>

                        </div>


                        {/* Title */}
                        <h3 className="text-xl sm:text-2xl
                                       font-bold leading-snug mb-3">

                            {achievement.title}

                        </h3>


                        <p className="text-indigo-400
                                      text-sm mb-4">

                            {achievement.organisation}

                        </p>


                        {/* Associated Project */}
                        {achievement.project && (

                            <div className="mb-4 p-3 rounded-lg
                                            bg-white/5
                                            border border-white/10">

                                <p className="text-xs text-zinc-500 mb-1">
                                    Associated Project
                                </p>

                                <p className="text-sm font-medium
                                              text-zinc-200">

                                    {achievement.project}

                                </p>

                            </div>

                        )}


                        <p className="text-zinc-400 text-sm
                                      sm:text-base leading-relaxed">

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
                                           text-indigo-400
                                           hover:text-indigo-300"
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
                                    bg-zinc-950">

                        {!imageFailed && achievement.image ? (

                            <img
                                src={achievement.image}
                                alt={achievement.title}
                                loading="lazy"
                                onError={() => setImageFailed(true)}
                                className="absolute inset-0
                                           w-full h-full
                                           object-cover
                                           group-hover:scale-105
                                           transition-transform
                                           duration-700"
                            />

                        ) : (

                            <div className="absolute inset-0
                                            flex flex-col
                                            items-center justify-center
                                            gap-3 text-zinc-600">

                                <ImageIcon size={36} />

                                <span className="text-xs">
                                    Photograph coming soon
                                </span>

                            </div>

                        )}

                        <div className="absolute inset-0
                                        bg-gradient-to-t
                                        from-black/60
                                        to-transparent
                                        pointer-events-none" />

                    </div>

                </div>

            </div>

        </motion.article>
    );
}