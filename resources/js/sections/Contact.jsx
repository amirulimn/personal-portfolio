import axios from 'axios';
import { useState, useEffect } from 'react';

import { motion, useReducedMotion } from 'motion/react';

import {
    Mail,
    MapPin,
    Copy,
    Check,
    ArrowUpRight,
    Send,
    MessageSquare,
    BriefcaseBusiness,
    LoaderCircle,
} from 'lucide-react';

import {
    FaGithub,
    FaLinkedin,
} from 'react-icons/fa';


const contactInfo = {
    email: 'amiruliman7474@gmail.com',
    location: 'Selangor, Malaysia',
    linkedin: 'https://www.linkedin.com/in/amirulimn/',
    github: 'https://github.com/amirulimn',
};


const subjects = [
    'Job Opportunity',
    'Project Collaboration',
    'Freelance Inquiry',
    'General Inquiry',
    'Other',
];

const inputStyle = `
    w-full px-4 py-3.5
    rounded-xl
    bg-surface-alt
    border border-line
    text-[color:var(--foreground)] text-sm
    placeholder:text-[color:var(--muted)]
    outline-none
    focus:border-accent
    focus:ring-2
    focus:ring-accent/20
    transition-all duration-300
`;


export default function Contact() {

    const reduceMotion = useReducedMotion();

    const [copied, setCopied] = useState(false);

    const [status, setStatus] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [statusType, setStatusType] = useState('');
    const [errors, setErrors] = useState({});

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '',

    });

    // Reset copied indicator
    useEffect(() => {

        if (!copied) return;

        const timer = setTimeout(() => {
            setCopied(false);
        }, 2000);

        return () => clearTimeout(timer);

    }, [copied]);


    // Copy email address
    const copyEmail = async () => {

        try {

            await navigator.clipboard.writeText(
                contactInfo.email
            );

            setCopied(true);

        } catch {

            setStatus(
                'Unable to copy automatically. Please copy the email address manually.'
            );

        }

    };


    // Handle form input
    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: undefined,
        }));

        setStatus('');
        setStatusType('');
    };


    // Open email application
    // Submit contact form to Laravel backend
    const handleSubmit = async (event) => {

        event.preventDefault();

        if (isSubmitting) return;

        setIsSubmitting(true);
        setStatus('');
        setStatusType('');
        setErrors({});

        try {

            const response = await axios.post('/contact', formData, {
                headers: {
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': document
                        .querySelector('meta[name="csrf-token"]')
                        ?.getAttribute('content'),
                },
            });

            setStatus(response.data.message);
            setStatusType('success');

            // Reset form after successful submission
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: '',
                website: '',
            });

        } catch (error) {

            setStatusType('error');

            if (error.response?.status === 422) {

                setErrors(error.response.data.errors || {});
                setStatus('Please check the highlighted fields.');

            } else if (error.response?.status === 429) {

                setStatus('Too many requests. Please try again in a minute.');

            } else if (error.response?.status === 419) {

                setStatus('Your session has expired. Please refresh the page.');

            } else {

                setStatus('Unable to send your message. Please try again later.');

            }

        } finally {

            setIsSubmitting(false);

        }
    };


    return (
        <section
            id="contact"
            className="relative py-20 sm:py-24
                    lg:py-32 overflow-hidden"
        >

            {/* Background Glow */}
            <div
                aria-hidden="true"
                className="absolute bottom-0 right-0
                           w-80 h-80 sm:w-96 sm:h-96
                           bg-indigo-600/10
                           rounded-full blur-[120px]
                           pointer-events-none"
            />


            <div className="relative max-w-7xl mx-auto
                            px-5 sm:px-8 lg:px-12">


                {/* Section Heading */}
                <motion.div
                    initial={reduceMotion ? false : {
                        opacity: 0,
                        y: 20
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0
                    }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-10 sm:mb-14"
                >

                    <p className="text-accent text-sm
                                  font-medium tracking-widest mb-4">

                        06 / CONTACT

                    </p>

                    <h2 className="text-3xl sm:text-4xl
                                   lg:text-5xl font-bold
                                   tracking-tight mb-4 text-[color:var(--foreground)]">

                        Let's build something together
                        <span className="text-accent">.</span>

                    </h2>

                    <p className="text-[color:var(--secondary)]
                                  max-w-2xl leading-relaxed">

                        Have an opportunity, project idea or simply
                        want to connect? I'm always open to meaningful
                        conversations and new possibilities.

                    </p>

                </motion.div>


                {/* Contact Layout */}
                <div className="grid grid-cols-1
                                lg:grid-cols-5
                                gap-5 lg:gap-8
                                items-start">


                    {/* Left Side - Contact Information */}
                    <motion.div
                        initial={reduceMotion ? false : {
                            opacity: 0,
                            x: -20
                        }}
                        whileInView={{
                            opacity: 1,
                            x: 0
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-2 space-y-5"
                    >


                        {/* Availability Card */}
                        <div className="rounded-2xl
                                        border border-emerald-500/20
                                        bg-emerald-500/5
                                        p-5 sm:p-6">

                            <div className="flex items-center
                                            gap-3 mb-4">

                                <span className="relative flex
                                                 h-3 w-3 shrink-0">

                                    <span className="animate-ping
                                                     absolute inline-flex
                                                     h-full w-full
                                                     rounded-full
                                                     bg-emerald-600 dark:bg-emerald-400
                                                     opacity-75" />

                                    <span className="relative inline-flex
                                                     rounded-full h-3 w-3
                                                     bg-emerald-600 dark:bg-emerald-400" />

                                </span>

                                <span className="text-emerald-700 dark:text-emerald-400
                                                 text-sm font-medium">

                                    Available for opportunities

                                </span>

                            </div>

                            <h3 className="text-xl font-semibold mb-3 text-[color:var(--foreground)]">

                                Open to work

                            </h3>

                            <p className="text-[color:var(--secondary)] text-sm
                                          leading-relaxed">

                                Currently seeking opportunities where
                                I can contribute my technical skills,
                                grow professionally and create
                                meaningful digital solutions.

                            </p>

                        </div>


                        {/* Contact Details */}
                        <div className="rounded-2xl
                                        border border-line
                                        bg-surface
                                        p-5 sm:p-7">

                            <MessageSquare
                                size={28}
                                className="text-accent mb-5"
                            />

                            <h3 className="text-xl font-semibold mb-3 text-[color:var(--foreground)]">

                                Get in touch

                            </h3>

                            <p className="text-[color:var(--secondary)] text-sm
                                          leading-relaxed mb-7">

                                Feel free to reach out through any
                                of the platforms below.

                            </p>


                            {/* Email */}
                            <div className="flex items-center gap-3
                                            py-4 border-b
                                            border-line">

                                <div className="w-11 h-11 shrink-0
                                                rounded-xl
                                                bg-accent-soft
                                                flex items-center
                                                justify-center">

                                    <Mail
                                        size={21}
                                        className="text-accent"
                                    />

                                </div>

                                <div className="flex-1 min-w-0">

                                    <p className="text-xs
                                                  text-[color:var(--muted)] mb-1">
                                        Email
                                    </p>

                                    <a
                                        href={`mailto:${contactInfo.email}`}
                                        className="text-sm text-[color:var(--foreground)]
                                                   break-all
                                                   hover:text-accent
                                                   transition-colors"
                                    >

                                        {contactInfo.email}

                                    </a>

                                </div>

                                <button
                                    type="button"
                                    onClick={copyEmail}
                                    aria-label="Copy email address"
                                    title={copied ? 'Copied!' : 'Copy email'}
                                    className="p-2 rounded-lg
                                               shrink-0
                                               text-[color:var(--secondary)]
                                               hover:bg-surface-hover
                                               hover:text-[color:var(--foreground)]
                                               transition-colors"
                                >

                                    {copied ? (

                                        <Check
                                            size={18}
                                            className="text-emerald-700 dark:text-emerald-400"
                                        />

                                    ) : (

                                        <Copy size={18} />

                                    )}

                                </button>

                            </div>


                            {/* Location */}
                            <div className="flex items-center gap-3
                                            py-4 border-b
                                            border-line">

                                <div className="w-11 h-11 shrink-0
                                                rounded-xl
                                                bg-accent-soft
                                                flex items-center
                                                justify-center">

                                    <MapPin
                                        size={21}
                                        className="text-accent"
                                    />

                                </div>

                                <div>

                                    <p className="text-xs
                                                  text-[color:var(--muted)] mb-1">
                                        Location
                                    </p>

                                    <p className="text-sm text-[color:var(--foreground)]">
                                        {contactInfo.location}
                                    </p>

                                </div>

                            </div>


                            {/* Employment Preference */}
                            <div className="flex items-center
                                            gap-3 py-4">

                                <div className="w-11 h-11 shrink-0
                                                rounded-xl
                                                bg-accent-soft
                                                flex items-center
                                                justify-center">

                                    <BriefcaseBusiness
                                        size={21}
                                        className="text-accent"
                                    />

                                </div>

                                <div>

                                    <p className="text-xs
                                                  text-[color:var(--muted)] mb-1">

                                        Employment

                                    </p>

                                    <p className="text-sm text-[color:var(--foreground)]">

                                        Full-time Opportunities

                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* Social Links */}
                        <div className="grid grid-cols-2 gap-3">

                            <motion.a
                                whileHover={reduceMotion
                                    ? undefined
                                    : { y: -4 }}
                                href={contactInfo.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center
                                           justify-between gap-2
                                           p-4 sm:p-5
                                           rounded-2xl
                                           border border-line
                                           bg-surface
                                           hover:border-[#0A66C2]/50
                                           hover:bg-[#0A66C2]/10
                                           transition-colors"
                            >

                                <FaLinkedin
                                    size={25}
                                    className="text-[#0A66C2] dark:text-[#70B5F9]"
                                />

                                <span className="text-sm font-medium text-[color:var(--foreground)]">

                                    LinkedIn

                                </span>

                                <ArrowUpRight
                                    size={15}
                                    className="text-[color:var(--muted)]
                                               group-hover:text-[color:var(--foreground)]"
                                />

                            </motion.a>


                            <motion.a
                                whileHover={reduceMotion
                                    ? undefined
                                    : { y: -4 }}
                                href={contactInfo.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center
                                           justify-between gap-2
                                           p-4 sm:p-5
                                           rounded-2xl
                                           border border-line
                                           bg-surface
                                           hover:border-accent/40
                                           hover:bg-surface-hover
                                           transition-colors"
                            >

                                <FaGithub size={25} className="text-[color:var(--foreground)]" />

                                <span className="text-sm font-medium text-[color:var(--foreground)]">

                                    GitHub

                                </span>

                                <ArrowUpRight
                                    size={15}
                                    className="text-[color:var(--muted)]
                                               group-hover:text-[color:var(--foreground)]"
                                />

                            </motion.a>

                        </div>

                    </motion.div>


                    {/* Right Side - Contact Form */}
                    <motion.div
                        initial={reduceMotion ? false : {
                            opacity: 0,
                            x: 20
                        }}
                        whileInView={{
                            opacity: 1,
                            x: 0
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-3
                                   rounded-3xl
                                   border border-line
                                   bg-surface
                                   p-5 sm:p-8 lg:p-10"
                    >

                        <div className="w-12 h-12
                                        rounded-xl
                                        bg-accent-soft
                                        flex items-center
                                        justify-center mb-5">

                            <Send
                                size={24}
                                className="text-accent"
                            />

                        </div>

                        <h3 className="text-2xl sm:text-3xl
                                       font-semibold mb-3 text-[color:var(--foreground)]">

                            Send me a message

                        </h3>

                        <p className="text-[color:var(--secondary)] text-sm
                                      leading-relaxed mb-8">

                            Fill in the form below and let's start
                            a conversation.

                        </p>


                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >

                        {/* Honeypot Spam Protection */}
                        <div hidden aria-hidden="true">
                            <label htmlFor="contact-hp">
                                Leave this field empty
                            </label>

                            <input
                                id="contact-hp"
                                type="text"
                                name="website"
                                value={formData.website}
                                onChange={handleChange}
                                tabIndex={-1}
                                autoComplete="off"
                            />
                        </div>

                            {/* Name and Email */}
                            <div className="grid grid-cols-1
                                            sm:grid-cols-2 gap-5">

                                <div>

                                    <label
                                        htmlFor="contact-name"
                                        className="block text-sm
                                                   font-medium mb-2 text-[color:var(--foreground)]"
                                    >

                                        Your Name
                                        <span className="text-accent ml-1">
                                            *
                                        </span>

                                    </label>

                                    <input
                                        id="contact-name"
                                        type="text"
                                        name="name"
                                        autoComplete="name"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={inputStyle}
                                        maxLength={100}
                                        required
                                    />
                                    {/* Validation Error */}
                                    {errors.name && (
                                        <p className="mt-2 text-xs text-red-700 dark:text-red-400">
                                            {errors.name[0]}
                                        </p>
                                    )}
                                </div>


                                <div>

                                    <label
                                        htmlFor="contact-email"
                                        className="block text-sm
                                                   font-medium mb-2 text-[color:var(--foreground)]"
                                    >

                                        Email Address
                                        <span className="text-accent ml-1">
                                            *
                                        </span>

                                    </label>

                                    <input
                                        id="contact-email"
                                        type="email"
                                        name="email"
                                        autoComplete="email"
                                        placeholder="john@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={inputStyle}
                                        maxLength={254}
                                        required
                                    />

                                    {/* Validation Error */}
                                    {errors.email && (
                                    <p className="mt-2 text-xs text-red-700 dark:text-red-400">
                                        {errors.email[0]}
                                    </p>
                                )}
                                </div>

                            </div>


                            {/* Subject */}
                            <div>

                                <label
                                    htmlFor="contact-subject"
                                    className="block text-sm
                                               font-medium mb-2 text-[color:var(--foreground)]"
                                >

                                    Subject
                                    <span className="text-accent ml-1">
                                        *
                                    </span>

                                </label>

                                <select
                                    id="contact-subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className={`${inputStyle} cursor-pointer`}
                                    required
                                >

                                    <option value="" disabled>

                                        Select a subject

                                    </option>

                                    {subjects.map((subject) => (

                                        <option
                                            key={subject}
                                            value={subject}
                                            className="bg-surface text-[color:var(--foreground)]"
                                        >

                                            {subject}

                                        </option>

                                    ))}

                                </select>

                                {/* Validation Error */}
                                {errors.subject && (
                                    <p className="mt-2 text-xs text-red-700 dark:text-red-400">
                                        {errors.subject[0]}
                                    </p>
                                )}
                            </div>


                            {/* Message */}
                            <div>

                                <label
                                    htmlFor="contact-message"
                                    className="block text-sm
                                               font-medium mb-2 text-[color:var(--foreground)]"
                                >

                                    Your Message
                                    <span className="text-accent ml-1">
                                        *
                                    </span>

                                </label>

                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows={7}
                                    placeholder="Tell me what's on your mind..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    maxLength={2000}
                                    className={`${inputStyle} resize-y min-h-40`}
                                    required
                                />
                                
                                {/* Validation Error */}
                                {errors.message && (
                                <p className="mt-2 text-xs text-red-700 dark:text-red-400">
                                    {errors.message[0]}
                                </p>
                            )}

                                <p className="text-right
                                              text-xs text-[color:var(--muted)] mt-2">

                                    {formData.message.length} / 2000

                                </p>

                            </div>


                            {/* Submit Button */}
                            <motion.button

                                type="submit"

                                disabled={isSubmitting}

                                whileHover={
                                    reduceMotion || isSubmitting
                                        ? undefined
                                        : { y: -2 }
                                }

                                whileTap={
                                    reduceMotion || isSubmitting
                                        ? undefined
                                        : { scale: 0.98 }
                                }

                                className="
                                    group w-full
                                    flex items-center
                                    justify-center gap-3
                                    px-6 py-4
                                    rounded-xl
                                    bg-indigo-600
                                    hover:bg-indigo-700
                                    text-white font-semibold
                                    transition-colors
                                    disabled:opacity-60
                                    disabled:cursor-not-allowed
                                    cursor-pointer
                                "
                            >

                                {isSubmitting ? (

                                    <>
                                        <LoaderCircle
                                            size={18}
                                            className="animate-spin"
                                        />

                                        Sending Message...
                                    </>

                                ) : (

                                    <>
                                        Send Message

                                        <Send
                                            size={18}
                                            className="
                                                group-hover:translate-x-1
                                                group-hover:-translate-y-1
                                                transition-transform
                                            "
                                        />
                                    </>

                                )}

                            </motion.button>


                            {/* Form Status */}
                            {status && (

                                <motion.div

                                    initial={{ opacity: 0, y: 5 }}

                                    animate={{ opacity: 1, y: 0 }}

                                    role="status"

                                    className={`
                                        flex items-start gap-3
                                        text-sm rounded-xl p-4 border

                                        ${statusType === 'success'
                                            ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                                            : statusType === 'error'
                                                ? 'text-red-700 dark:text-red-400 bg-red-500/10 border-red-500/20'
                                                : 'text-accent bg-accent-soft border-accent/20'
                                        }
                                    `}
                                >

                                    {statusType === 'success' && (
                                        <Check size={20} className="shrink-0" />
                                    )}

                                    <span>{status}</span>

                                </motion.div>

                            )}

                        <p className="text-center text-xs text-[color:var(--muted)]">
                            Your information will only be used to respond
                            to your inquiry.
                        </p>
                        </form>

                    </motion.div>

                </div>

            </div>

        </section>
    );
}