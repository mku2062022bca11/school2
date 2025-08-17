import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "../components/ScrollReveal";
import { Mail, MapPin, Clock, Users, Award, Heart } from "lucide-react";

const Careers = () => {
  const [content, setContent] = useState("");

  useEffect(() => {
    fetch("/content/careers.txt")
      .then((response) => response.text())
      .then((text) => setContent(text))
      .catch(() => setContent("Loading content..."));
  }, []);

  const testimonials = [
    {
      name: "Sarah Johnson",
      position: "Mathematics Teacher",
      experience: "5 years at Vritika",
      quote:
        "Working at Vritika has been the most rewarding experience of my teaching career. The supportive environment and focus on innovation make every day exciting.",
      image:
        "./Carrer/CarrerImg2.jpeg",
    },
    {
      name: "Rajesh Kumar",
      position: "Science Department Head",
      experience: "8 years at Vritika",
      quote:
        "The collaborative culture and commitment to student success create an environment where both teachers and students thrive together.",
      image:
        "./Carrer/CarrerImg3.jpeg",
    },
    {
      name: "Priya Sharma",
      position: "English Teacher",
      experience: "3 years at Vritika",
      quote:
        "The professional development opportunities and mentorship programs have helped me grow tremendously as an educator.",
      image:
        "./Carrer/CarrerImg4.webp",
    },
  ];

  const cultureValues = [
    {
      icon: Heart,
      title: "Student-Centered",
      description:
        "Every decision we make is with student success and well-being in mind.",
    },
    {
      icon: Users,
      title: "Collaborative",
      description:
        "We work together as a team, supporting each other to achieve common goals.",
    },
    {
      icon: Award,
      title: "Excellence-Driven",
      description:
        "We strive for excellence in everything we do, continuously improving and innovating.",
    },
    {
      icon: Clock,
      title: "Work-Life Balance",
      description:
        "We believe in maintaining a healthy balance between professional and personal life.",
    },
  ];

  const openPositions = [
    {
      title: "Primary Mathematics Teacher",
      department: "Primary Section",
      type: "Full-time",
      experience: "2-5 years",
      qualifications:
        "B.Ed with Mathematics specialization, experience with CBSE curriculum",
      responsibilities: [
        "Teaching mathematics to primary students",
        "Developing engaging lesson plans",
        "Student assessment and progress tracking",
        "Parent-teacher communication",
      ],
      benefits: [
        "Competitive salary",
        "Professional development",
        "Health insurance",
        "Paid leaves",
      ],
    },
    {
      title: "Science Laboratory Assistant",
      department: "Science Department",
      type: "Full-time",
      experience: "1-3 years",
      qualifications:
        "B.Sc in relevant science field, laboratory management experience",
      responsibilities: [
        "Managing science laboratory equipment",
        "Assisting teachers in practical sessions",
        "Maintaining safety protocols",
        "Inventory management",
      ],
      benefits: [
        "Competitive salary",
        "Training opportunities",
        "Health insurance",
        "Festival bonuses",
      ],
    },
    {
      title: "English Language Teacher",
      department: "Language Department",
      type: "Full-time",
      experience: "3-7 years",
      qualifications: "M.A English, B.Ed, excellent communication skills",
      responsibilities: [
        "Teaching English to middle/senior students",
        "Literary analysis and creative writing",
        "Drama and public speaking activities",
        "Student mentoring",
      ],
      benefits: [
        "Competitive salary",
        "Professional development",
        "Health insurance",
        "Performance bonuses",
      ],
    },
    {
      title: "Physical Education Teacher",
      department: "Sports Department",
      type: "Full-time",
      experience: "2-6 years",
      qualifications: "B.P.Ed or M.P.Ed, sports coaching certification",
      responsibilities: [
        "Physical education classes",
        "Sports team coaching",
        "Organizing sports events",
        "Fitness and health monitoring",
      ],
      benefits: [
        "Competitive salary",
        "Sports facility access",
        "Health insurance",
        "Tournament allowances",
      ],
    },
    {
      title: "Art & Craft Teacher",
      department: "Creative Arts",
      type: "Part-time",
      experience: "1-4 years",
      qualifications:
        "Fine Arts degree, creative portfolio, teaching experience",
      responsibilities: [
        "Art and craft instruction",
        "Creative project guidance",
        "Art exhibition planning",
        "Student portfolio development",
      ],
      benefits: [
        "Flexible schedule",
        "Creative supplies provided",
        "Exhibition opportunities",
        "Skill development workshops",
      ],
    },
    {
      title: "School Counselor",
      department: "Student Services",
      type: "Full-time",
      experience: "3-8 years",
      qualifications: "M.A Psychology/Counseling, counseling certification",
      responsibilities: [
        "Student counseling and guidance",
        "Career counseling sessions",
        "Behavior intervention programs",
        "Parent consultation",
      ],
      benefits: [
        "Competitive salary",
        "Professional development",
        "Health insurance",
        "Conference attendance",
      ],
    },
  ];

  const benefits = [
    "Competitive salary packages",
    "Comprehensive health insurance",
    "Professional development opportunities",
    "Paid vacation and sick leave",
    "Retirement savings plan",
    "Free meals during school hours",
    "Transportation allowance",
    "Conference and workshop attendance",
    "Tuition fee discount for staff children",
    "Performance-based bonuses",
  ];

  return (
    <div className="pt-16">
      {/* Header Section */}
      <section
        className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("./Carrer/CarrerImg1.jpg")',
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(203, 198, 198, 0.9)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center">
              <h1 className="font-display text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Join Our <span className="text-accent-primary">Team</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Be part of an inspiring educational community where passionate
                educators shape the future and make a lasting impact on young
                minds.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Culture & Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Our Culture & Values
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We foster a supportive and inclusive environment where every
                team member can thrive.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cultureValues.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <ScrollReveal key={value.title} delay={index * 0.1}>
                  <motion.div
                    className="text-center p-6 bg-white rounded-lg shadow-lg border hover:shadow-xl transition-shadow duration-300"
                    whileHover={{ y: -5 }}
                  >
                    <IconComponent className="h-12 w-12 text-accent-primary mx-auto mb-4" />
                    <h3 className="font-display text-xl font-bold text-gray-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600">{value.description}</p>
                  </motion.div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Staff Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                What Our Team Says
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Hear from our dedicated educators about their experience working
                at Vritika.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={testimonial.name} delay={index * 0.1}>
                <motion.div
                  className="bg-white p-8 rounded-lg shadow-lg border"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900">
                        {testimonial.name}
                      </h3>
                      <p className="text-accent-primary font-medium">
                        {testimonial.position}
                      </p>
                      <p className="text-sm text-gray-500">
                        {testimonial.experience}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.quote}"</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Open Positions
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Join our growing team of dedicated educators and support staff.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-8">
            {openPositions.map((position, index) => (
              <ScrollReveal key={position.title} delay={index * 0.1}>
                <motion.div
                  className="bg-white border rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="p-8">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6">
                      <div className="mb-4 lg:mb-0">
                        <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
                          {position.title}
                        </h3>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {position.department}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {position.type}
                          </div>
                          <div className="flex items-center">
                            <Award className="h-4 w-4 mr-1" />
                            {position.experience} experience
                          </div>
                        </div>
                      </div>
                      <motion.a
                        href={`mailto:careers@vritikainternational.edu.in?subject=Application for ${position.title}`}
                        className="bg-accent-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-secondary transition-colors duration-200 inline-flex items-center"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Mail className="h-4 w-4 mr-2" />
                        Apply Now
                      </motion.a>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">
                          Qualifications
                        </h4>
                        <p className="text-gray-700 mb-4">
                          {position.qualifications}
                        </p>

                        <h4 className="font-semibold text-gray-900 mb-3">
                          Key Responsibilities
                        </h4>
                        <ul className="text-gray-700 space-y-1">
                          {position.responsibilities.map(
                            (responsibility, idx) => (
                              <li key={idx} className="flex items-start">
                                <div className="w-2 h-2 bg-accent-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                {responsibility}
                              </li>
                            )
                          )}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">
                          Benefits
                        </h4>
                        <ul className="text-gray-700 space-y-1">
                          {position.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-start">
                              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits & Perks */}
      <section className="py-20 bg-accent-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Benefits & Perks
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We offer comprehensive benefits to support our team members'
                well-being and growth.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <ScrollReveal key={benefit} delay={index * 0.05}>
                <motion.div
                  className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow border"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-3 h-3 bg-accent-primary rounded-full flex-shrink-0"></div>
                  <span className="text-gray-700">{benefit}</span>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Application Process
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Join our team in four simple steps.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <ScrollReveal delay={0}>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent-primary text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  1
                </div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  Apply Online
                </h3>
                <p className="text-gray-600">
                  Send your resume and cover letter via email
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent-primary text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  2
                </div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  Screening
                </h3>
                <p className="text-gray-600">
                  Initial review of applications and qualifications
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent-primary text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  3
                </div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  Interview
                </h3>
                <p className="text-gray-600">
                  In-person or virtual interview with our team
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent-primary text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  4
                </div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  Welcome
                </h3>
                <p className="text-gray-600">
                  Join our team and start making a difference
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join our team of passionate educators and help shape the future of
              education.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="mailto:careers@vritikainternational.edu.in"
                className="bg-accent-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-accent-secondary transition-colors duration-200 shadow-lg hover:shadow-xl inline-flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="h-5 w-5 mr-2" />
                Send Your Application
              </motion.a>
              <motion.a
                href="tel:+911123456789"
                className="bg-white text-accent-primary border-2 border-accent-primary px-8 py-4 rounded-lg font-semibold hover:bg-accent-primary hover:text-white transition-colors duration-200 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Call HR Department
              </motion.a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Careers;
