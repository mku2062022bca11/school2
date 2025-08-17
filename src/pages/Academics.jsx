import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "../components/ScrollReveal";
import { BookOpen, Users, Award, Target } from "lucide-react";

const Academics = () => {
  const [content, setContent] = useState("");
  const [activeTab, setActiveTab] = useState("curriculum");

  useEffect(() => {
    fetch("/content/academics.txt")
      .then((response) => response.text())
      .then((text) => setContent(text))
      .catch(() => setContent("Loading content..."));
  }, []);

  const tabs = [
    { id: "curriculum", label: "Curriculum", icon: BookOpen },
    { id: "pedagogy", label: "Pedagogy", icon: Users },
    { id: "assessment", label: "Assessment", icon: Award },
    { id: "programs", label: "Special Programs", icon: Target },
  ];

  const subjects = {
    primary: [
      "English",
      "Hindi",
      "Mathematics",
      "Environmental Studies",
      "Computer Science",
      "Art & Craft",
      "Physical Education",
    ],
    middle: [
      "English",
      "Hindi",
      "Mathematics",
      "Science",
      "Social Studies",
      "Computer Science",
      "Sanskrit",
      "Art Education",
      "Physical Education",
    ],
    senior: [
      "English Core",
      "Physics",
      "Chemistry",
      "Mathematics",
      "Biology",
      "Computer Science",
      "Economics",
      "Business Studies",
      "Accountancy",
      "Political Science",
      "History",
      "Geography",
      "Psychology",
      "Physical Education",
    ],
  };

  const achievements = [
    {
      title: "100% Board Results",
      description:
        "Consistent excellent performance in CBSE board examinations",
    },
    {
      title: "National Rankings",
      description:
        "Students regularly rank in national competitive examinations",
    },
    {
      title: "International Recognition",
      description:
        "Participation and wins in international academic competitions",
    },
    {
      title: "University Admissions",
      description: "High acceptance rates in top universities and colleges",
    },
  ];

  return (
    <div className="pt-16">
      {/* Header Section */}
      <section
        className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("./Academic/AcademicImg1.webp")',
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(203, 198, 198, 0.9)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center">
              <h1 className="font-display text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Academic <span className="text-accent-primary">Excellence</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our comprehensive CBSE curriculum combined with innovative
                teaching methodologies ensures holistic development of every
                student.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Tabbed Content Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Our Academic Framework
              </h2>
            </div>
          </ScrollReveal>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center mb-12 border-b">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-3 font-medium transition-all duration-200 border-b-2 ${
                    activeTab === tab.id
                      ? "text-accent-primary border-accent-primary"
                      : "text-gray-600 border-transparent hover:text-accent-primary"
                  }`}
                >
                  <IconComponent className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="min-h-[400px]"
          >
            {activeTab === "curriculum" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="font-display text-2xl font-bold text-accent-primary mb-4">
                    Primary (I-V)
                  </h3>
                  <ul className="space-y-2">
                    {subjects.primary.map((subject) => (
                      <li key={subject} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-accent-primary rounded-full"></div>
                        <span className="text-gray-700">{subject}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="font-display text-2xl font-bold text-accent-primary mb-4">
                    Middle (VI-VIII)
                  </h3>
                  <ul className="space-y-2">
                    {subjects.middle.map((subject) => (
                      <li key={subject} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-accent-primary rounded-full"></div>
                        <span className="text-gray-700">{subject}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="font-display text-2xl font-bold text-accent-primary mb-4">
                    Senior (IX-XII)
                  </h3>
                  <ul className="space-y-2">
                    {subjects.senior.slice(0, 8).map((subject) => (
                      <li key={subject} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-accent-primary rounded-full"></div>
                        <span className="text-gray-700">{subject}</span>
                      </li>
                    ))}
                    <li className="text-gray-500 italic">...and more</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "pedagogy" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display text-2xl font-bold text-gray-900 mb-6">
                    Teaching Methodologies
                  </h3>
                  <div className="space-y-4">
                    <div className="border-l-4 border-accent-primary pl-4">
                      <h4 className="font-semibold text-lg text-gray-900">
                        Interactive Learning
                      </h4>
                      <p className="text-gray-600">
                        Student-centered approach with hands-on activities and
                        collaborative projects.
                      </p>
                    </div>
                    <div className="border-l-4 border-accent-primary pl-4">
                      <h4 className="font-semibold text-lg text-gray-900">
                        Digital Integration
                      </h4>
                      <p className="text-gray-600">
                        Smart classrooms with multimedia resources and online
                        learning platforms.
                      </p>
                    </div>
                    <div className="border-l-4 border-accent-primary pl-4">
                      <h4 className="font-semibold text-lg text-gray-900">
                        Experiential Learning
                      </h4>
                      <p className="text-gray-600">
                        Learning through experience, experimentation, and
                        real-world applications.
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-gray-900 mb-6">
                    Learning Environment
                  </h3>
                  <div className="bg-accent-primary/5 p-6 rounded-lg">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Our classrooms are designed to foster creativity, critical
                      thinking, and collaboration. We believe in creating an
                      environment where every student feels valued and motivated
                      to learn.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      With a student-teacher ratio of 25:1, we ensure
                      personalized attention and support for each child's unique
                      learning journey.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "assessment" && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="font-display text-2xl font-bold text-gray-900 mb-4">
                    Comprehensive Assessment System
                  </h3>
                  <p className="text-gray-600 max-w-3xl mx-auto">
                    Our assessment methodology goes beyond traditional testing
                    to evaluate complete student development.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-white border-2 border-accent-primary/20 rounded-lg">
                    <div className="text-accent-primary font-bold text-3xl mb-2">
                      40%
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Continuous Assessment
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Regular assignments, projects, and class participation
                    </p>
                  </div>
                  <div className="text-center p-6 bg-white border-2 border-accent-primary/20 rounded-lg">
                    <div className="text-accent-primary font-bold text-3xl mb-2">
                      40%
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Periodic Tests
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Mid-term examinations and unit tests
                    </p>
                  </div>
                  <div className="text-center p-6 bg-white border-2 border-accent-primary/20 rounded-lg">
                    <div className="text-accent-primary font-bold text-3xl mb-2">
                      20%
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Portfolio Assessment
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Creative projects and skill-based evaluations
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "programs" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-lg border">
                  <h4 className="font-display text-xl font-bold text-accent-primary mb-3">
                    STEM Excellence
                  </h4>
                  <p className="text-gray-600">
                    Advanced Science, Technology, Engineering, and Mathematics
                    programs with state-of-the-art laboratories.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg border">
                  <h4 className="font-display text-xl font-bold text-accent-primary mb-3">
                    Language Immersion
                  </h4>
                  <p className="text-gray-600">
                    Multilingual education with focus on English, Hindi, and
                    Sanskrit along with optional foreign languages.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg border">
                  <h4 className="font-display text-xl font-bold text-accent-primary mb-3">
                    Arts Integration
                  </h4>
                  <p className="text-gray-600">
                    Creative arts programs including music, dance, drama, and
                    visual arts integrated with academic subjects.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg border">
                  <h4 className="font-display text-xl font-bold text-accent-primary mb-3">
                    Life Skills
                  </h4>
                  <p className="text-gray-600">
                    Comprehensive life skills education covering communication,
                    leadership, and emotional intelligence.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg border">
                  <h4 className="font-display text-xl font-bold text-accent-primary mb-3">
                    Career Guidance
                  </h4>
                  <p className="text-gray-600">
                    Professional counseling and career guidance programs to help
                    students make informed choices.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg border">
                  <h4 className="font-display text-xl font-bold text-accent-primary mb-3">
                    Global Perspective
                  </h4>
                  <p className="text-gray-600">
                    International exchange programs and global awareness
                    initiatives to broaden student perspectives.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Academic Achievements
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our commitment to excellence is reflected in our students'
                outstanding academic performance.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <ScrollReveal key={achievement.title} delay={index * 0.1}>
                <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                  <h3 className="font-display text-lg font-bold text-accent-primary mb-3">
                    {achievement.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {achievement.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Content Section */}
       
    </div>
  );
};

export default Academics;
