import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "../components/ScrollReveal";

const Journey = () => {
  const [content, setContent] = useState("");

  useEffect(() => {
    fetch("/content/journey.txt")
      .then((response) => response.text())
      .then((text) => setContent(text))
      .catch(() => setContent("Loading content..."));
  }, []);

  const timelineEvents = [
    {
      year: "2010",
      title: "Foundation",
      description:
        "QB365 Public School School was established with a vision to provide world-class education.",
    },
    {
      year: "2012",
      title: "CBSE Affiliation",
      description:
        "Received official CBSE affiliation, marking our commitment to academic excellence.",
    },
    {
      year: "2015",
      title: "Campus Expansion",
      description:
        "Expanded our facilities with state-of-the-art laboratories and sports complex.",
    },
    {
      year: "2018",
      title: "Digital Initiative",
      description:
        "Launched comprehensive digital learning platform for enhanced education.",
    },
    {
      year: "2020",
      title: "Global Recognition",
      description:
        "Received international recognition for innovative teaching methodologies.",
    },
    {
      year: "2023",
      title: "Sustainability Program",
      description:
        "Implemented eco-friendly campus initiatives and green curriculum.",
    },
  ];

  return (
    <div className="pt-16">
      {/* Opening Section */}
      <section
        className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/Journey/JourneyImg1.jpg")',
          preload="auto"
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(203, 198, 198, 0.9)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div>
                <motion.h1
                  className="font-display text-5xl md:text-7xl font-bold text-gray-900 leading-tight"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.2 }}
                >
                  Our
                  <span className="text-accent-primary block">Journey</span>
                </motion.h1>
                <motion.p
                  className="text-xl text-gray-600 mt-6 leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.4 }}
                >
                  From humble beginnings to educational excellence, discover the
                  story that shaped generations of learners.
                </motion.p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="relative">
                <div className="absolute inset-0 bg-accent-primary/10 rounded-lg transform rotate-3"></div>
                <div className="relative bg-white p-8 rounded-lg shadow-xl">
                  <blockquote className="text-lg italic text-gray-700">
                    "Education is not preparation for life; education is life
                    itself. At Vritika, we don't just teach subjects, we nurture
                    souls."
                  </blockquote>
                  <cite className="block mt-4 text-accent-primary font-semibold">
                    — Dr. Meera Sharma, Founder Principal
                  </cite>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Milestones of Excellence
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Each year has been a stepping stone towards our mission of
                holistic education
              </p>
            </div>
          </ScrollReveal>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-accent-primary/20"></div>

            {timelineEvents.map((event, index) => (
              <ScrollReveal key={event.year} delay={index * 0.1}>
                <div
                  className={`flex items-center mb-12 ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div
                    className={`w-1/2 ${
                      index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"
                    }`}
                  >
                    <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-accent-primary">
                      <div className="text-accent-primary font-bold text-2xl font-display mb-2">
                        {event.year}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {event.title}
                      </h3>
                      <p className="text-gray-600">{event.description}</p>
                    </div>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-accent-primary rounded-full border-4 border-white shadow-lg"></div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-accent-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <ScrollReveal delay={0}>
              <div className="text-center p-8 bg-white rounded-lg shadow-lg">
                <h3 className="font-display text-2xl font-bold text-accent-primary mb-4">
                  Vision
                </h3>
                <p className="text-gray-600">
                  To be a globally recognized institution that nurtures
                  confident, compassionate, and capable individuals ready to
                  lead tomorrow's world.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="text-center p-8 bg-white rounded-lg shadow-lg">
                <h3 className="font-display text-2xl font-bold text-accent-primary mb-4">
                  Mission
                </h3>
                <p className="text-gray-600">
                  To provide holistic education that develops critical thinking,
                  creativity, and character while fostering a love for lifelong
                  learning.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="text-center p-8 bg-white rounded-lg shadow-lg">
                <h3 className="font-display text-2xl font-bold text-accent-primary mb-4">
                  Values
                </h3>
                <p className="text-gray-600">
                  Excellence, Integrity, Innovation, Inclusivity, and Empathy
                  form the cornerstone of everything we do at Vritika.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Journey;
