import { useState, useEffect } from 'react';

export default function useScrollSpy(sectionIds, offset = 120) {

    const [activeSection, setActiveSection] = useState(
        sectionIds[0] || 'home'
    );

    useEffect(() => {

        let frameId = null;

        const updateActiveSection = () => {

            const sections = sectionIds
                .map((id) => document.getElementById(id))
                .filter(Boolean);

            if (!sections.length) return;

            const scrollPosition = window.scrollY + offset;

            let currentSection = sections[0].id;

            for (const section of sections) {

                const sectionTop =
                    section.getBoundingClientRect().top
                    + window.scrollY;

                if (scrollPosition >= sectionTop) {

                    currentSection = section.id;

                }

            }

            // Ensure the final section is active
            // when the visitor reaches the bottom.
            const pageHeight =
                document.documentElement.scrollHeight;

            const isScrollable =
                pageHeight > window.innerHeight + 10;

            const isAtBottom =
                window.scrollY + window.innerHeight
                >= pageHeight - 10;

            if (isScrollable && isAtBottom) {

                currentSection =
                    sections[sections.length - 1].id;

            }

            setActiveSection(currentSection);

        };


        const handleScroll = () => {

            if (frameId !== null) return;

            frameId = window.requestAnimationFrame(() => {

                updateActiveSection();

                frameId = null;

            });

        };


        updateActiveSection();

        window.addEventListener(
            'scroll',
            handleScroll,
            { passive: true }
        );

        window.addEventListener(
            'resize',
            handleScroll
        );


        return () => {

            window.removeEventListener(
                'scroll',
                handleScroll
            );

            window.removeEventListener(
                'resize',
                handleScroll
            );

            if (frameId !== null) {

                window.cancelAnimationFrame(frameId);

            }

        };

    }, [sectionIds, offset]);


    return activeSection;

}