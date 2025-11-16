'use client'
import { useState, useEffect } from 'react';

export default function CreativeCommunityPortfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Creative Community Details
  const community = {
    name: "Artisan Collective",
    tagline: "Where creativity meets community",
    description: "A vibrant hub for artists, makers, and creative souls to connect, collaborate, and create together.",
    founded: "2017",
    members: "8,000+",
    location: "Brooklyn, NY + Online",
    website: "www.artisancollective.art",
    email: "create@artisancollective.art",
    instagram: "@artisancollective"
  };

  // Community Stats
  const communityStats = [
    { number: "8K+", label: "Creative Members", icon: "🎨" },
    { number: "150+", label: "Workshops Hosted", icon: "🛠️" },
    { number: "25+", label: "Collaborative Projects", icon: "🤝" },
    { number: "4", label: "Gallery Exhibitions", icon: "🖼️" }
  ];

  // Creative Disciplines
  const disciplines = [
    {
      name: "Visual Arts",
      members: "2,500+",
      activities: ["Life Drawing", "Portfolio Reviews", "Gallery Shows"],
      icon: "🖌️"
    },
    {
      name: "Digital Arts",
      members: "1,800+",
      activities: ["UI/UX Design", "Digital Illustration", "3D Modeling"],
      icon: "💻"
    },
    {
      name: "Craft & Making",
      members: "1,200+",
      activities: ["Pottery", "Textile Arts", "Woodworking"],
      icon: "🧵"
    },
    {
      name: "Writing & Poetry",
      members: "800+",
      activities: ["Writing Circles", "Poetry Slams", "Publishing Workshops"],
      icon: "📝"
    },
    {
      name: "Performance Arts",
      members: "700+",
      activities: ["Improv Nights", "Dance Workshops", "Theater Productions"],
      icon: "🎭"
    },
    {
      name: "Music & Sound",
      members: "600+",
      activities: ["Jam Sessions", "Music Production", "Sound Healing"],
      icon: "🎵"
    }
  ];

  // Featured Projects
  const featuredProjects = [
    {
      id: 1,
      title: "Brooklyn Mural Project",
      description: "Community-created mural spanning 100 feet in downtown Brooklyn",
      artists: "45 community artists",
      timeline: "3 months",
      impact: "Featured in NYC Arts Guide",
      image: "/api/placeholder/600/400",
      status: "Completed"
    },
    {
      id: 2,
      title: "Digital Art Exhibition",
      description: "Virtual gallery showcasing digital artworks from 100+ artists",
      artists: "100+ digital artists",
      timeline: "2 months",
      impact: "10,000+ virtual visitors",
      image: "/api/placeholder/600/400",
      status: "Ongoing"
    },
    {
      id: 3,
      title: "Community Art Garden",
      description: "Interactive sculpture garden created by local artists and residents",
      artists: "Community collaboration",
      timeline: "6 months",
      impact: "New public space created",
      image: "/api/placeholder/600/400",
      status: "In Progress"
    },
    {
      id: 4,
      title: "Artisan Market",
      description: "Monthly market featuring handmade goods from collective members",
      artists: "50+ vendors monthly",
      timeline: "Monthly",
      impact: "$50K+ in artist sales",
      image: "/api/placeholder/600/400",
      status: "Recurring"
    }
  ];

  // Member Stories
  const memberStories = [
    {
      name: "Maya Rodriguez",
      discipline: "Mixed Media Artist",
      story: "The collective helped me transition from hobbyist to professional artist. My work is now in three galleries!",
      achievement: "First solo exhibition",
      joinDate: "2018"
    },
    {
      name: "David Kim",
      discipline: "Potter & Ceramicist",
      story: "I found my creative family here. The pottery workshops and studio access transformed my craft.",
      achievement: "Opened pottery studio",
      joinDate: "2019"
    },
    {
      name: "Sarah Johnson",
      discipline: "Digital Illustrator",
      story: "Collaborating with other artists helped me develop a unique style and build a client base.",
      achievement: "Freelance career launched",
      joinDate: "2020"
    }
  ];

  // Upcoming Workshops
  const workshops = [
    {
      title: "Watercolor Techniques",
      instructor: "Emma Chen",
      date: "March 18, 2024",
      time: "2:00 PM - 5:00 PM",
      skill: "Beginner-Friendly",
      spots: "12/15 filled",
      price: "$45"
    },
    {
      title: "Digital Portrait Masterclass",
      instructor: "James Wilson",
      date: "March 22, 2024",
      time: "6:00 PM - 9:00 PM",
      skill: "Intermediate",
      spots: "8/10 filled",
      price: "$65"
    },
    {
      title: "Pottery Wheel Basics",
      instructor: "Maria Garcia",
      date: "March 25, 2024",
      time: "10:00 AM - 1:00 PM",
      skill: "Beginner-Friendly",
      spots: "15/15 filled",
      price: "$55"
    },
    {
      title: "Creative Writing Circle",
      instructor: "Thomas Reed",
      date: "March 28, 2024",
      time: "7:00 PM - 9:00 PM",
      skill: "All Levels",
      spots: "20 spots available",
      price: "Free for members"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'disciplines', 'projects', 'stories', 'workshops', 'join'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 text-gray-800">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-200">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold text-purple-600">{community.name}</div>
            
            <div className="hidden md:flex space-x-8">
              {['home', 'disciplines', 'projects', 'stories', 'workshops', 'join'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className={`transition-all duration-300 ${
                    activeSection === section
                      ? 'text-purple-600 font-semibold'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}
            </div>

            <button 
              className="md:hidden text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 space-y-2 bg-white p-4 rounded-lg border border-gray-200">
              {['home', 'disciplines', 'projects', 'stories', 'workshops', 'join'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className="block py-2 px-4 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20">
        <div className="container mx-auto px-6 text-center">
          <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white text-4xl">
            🎨
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-800">
            {community.name}
          </h1>
          
          <p className="text-xl md:text-2xl text-purple-600 mb-8 font-semibold max-w-3xl mx-auto">
            {community.tagline}
          </p>

          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            {community.description}
          </p>

          {/* Community Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16">
            {communityStats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-purple-100">
                <div className="text-2xl md:text-3xl font-bold text-purple-600 mb-1">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
                <div className="text-purple-500 mt-2 text-xl">{stat.icon}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#join" 
              className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors font-semibold"
            >
              Join Our Collective
            </a>
            <a 
              href="#workshops" 
              className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:border-purple-600 hover:text-purple-600 transition-colors font-semibold"
            >
              View Workshops
            </a>
          </div>
        </div>
      </section>

      {/* Disciplines Section */}
      <section id="disciplines" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Creative Disciplines</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {disciplines.map((discipline, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-3xl">{discipline.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{discipline.name}</h3>
                    <p className="text-purple-600 text-sm">{discipline.members} members</p>
                  </div>
                </div>
                
                <ul className="space-y-2">
                  {discipline.activities.map((activity, activityIndex) => (
                    <li key={activityIndex} className="flex items-center text-gray-600 text-sm">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                <div className="h-48 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                  <div className="text-center text-purple-600">
                    <div className="text-4xl mb-2">🖼️</div>
                    <div className="text-sm">Project Visuals</div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{project.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      project.status === 'Completed' 
                        ? 'bg-green-100 text-green-800'
                        : project.status === 'Ongoing'
                        ? 'bg-blue-100 text-blue-800'
                        : project.status === 'In Progress'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Artists Involved</span>
                      <span className="font-semibold text-purple-600">{project.artists}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Timeline</span>
                      <span className="font-semibold text-purple-600">{project.timeline}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Impact</span>
                      <span className="font-semibold text-purple-600">{project.impact}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Member Stories */}
      <section id="stories" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Member Stories</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {memberStories.map((story, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl border border-purple-100">
                <div className="text-purple-600 text-4xl mb-4">"</div>
                <p className="text-gray-600 mb-6 leading-relaxed italic">
                  {story.story}
                </p>
                <div className="border-t border-purple-200 pt-4">
                  <div className="font-semibold text-gray-800">{story.name}</div>
                  <div className="text-purple-600 text-sm mb-2">{story.discipline}</div>
                  <div className="text-gray-500 text-sm">Achievement: {story.achievement}</div>
                  <div className="text-gray-400 text-xs mt-1">Member since {story.joinDate}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshops Section */}
      <section id="workshops" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Upcoming Workshops</h2>
          
          <div className="max-w-4xl mx-auto">
            {workshops.map((workshop, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6 last:mb-0">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{workshop.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <span>👨‍🏫</span>
                        <span>{workshop.instructor}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>📅</span>
                        <span>{workshop.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>⏰</span>
                        <span>{workshop.time}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {workshop.skill}
                    </span>
                    <span className="text-gray-500 text-sm">{workshop.spots}</span>
                    <span className="text-purple-600 font-semibold">{workshop.price}</span>
                    <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors font-semibold text-sm">
                      Register
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section id="join" className="py-20 bg-gradient-to-br from-purple-500 to-pink-500 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Creative Family</h2>
            <p className="text-xl mb-12 text-purple-100">
              Find your creative tribe and grow together
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-6">Membership Benefits</h3>
                <ul className="text-purple-100 space-y-4 text-left">
                  <li className="flex items-center gap-3">
                    <span>🎨</span>
                    <span>Access to studio space</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span>🤝</span>
                    <span>Collaboration opportunities</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span>📚</span>
                    <span>Workshop discounts</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span>🖼️</span>
                    <span>Exhibition opportunities</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span>💼</span>
                    <span>Professional development</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span>❤️</span>
                    <span>Supportive community</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-6">Become a Member</h3>
                <form className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-purple-200 focus:outline-none focus:border-white"
                  />
                  <input 
                    type="email" 
                    placeholder="Your Email"
                    className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-purple-200 focus:outline-none focus:border-white"
                  />
                  <select className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white">
                    <option value="">Primary Creative Discipline</option>
                    <option value="visual">Visual Arts</option>
                    <option value="digital">Digital Arts</option>
                    <option value="craft">Craft & Making</option>
                    <option value="writing">Writing & Poetry</option>
                    <option value="performance">Performance Arts</option>
                    <option value="music">Music & Sound</option>
                  </select>
                  <textarea 
                    rows="3"
                    placeholder="Tell us about your creative journey..."
                    className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-purple-200 focus:outline-none focus:border-white resize-none"
                  ></textarea>
                  <button className="w-full bg-white text-purple-600 py-3 rounded-lg hover:bg-purple-50 transition-colors font-semibold">
                    Apply for Membership
                  </button>
                </form>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Visit Our Space</h3>
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div>
                  <h4 className="font-semibold mb-4">Brooklyn Studio</h4>
                  <div className="space-y-3 text-purple-100">
                    <div className="flex items-center gap-3">
                      <span>📍</span>
                      <span>123 Creative Lane, Brooklyn, NY 11201</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>📧</span>
                      <span>{community.email}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>📱</span>
                      <span>{community.instagram}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">Studio Hours</h4>
                  <div className="space-y-2 text-purple-100">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span>9:00 AM - 9:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span>10:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>12:00 PM - 5:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-xl font-bold text-purple-400 mb-4">{community.name}</div>
              <p className="text-gray-400 text-sm">{community.tagline}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Explore</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <a href="#disciplines" className="block hover:text-white transition-colors">Disciplines</a>
                <a href="#projects" className="block hover:text-white transition-colors">Projects</a>
                <a href="#workshops" className="block hover:text-white transition-colors">Workshops</a>
                <a href="#join" className="block hover:text-white transition-colors">Join</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <div>Email: {community.email}</div>
                <div>Instagram: {community.instagram}</div>
                <div>Location: {community.location}</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow</h4>
              <div className="flex gap-4">
                {['Instagram', 'Facebook', 'YouTube', 'TikTok'].map((social) => (
                  <a key={social} href="#" className="text-gray-400 hover:text-white transition-colors">
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} {community.name}. Celebrating creativity in all its forms.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}