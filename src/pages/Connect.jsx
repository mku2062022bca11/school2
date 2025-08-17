import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "../components/ScrollReveal";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const Connect = () => {
  const [content, setContent] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    fetch("/content/connect.txt")
      .then((response) => response.text())
      .then((text) => setContent(text))
      .catch(() => setContent("Loading content..."));
  }, []);

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      details: ["123 Education Lane", "Knowledge City, Delhi 110001", "India"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: [
        "+91 11 2345 6789",
        "+91 11 2345 6790 (Admissions)",
        "+91 11 2345 6791 (General)",
      ],
    },
    {
      icon: Mail,
      title: "Email",
      details: [
        "info@vritikainternational.edu.in",
        "admissions@vritikainternational.edu.in",
        "careers@vritikainternational.edu.in",
      ],
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: [
        "Monday - Friday: 8:00 AM - 5:00 PM",
        "Saturday: 9:00 AM - 2:00 PM",
        "Sunday: Closed",
      ],
    },
  ];

  const departments = [
    {
      name: "Admissions Office",
      phone: "+91 11 2345 6790",
      email: "admissions@vritikainternational.edu.in",
    },
    {
      name: "Academic Office",
      phone: "+91 11 2345 6791",
      email: "academics@vritikainternational.edu.in",
    },
    {
      name: "Finance Department",
      phone: "+91 11 2345 6792",
      email: "finance@vritikainternational.edu.in",
    },
    {
      name: "Human Resources",
      phone: "+91 11 2345 6793",
      email: "careers@vritikainternational.edu.in",
    },
    {
      name: "Principal Office",
      phone: "+91 11 2345 6794",
      email: "principal@vritikainternational.edu.in",
    },
    {
      name: "Transport Department",
      phone: "+91 11 2345 6795",
      email: "transport@vritikainternational.edu.in",
    },
  ];

  const faqs = [
    {
      question: "What is the admission process for new students?",
      answer:
        "Our admission process involves online application, document submission, interaction session, and fee payment. Please visit our Admissions page for detailed information about the step-by-step process, required documents, and important dates.",
    },
    {
      question: "What are the school timings?",
      answer:
        "School timings are from 8:00 AM to 3:30 PM for all classes. We also offer extended care and co-curricular activities until 4:30 PM. Transportation is available with multiple pickup and drop-off points across the city.",
    },
    {
      question: "What is the fee structure?",
      answer:
        "Our fee structure varies by class level. Please refer to our Admissions page for detailed fee information. We offer various payment options including annual, quarterly, and installment plans. Scholarships and financial assistance are available for eligible students.",
    },
    {
      question: "Do you provide transportation?",
      answer:
        "Yes, we provide safe and reliable transportation services covering major areas of Delhi and surrounding regions. Our buses are equipped with GPS tracking, trained drivers, and attendants for student safety. Route details and fees are available from our transport department.",
    },
    {
      question: "What co-curricular activities are available?",
      answer:
        "We offer a wide range of activities including sports (cricket, football, basketball, swimming), arts (music, dance, drama, painting), clubs (science, literary, environment), and various competitions throughout the year. Students are encouraged to participate in multiple activities.",
    },
    {
      question: "How can parents track their child's progress?",
      answer:
        "We use a comprehensive parent portal where you can track attendance, view academic progress, communicate with teachers, and receive important updates. Regular parent-teacher meetings and progress reports ensure continuous communication about your child's development.",
    },
    {
      question: "What safety measures are in place?",
      answer:
        "Safety is our top priority. We have CCTV surveillance, trained security personnel, fire safety systems, first aid facilities, and strict visitor protocols. All staff undergo background checks, and we maintain a safe and secure learning environment for all students.",
    },
    {
      question: "Is there a uniform policy?",
      answer:
        "Yes, we have a prescribed uniform for all students. Uniform details, approved vendors, and seasonal variations are provided upon admission. The uniform policy ensures equality and instills a sense of belonging among students.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="pt-16">
      {/* Header Section */}
      <section
        className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("./public/Journey/JourneyImg8.jpg")',
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(203, 198, 198, 0.9)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center">
              <h1 className="font-display text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Connect With <span className="text-accent-primary">Us</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We're here to answer your questions, provide information, and
                welcome you to our educational community. Reach out to us
                anytime.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Map Section */}
            <ScrollReveal direction="left">
              <div>
                <h2 className="font-display text-3xl font-bold text-gray-900 mb-6">
                  Visit Our Campus
                </h2>
                <div
                  className="bg-gray-200 rounded-lg overflow-hidden shadow-lg mb-6"
                  style={{ height: "400px" }}
                >
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400">
                    <div className="text-center text-gray-600">
                      <MapPin className="h-16 w-16 mx-auto mb-4" />
                      <p className="text-lg">Interactive Map</p>
                      <p className="text-sm">
                        123 Education Lane, Knowledge City, Delhi 110001
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {contactInfo.map((contact, index) => {
                    const IconComponent = contact.icon;
                    return (
                      <motion.div
                        key={contact.title}
                        className="bg-white p-6 rounded-lg shadow-lg border"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-center space-x-3 mb-3">
                          <IconComponent className="h-6 w-6 text-accent-primary" />
                          <h3 className="font-semibold text-gray-900">
                            {contact.title}
                          </h3>
                        </div>
                        <div className="space-y-1">
                          {contact.details.map((detail, idx) => (
                            <p key={idx} className="text-gray-600 text-sm">
                              {detail}
                            </p>
                          ))}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            {/* Contact Details & FAQ */}
            <ScrollReveal direction="right">
              <div>
                <h2 className="font-display text-3xl font-bold text-gray-900 mb-6">
                  Frequently Asked Questions
                </h2>

                <div className="space-y-4 mb-8">
                  {faqs.map((faq, index) => (
                    <motion.div
                      key={index}
                      className="bg-white border rounded-lg shadow-sm"
                      initial={false}
                    >
                      <button
                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                        onClick={() => toggleFaq(index)}
                      >
                        <span className="font-medium text-gray-900">
                          {faq.question}
                        </span>
                        {openFaq === index ? (
                          <ChevronUp className="h-5 w-5 text-accent-primary" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-400" />
                        )}
                      </button>
                      <motion.div
                        initial={false}
                        animate={{ height: openFaq === index ? "auto" : 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-4">
                          <p className="text-gray-600 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    </motion.div>
                  ))}
                </div>

                <div className="bg-accent-primary/5 p-6 rounded-lg">
                  <h3 className="font-semibold text-lg text-gray-900 mb-4">
                    Still have questions?
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Our team is here to help. Contact us directly for
                    personalized assistance.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <motion.a
                      href="mailto:info@vritikainternational.edu.in"
                      className="bg-accent-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-accent-secondary transition-colors duration-200 text-center"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Email Us
                    </motion.a>
                    <motion.a
                      href="tel:+911123456789"
                      className="bg-white text-accent-primary border-2 border-accent-primary px-6 py-3 rounded-lg font-medium hover:bg-accent-primary hover:text-white transition-colors duration-200 text-center"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Call Us
                    </motion.a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Department Contacts */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Department Contacts
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Connect directly with specific departments for faster
                assistance.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept, index) => (
              <ScrollReveal key={dept.name} delay={index * 0.1}>
                <motion.div
                  className="bg-white p-6 rounded-lg shadow-lg border hover:shadow-xl transition-shadow duration-300"
                  whileHover={{ y: -5 }}
                >
                  <h3 className="font-display text-lg font-bold text-gray-900 mb-4">
                    {dept.name}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Phone className="h-4 w-4 text-accent-primary" />
                      <a
                        href={`tel:${dept.phone}`}
                        className="text-gray-600 hover:text-accent-primary transition-colors duration-200"
                      >
                        {dept.phone}
                      </a>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-4 w-4 text-accent-primary" />
                      <a
                        href={`mailto:${dept.email}`}
                        className="text-gray-600 hover:text-accent-primary transition-colors duration-200 text-sm"
                      >
                        {dept.email}
                      </a>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Campus CTA */}
      <section className="py-20 bg-accent-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-6">
              Visit Our Campus
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Experience our facilities firsthand and meet our dedicated team.
              Schedule a campus tour today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="mailto:info@vritikainternational.edu.in?subject=Campus Visit Request"
                className="bg-accent-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-accent-secondary transition-colors duration-200 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule a Tour
              </motion.a>
              <motion.a
                href="/admissions"
                className="bg-white text-accent-primary border-2 border-accent-primary px-8 py-4 rounded-lg font-semibold hover:bg-accent-primary hover:text-white transition-colors duration-200 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn About Admissions
              </motion.a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Connect;
