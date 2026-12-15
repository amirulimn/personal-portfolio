import { useState } from 'react';

import {
    motion,
    AnimatePresence,
    useReducedMotion
} from 'motion/react';

import {
    BriefcaseBusiness,
    Building2,
    CalendarDays,
    MapPin,
    Clock,
    ChevronDown,
    ArrowUpRight,
    CheckCircle2,
    Layers
} from 'lucide-react';

import { experiences } from '../data/experience';


function DepartmentCard({ department, defaultOpen = false }) {

    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="rounded-xl border border-line
                        bg-surface-alt overflow-hidden">

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                className="w-full flex items-center
                           justify-between gap-4
                           p-4 sm:p-5 text-left
                           hover:bg-surface-hover
                           transition-colors"
            >

                <div>

                    <h4 className="font-semibold text-[var(--foreground)] text-sm sm:text-base">
                        {department.name}
                    </h4>

                    <p className="text-[var(--accent)] text-sm mt-1">
                        {department.role}
                    </p>

                    <p className="text-[var(--muted)] text-xs mt-2">
                        {department.period}
                    </p>

                </div>

                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    className="shrink-0 text-[var(--secondary)]"
                >
                    <ChevronDown size={20} />
                </motion.div>

            </button>

            <AnimatePresence initial={false}>

                {isOpen && (

                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >

                        <div className="px-4 sm:px-5 pb-5
                                        space-y-3">

                            {department.responsibilities.map((item) => (

                                <div
                                    key={item}
                                    className="flex items-start gap-3"
                                >

                                    <CheckCircle2
                                        size={16}
                                        className="text-[var(--accent)]
                                                   shrink-0 mt-1"
                                    />

                                    <p className="text-[var(--secondary)]
                                                  text-sm leading-relaxed">
                                        {item}
                                    </p>

                                </div>

                            ))}

                        </div>

                    </motion.div>

                )}

            </AnimatePresence>

        </div>
    );
}


