import React from "react";
import { Heart, Users, ArrowRight, LogOut, Menu, X, ChevronRight, Droplet, Leaf, Utensils } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard({}) {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const getUserData = () => {
    const token = localStorage.getItem('jwtToken');
    // In a real app, you'd decode the JWT token to get user info
    // For now, we'll use a default user
    return {
      name: "Supporter",
      email: "user@example.com"
    };
  };

  const user = getUserData();

  const handleLogout = () => {
    // TODO: Supabase logout or auth clear
    localStorage.removeItem('jwtToken');
    navigate("/Landing"); // Redirect to landing page after logout
  };

  const impactAreas = [
    {
      icon: <Users className="w-8 h-8 text-emerald-600" />,
      title: "Education",
      description: "Providing quality education to underprivileged children for a brighter tomorrow."
    },
    {
      icon: <Heart className="w-8 h-8 text-emerald-600" />,
      title: "Healthcare",
      description: "Ensuring access to essential healthcare services in underserved communities."
    },
    {
      icon: <Leaf className="w-8 h-8 text-emerald-600" />,
      title: "Environmental",
      description: "Protecting our planet through sustainable practices and advocacy."
    },
    {
      icon: <Utensils className="w-8 h-8 text-emerald-600" />,
      title: "Hunger",
      description: "Combating hunger and malnutrition through food distribution programs."
    }
  ];

  const campaigns = [
    {
      category: "Pure Water",
      title: "Clean Water, Bright Futures",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop",
      description: "Providing safe drinking water to transform lives and bring hope to underserved regions.",
      goal: 5000,
      raised: 3420
    },
    {
      category: "Healthy Food",
      title: "Nourishing Hopes, One Meal At A Time",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=300&fit=crop",
      description: "Bringing healthy nutrition and hope to underprivileged children in food-insecure regions.",
      goal: 4500,
      raised: 2890
    },
    {
      category: "Medical Care",
      title: "Healing Lives, Restoring Smiles",
      image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=400&h=300&fit=crop",
      description: "Providing essential medical care to impoverished children, ensuring a healthy future.",
      goal: 6000,
      raised: 4125
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <Link to="/Landing"><span className="text-xl font-bold text-gray-900">Jhung Divyang Sanstha</span></Link>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <Link to="/Dashboard" className="text-emerald-600 font-semibold">Dashboard</Link>
              <Link to="/donate" className="text-gray-700 hover:text-emerald-600 font-medium">Donate</Link>
              <Link to="/volunteer" className="text-gray-700 hover:text-emerald-600 font-medium">Volunteer</Link>
              <Link to="/User" className="text-gray-700 hover:text-emerald-600 font-medium">Profile</Link>
              <div className="flex items-center gap-4">
                {/* <span className="text-gray-600">Welcome, {user?.name || user?.email}</span> */}
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t">
            <div className="px-4 py-3 space-y-3">
              <Link to="/dashboard" className="block text-emerald-600 font-semibold">Dashboard</Link>
              <Link to="/donate" className="block text-gray-700 hover:text-emerald-600 font-medium">Donate</Link>
              <Link to="/volunteer" className="block text-gray-700 hover:text-emerald-600 font-medium">Volunteer</Link>
              <Link to="/User" className="block text-gray-700 hover:text-emerald-600 font-medium">Profile</Link>
              <div className="pt-3 border-t">
                <span className="block text-gray-600 mb-2">Welcome, {user?.name || user?.email}</span>
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium flex items-center gap-2 justify-center"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Welcome Section */}
      <section className="relative bg-gradient-to-br from-emerald-50 to-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
                Welcome back, {user?.name || 'Friend'}!
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Continue your journey of making a difference. Your support transforms lives every day.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/donate"
                  className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold flex items-center gap-2"
                >
                  <Heart className="w-5 h-5" />
                  Make a Donation
                </Link>
                <Link
                  to="/volunteer"
                  className="border-2 border-emerald-600 text-emerald-600 px-8 py-3 rounded-lg hover:bg-emerald-50 transition-colors font-semibold flex items-center gap-2"
                >
                  <Users className="w-5 h-5" />
                  Volunteer Now
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img 
                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=300&h=300&fit=crop" 
                    alt="Children studying"
                    className="rounded-2xl shadow-lg w-full h-32 md:h-40 object-cover"
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=300&h=300&fit=crop" 
                    alt="Community support"
                    className="rounded-2xl shadow-lg w-full h-32 md:h-40 object-cover"
                  />
                </div>
                <div className="space-y-4 mt-8">
                  <img 
                    src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=300&h=300&fit=crop" 
                    alt="Healthcare"
                    className="rounded-2xl shadow-lg w-full h-32 md:h-40 object-cover"
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=300&h=300&fit=crop" 
                    alt="Food distribution"
                    className="rounded-2xl shadow-lg w-full h-32 md:h-40 object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4">
                <div className="text-2xl font-bold text-emerald-600">150+</div>
                <div className="text-sm text-gray-600">Active Donors</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">150</div>
              <div className="text-gray-700 font-medium">Total Donors</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">75</div>
              <div className="text-gray-700 font-medium">Active Volunteers</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
              <div className="text-3xl font-bold text-emerald-600 mb-2">20</div>
              <div className="text-gray-700 font-medium">Ongoing Campaigns</div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-emerald-600 font-semibold mb-2">MAKE AN IMPACT</div>
            <h2 className="text-3xl font-bold text-gray-900">
              Choose Your Cause, Change Lives
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 text-center">
                <div className="bg-emerald-50 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  {area.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{area.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{area.description}</p>
                <Link 
                  to="/donate"
                  className="text-emerald-600 font-semibold hover:text-emerald-700 flex items-center gap-1 mx-auto text-sm"
                >
                  Support Cause
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Campaigns */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-emerald-600 font-semibold mb-2">FEATURED CAMPAIGNS</div>
            <h2 className="text-3xl font-bold text-gray-900">
              Join Our Mission To Make A Difference
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {campaigns.map((campaign, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative">
                  <img 
                    src={campaign.image}
                    alt={campaign.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-emerald-600">
                    {campaign.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{campaign.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{campaign.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-semibold text-gray-900">Goal</span>
                      <span className="font-semibold text-emerald-600">${campaign.raised.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-emerald-600 h-2 rounded-full"
                        style={{ width: `${(campaign.raised / campaign.goal) * 100}%` }}
                      ></div>
                    </div>
                    <div className="text-right text-xs text-gray-500 mt-1">
                      ${campaign.goal.toLocaleString()} goal
                    </div>
                  </div>

                  <Link
                    to="/donate"
                    className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold text-center block"
                  >
                    Donate Now
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/campaign"
              className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold inline-flex items-center gap-2"
            >
              View All Campaigns
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Quick Actions
            </h2>
            <p className="text-gray-600 mt-2">Get involved and make a difference today</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Link
              to="/donate"
              className="bg-emerald-600 text-white rounded-2xl p-8 hover:bg-emerald-700 transition-all shadow-lg hover:shadow-xl group"
            >
              <div className="flex items-center gap-4 mb-4">
                <Heart className="w-8 h-8" />
                <h3 className="text-xl font-bold">Make a Donation</h3>
              </div>
              <p className="text-emerald-100 mb-4">
                Support our campaigns and transform lives through your generosity.
              </p>
              <div className="flex items-center gap-2 text-emerald-100 font-semibold">
                Donate Now
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link
              to="/volunteer"
              className="bg-white border-2 border-emerald-600 text-emerald-600 rounded-2xl p-8 hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl group"
            >
              <div className="flex items-center gap-4 mb-4">
                <Users className="w-8 h-8" />
                <h3 className="text-xl font-bold">Volunteer</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Join hands with us to make a difference in communities and lives.
              </p>
              <div className="flex items-center gap-2 font-semibold">
                Get Involved
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}