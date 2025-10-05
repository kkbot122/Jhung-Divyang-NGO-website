import React, { useState, useEffect } from "react";
import { Heart, ArrowLeft, Filter, Search, Users, Target, Clock, MapPin, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [filteredCampaigns, setFilteredCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const categories = [
    { id: "all", name: "All Campaigns" },
    { id: "education", name: "Education" },
    { id: "healthcare", name: "Healthcare" },
    { id: "environment", name: "Environment" },
    { id: "hunger", name: "Hunger Relief" },
    { id: "water", name: "Clean Water" },
    { id: "disability", name: "Disability Support" }
  ];

  // Mock data - replace with API call
  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
          const mockCampaigns = [
            {
              id: 1,
              title: "Clean Water for Rural Communities",
              category: "water",
              description: "Providing access to clean drinking water in remote villages across Maharashtra. Help us install water purification systems and wells.",
              image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop",
              goal: 500000,
              raised: 342000,
              donors: 450,
              location: "Rural Maharashtra",
              duration: "6 months",
              urgency: "high",
              created_at: "2024-11-15"
            },
            {
              id: 2,
              title: "Education for Special Needs Children",
              category: "education",
              description: "Support specialized education programs and therapy sessions for children with disabilities. Every child deserves quality education.",
              image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop",
              goal: 750000,
              raised: 489500,
              donors: 320,
              location: "Mumbai & Pune",
              duration: "12 months",
              urgency: "medium",
              created_at: "2024-10-20"
            },
            {
              id: 3,
              title: "Healthcare Mobile Clinics",
              category: "healthcare",
              description: "Mobile medical units providing free healthcare services to underserved communities. Doctors, medicines, and basic treatments.",
              image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&h=400&fit=crop",
              goal: 1000000,
              raised: 612500,
              donors: 680,
              location: "Across Maharashtra",
              duration: "Ongoing",
              urgency: "high",
              created_at: "2024-12-01"
            },
            {
              id: 4,
              title: "Environmental Awareness & Cleanup",
              category: "environment",
              description: "Community-led environmental cleanup drives and awareness programs to protect our natural resources and promote sustainability.",
              image: "https://images.unsplash.com/photo-1575408264798-b50b252663e6?w=600&h=400&fit=crop",
              goal: 300000,
              raised: 187000,
              donors: 210,
              location: "Urban Areas",
              duration: "3 months",
              urgency: "medium",
              created_at: "2024-11-05"
            },
            {
              id: 5,
              title: "Daily Meal Program for Underprivileged",
              category: "hunger",
              description: "Providing nutritious meals to children and elderly in slum areas. One meal can make a huge difference in someone's life.",
              image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&h=400&fit=crop",
              goal: 600000,
              raised: 425000,
              donors: 550,
              location: "Slum Communities",
              duration: "Ongoing",
              urgency: "high",
              created_at: "2024-09-10"
            },
            {
              id: 6,
              title: "Disability Support Equipment",
              category: "disability",
              description: "Providing wheelchairs, hearing aids, and other assistive devices to people with disabilities for better mobility and independence.",
              image: "https://images.unsplash.com/photo-1584556818265-8c32d9cf6b1f?w=600&h=400&fit=crop",
              goal: 800000,
              raised: 523000,
              donors: 290,
              location: "Multiple Locations",
              duration: "8 months",
              urgency: "medium",
              created_at: "2024-10-30"
            },
            {
              id: 7,
              title: "Digital Literacy for Rural Youth",
              category: "education",
              description: "Empowering rural youth with digital skills and computer education to bridge the digital divide and create employment opportunities.",
              image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop",
              goal: 450000,
              raised: 256000,
              donors: 180,
              location: "Rural Districts",
              duration: "9 months",
              urgency: "low",
              created_at: "2024-11-25"
            },
            {
              id: 8,
              title: "Emergency Medical Fund",
              category: "healthcare",
              description: "Critical care fund for emergency medical treatments and surgeries for those who cannot afford life-saving procedures.",
              image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&h=400&fit=crop",
              goal: 1200000,
              raised: 789000,
              donors: 420,
              location: "State-wide",
              duration: "Ongoing",
              urgency: "high",
              created_at: "2024-08-15"
            }
          ];
          setCampaigns(mockCampaigns);
          setFilteredCampaigns(mockCampaigns);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Failed to fetch campaigns:', error);
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, []);

  // Filter and search campaigns
  useEffect(() => {
    let results = campaigns;

    // Filter by category
    if (selectedCategory !== "all") {
      results = results.filter(campaign => campaign.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      results = results.filter(campaign =>
        campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        campaign.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort campaigns
    results = [...results].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.created_at) - new Date(a.created_at);
        case "most-funded":
          return (b.raised / b.goal) - (a.raised / a.goal);
        case "most-urgent":
          const urgencyOrder = { high: 3, medium: 2, low: 1 };
          return urgencyOrder[b.urgency] - urgencyOrder[a.urgency];
        default:
          return 0;
      }
    });

    setFilteredCampaigns(results);
  }, [campaigns, searchTerm, selectedCategory, sortBy]);

  const getProgressPercentage = (raised, goal) => {
    return Math.min((raised / goal) * 100, 100);
  };

  const getUrgencyBadge = (urgency) => {
    const styles = {
      high: "bg-red-100 text-red-700 border-red-200",
      medium: "bg-orange-100 text-orange-700 border-orange-200",
      low: "bg-blue-100 text-blue-700 border-blue-200"
    };
    
    const labels = {
      high: "High Priority",
      medium: "Medium Priority",
      low: "Low Priority"
    };

    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${styles[urgency]}`}>
        {labels[urgency]}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white">
        <Navigation />
        <div className="max-w-7xl mx-auto py-16 px-4 text-center">
          <div className="w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading campaigns...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 to-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Our Campaigns
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover meaningful causes and join hands with us to create lasting impact in communities. 
            Every contribution brings us closer to our goals.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">{campaigns.length}</div>
              <div className="text-gray-700 font-medium">Active Campaigns</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">
                {campaigns.reduce((sum, campaign) => sum + campaign.donors, 0).toLocaleString()}
              </div>
              <div className="text-gray-700 font-medium">Total Donors</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">
                ₹{(campaigns.reduce((sum, campaign) => sum + campaign.raised, 0) / 100000).toFixed(1)}L
              </div>
              <div className="text-gray-700 font-medium">Total Raised</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">
                {Math.round(campaigns.reduce((sum, campaign) => sum + (campaign.raised / campaign.goal), 0) / campaigns.length * 100)}%
              </div>
              <div className="text-gray-700 font-medium">Average Progress</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category.id
                      ? "bg-emerald-600 text-white"
                      : "bg-white text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 border border-gray-200"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3">
              <Filter className="w-5 h-5 text-gray-600" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border-2 border-gray-200 rounded-lg px-4 py-2 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
              >
                <option value="newest">Newest First</option>
                <option value="most-funded">Most Funded</option>
                <option value="most-urgent">Most Urgent</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Campaigns Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {filteredCampaigns.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No campaigns found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria</p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                }}
                className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCampaigns.map(campaign => (
                  <div key={campaign.id} className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                    <div className="relative">
                      <img
                        src={campaign.image}
                        alt={campaign.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        {getUrgencyBadge(campaign.urgency)}
                      </div>
                      <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-emerald-600">
                        {categories.find(cat => cat.id === campaign.category)?.name}
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{campaign.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">{campaign.description}</p>
                      
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{campaign.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span>{campaign.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Users className="w-4 h-4" />
                          <span>{campaign.donors.toLocaleString()} donors</span>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="font-semibold text-gray-900">Progress</span>
                          <span className="font-semibold text-emerald-600">
                            ₹{(campaign.raised / 100000).toFixed(1)}L / ₹{(campaign.goal / 100000).toFixed(1)}L
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div 
                            className="bg-emerald-600 h-3 rounded-full transition-all duration-500"
                            style={{ width: `${getProgressPercentage(campaign.raised, campaign.goal)}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                          <span>{Math.round(getProgressPercentage(campaign.raised, campaign.goal))}% funded</span>
                          <span>Goal: ₹{(campaign.goal / 100000).toFixed(1)}L</span>
                        </div>
                      </div>

                      <Link
                        to={`/donate?campaign=${campaign.id}`}
                        className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold text-center block flex items-center justify-center gap-2"
                      >
                        <Heart className="w-5 h-5" />
                        Support This Campaign
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              {/* Load More Button */}
              <div className="text-center mt-12">
                <button className="border-2 border-emerald-600 text-emerald-600 px-8 py-3 rounded-lg hover:bg-emerald-50 transition-colors font-semibold flex items-center gap-2 mx-auto">
                  Load More Campaigns
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

// Navigation Component
function Navigation() {
  return (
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
  );
}