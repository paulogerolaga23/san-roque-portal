import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import captainImage from '../assets/pnglogo.png';
import bannerImage from '../assets/brgyhall.jpg';
import BarangayMap from "../Styling/BarangayMap";

const About = () => {
    const [showMore, setShowMore] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);

    const historyParagraphs = [
        "Barangay San Roque was established in the early 1900s, originally a small farming community nestled near the banks of the Marikina River. Over the decades, it evolved from a quiet rural settlement into a bustling urban barangay.",
        "In 1945, during the post-war rebuilding period, San Roque played a vital role in resettling displaced families, offering land and livelihood programs that continue to benefit residents today.",
        "By the 1980s, the barangay saw rapid development with the construction of paved roads, barangay health centers, and public schools. Under the leadership of various captains, particularly in the 2000s, San Roque launched a number of community empowerment projects including clean-up drives, youth leadership programs, and digital literacy workshops.",
        "Today, San Roque continues to thrive as a symbol of unity and progress in Quezon City. Its rich history and resilient spirit are a testament to the strength and dedication of its people.",
    ];

    const speakHistory = () => {
        if (isSpeaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
            return;
        }

        const utterance = new SpeechSynthesisUtterance(historyParagraphs.join(" "));
        utterance.lang = "en-US";
        utterance.rate = 1;
        utterance.onend = () => setIsSpeaking(false);

        setIsSpeaking(true);
        window.speechSynthesis.speak(utterance);
    };

    return (
        <div className="flex flex-col">

            {/* Hero Banner */}
            <div
                className="relative h-[40vh] md:h-[60vh] bg-cover bg-center"
                style={{ backgroundImage: `url(${bannerImage})` }}
            >
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="text-white text-4xl md:text-6xl font-bold tracking-widest"
                    >
                        About <span className="text-emerald-400">Us</span>
                    </motion.h1>
                </div>
            </div>

            {/* Captain Section */}
            <motion.section
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="p-8 max-w-6xl mx-auto"
            >
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="bg-white rounded-2xl shadow-2xl overflow-hidden md:flex cursor-pointer"
                    onClick={() => setShowMore(!showMore)}
                >
                    <img
                        src={captainImage}
                        alt="Barangay Captain"
                        className="w-full md:w-1/3 object-cover h-64 md:h-auto transition-all duration-500"
                    />

                    <div className="p-6 md:w-2/3 flex flex-col justify-center">
                        <h2 className="text-3xl font-bold text-emerald-700 mb-1">Hon. Christian Lao Bautista</h2>
                        <p className="text-lg font-medium text-gray-700 mb-2">Barangay Captain, San Roque</p>

                        <AnimatePresence>
                            {showMore ? (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="text-gray-600 space-y-2 overflow-hidden"
                                >
                                    <p>
                                        Hon. Christian Lao Bautista is a dedicated public servant with over 15 years of experience in local governance. Under his leadership, San Roque has seen significant improvements in infrastructure, safety, and community welfare.
                                    </p>
                                    <p>
                                        He remains committed to <span className="font-semibold text-emerald-600">transparency</span>, <span className="font-semibold text-emerald-600">sustainability</span>, and <span className="font-semibold text-emerald-600">inclusive development</span>.
                                    </p>
                                    <div className="text-sm text-gray-700 mt-4 space-y-1">
                                        <p>
                                            <strong>Email:</strong>{' '}
                                            <a href="mailto:juan.delacruz@sanroque.gov.ph" className="text-emerald-600 hover:underline">
                                                juan.delacruz@sanroque.gov.ph
                                            </a>
                                        </p>
                                        <p>
                                            <strong>Phone:</strong>{' '}
                                            <a href="tel:09171234567" className="text-emerald-600 hover:underline">
                                                0917-123-4567
                                            </a>
                                        </p>
                                        <p>
                                            <strong>Office:</strong>{' '}
                                            <a
                                                href="https://www.google.com/maps?q=purok+4,+barangay+197,+Santa+Ana,+Pampanga"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-emerald-600 hover:underline"
                                            >
                                                Barangay Hall, San Roque, Sta Ana, Pampanga
                                            </a>
                                        </p>
                                    </div>
                                </motion.div>
                            ) : (
                                <p className="text-emerald-600 mt-2 font-semibold">Click to know more about the captain...</p>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </motion.section>

            {/* History Section */}
            <motion.section
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                className="bg-gray-100 p-8 md:p-12 rounded-t-3xl shadow-inner space-y-6 max-w-6xl mx-auto"
            >
                <motion.h3
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-2xl md:text-3xl font-bold text-emerald-800"
                >
                    History of Barangay San Roque
                </motion.h3>

                {/* Listen Button */}
                <div className="flex items-center gap-2 mb-4">
                    <button
                        onClick={speakHistory}
                        className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
                    >
                        {isSpeaking ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                        {isSpeaking ? "Stop Narration" : "Listen to History"}
                    </button>
                </div>

                {historyParagraphs.map((para, i) => (
                    <motion.p
                        key={i}
                        initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 * i }}
                        className="text-gray-700 leading-relaxed text-justify"
                    >
                        {para}
                    </motion.p>
                ))}
            </motion.section>

            {/* Map */}
            <div className="">
                <BarangayMap />
            </div>
        </div>
    );
};

export default About;
