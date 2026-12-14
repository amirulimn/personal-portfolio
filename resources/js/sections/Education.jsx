import { useState } from 'react';

import {
    motion,
    AnimatePresence,
    useReducedMotion,
} from 'motion/react';

import {
    GraduationCap,
    BookOpen,
    School,
    MapPin,
    CalendarDays,
    Trophy,
    ChevronDown,
    Building2,
} from 'lucide-react';

import { education } from '../data/education';


const educationIcons = {
    degree: GraduationCap,
    foundation: BookOpen,
    secondary: School,
};


function InstitutionLogo({ item }) {

    const [imageFailed, setImageFailed] = useState(false);

    return (
        <div className="w-16 h-16 sm:w-20 sm:h-20
                        rounded-2xl bg-white
                        border border-line
                        flex items-center justify-center
                        p-3 shrink-0 overflow-hidden">

            {!imageFailed && item.logo ? (

                <img
                    src={item.logo}
                    alt={`${item.institution} logo`}
                    loading="lazy"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-contain"
                />

            ) : (

                <Building2
                    size={32}
                    className="text-indigo-500"
                />

            )}

        </div>
    );
}


function EducationCard({ item }) {

    const [expanded, setExpanded] = useState(false);

    const reduceMotion = useReducedMotion();

    const Icon = educationIcons[item.type] || GraduationCap;


    return (
        <motion.article
            initial={reduceMotion ? false : {
                opacity: 0,
                y: 25,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
                amount: 0.1,
            }}
            transition={{ duration: 0.5 }}
            className="relative mb-6 sm:mb-8"
        >

            {/* Timeline Marker */}
            <div className="absolute -left-10 sm:-left-16
                            top-6 w-8 h-8 sm:w-12 sm:h-12
                            rounded-xl bg-surface
                            border border-accent/40
                            flex items-center justify-center">

                <Icon
                    size={21}
                    className="text-accent"
                />

            </div>


            {/* Main Education Card */}
            <div
                className={`
                    rounded-2xl sm:rounded-3xl
                    bg-surface
                    border
                    p-5 sm:p-8 lg:p-10
                    transition-colors duration-300

                    ${item.featured
                        ? 'border-accent/30'
                        : 'border-line hover:border-accent/30'
                    }
                `}
            >

                {/* Education Level and Period */}
                <div className="flex flex-wrap
                                items-center justify-between
                                gap-3 mb-6">

                    <span className="inline-flex items-center
                                     gap-2 px-3 py-1.5
                                     rounded-full bg-accent-soft
                                     text-accent text-xs
                                     font-medium">

                        <Icon size={14} />

                        {item.level}

                    </span>

                    {item.period && (

                        <div className="flex items-center gap-2
                                        text-muted text-xs sm:text-sm">

                            <CalendarDays size={15} />

                            {item.period}

                        </div>

                    )}

                </div>


                {/* Institution and Qualification */}
                <div className="flex flex-col sm:flex-row
                                items-start gap-5 mb-6">

                    <InstitutionLogo item={item} />

                    <div className="flex-1 min-w-0">

                        <h3 className="text-xl sm:text-2xl
                                       lg:text-3xl
                                       font-bold text-primary
                                       leading-snug mb-3">

                            {item.qualification}

                        </h3>

                        <p className="text-accent
                                      font-medium
                                      text-sm sm:text-base mb-3">

                            {item.institution}

                        </p>

                        <div className="flex items-center
                                        gap-2 text-muted text-sm">

                            <MapPin
                                size={15}
                                className="shrink-0"
                            />

                            {item.location}

                        </div>

                    </div>

                </div>


                {/* Description */}
                <p className="text-secondary
                              text-sm sm:text-base
                              leading-relaxed mb-6">

                    {item.description}

                </p>


                {/* Academic Results */}
                {item.results.length > 0 && (

                    <div className="grid grid-cols-1
                                    sm:grid-cols-2
                                    gap-3 sm:gap-4 mb-6">

                        {item.results.map((result) => (

                            <motion.div
                                key={result.label}
                                whileHover={reduceMotion
                                    ? undefined
                                    : { y: -3 }}
                                className="rounded-xl
                                           bg-accent-soft
                                           border border-accent/20
                                           p-4 sm:p-6
                                           transition-colors"
                            >

                                <h4 className="text-2xl sm:text-3xl
                                               font-bold text-accent
                                               mb-2">

                                    {result.value}

                                </h4>

                                <p className="text-xs sm:text-sm
                                              text-secondary">

                                    {result.label}

                                </p>

                            </motion.div>

                        ))}

                    </div>

                )}


                {/* Academic Award */}
                {item.award && (

                    <div className="flex items-start
                                    sm:items-center
                                    gap-4 p-4 sm:p-5
                                    rounded-xl
                                    bg-amber-500/5
                                    border border-amber-500/20
                                    mb-6">

                        <div className="w-11 h-11
                                        rounded-xl
                                        bg-amber-500/10
                                        flex items-center
                                        justify-center shrink-0">

                            <Trophy
                                size={24}
                                className="text-amber-600
                                           dark:text-amber-400"
                            />

                        </div>

                        <div>

                            <h4 className="font-semibold
                                           text-amber-700
                                           dark:text-amber-400
                                           text-sm sm:text-base">

                                {item.award}

                            </h4>

                            <p className="text-secondary
                                          text-xs sm:text-sm mt-1">

                                Recognition for academic excellence

                            </p>

                        </div>

                    </div>

                )}


                {/* Expandable Academic Focus */}
                {item.highlights.length > 0 && (

                    <div className="border-t border-line pt-5">

                        <button
                            type="button"
                            onClick={() => setExpanded(!expanded)}
                            aria-expanded={expanded}
                            aria-controls={`focus-${item.id}`}
                            className="w-full flex items-center
                                       justify-between gap-3
                                       text-left text-secondary
                                       hover:text-accent
                                       transition-colors"
                        >

                            <span className="flex items-center
                                             gap-2 text-sm font-medium">

                                <BookOpen size={17} />

                                Academic Focus Areas

                            </span>

                            <motion.span
                                animate={{
                                    rotate: expanded ? 180 : 0,
                                }}
                                transition={{
                                    duration: reduceMotion ? 0 : 0.25,
                                }}
                            >

                                <ChevronDown size={19} />

                            </motion.span>

                        </button>


                        <AnimatePresence initial={false}>

                            {expanded && (

                                <motion.div
                                    id={`focus-${item.id}`}
                                    initial={{
                                        height: 0,
                                        opacity: 0,
                                    }}
                                    animate={{
                                        height: 'auto',
                                        opacity: 1,
                                    }}
                                    exit={{
                                        height: 0,
                                        opacity: 0,
                                    }}
                                    transition={{
                                        duration: reduceMotion ? 0 : 0.3,
                                    }}
                                    className="overflow-hidden"
                                >

                                    <div className="flex flex-wrap
                                                    gap-2 pt-5">

                                        {item.highlights.map((highlight) => (

                                            <span
                                                key={highlight}
                                                className="px-3 py-2
                                                           rounded-lg
                                                           bg-surface-alt
                                                           border border-line
                                                           text-secondary
                                                           text-xs sm:text-sm
                                                           hover:border-accent/40
                                                           hover:text-accent
                                                           transition-colors"
                                            >

                                                {highlight}

                                            </span>

                                        ))}

                                    </div>

                                </motion.div>

                            )}

                        </AnimatePresence>

                    </div>

                )}

            </div>

        </motion.article>
    );
}


