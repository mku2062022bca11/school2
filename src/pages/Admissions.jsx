import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "../components/ScrollReveal";
import {
  CheckCircle,
  FileText,
  Users,
  Calendar,
  CreditCard,
  Award,
} from "lucide-react";

const Admissions = () => {
  const [content, setContent] = useState("");

  useEffect(() => {
    fetch("/content/admissions.txt")
      .then((response) => response.text())
      .then((text) => setContent(text))
      .catch(() => setContent("Loading content..."));
  }, []);

  const admissionSteps = [
    {
      step: 1,
      title: "Online Application",
      description:
        "Complete the online admission form with all required details and upload necessary documents.",
      icon: FileText,
      cta: "Start Application",
      link: "mailto:admissions@vritikainternational.edu.in?subject=Admission Inquiry",
    },
    {
      step: 2,
      title: "Document Submission",
      description:
        "Submit birth certificate, previous academic records, address proof, and passport-size photographs.",
      icon: CheckCircle,
      cta: "Document Checklist",
      link: "#documents",
    },
    {
      step: 3,
      title: "Interaction Session",
      description:
        "Meet with our admission counselor and teachers for a friendly interaction session with the child.",
      icon: Users,
      cta: "Schedule Meeting",
      link: "mailto:admissions@vritikainternational.edu.in?subject=Schedule Interaction",
    },
    {
      step: 4,
      title: "Admission Decision",
      description:
        "Receive admission decision within 5-7 working days based on interaction and document verification.",
      icon: Award,
      cta: "Check Status",
      link: "#status",
    },
    {
      step: 5,
      title: "Fee Payment",
      description:
        "Complete the admission process by paying the admission fee and securing your child's seat.",
      icon: CreditCard,
      cta: "Payment Options",
      link: "#fees",
    },
    {
      step: 6,
      title: "Welcome Orientation",
      description:
        "Attend the welcome orientation program to familiarize yourself with school policies and procedures.",
      icon: Calendar,
      cta: "Orientation Info",
      link: "#orientation",
    },
  ];

  const documents = [
    "Birth Certificate (Original + 2 copies)",
    "Previous School Leaving Certificate (if applicable)",
    "Transfer Certificate (if applicable)",
    "Previous Academic Records/Report Cards",
    "Address Proof (Utility Bill/Rental Agreement)",
    "Parent's ID Proof (Aadhar/Passport/Driving License)",
    "Recent Passport-size Photographs (6 copies)",
    "Medical Certificate from Registered Doctor",
    "Caste Certificate (if applicable)",
    "Income Certificate (for scholarship eligibility)",
  ];

  const feeStructure = [
    {
      class: "Pre-Primary (Nursery-UKG)",
      admission: "₹15,000",
      annual: "₹85,000",
      total: "₹1,00,000",
    },
    {
      class: "Primary (I-V)",
      admission: "₹20,000",
      annual: "₹95,000",
      total: "₹1,15,000",
    },
    {
      class: "Middle (VI-VIII)",
      admission: "₹25,000",
      annual: "₹1,05,000",
      total: "₹1,30,000",
    },
    {
      class: "Secondary (IX-X)",
      admission: "₹30,000",
      annual: "₹1,15,000",
      total: "₹1,45,000",
    },
    {
      class: "Senior Secondary (XI-XII)",
      admission: "₹35,000",
      annual: "₹1,25,000",
      total: "₹1,60,000",
    },
  ];

  return (
    <div className="pt-16">
      {/* Header Section */}
      <section
        className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("./Admission/AdmissionImg1.jpeg")',
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(203, 198, 198, 0.9)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center">
              <h1 className="font-display text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Join Our <span className="text-accent-primary">Family</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                Begin your child's journey of excellence with QB365 Public
                School School. We welcome bright minds ready to explore, learn,
                and grow.
              </p>
              <motion.a
                href="mailto:admissions@vritikainternational.edu.in?subject=Admission Inquiry"
                className="inline-block bg-accent-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-accent-secondary transition-colors duration-200 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Application
              </motion.a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Admission Process Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Admission Process
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A simple, transparent process designed to welcome your child
                into our learning community.
              </p>
            </div>
          </ScrollReveal>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-accent-primary/20 hidden lg:block"></div>

            {admissionSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <ScrollReveal key={step.step} delay={index * 0.1}>
                  <div
                    className={`flex items-center mb-12 ${
                      index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                    } flex-col lg:flex-row`}
                  >
                    <div
                      className={`w-full lg:w-1/2 ${
                        index % 2 === 0
                          ? "lg:pr-8 lg:text-right"
                          : "lg:pl-8 lg:text-left"
                      } text-center lg:text-left mb-8 lg:mb-0`}
                    >
                      <motion.div
                        className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-accent-primary"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-center justify-center lg:justify-start space-x-3 mb-4">
                          <div className="w-12 h-12 bg-accent-primary text-white rounded-full flex items-center justify-center font-bold text-lg">
                            {step.step}
                          </div>
                          <IconComponent className="h-8 w-8 text-accent-primary" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">
                          {step.title}
                        </h3>
                        <p className="text-gray-600 mb-4">{step.description}</p>
                        <a
                          href={step.link}
                          className="inline-block bg-accent-primary/10 text-accent-primary px-6 py-2 rounded-lg font-medium hover:bg-accent-primary hover:text-white transition-colors duration-200"
                        >
                          {step.cta}
                        </a>
                      </motion.div>
                    </div>

                    <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-accent-primary rounded-full border-4 border-white shadow-lg hidden lg:block"></div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Documents Required */}
      <section id="documents" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Required Documents
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Please ensure all documents are ready before starting your
                application.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {documents.map((document, index) => (
              <ScrollReveal key={document} delay={index * 0.05}>
                <motion.div
                  className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow border"
                  whileHover={{ x: 5 }}
                >
                  <CheckCircle className="h-6 w-6 text-accent-primary flex-shrink-0" />
                  <span className="text-gray-700">{document}</span>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section id="fees" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Fee Structure 2024-25
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Transparent and competitive fee structure with various payment
                options available.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="overflow-x-auto">
              <table className="w-full bg-white shadow-lg rounded-lg overflow-hidden">
                <thead className="bg-accent-primary text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Class</th>
                    <th className="px-6 py-4 text-left font-semibold">
                      Admission Fee
                    </th>
                    <th className="px-6 py-4 text-left font-semibold">
                      Annual Fee
                    </th>
                    <th className="px-6 py-4 text-left font-semibold">
                      Total (First Year)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {feeStructure.map((fee, index) => (
                    <tr
                      key={fee.class}
                      className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                    >
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {fee.class}
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        {fee.admission}
                      </td>
                      <td className="px-6 py-4 text-gray-700">{fee.annual}</td>
                      <td className="px-6 py-4 font-semibold text-accent-primary">
                        {fee.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="mt-8 bg-accent-primary/5 p-6 rounded-lg">
              <h3 className="font-semibold text-lg text-gray-900 mb-3">
                Payment Options & Scholarships
              </h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Annual payment: 5% discount on total fee</li>
                <li>• Quarterly payment option available</li>
                <li>• Merit-based scholarships for outstanding students</li>
                <li>
                  • Financial assistance for economically disadvantaged families
                </li>
                <li>
                  • Sibling discount: 10% for second child, 15% for third child
                </li>
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-20 bg-accent-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Important Dates 2024-25
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ScrollReveal delay={0}>
              <div className="bg-white p-6 rounded-lg shadow text-center">
                <div className="text-accent-primary font-bold text-2xl mb-2">
                  Dec 1, 2023
                </div>
                <div className="text-gray-900 font-semibold">
                  Registration Opens
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="bg-white p-6 rounded-lg shadow text-center">
                <div className="text-accent-primary font-bold text-2xl mb-2">
                  Feb 28, 2024
                </div>
                <div className="text-gray-900 font-semibold">
                  Last Date to Apply
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="bg-white p-6 rounded-lg shadow text-center">
                <div className="text-accent-primary font-bold text-2xl mb-2">
                  Mar 15, 2024
                </div>
                <div className="text-gray-900 font-semibold">
                  Results Announced
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="bg-white p-6 rounded-lg shadow text-center">
                <div className="text-accent-primary font-bold text-2xl mb-2">
                  Apr 1, 2024
                </div>
                <div className="text-gray-900 font-semibold">
                  Session Begins
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-6">
              Ready to Begin Your Child's Journey?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Our admissions team is here to guide you through every step of the
              process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="mailto:admissions@vritikainternational.edu.in"
                className="bg-accent-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-accent-secondary transition-colors duration-200 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Email Admissions Team
              </motion.a>
              <motion.a
                href="tel:+911123456789"
                className="bg-white text-accent-primary border-2 border-accent-primary px-8 py-4 rounded-lg font-semibold hover:bg-accent-primary hover:text-white transition-colors duration-200 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Call +91 11 2345 6789
              </motion.a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
