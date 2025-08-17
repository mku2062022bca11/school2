import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';

const Events = () => {
  const [content, setContent] = useState('');

  useEffect(() => {
    fetch('/content/events.txt')
      .then(response => response.text())
      .then(text => setContent(text))
      .catch(() => setContent('Loading content...'));
  }, []);

  const events = [
    {
      title: 'Annual Science Exhibition',
      date: 'March 15-16, 2024',
      time: '9:00 AM - 5:00 PM',
      location: 'School Auditorium',
      category: 'Academic',
      description: 'Students showcase innovative science projects and experiments.',
      image: './Events/EventImg2.webp',
      participants: '300+ Students'
    },
    {
      title: 'Cultural Fest - Kaleidoscope',
      date: 'April 22-24, 2024',
      time: '10:00 AM - 7:00 PM',
      location: 'Main Campus',
      category: 'Cultural',
      description: 'Three-day celebration of arts, music, dance, and cultural diversity.',
      image: './Events/EventImg3.webp',
      participants: '500+ Students'
    },
    {
      title: 'Inter-House Sports Meet',
      date: 'February 10-12, 2024',
      time: '8:00 AM - 4:00 PM',
      location: 'Sports Complex',
      category: 'Sports',
      description: 'Annual sports competition between the four houses.',
      image: './Events/EventImg4.jpeg',
      participants: '800+ Students'
    },
    {
      title: 'Model United Nations',
      date: 'May 18-19, 2024',
      time: '9:00 AM - 6:00 PM',
      location: 'Conference Hall',
      category: 'Academic',
      description: 'Students engage in diplomatic discussions on global issues.',
      image: './Events/EventImg5.jpeg',
      participants: '150+ Students'
    },
    {
      title: 'Literary Symposium',
      date: 'January 28, 2024',
      time: '10:00 AM - 4:00 PM',
      location: 'Library & Auditorium',
      category: 'Academic',
      description: 'Poetry, storytelling, and literary discussions.',
      image: './Events/EventImg6.jpeg',
      participants: '200+ Students'
    },
    {
      title: 'Environment Day Celebration',
      date: 'June 5, 2024',
      time: '7:00 AM - 12:00 PM',
      location: 'School Gardens',
      category: 'Environmental',
      description: 'Tree plantation, eco-friendly activities, and awareness programs.',
      image: ' ./Events/EventImg7.webp',
      participants: '400+ Students'
    },
    {
      title: 'Math Olympiad',
      date: 'March 8, 2024',
      time: '9:00 AM - 1:00 PM',
      location: 'Math Labs',
      category: 'Academic',
      description: 'Inter-school mathematics competition and problem-solving.',
      image: './Events/EventImg8.jpeg',
      participants: '120+ Students'
    },
    {
      title: 'Founders Day Celebration',
      date: 'September 15, 2024',
      time: '9:00 AM - 1:00 PM',
      location: 'Main Auditorium',
      category: 'Institutional',
      description: 'Commemorating our school\'s foundation with special programs.',
      image: ' ./Events/EventImg9.webp',
      participants: '1000+ Attendees'
    }
  ];

  const categories = ['All', 'Academic', 'Cultural', 'Sports', 'Environmental', 'Institutional'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredEvents = selectedCategory === 'All' 
    ? events 
    : events.filter(event => event.category === selectedCategory);

  const upcomingEvents = [
    { title: 'Annual Day Rehearsals', date: 'Dec 18-20, 2024', type: 'Cultural' },
    { title: 'Winter Break Begins', date: 'Dec 25, 2024', type: 'Holiday' },
    { title: 'New Year Celebration', date: 'Jan 1, 2025', type: 'Cultural' },
    { title: 'Republic Day Celebration', date: 'Jan 26, 2025', type: 'National' }
  ];

  return (
    <div className="pt-16">
      {/* Header Section */}
      <section className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("./Events/EventImg1.jpg")',  
          backgroundBlendMode: "overlay",
          backgroundColor: "rgba(203, 198, 198, 0.9)",
        }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center">
              <h1 className="font-display text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                School <span className="text-accent-primary">Events</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Discover the vibrant calendar of events that make our school community come alive 
                with learning, celebration, and memorable experiences.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-accent-primary text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            {filteredEvents.map((event, index) => (
              <ScrollReveal key={event.title} delay={index * 0.1}>
                <motion.div 
                  className="bg-white rounded-lg shadow-lg overflow-hidden border hover:shadow-xl transition-shadow duration-300"
                  whileHover={{ y: -5 }}
                  layout
                >
                  <div className="relative">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        event.category === 'Academic' ? 'bg-blue-100 text-blue-800' :
                        event.category === 'Cultural' ? 'bg-purple-100 text-purple-800' :
                        event.category === 'Sports' ? 'bg-green-100 text-green-800' :
                        event.category === 'Environmental' ? 'bg-emerald-100 text-emerald-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {event.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-gray-900 mb-3">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {event.description}
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="h-4 w-4 mr-2" />
                        {event.date}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="h-4 w-4 mr-2" />
                        {event.time}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="h-4 w-4 mr-2" />
                        {event.location}
                      </div>
                      <div className="flex items-center text-sm text-accent-primary font-medium">
                        <Users className="h-4 w-4 mr-2" />
                        {event.participants}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events Sidebar */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <ScrollReveal>
                <div className="prose prose-lg max-w-none">
                  <h2 className="font-display text-3xl font-bold text-gray-900 mb-6">
                     
                  </h2>
                  <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                    { }
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div>
              <ScrollReveal direction="right">
                <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
                  <h3 className="font-display text-xl font-bold text-gray-900 mb-4">
                    Upcoming Events
                  </h3>
                  <div className="space-y-4">
                    {upcomingEvents.map((event, index) => (
                      <div key={event.title} className="border-l-4 border-accent-primary pl-4">
                        <h4 className="font-semibold text-gray-900 text-sm">
                          {event.title}
                        </h4>
                        <p className="text-accent-primary text-sm font-medium">
                          {event.date}
                        </p>
                        <p className="text-gray-600 text-xs">
                          {event.type}
                        </p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-6 border-t">
                    <p className="text-sm text-gray-600 mb-3">
                      Stay updated with our events
                    </p>
                    <a
                      href="mailto:events@vritikainternational.edu.in"
                      className="block w-full bg-accent-primary text-white text-center py-2 rounded-lg font-medium hover:bg-accent-secondary transition-colors duration-200"
                    >
                      Subscribe to Calendar
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Event Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Event Highlights
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our events foster creativity, teamwork, and lifelong memories.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0}>
              <div className="text-center p-8 bg-accent-primary/5 rounded-lg">
                <div className="text-4xl font-bold text-accent-primary mb-2">50+</div>
                <div className="text-gray-600">Annual Events</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="text-center p-8 bg-accent-primary/5 rounded-lg">
                <div className="text-4xl font-bold text-accent-primary mb-2">1000+</div>
                <div className="text-gray-600">Student Participants</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="text-center p-8 bg-accent-primary/5 rounded-lg">
                <div className="text-4xl font-bold text-accent-primary mb-2">25+</div>
                <div className="text-gray-600">Awards & Recognitions</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Event Registration CTA */}
      <section className="py-20 bg-accent-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-6">
              Want to Participate in Our Events?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join our vibrant community and be part of exciting events throughout the year.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="mailto:events@vritikainternational.edu.in"
                className="bg-accent-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-accent-secondary transition-colors duration-200 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Event Team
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

export default Events;