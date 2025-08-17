import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, Phone, Mail, MapPin } from "lucide-react";
import ThemeSwitcher from "./ThemeSwitcher";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <BookOpen className="h-8 w-8 text-accent-primary" />
              <span className="font-display font-bold text-xl text-gray-900">
                QB365 Public School School
              </span>
            </div>
            <p className="text-gray-600 mb-4">
              Nurturing young minds with excellence in CBSE education. Where
              learning meets innovation and every child's potential is realized.
            </p>
            <div className="flex items-center space-x-2 text-gray-600 mb-2">
              <MapPin className="h-4 w-4" />
              <span>123 Education Lane, Knowledge City, Delhi 110001</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600 mb-2">
              <Phone className="h-4 w-4" />
              <span>+91 11 2345 6789</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <Mail className="h-4 w-4" />
              <span>info@vritikainternational.edu.in</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/journey"
                  className="text-gray-600 hover:text-accent-primary transition-colors"
                >
                  Our Journey
                </Link>
              </li>
              <li>
                <Link
                  to="/academics"
                  className="text-gray-600 hover:text-accent-primary transition-colors"
                >
                  Academics
                </Link>
              </li>
              <li>
                <Link
                  to="/admissions"
                  className="text-gray-600 hover:text-accent-primary transition-colors"
                >
                  Admissions
                </Link>
              </li>
              <li>
                <Link
                  to="/campus-life"
                  className="text-gray-600 hover:text-accent-primary transition-colors"
                >
                  Campus Life
                </Link>
              </li>
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">More</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/people"
                  className="text-gray-600 hover:text-accent-primary transition-colors"
                >
                  Faculty
                </Link>
              </li>
              <li>
                <Link
                  to="/events"
                  className="text-gray-600 hover:text-accent-primary transition-colors"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  to="/careers"
                  className="text-gray-600 hover:text-accent-primary transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  to="/connect"
                  className="text-gray-600 hover:text-accent-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm">
            © 2025 QB365 Public School School. All rights reserved.
          </p>

          <div className="mt-4 md:mt-0">
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
