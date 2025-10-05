import React, { useState } from "react";
import { Heart, ArrowLeft, Users, Calendar, MapPin, Clock, CheckCircle, Star, Award } from "lucide-react";
import { Link } from "react-router-dom";

export default function Volunteer() {
  const [selectedOpportunity, setSelectedOpportunity] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const volunteerOpportunities = [
    {
      id: "teaching",
      title: "Teaching Volunteer",
      category: "Education",
      description: "Help underprivileged children with basic education and learning activities",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop",
      duration: "2-4 hours weekly",
      commitment: "3 months minimum",
      location: "Community Centers",
      skills: ["Teaching", "Patience", "Communication"],
      impact: "Direct impact on children's education"
    },
    {
      id: "food-distribution",
      title: "Food Distribution",
      category: "Hunger Relief",
      description: "Assist in packing and distributing food to families in need",
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=300&fit=crop",
      duration: "3-5 hours weekly",
      commitment: "Flexible",
      location: "Distribution Centers",
      skills: ["Organization", "Teamwork", "Physical stamina"],
      impact: "Immediate hunger relief"
    },
    {
      id: "environmental",
      title: "Environmental Cleanup",
      category: "Environment",
      description: "Participate in community cleanups and environmental awareness drives",
      image: "https://images.unsplash.com/photo-1575408264798-b50b252663e6?w=400&h=300&fit=crop",
      duration: "4-6 hours monthly",
      commitment: "One-time or ongoing",
      location: "Various locations",
      skills: ["Physical work", "Team leadership", "Environmental awareness"],
      impact: "Cleaner communities"
    },
    {
      id: "healthcare",
      title: "Health Camp Assistant",
      category: "Healthcare",
      description: "Support medical professionals in community health camps and awareness programs",
      image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=400&h=300&fit=crop",
      duration: "4-8 hours monthly",
      commitment: "Flexible",
      location: "Mobile clinics",
      skills: ["Basic first aid", "Organization", "Empathy"],
      impact: "Better healthcare access"
    },
    {
      id: "fundraising",
      title: "Fundraising Volunteer",
      category: "Fundraising",
      description: "Help organize and run fundraising events and campaigns",
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=300&fit=crop",
      duration: "2-6 hours weekly",
      commitment: "Project-based",
      location: "Flexible/Remote",
      skills: ["Communication", "Creativity", "Networking"],
      impact: "Financial support for programs"
    },
    {
      id: "administrative",
      title: "Administrative Support",
      category: "Administration",
      description: "Provide office support, data entry, and coordination help",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop",
      duration: "3-5 hours weekly",
      commitment: "1 month minimum",
      location: "Office/Remote",
      skills: ["Computer skills", "Organization", "Attention to detail"],
      impact: "Operational efficiency"
    }
  ];

  const volunteerStats = [
    { number: "500+", label: "Active Volunteers" },
    { number: "50+", label: "Communities Served" },
    { number: "10K+", label: "Hours Contributed" },
    { number: "95%", label: "Satisfaction Rate" }
  ];

  const handleVolunteerClick = (opportunityId) => {
    setSelectedOpportunity(opportunityId);
    setShowForm(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
      setShowForm(false);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white">
        {/* Navigation */}
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">Jhung Divyang Sanstha</span>
              </div>
              <Link to="/dashboard" className="text-emerald-600 font-semibold hover:text-emerald-700">
                Back to Dashboard
              </Link>
            </div>
          </div>
        </nav>

        {/* Success Message */}
        <div className="max-w-2xl mx-auto py-16 px-4 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-emerald-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Application Submitted!</h1>
            <p className="text-xl text-gray-600 mb-6">
              Thank you for your interest in volunteering with us.
            </p>
            <p className="text-gray-600 mb-8">
              Our team will review your application and contact you within 2-3 business days. 
              Together, we can make a difference!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsSubmitted(false)}
                className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
              >
                Browse More Opportunities
              </button>
              <Link
                to="/dashboard"
                className="border-2 border-emerald-600 text-emerald-600 px-8 py-3 rounded-lg hover:bg-emerald-50 transition-colors font-semibold"
              >
                Back to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Jhung Divyang Sanstha</span>
            </div>
            <Link 
              to="/dashboard"
              className="text-gray-700 hover:text-emerald-600 font-medium flex items-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Become a Volunteer
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Join our community of changemakers and create lasting impact through your time and skills. 
            Every hour you contribute helps transform lives.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
            {volunteerStats.map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-emerald-600 mb-2">{stat.number}</div>
                <div className="text-gray-700 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Volunteer Opportunities
            </h2>
            <p className="text-gray-600 text-lg">
              Find the perfect role that matches your skills and interests
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {volunteerOpportunities.map((opportunity) => (
              <div key={opportunity.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                <img 
                  src={opportunity.image}
                  alt={opportunity.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold">
                      {opportunity.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{opportunity.title}</h3>
                  <p className="text-gray-600 mb-4">{opportunity.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{opportunity.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{opportunity.commitment}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{opportunity.location}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="font-semibold text-gray-900 mb-2">Skills Needed:</p>
                    <div className="flex flex-wrap gap-2">
                      {opportunity.skills.map((skill, index) => (
                        <span 
                          key={index}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded-xl p-3 mb-4">
                    <p className="text-emerald-700 font-semibold text-sm">
                      💫 {opportunity.impact}
                    </p>
                  </div>

                  <button
                    onClick={() => handleVolunteerClick(opportunity.id)}
                    className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Volunteer With Us?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Certificate & Recognition</h3>
              <p className="text-gray-600">
                Receive official certificates and recognition for your valuable contributions and hours served.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Community Building</h3>
              <p className="text-gray-600">
                Connect with like-minded individuals and build meaningful relationships within our community.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Skill Development</h3>
              <p className="text-gray-600">
                Gain valuable experience, develop new skills, and enhance your professional portfolio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Volunteer Application</h2>
              <p className="text-gray-600">
                Join us in making a difference. Fill out the form below to get started.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">First Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Last Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Phone Number</label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Why do you want to volunteer with us?</label>
                <textarea
                  required
                  rows="4"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                  placeholder="Share your motivation and what you hope to achieve..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Relevant Skills & Experience</label>
                <textarea
                  rows="3"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                  placeholder="List any skills or previous volunteer experience..."
                />
              </div>

              <div className="bg-emerald-50 rounded-2xl p-4">
                <p className="text-emerald-700 text-sm">
                  Thank you for your interest in volunteering! Our team will review your application 
                  and contact you within 2-3 business days to discuss next steps.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 text-white py-4 rounded-lg hover:bg-emerald-700 transition-colors font-semibold text-lg"
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}