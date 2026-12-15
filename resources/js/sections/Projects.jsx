import { useState, useRef } from 'react';

import { motion } from 'motion/react';

import { Swiper, SwiperSlide } from 'swiper/react';

import {
    Keyboard,
    A11y,
} from 'swiper/modules';

import {
    ChevronLeft,
    ChevronRight,
    ArrowUpRight,
} from 'lucide-react';

import { FaGithub } from 'react-icons/fa';

import ProjectCard from '../components/ProjectCard';

import { projects } from '../data/projects';

import 'swiper/css';


const categories = [
    'All',
    'Artificial Intelligence',
    'Data Analytics',
    'Quality Assurance',
    'UI/UX Design',
    'Software Development',
];


export default function Projects() {

    const [activeCategory, setActiveCategory] = useState('All');

    const [activeIndex, setActiveIndex] = useState(0);

    const swiperRef = useRef(null);


    const filteredProjects = projects.filter((project) => {

        return activeCategory === 'All'
            || project.category === activeCategory;

    });


    const handleCategoryChange = (category) => {

        setActiveCategory(category);

        setActiveIndex(0);

    };


    return (
        <section
            id="projects"
            className="py-20 sm:py-24 lg:py-32"
        >

            <div
                className="max-w-7xl mx-auto
                           px-5 sm:px-8 lg:px-12"
            >

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-10 sm:mb-14"
                >

                    <p
                        className="text-[var(--accent)] text-sm
                                   font-medium tracking-widest mb-4"
                    >
                        02 / PROJECTS
                    </p>

                    <h2
                        className="text-3xl sm:text-4xl
                                   lg:text-5xl font-bold
                                   tracking-tight mb-4"
                    >
                        Selected works
                        <span className="text-[var(--accent)]">.</span>
                    </h2>

                    <p
                        className="text-[var(--secondary)] max-w-2xl
                                   leading-relaxed"
                    >
                        A collection of academic, professional and
                        personal projects that reflect my passion
                        for technology, innovation and solving
                        real-world problems.
                    </p>

                </motion.div>


                {/* Category Filters */}
                <div
                    className="flex flex-wrap gap-2
                               sm:gap-3 mb-8"
                >

                    {categories.map((category) => (

                        <button
                            type="button"
                            key={category}
                            onClick={() => handleCategoryChange(category)}
                            aria-pressed={activeCategory === category}
                            className={`
                                px-4 py-2.5
                                rounded-xl text-xs sm:text-sm
                                font-medium border
                                transition-all duration-300

                                ${activeCategory === category
                                    ? 'bg-indigo-600 text-white border-indigo-600'
                                    : 'bg-surface-alt text-[var(--secondary)] border-line hover:border-accent/40 hover:text-[var(--foreground)]'
                                }
                            `}
                        >
                            {category}
                        </button>

                    ))}

                </div>


                {/* Project Carousel */}
                <Swiper
                    key={activeCategory}
                    modules={[Keyboard, A11y]}
                    slidesPerView={1}
                    spaceBetween={24}
                    autoHeight={true}
                    speed={600}
                    keyboard={{
                        enabled: true,
                        onlyInViewport: true,
                    }}
                    allowTouchMove={filteredProjects.length > 1}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                    }}
                    onSlideChange={(swiper) => {
                        setActiveIndex(swiper.activeIndex);
                    }}
                    className="w-full"
                >

                    {filteredProjects.map((project) => (

                        <SwiperSlide key={project.id}>

                            <ProjectCard project={project} />

                        </SwiperSlide>

                    ))}

                </Swiper>


                {/* Carousel Controls */}
                <div
                    className="flex flex-wrap items-center
                               justify-between gap-5 mt-8"
                >

                    {/* Project Counter */}
                    <div className="flex items-baseline gap-2">

                        <span
                            className="text-3xl sm:text-4xl
                                       font-bold text-[var(--accent)]"
                        >
                            {String(filteredProjects.length ? activeIndex + 1 : 0).padStart(2, '0')}
                        </span>

                        <span className="text-[var(--muted)]">/</span>

                        <span className="text-[var(--muted)]">
                            {String(filteredProjects.length).padStart(2, '0')}
                        </span>

                    </div>


                    {/* Pagination Indicators */}
                    <div className="flex items-center gap-2">

                        {filteredProjects.map((project, index) => (

                            <button
                                type="button"
                                key={project.id}
                                onClick={() => {
                                    swiperRef.current?.slideTo(index);
                                }}
                                aria-label={`Go to project ${index + 1}`}
                                aria-current={activeIndex === index}
                                className="py-3"
                            >

                                <span
                                    className={`
                                        block h-2 rounded-full
                                        transition-all duration-300

                                        ${activeIndex === index
                                            ? 'w-8 bg-accent'
                                            : 'w-2 bg-zinc-400 dark:bg-zinc-600 hover:bg-accent'
                                        }
                                    `}
                                />

                            </button>

                        ))}

                    </div>


                    {/* Navigation Buttons */}
                    <div className="flex items-center gap-3">

                        <button
                            type="button"
                            onClick={() => swiperRef.current?.slidePrev()}
                            disabled={activeIndex === 0}
                            aria-label="Previous project"
                            className="p-3 sm:p-4
                                       rounded-xl
                                       border border-line
                                       bg-surface-alt
                                       hover:bg-indigo-600 hover:text-white
                                       hover:border-indigo-600
                                       disabled:opacity-30
                                       disabled:cursor-not-allowed
                                       disabled:hover:bg-surface-alt disabled:hover:text-[var(--foreground)] disabled:hover:border-line
                                       transition-all duration-300"
                        >
                            <ChevronLeft size={22} />
                        </button>

                        <button
                            type="button"
                            onClick={() => swiperRef.current?.slideNext()}
                            disabled={
                                activeIndex >= filteredProjects.length - 1
                            }
                            aria-label="Next project"
                            className="p-3 sm:p-4
                                       rounded-xl
                                       border border-line
                                       bg-surface-alt
                                       hover:bg-indigo-600 hover:text-white
                                       hover:border-indigo-600
                                       disabled:opacity-30
                                       disabled:cursor-not-allowed
                                       disabled:hover:bg-surface-alt disabled:hover:text-[var(--foreground)] disabled:hover:border-line
                                       transition-all duration-300"
                        >
                            <ChevronRight size={22} />
                        </button>

                    </div>

                </div>


                {/* GitHub CTA */}
                <div
                    className="mt-12 pt-8
                               border-t border-line
                               flex flex-col sm:flex-row
                               items-start sm:items-center
                               justify-between gap-5"
                >

                    <div>

                        <h3 className="font-semibold mb-2">
                            Interested in seeing more?
                        </h3>

                        <p className="text-[var(--secondary)] text-sm">
                            Explore my repositories and ongoing projects.
                        </p>

                    </div>

                    <a
                        href="https://github.com/amirulimn"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center
                                   justify-center gap-3
                                   px-6 py-3.5
                                   rounded-xl
                                   border border-line
                                   hover:border-accent/50
                                   hover:bg-accent-soft
                                   transition-all duration-300
                                   w-full sm:w-auto"
                    >

                        <FaGithub size={20} />

                        <span className="text-sm font-medium">
                            Explore My GitHub
                        </span>

                        <ArrowUpRight size={17} />

                    </a>

                </div>

            </div>

        </section>
    );
}