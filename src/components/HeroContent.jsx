import { motion } from 'framer-motion';

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
    }),
};

function StarIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <defs>
                <linearGradient id="starGrad" x1="0" y1="0" x2="16" y2="16" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#3B82F6" />
                    <stop offset="1" stopColor="#6366F1" />
                </linearGradient>
            </defs>
            <path
                d="M8 1l1.796 3.64L14 5.27l-3 2.924.708 4.13L8 10.36l-3.708 1.964L5 8.194 2 5.27l4.204-.63L8 1z"
                fill="url(#starGrad)"
            />
        </svg>
    );
}

export default function HeroContent() {
    return (
        <section className="relative z-10 flex flex-col items-center text-center pt-40 md:pt-52 pb-16 md:pb-24 px-4">
            {/* Trusted Badge */}


            {/* Headline */}
            <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={1}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-[80px] font-bold leading-[1.05] tracking-tight max-w-4xl"
            >
                Use All{' '}
                <span
                    className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent px-2"
                    style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}
                >
                    AI MODELS
                </span>

                <br />
                In Just One Platform
            </motion.h1>

            {/* Subhead */}

            <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={2}
                className="mt-10 md:mt-20 text-3xl md:text-5xl font-bold bg-gradient-to-r from-blue-300 via-indigo-400 to-purple-400 bg-clip-text text-transparent px-4"
                style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}
            >
                JOIN WAITLIST TODAY
            </motion.p>
            <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={2}
                className="mt-4 md:mt-2 text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed whitespace-nowrap"
                style={{ fontFamily: 'Manrope, sans-serif' }}
            >
                Unlock access to <span className="font-bold text-red-500">Seedance 2.0</span> and <span className="font-bold text-red-500">Claude 4.6 Opus</span>
            </motion.p>
            {/* Beehiiv Subscription Form */}
            <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={3}
                className="mt-8 md:mt-8"
            >
                <iframe
                    src="https://subscribe-forms.beehiiv.com/6fa5b200-35d6-4046-bd1e-f2d736e025f8"
                    className="beehiiv-embed shadow-[0_4px_32px_rgba(255,255,255,0.1)]"
                    data-test-id="beehiiv-embed"
                    frameBorder="0"
                    scrolling="no"
                    style={{
                        width: '400px',
                        height: '47px',
                        margin: '0',
                        borderRadius: '14px',
                        backgroundColor: 'transparent',
                        maxWidth: '100%',
                    }}
                />
            </motion.div>
            <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={2}
                className="mt-4 md:mt-8 text-gray-400 text-base md:text-lg max-w-2xl leading-relaxed flex flex-wrap items-center justify-center gap-x-2"
                style={{ fontFamily: 'Manrope, sans-serif' }}
            >
                <span>The first 1,000 spots get</span>
                <span
                    className="text-lg md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-300 via-indigo-400 to-purple-400 bg-clip-text text-transparent inline-block px-2"
                    style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic' }}
                >
                    2 months of Pro Plan FREE
                </span>
                <span>
                    (worth <span className="text-xl md:text-2xl text-red-500 font-bold line-through">$98</span>)!
                </span>
            </motion.p>
        </section>
    );
}
