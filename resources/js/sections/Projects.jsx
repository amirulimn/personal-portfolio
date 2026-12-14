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
                        className="text-indigo-400 text-sm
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
                        <span className="text-indigo-400">.</span>
                    </h2>

                    <p
                        className="text-zinc-400 max-w-2xl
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
                                    ? 'bg-indigo-500 text-white border-indigo-500'
                                    : 'bg-white/5 text-zinc-400 border-white/10 hover:border-indigo-400/40 hover:text-white'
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
                                       font-bold text-indigo-400"
                        >
                            {String(activeIndex + 1).padStart(2, '0')}
                        </span>

                        <span className="text-zinc-600">/</span>

                        <span className="text-zinc-500">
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
                                            ? 'w-8 bg-indigo-400'
                                            : 'w-2 bg-zinc-700 hover:bg-zinc-500'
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
                                       border border-white/10
                                       bg-white/5
                                       hover:bg-indigo-500
                                       hover:border-indigo-500
                                       disabled:opacity-30
                                       disabled:cursor-not-allowed
                                       disabled:hover:bg-white/5
                                       transition-all duration-300"
                        >
                            <ChevronLeft size={22} />
                        </button>

                        <button
                            type="button"
                            onClick={() => swiperRef.current?.slideNext()}
                            disabled={
                                activeIndex === filteredProjects.length - 1
                            }
                            aria-label="Next project"
                            className="p-3 sm:p-4
                                       rounded-xl
                                       border border-white/10
                                       bg-white/5
                                       hover:bg-indigo-500
                                       hover:border-indigo-500
                                       disabled:opacity-30
                                       disabled:cursor-not-allowed
                                       disabled:hover:bg-white/5
                                       transition-all duration-300"
                        >
                            <ChevronRight size={22} />
                        </button>

                    </div>

                </div>


                {/* GitHub CTA */}
                <div
                    className="mt-12 pt-8
                               border-t border-white/10
                               flex flex-col sm:flex-row
                               items-start sm:items-center
                               justify-between gap-5"
                >

                    <div>

                        <h3 className="font-semibold mb-2">
                            Interested in seeing more?
                        </h3>

                        <p className="text-zinc-400 text-sm">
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
                                   border border-white/10
                                   hover:border-indigo-400/50
                                   hover:bg-indigo-500/10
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