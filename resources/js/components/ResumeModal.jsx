import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

import {
    motion,
    AnimatePresence,
    useReducedMotion,
} from 'motion/react';

import {
    FileText,
    Download,
    ExternalLink,
    X,
} from 'lucide-react';


const resumeUrl = '/documents/Amirul_Iman_Resume.pdf';


export default function ResumeModal({ isOpen, onClose }) {

    const reduceMotion = useReducedMotion();

    const dialogRef = useRef(null);

    const closeButtonRef = useRef(null);

    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);


    // Prevent background scrolling and manage keyboard navigation
    useEffect(() => {

        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;

        const previousFocus = document.activeElement;

        document.body.style.overflow = 'hidden';

        closeButtonRef.current?.focus();


        const handleKeyDown = (event) => {

            if (event.key === 'Escape') {

                onCloseRef.current();

            }

            if (event.key === 'Tab') {

                const elements =
                    dialogRef.current?.querySelectorAll(
                        'a[href], button:not([disabled]), iframe'
                    );

                if (!elements?.length) return;

                const first = elements[0];

                const last = elements[elements.length - 1];

                if (
                    event.shiftKey &&
                    document.activeElement === first
                ) {

                    event.preventDefault();

                    last.focus();

                } else if (
                    !event.shiftKey &&
                    document.activeElement === last
                ) {

                    event.preventDefault();

                    first.focus();

                }

            }

        };


        document.addEventListener('keydown', handleKeyDown);


        return () => {

            document.body.style.overflow = previousOverflow;

            document.removeEventListener(
                'keydown',
                handleKeyDown
            );

            previousFocus?.focus();

        };

    }, [isOpen]);


    return createPortal(

        <AnimatePresence>

            {isOpen && (

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.25,
                    }}
                    onClick={onClose}
                    className="fixed inset-0 z-[100]
                               bg-black/50 dark:bg-black/70 backdrop-blur-md
                               flex items-center justify-center
                               p-3 sm:p-6 lg:p-10"
                >

                    {/* Modal Container */}
                    <motion.div
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="resume-modal-title"
                        initial={reduceMotion ? false : {
                            opacity: 0,
                            scale: 0.95,
                            y: 20,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                        }}
                        exit={reduceMotion ? {
                            opacity: 0,
                        } : {
                            opacity: 0,
                            scale: 0.95,
                            y: 20,
                        }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.25,
                        }}
                        onClick={(event) => event.stopPropagation()}
                        className="w-full max-w-5xl
                                   h-[92dvh] sm:h-[88dvh]
                                   flex flex-col
                                   bg-surface
                                   border border-line
                                   rounded-2xl sm:rounded-3xl
                                   shadow-2xl overflow-hidden"
                    >

                        {/* Modal Header */}
                        <div className="flex items-center
                                        justify-between gap-3
                                        p-4 sm:p-6
                                        border-b border-line">

                            <div className="flex items-center gap-3">

                                <div className="w-11 h-11 sm:w-12 sm:h-12
                                                rounded-xl
                                                bg-accent-soft
                                                flex items-center
                                                justify-center shrink-0">

                                    <FileText
                                        size={24}
                                        className="text-accent"
                                    />

                                </div>

                                <div>

                                    <h2
                                        id="resume-modal-title"
                                        className="text-lg sm:text-xl
                                                   font-semibold
                                                   text-[color:var(--foreground)]"
                                    >

                                        My Resume

                                    </h2>

                                    <p className="text-xs sm:text-sm
                                                  text-[color:var(--secondary)]">

                                        Amirul Iman · Curriculum Vitae

                                    </p>

                                </div>

                            </div>


                            {/* Close Button */}
                            <button
                                ref={closeButtonRef}
                                type="button"
                                onClick={onClose}
                                aria-label="Close resume preview"
                                className="w-10 h-10 shrink-0
                                           rounded-xl
                                           bg-surface-alt
                                           border border-line
                                           text-[color:var(--secondary)]
                                           hover:text-[color:var(--foreground)]
                                           hover:bg-surface-hover
                                           flex items-center
                                           justify-center
                                           transition-colors"
                            >

                                <X size={21} />

                            </button>

                        </div>


                        {/* PDF Preview */}
                        <div className="flex-1 min-h-0
                                        bg-surface-alt
                                        p-2 sm:p-4">

                            <iframe
                                src={resumeUrl}
                                title="Amirul Iman Resume PDF"
                                className="w-full h-full
                                           rounded-lg
                                           border border-line
                                           bg-white"
                            />

                        </div>


                        {/* Modal Footer */}
                        <div className="p-4 sm:p-5
                                        border-t border-line">

                            <div className="flex flex-col
                                            sm:flex-row
                                            sm:items-center
                                            sm:justify-between
                                            gap-3">

                                <p className="text-xs text-[color:var(--muted)]
                                              text-center sm:text-left">

                                    PDF Document · Resume

                                </p>


                                <div className="flex flex-col
                                                sm:flex-row gap-3">

                                    {/* Open in New Tab */}
                                    <a
                                        href={resumeUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex
                                                   items-center
                                                   justify-center
                                                   gap-2 px-4 py-3
                                                   rounded-xl
                                                   bg-surface-alt
                                                   border border-line
                                                   text-[color:var(--secondary)]
                                                   hover:text-[color:var(--foreground)]
                                                   hover:bg-surface-hover
                                                   text-sm font-medium
                                                   transition-colors"
                                    >

                                        <ExternalLink size={17} />

                                        Open in New Tab

                                    </a>


                                    {/* Download Resume */}
                                    <a
                                        href={resumeUrl}
                                        download="Amirul_Iman_Resume.pdf"
                                        className="inline-flex
                                                   items-center
                                                   justify-center
                                                   gap-2 px-5 py-3
                                                   rounded-xl
                                                   bg-indigo-600
                                                   hover:bg-indigo-700
                                                   text-white
                                                   text-sm font-medium
                                                   transition-colors"
                                    >

                                        <Download size={18} />

                                        Download Resume

                                    </a>

                                </div>

                            </div>

                        </div>

                    </motion.div>

                </motion.div>

            )}

        </AnimatePresence>,

        document.body

    );
}