export default function Education() {

    const reduceMotion = useReducedMotion();

    return (
        <section
            id="education"
            className="relative py-20 sm:py-24 lg:py-32"
        >

            <div className="max-w-7xl mx-auto
                            px-5 sm:px-8 lg:px-12">

                {/* Section Heading */}
                <motion.div
                    initial={reduceMotion ? false : {
                        opacity: 0,
                        y: 20,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-10 sm:mb-14"
                >

                    <p className="text-accent text-sm
                                  font-medium tracking-widest mb-4">

                        05 / EDUCATION

                    </p>

                    <h2 className="text-3xl sm:text-4xl
                                   lg:text-5xl font-bold
                                   tracking-tight text-primary mb-4">

                        My academic journey
                        <span className="text-accent">.</span>

                    </h2>

                    <p className="text-secondary max-w-2xl
                                  leading-relaxed">

                        The educational foundations that shaped
                        my knowledge, technical capabilities
                        and passion for technology.

                    </p>

                </motion.div>


                {/* Education Timeline */}
                <div className="relative pl-10 sm:pl-16">

                    {/* Vertical Timeline Line */}
                    <div className="absolute left-4 sm:left-6
                                    top-6 bottom-6 w-px
                                    bg-gradient-to-b
                                    from-accent
                                    via-accent/30
                                    to-transparent" />


                    {education.map((item) => (

                        <EducationCard
                            key={item.id}
                            item={item}
                        />

                    ))}

                </div>

            </div>

        </section>
    );
}