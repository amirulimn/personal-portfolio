import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

import { motion, AnimatePresence } from 'motion/react';

import {
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    Maximize2,
    X,
    ImageIcon,
    CheckCircle2,
    Star,
    Globe,
} from 'lucide-react';

import { FaGithub } from 'react-icons/fa';


function ProjectImage({ src, alt, className = '' }) {

    const [failed, setFailed] = useState(false);

    if (failed) {
        return (
            <div
                className={`flex flex-col items-center
                            justify-center gap-3
                            bg-surface-alt text-[var(--muted)]
                            ${className}`}
            >
                <ImageIcon size={36} />

                <span className="text-xs text-center px-3">
                    Screenshot coming soon
                </span>
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className={className}
        />
    );
}


export default function ProjectCard({ project }) {

    const [activeImage, setActiveImage] = useState(0);

    const [isFullscreen, setIsFullscreen] = useState(false);

    const images = project.images ?? [];

    const currentImage = images[activeImage];

    const nextImage = () => {
        setActiveImage(
            (previous) => (previous + 1) % images.length
        );
    };

    const previousImage = () => {
        setActiveImage(
            (previous) =>
                (previous - 1 + images.length) % images.length
        );
    };


    // Fullscreen keyboard navigation
    useEffect(() => {

        if (!isFullscreen) return;

        const handleKeyDown = (event) => {

            if (event.key === 'Escape') {
                setIsFullscreen(false);
            }

            if (event.key === 'ArrowRight' && images.length > 1) {
                setActiveImage(
                    (previous) => (previous + 1) % images.length
                );
            }

            if (event.key === 'ArrowLeft' && images.length > 1) {
                setActiveImage(
                    (previous) =>
                        (previous - 1 + images.length) % images.length
                );
            }
        };

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };

    }, [isFullscreen, images.length]);


    return (
        <>
            <article
                className="rounded-3xl overflow-hidden
                           border border-line
                           bg-surface
                           hover:border-accent/30
                           transition-colors duration-300"
            >

                <div className="grid grid-cols-1 lg:grid-cols-2">

                    {/* Project Gallery */}
                    <div
                        className="min-w-0 p-4 sm:p-6
                                   bg-surface-alt
                                   border-b lg:border-b-0
                                   lg:border-r border-line"
                    >

                        {/* Browser Window */}
                        <div
                            className="rounded-xl overflow-hidden
                                       border border-line
                                       bg-surface-alt"
                        >

                            {/* Browser Header */}
                            <div
                                className="flex items-center
                                           justify-between gap-3
                                           px-4 py-3
                                           border-b border-line"
                            >

                                <div className="flex gap-1.5 shrink-0">

                                    <span className="w-2.5 h-2.5 rounded-full bg-red-500" />

                                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />

                                    <span className="w-2.5 h-2.5 rounded-full bg-green-500" />

                                </div>

                                <span
                                    className="text-xs text-[var(--muted)]
                                               truncate"
                                >
                                    {currentImage?.caption || 'Project Preview'}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => setIsFullscreen(true)}
                                    disabled={!currentImage}
                                    aria-label="Enlarge screenshot"
                                    className="text-[var(--secondary)]
                                               hover:text-[var(--foreground)]
                                               transition-colors"
                                >
                                    <Maximize2 size={16} />
                                </button>

                            </div>


                            {/* Main Screenshot */}
                            <div
                                className="relative aspect-video
                                           overflow-hidden
                                           bg-surface-alt group"
                            >

                                <AnimatePresence mode="wait">

                                    <motion.div
                                        key={currentImage?.src}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute inset-0"
                                    >

                                        {currentImage && (
                                            <ProjectImage
                                                key={currentImage.src}
                                                src={currentImage.src}
                                                alt={currentImage.caption}
                                                className="w-full h-full
                                                           object-contain"
                                            />
                                        )}

                                    </motion.div>

                                </AnimatePresence>


                                {/* Gallery Navigation */}
                                {images.length > 1 && (
                                    <>
                                        <button
                                            type="button"
                                            onClick={previousImage}
                                            aria-label="Previous screenshot"
                                            className="absolute left-3
                                                       top-1/2 -translate-y-1/2
                                                       p-2 rounded-full
                                                       bg-black/70 text-white
                                                       border border-white/10
                                                       hover:bg-indigo-600
                                                       transition-colors"
                                        >
                                            <ChevronLeft size={20} />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={nextImage}
                                            aria-label="Next screenshot"
                                            className="absolute right-3
                                                       top-1/2 -translate-y-1/2
                                                       p-2 rounded-full
                                                       bg-black/70 text-white
                                                       border border-white/10
                                                       hover:bg-indigo-600
                                                       transition-colors"
                                        >
                                            <ChevronRight size={20} />
                                        </button>
                                    </>
                                )}


                                {/* Image Counter */}
                                {images.length > 0 && (
                                    <div
                                        className="absolute bottom-3 right-3
                                                   px-3 py-1.5
                                                   bg-black/70 text-white
                                                   rounded-full
                                                   text-xs text-white"
                                    >
                                        {activeImage + 1} / {images.length}
                                    </div>
                                )}

                            </div>

                        </div>


                        {/* Screenshot Thumbnails */}
                        <div
                            className="flex gap-3 mt-4
                                       overflow-x-auto pb-2"
                        >

                            {images.map((image, index) => (

                                <button
                                    type="button"
                                    key={image.src}
                                    onClick={() => setActiveImage(index)}
                                    aria-label={`View ${image.caption}`}
                                    aria-pressed={activeImage === index}
                                    className={`
                                        shrink-0 w-24 sm:w-28
                                        rounded-lg overflow-hidden
                                        border-2 transition-all

                                        ${activeImage === index
                                            ? 'border-accent'
                                            : 'border-line opacity-60 hover:opacity-100'
                                        }
                                    `}
                                >

                                    <ProjectImage
                                        src={image.src}
                                        alt={image.caption}
                                        className="w-full aspect-video
                                                   object-cover"
                                    />

                                </button>

                            ))}

                        </div>

                        <p className="text-xs text-[var(--muted)] mt-2">
                            Select a thumbnail to explore the project.
                        </p>

                    </div>


                    {/* Project Information */}
                    <div className="p-6 sm:p-8 lg:p-10">

                        {/* Category and Year */}
                        <div
                            className="flex flex-wrap items-center
                                       gap-2 mb-5"
                        >

                            <span
                                className="px-3 py-1.5
                                           rounded-full text-xs
                                           bg-accent-soft
                                           border border-accent/20
                                           text-[var(--accent)]"
                            >
                                {project.category}
                            </span>

                            <span
                                className="px-3 py-1.5
                                           rounded-full text-xs
                                           bg-surface-alt
                                           text-[var(--secondary)]"
                            >
                                {project.year}
                            </span>

                            {project.featured && (
                                <span
                                    className="flex items-center gap-1.5
                                               text-xs text-amber-700 dark:text-amber-400"
                                >
                                    <Star size={13} fill="currentColor" />
                                    Featured
                                </span>
                            )}

                        </div>


                        {/* Title */}
                        <h3
                            className="text-2xl sm:text-3xl
                                       font-bold tracking-tight mb-2"
                        >
                            {project.title}
                        </h3>

                        <p className="text-[var(--accent)] text-sm mb-5">
                            {project.subtitle}
                        </p>


                        {/* Description */}
                        <p
                            className="text-[var(--secondary)]
                                       text-sm sm:text-base
                                       leading-relaxed mb-6"
                        >
                            {project.description}
                        </p>


                        {/* Project Highlights */}
                        {project.highlights?.length > 0 && (
                            <div className="mb-6">

                                <h4
                                    className="text-xs uppercase
                                               tracking-widest
                                               font-semibold
                                               text-[var(--muted)] mb-4"
                                >
                                    Project Highlights
                                </h4>

                                <div className="space-y-3">

                                    {project.highlights.map((highlight) => (

                                        <div
                                            key={highlight}
                                            className="flex items-start gap-3"
                                        >

                                            <CheckCircle2
                                                size={16}
                                                className="text-[var(--accent)]
                                                           shrink-0 mt-0.5"
                                            />

                                            <span
                                                className="text-sm
                                                           text-[var(--secondary)]"
                                            >
                                                {highlight}
                                            </span>

                                        </div>

                                    ))}

                                </div>

                            </div>
                        )}


                        {/* Technology Stack */}
                        {project.technologies?.length > 0 && (
                            <div className="mb-6">

                                <h4
                                    className="text-xs uppercase
                                               tracking-widest
                                               font-semibold
                                               text-[var(--muted)] mb-4"
                                >
                                    Technologies Used
                                </h4>

                                <div className="flex flex-wrap gap-2">

                                    {project.technologies.map((technology) => (

                                        <span
                                            key={technology}
                                            className="px-3 py-1.5
                                                       text-xs sm:text-sm
                                                       rounded-lg
                                                       bg-surface-alt
                                                       border border-line
                                                       text-[var(--secondary)]
                                                       hover:border-accent/40
                                                       hover:text-[var(--accent)]
                                                       transition-colors"
                                        >
                                            {technology}
                                        </span>

                                    ))}

                                </div>

                            </div>
                        )}


                        {/* Project Links */}
                        {(project.github || project.demo) && (

                            <div
                                className="flex flex-wrap gap-3
                                           pt-5 border-t border-line"
                            >

                                {project.github && (

                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center
                                                   gap-2 px-5 py-3
                                                   rounded-xl
                                                   border border-line
                                                   hover:bg-surface-alt
                                                   transition-colors
                                                   text-sm font-medium"
                                    >
                                        <FaGithub size={18} />
                                        Source Code
                                        <ArrowUpRight size={15} />
                                    </a>

                                )}

                                {project.demo && (

                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center
                                                   gap-2 px-5 py-3
                                                   rounded-xl
                                                   bg-indigo-600
                                                   hover:bg-indigo-600
                                                   text-white
                                                   transition-colors
                                                   text-sm font-medium"
                                    >
                                        <Globe size={18} />
                                        Live Demo
                                        <ArrowUpRight size={15} />
                                    </a>

                                )}

                            </div>

                        )}

                    </div>

                </div>

            </article>


            {/* Fullscreen Image Gallery */}
            {typeof document !== 'undefined' && createPortal(
            <AnimatePresence>

                {isFullscreen && currentImage && (

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Project screenshot gallery"
                        className="fixed inset-0 z-[99999] h-[100dvh] overflow-y-auto overscroll-contain
                                   bg-black/95 text-white backdrop-blur-xl
                                   flex items-center justify-center
                                   px-4 py-20 sm:px-10"
                        onClick={() => setIsFullscreen(false)}
                    >

                        <button
                            type="button"
                            autoFocus
                            onClick={() => setIsFullscreen(false)}
                            aria-label="Close fullscreen"
                            className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 z-10
                                       p-3 rounded-full
                                       bg-white/10 hover:bg-white/20
                                       transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div
                            className="relative w-full max-w-6xl"
                            onClick={(event) => event.stopPropagation()}
                        >

                            <ProjectImage
                                key={currentImage.src}
                                src={currentImage.src}
                                alt={currentImage.caption}
                                className="block w-full max-h-[65dvh] sm:max-h-[75dvh]
                                           object-contain
                                           rounded-xl"
                            />

                            {images.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={previousImage}
                                        aria-label="Previous screenshot"
                                        className="absolute left-2
                                                   top-1/2 -translate-y-1/2
                                                   p-3 rounded-full
                                                   bg-black/70
                                                   hover:bg-indigo-600
                                                   transition-colors"
                                    >
                                        <ChevronLeft size={24} />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={nextImage}
                                        aria-label="Next screenshot"
                                        className="absolute right-2
                                                   top-1/2 -translate-y-1/2
                                                   p-3 rounded-full
                                                   bg-black/70
                                                   hover:bg-indigo-600
                                                   transition-colors"
                                    >
                                        <ChevronRight size={24} />
                                    </button>
                                </>
                            )}

                            <p className="text-center text-zinc-400 mt-5">

                                {currentImage.caption}

                                <span className="ml-3 text-zinc-400">
                                    {activeImage + 1} / {images.length}
                                </span>

                            </p>

                        </div>

                    </motion.div>

                )}

            </AnimatePresence>,
            document.body
            )}

        </>
    );
}