export default function Experience() {

    const reduceMotion = useReducedMotion();

    return (
        <section
            id="experience"
            className="py-20 sm:py-24 lg:py-32"
        >

            <div className="max-w-7xl mx-auto
                            px-5 sm:px-8 lg:px-12">

                {/* Section Heading */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-10 sm:mb-14"
                >

                    <p className="text-[var(--accent)] text-sm
                                  font-medium tracking-widest mb-4">
                        03 / EXPERIENCE
                    </p>

                    <h2 className="text-3xl sm:text-4xl
                                   lg:text-5xl font-bold
                                   tracking-tight mb-4">

                        My professional journey
                        <span className="text-[var(--accent)]">.</span>

                    </h2>

                    <p className="text-[var(--secondary)] max-w-2xl
                                  leading-relaxed">

                        Experiences that have shaped my technical
                        capabilities, professional development
                        and understanding of the technology industry.

                    </p>

                </motion.div>


                {/* Experience Timeline */}
                <div className="relative pl-10 sm:pl-16">

                    {/* Vertical Line */}
                    <div className="absolute left-4 sm:left-6
                                    top-5 bottom-5 w-px
                                    bg-gradient-to-b
                                    from-accent
                                    via-accent/30
                                    to-transparent" />


                    {experiences.map((experience) => (

                        <motion.article
                            key={experience.id}
                            initial={reduceMotion ? false : {
                                opacity: 0,
                                x: 20
                            }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.5 }}
                            className="relative mb-8"
                        >

                            {/* Timeline Icon */}
                            <div className="absolute -left-10
                                            sm:-left-16 top-5
                                            w-8 h-8 sm:w-12 sm:h-12
                                            rounded-xl bg-surface
                                            border border-accent/40
                                            flex items-center justify-center">

                                <BriefcaseBusiness
                                    size={20}
                                    className="text-[var(--accent)]"
                                />

                            </div>


                            {/* Main Experience Card */}
                            <div className="rounded-3xl
                                            bg-surface
                                            border border-line
                                            hover:border-accent/30
                                            transition-colors
                                            p-5 sm:p-8 lg:p-10">

                                {/* Company Information */}
                                <div className="flex flex-col
                                                sm:flex-row
                                                sm:items-start gap-5
                                                mb-6">

                                    <div className="w-16 h-16 sm:w-20 sm:h-20
                                                    rounded-2xl bg-surface-alt
                                                    border border-line
                                                    flex items-center
                                                    justify-center shrink-0">

                                        <Building2
                                            size={32}
                                            className="text-[var(--accent)]"
                                        />

                                    </div>

                                    <div className="flex-1 min-w-0">

                                        <div className="flex flex-wrap
                                                        gap-2 mb-3">

                                            <span className="px-3 py-1
                                                             rounded-full
                                                             bg-accent-soft
                                                             text-[var(--accent)]
                                                             text-xs">

                                                {experience.employmentType}

                                            </span>

                                        </div>

                                        <h3 className="text-xl sm:text-3xl
                                                       font-bold text-[var(--foreground)] mb-2">

                                            {experience.position}

                                        </h3>

                                        <a
                                            href={experience.website}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center
                                                       gap-2 text-[var(--accent)]
                                                       hover:underline
                                                       transition-colors"
                                        >

                                            {experience.company}

                                            <ArrowUpRight size={15} />

                                        </a>

                                    </div>

                                </div>


                                {/* Employment Details */}
                                <div className="flex flex-wrap gap-x-6
                                                gap-y-3 text-sm
                                                text-[var(--secondary)] mb-6">

                                    <div className="flex items-center gap-2">
                                        <CalendarDays size={16} />
                                        {experience.period}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <Clock size={16} />
                                        {experience.duration}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <MapPin size={16} />
                                        {experience.location}
                                    </div>

                                </div>


                                <p className="text-[var(--secondary)]
                                              leading-relaxed mb-8">

                                    {experience.description}

                                </p>


                                {/* Departments */}
                                <h4 className="text-xs uppercase
                                               tracking-widest
                                               text-[var(--muted)]
                                               font-semibold mb-4">

                                    Roles & Responsibilities

                                </h4>

                                <div className="space-y-3 mb-8">

                                    {experience.departments.map((department, index) => (

                                        <DepartmentCard
                                            key={department.name}
                                            department={department}
                                            defaultOpen={index === 0}
                                        />

                                    ))}

                                </div>


                                {/* Systems Tested */}
                                <div className="mb-8">

                                    <h4 className="flex items-center gap-2
                                                   text-xs uppercase
                                                   tracking-widest
                                                   text-[var(--muted)]
                                                   font-semibold mb-4">

                                        <Layers size={16} />
                                        Systems Involved

                                    </h4>

                                    <div className="flex flex-wrap gap-2">

                                        {experience.systems.map((system) => (

                                            <span
                                                key={system}
                                                className="px-3 py-2
                                                           rounded-lg
                                                           bg-accent-soft
                                                           border border-accent/20
                                                           text-[var(--accent)] text-sm"
                                            >
                                                {system}
                                            </span>

                                        ))}

                                    </div>

                                </div>


                                {/* Skills */}
                                <div className="pt-6 border-t border-line">

                                    <h4 className="text-xs uppercase
                                                   tracking-widest
                                                   text-[var(--muted)]
                                                   font-semibold mb-4">

                                        Skills & Technologies

                                    </h4>

                                    <div className="flex flex-wrap gap-2">

                                        {experience.technologies.map((skill) => (

                                            <span
                                                key={skill}
                                                className="px-3 py-1.5
                                                           rounded-lg
                                                           bg-surface-alt
                                                           border border-line
                                                           text-[var(--secondary)]
                                                           text-xs sm:text-sm
                                                           hover:border-accent/40
                                                           transition-colors"
                                            >

                                                {skill}

                                            </span>

                                        ))}

                                    </div>

                                </div>

                            </div>

                        </motion.article>

                    ))}

                </div>

            </div>

        </section>
    );
}