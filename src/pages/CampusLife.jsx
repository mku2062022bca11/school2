import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "../components/ScrollReveal";
import { BookOpen, Users, Zap, Palette, Music, Trophy } from "lucide-react";

const CampusLife = () => {
  const [content, setContent] = useState("");

  useEffect(() => {
    fetch("/content/campus-life.txt")
      .then((response) => response.text())
      .then((text) => setContent(text))
      .catch(() => setContent("Loading content..."));
  }, []);

  const campusAreas = [
    {
      title: "Smart Classrooms",
      description:
        "Technology-enabled learning spaces with interactive whiteboards, projectors, and high-speed internet connectivity.",
      image:
        "./CampusLife/CampusImg2.webp",
      icon: BookOpen,
      features: [
        "Interactive whiteboards",
        "Audio-visual systems",
        "Climate controlled",
        "25 students per class",
      ],
    },
    {
      title: "Modern Library",
      description:
        "A vast collection of books, digital resources, and quiet study spaces fostering a love for reading and research.",
      image:
        "./CampusLife/CampusImg3.jpeg",
      icon: BookOpen,
      features: [
        "15,000+ books",
        "Digital library access",
        "Reading corners",
        "Research assistance",
      ],
    },
    {
      title: "Science Laboratories",
      description:
        "State-of-the-art physics, chemistry, and biology labs equipped with modern instruments and safety measures.",
      image:
        "./CampusLife/CampusImg4.webp",
      icon: Zap,
      features: [
        "Advanced equipment",
        "Safety protocols",
        "Hands-on experiments",
        "Research projects",
      ],
    },
    {
      title: "Art & Craft Studios",
      description:
        "Creative spaces designed to nurture artistic talents with various art forms and mediums.",
      image:
        "./CampusLife/CampusImg5.webp",
      icon: Palette,
      features: [
        "Painting studios",
        "Pottery wheel",
        "Craft materials",
        "Exhibition space",
      ],
    },
    {
      title: "Music & Dance Rooms",
      description:
        "Acoustically designed spaces for vocal and instrumental music practice, along with dance rehearsals.",
      image:
        "./CampusLife/CampusImg6.webp",
      icon: Music,
      features: [
        "Sound-proof rooms",
        "Musical instruments",
        "Recording facilities",
        "Performance stage",
      ],
    },
    {
      title: "Sports Complex",
      description:
        "Comprehensive sports facilities including playground, courts, and indoor games for physical development.",
      image:
        "./CampusLife/CampusImg7.jpeg",
      icon: Trophy,
      features: [
        "Multi-purpose court",
        "Swimming pool",
        "Gymnasium",
        "Outdoor playground",
      ],
    },
  ];

  const dailySchedule = [
    { time: "8:00 AM", activity: "Morning Assembly & Prayer" },
    { time: "8:30 AM", activity: "First Period Begins" },
    { time: "10:30 AM", activity: "Healthy Break Time" },
    { time: "11:00 AM", activity: "Academic Sessions Continue" },
    { time: "1:00 PM", activity: "Lunch & Recreation" },
    { time: "2:00 PM", activity: "Afternoon Classes" },
    { time: "3:30 PM", activity: "Co-curricular Activities" },
    { time: "4:30 PM", activity: "Study Hall / Departures" },
  ];

  const clubs = [
    {
      name: "Science Club",
      members: "120+",
      focus: "Experiments & Innovation",
    },
    {
      name: "Literary Society",
      members: "85+",
      focus: "Writing & Public Speaking",
    },
    { name: "Art & Craft Club", members: "95+", focus: "Creative Expression" },
    { name: "Music & Dance", members: "110+", focus: "Performing Arts" },
    { name: "Sports Teams", members: "200+", focus: "Physical Fitness" },
    { name: "Environment Club", members: "75+", focus: "Sustainability" },
  ];

  return (
    <div className="pt-16">
      {/* Header Section */}
      <section
        className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("./CampusLife/CampusImg1.jpg")',
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(203, 198, 198, 0.9)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center">
              <h1 className="font-display text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Campus <span className="text-accent-primary">Life</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Experience vibrant campus life where learning extends beyond
                textbooks through state-of-the-art facilities, engaging
                activities, and a nurturing environment.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Campus Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                World-Class Facilities
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Every corner of our campus is designed to inspire learning,
                creativity, and growth.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-20">
            {campusAreas.map((area, index) => {
              const IconComponent = area.icon;
              return (
                <div
                  key={area.title}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:grid-flow-col-reverse" : ""
                  }`}
                >
                  <ScrollReveal direction={index % 2 === 0 ? "left" : "right"}>
                    <div className="relative">
                      <img
                        src={area.image}
                        alt={area.title}
                        className="w-full h-80 object-cover rounded-lg shadow-xl"
                      />
                      <div className="absolute inset-0 bg-accent-primary/10 rounded-lg"></div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal direction={index % 2 === 0 ? "right" : "left"}>
                    <div>
                      <div className="flex items-center space-x-3 mb-4">
                        <IconComponent className="h-8 w-8 text-accent-primary" />
                        <h3 className="font-display text-3xl font-bold text-gray-900">
                          {area.title}
                        </h3>
                      </div>
                      <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                        {area.description}
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {area.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center space-x-2"
                          >
                            <div className="w-2 h-2 bg-accent-primary rounded-full"></div>
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Daily Schedule */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ScrollReveal direction="left">
              <div>
                <h2 className="font-display text-4xl font-bold text-gray-900 mb-6">
                  A Day in the Life
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Our structured yet flexible daily schedule ensures a perfect
                  balance of academics, activities, and personal development.
                </p>
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="font-semibold text-lg text-gray-900 mb-4">
                    Key Highlights
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Morning assembly for community building</li>
                    <li>• Balanced academic and activity periods</li>
                    <li>• Nutritious meal programs</li>
                    <li>• Extended learning opportunities</li>
                    <li>• Flexible departure timings</li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-accent-primary text-white px-6 py-4">
                  <h3 className="font-semibold text-lg">Daily Schedule</h3>
                </div>
                <div className="divide-y">
                  {dailySchedule.map((item, index) => (
                    <motion.div
                      key={item.time}
                      className="px-6 py-4 hover:bg-gray-50 transition-colors duration-200"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-accent-primary">
                          {item.time}
                        </span>
                        <span className="text-gray-700">{item.activity}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Clubs & Activities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Clubs & Activities
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Join vibrant communities of like-minded students pursuing their
                passions and interests.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clubs.map((club, index) => (
              <ScrollReveal key={club.name} delay={index * 0.1}>
                <motion.div
                  className="bg-white p-6 rounded-lg shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
                  whileHover={{ y: -5 }}
                >
                  <h3 className="font-display text-xl font-bold text-gray-900 mb-2">
                    {club.name}
                  </h3>
                  <p className="text-accent-primary font-semibold mb-2">
                    {club.members} Members
                  </p>
                  <p className="text-gray-600">{club.focus}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* House System */}
      <section className="py-20 bg-accent-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                House System
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our house system promotes healthy competition, leadership, and
                community bonding.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <ScrollReveal delay={0}>
              <div className="bg-white p-8 rounded-lg shadow-lg text-center border-t-4 border-red-500">
                <h3 className="font-display text-2xl font-bold text-red-600 mb-2">
                  Agni
                </h3>
                <p className="text-gray-600">Fire - Passion & Energy</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="bg-white p-8 rounded-lg shadow-lg text-center border-t-4 border-blue-500">
                <h3 className="font-display text-2xl font-bold text-blue-600 mb-2">
                  Vayu
                </h3>
                <p className="text-gray-600">Air - Freedom & Movement</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="bg-white p-8 rounded-lg shadow-lg text-center border-t-4 border-green-500">
                <h3 className="font-display text-2xl font-bold text-green-600 mb-2">
                  Prithvi
                </h3>
                <p className="text-gray-600">Earth - Stability & Growth</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="bg-white p-8 rounded-lg shadow-lg text-center border-t-4 border-cyan-500">
                <h3 className="font-display text-2xl font-bold text-cyan-600 mb-2">
                  Jal
                </h3>
                <p className="text-gray-600">Water - Adaptability & Flow</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Student Life Stats */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Campus by Numbers
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <ScrollReveal delay={0}>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-primary mb-2">
                  25
                </div>
                <div className="text-gray-600">Acres Campus</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-primary mb-2">
                  60+
                </div>
                <div className="text-gray-600">Classrooms</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-primary mb-2">
                  15+
                </div>
                <div className="text-gray-600">Specialized Labs</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-primary mb-2">
                  30+
                </div>
                <div className="text-gray-600">Activity Clubs</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CampusLife;
