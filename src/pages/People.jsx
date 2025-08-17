import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "../components/ScrollReveal";
import { Quote } from "lucide-react";

const People = () => {
  const [content, setContent] = useState("");

  useEffect(() => {
    fetch("/content/people.txt")
      .then((response) => response.text())
      .then((text) => setContent(text))
      .catch(() => setContent("Loading content..."));
  }, []);

  const facultyMembers = [
    {
      name: "Dr. Meera Sharma",
      position: "Principal",
      qualification: "Ph.D. in Education, M.Ed.",
      experience: "25 years",
      quote:
        "Every child is a unique individual with unlimited potential waiting to be discovered.",
      image:
        "./people/PeopleImg2.jpeg",
    },
    {
      name: "Prof. Rajesh Kumar",
      position: "Mathematics Department Head",
      qualification: "M.Sc. Mathematics, B.Ed.",
      experience: "18 years",
      quote:
        "Mathematics is not about numbers, equations, or algorithms: it is about understanding.",
      image:
        "./people/PeopleImg3.jpeg",
    },
    {
      name: "Ms. Priya Patel",
      position: "English & Literature Teacher",
      qualification: "M.A. English, B.Ed.",
      experience: "12 years",
      quote:
        "Language is the road map of a culture. It tells you where its people come from.",
      image:
        "./people/PeopleImg4.webp",
    },
    {
      name: "Dr. Amit Verma",
      position: "Science Department Head",
      qualification: "Ph.D. in Physics, M.Sc.",
      experience: "20 years",
      quote:
        "Science is not only a disciple of reason but also one of romance and passion.",
      image:
        "./people/PeopleImg5.jpeg",
    },
    {
      name: "Ms. Sneha Joshi",
      position: "Art & Creativity Teacher",
      qualification: "M.F.A., B.Ed.",
      experience: "10 years",
      quote:
        "Art enables us to find ourselves and lose ourselves at the same time.",
      image:
        "./people/PeopleImg6.jpeg",
    },
    {
      name: "Mr. Vikram Singh",
      position: "Physical Education Head",
      qualification: "M.P.Ed., B.P.Ed.",
      experience: "15 years",
      quote:
        "A healthy mind in a healthy body is the foundation of all learning.",
      image:
        "./people/PeopleImg7.webp",
    },
  ];

  const studentTestimonials = [
    {
      name: "Aarav Sharma",
      class: "Class XII - Science",
      quote:
        "Vritika has shaped not just my academics but my entire personality. The teachers here believe in every student.",
      achievement: "JEE Advanced Qualifier",
    },
    {
      name: "Diya Patel",
      class: "Class XII - Commerce",
      quote:
        "The supportive environment at Vritika helped me discover my passion for entrepreneurship.",
      achievement: "School Business Plan Winner",
    },
    {
      name: "Arjun Mehta",
      class: "Class XI - Arts",
      quote:
        "The creative freedom and guidance I received here helped me win the national art competition.",
      achievement: "National Art Competition Winner",
    },
    {
      name: "Kavya Reddy",
      class: "Alumni - Class of 2023",
      quote:
        "Vritika prepared me not just for exams, but for life. The values I learned here guide me every day.",
      achievement: "Currently at IIT Delhi",
    },
  ];

  return (
    <div className="pt-16">
      {/* Header Section */}
      <section
        className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("./people/PeopleImg1.jpg")',
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(203, 198, 198, 0.9)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center">
              <h1 className="font-display text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Our <span className="text-accent-primary">People</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Meet the dedicated educators and brilliant minds who make
                Vritika a place of learning, growth, and inspiration.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Our Distinguished Faculty
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Experienced educators who are passionate about nurturing young
                minds and fostering academic excellence.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facultyMembers.map((faculty, index) => (
              <ScrollReveal key={faculty.name} delay={index * 0.1}>
                <motion.div
                  className="bg-white rounded-lg shadow-lg overflow-hidden border hover:shadow-xl transition-shadow duration-300"
                  whileHover={{ y: -5 }}
                >
                  <div className="aspect-w-3 aspect-h-2">
                    <img
                      src={faculty.image}
                      alt={faculty.name}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-gray-900 mb-2">
                      {faculty.name}
                    </h3>
                    <p className="text-accent-primary font-semibold mb-2">
                      {faculty.position}
                    </p>
                    <p className="text-sm text-gray-600 mb-2">
                      {faculty.qualification}
                    </p>
                    <p className="text-sm text-gray-600 mb-4">
                      Experience: {faculty.experience}
                    </p>
                    <div className="relative">
                      <Quote className="absolute top-0 left-0 h-4 w-4 text-accent-primary/50" />
                      <p className="text-sm italic text-gray-700 pl-6">
                        "{faculty.quote}"
                      </p>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Student Voices Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Student Voices
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Hear from our current students and alumni about their
                transformative journey at Vritika.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {studentTestimonials.map((student, index) => (
              <ScrollReveal key={student.name} delay={index * 0.1}>
                <motion.div
                  className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-accent-primary"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start space-x-4">
                    <Quote className="h-8 w-8 text-accent-primary flex-shrink-0 mt-2" />
                    <div>
                      <p className="text-gray-700 text-lg italic mb-4">
                        "{student.quote}"
                      </p>
                      <div className="border-t pt-4">
                        <h4 className="font-semibold text-gray-900 text-lg">
                          {student.name}
                        </h4>
                        <p className="text-gray-600">{student.class}</p>
                        <p className="text-accent-primary font-medium text-sm mt-1">
                          {student.achievement}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

     

      {/* Stats Section */}
      <section className="py-20 bg-accent-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <ScrollReveal delay={0}>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-primary mb-2">
                  50+
                </div>
                <div className="text-gray-600">Dedicated Faculty</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-primary mb-2">
                  1200+
                </div>
                <div className="text-gray-600">Happy Students</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-primary mb-2">
                  95%
                </div>
                <div className="text-gray-600">Success Rate</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-primary mb-2">
                  15+
                </div>
                <div className="text-gray-600">Years Excellence</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default People;
