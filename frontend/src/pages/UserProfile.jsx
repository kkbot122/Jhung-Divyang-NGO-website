import React, { useState } from "react";
import { 
  Heart, 
  ArrowLeft, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Edit3, 
  Save, 
  X,
  Award,
  Clock,
  Users,
  TrendingUp,
  Shield,
  Bell,
  CreditCard,
  HelpCircle
} from "lucide-react";
import { Link } from "react-router-dom";

export default function UserProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [isLoading, setIsLoading] = useState(false);

  // Mock user data - in real app, this would come from context/API
  const [userData, setUserData] = useState({
    name: "Rajesh Kumar",
    email: "rajesh.kumar@example.com",
    phone: "+91 98765 43210",
    location: "Mumbai, Maharashtra",
    joinDate: "January 15, 2024",
    bio: "Passionate about making a difference in the community through education and healthcare initiatives.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  });

  const [formData, setFormData] = useState({ ...userData });

  const stats = [
    { icon: <Heart className="w-6 h-6" />, label: "Total Donations", value: "₹25,000", change: "+15%" },
    { icon: <Clock className="w-6 h-6" />, label: "Volunteer Hours", value: "48 hrs", change: "+8 hrs" },
    { icon: <Users className="w-6 h-6" />, label: "Campaigns Supported", value: "12", change: "+3" },
    { icon: <Award className="w-6 h-6" />, label: "Impact Score", value: "4.8/5", change: "+0.2" }
  ];

  const donationHistory = [
    { id: 1, campaign: "Clean Water Initiative", amount: 5000, date: "2024-12-15", status: "Completed" },
    { id: 2, campaign: "Education for All", amount: 3000, date: "2024-11-20", status: "Completed" },
    { id: 3, campaign: "Healthcare Access", amount: 7000, date: "2024-10-05", status: "Completed" },
    { id: 4, campaign: "Winter Relief", amount: 10000, date: "2024-09-12", status: "Completed" }
  ];

  const volunteerActivities = [
    { id: 1, role: "Teaching Volunteer", date: "2024-12-10", hours: 4, status: "Completed" },
    { id: 2, role: "Food Distribution", date: "2024-11-25", hours: 6, status: "Completed" },
    { id: 3, role: "Health Camp Assistant", date: "2024-11-15", hours: 5, status: "Completed" },
    { id: 4, role: "Environmental Cleanup", date: "2024-10-30", hours: 3, status: "Completed" }
  ];

  const handleEdit = () => {
    setFormData({ ...userData });
    setIsEditing(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setUserData({ ...formData });
      setIsEditing(false);
      setIsLoading(false);
    }, 1000);
  };

  const handleCancel = () => {
    setFormData({ ...userData });
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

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

      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl p-6 sticky top-8">
              {/* Profile Summary */}
              <div className="text-center mb-6">
                <div className="relative inline-block mb-4">
                  <img
                    src={userData.avatar}
                    alt={userData.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-emerald-100"
                  />
                  {isEditing && (
                    <div className="absolute bottom-0 right-0 bg-emerald-500 rounded-full p-2 border-2 border-white">
                      <Edit3 className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                <h1 className="text-xl font-bold text-gray-900 mb-1">{userData.name}</h1>
                <p className="text-gray-600 text-sm mb-3">{userData.email}</p>
                <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold inline-flex items-center gap-1">
                  <Award className="w-4 h-4" />
                  Active Supporter
                </div>
              </div>

              {/* Navigation Tabs */}
              <nav className="space-y-2">
                {[
                  { id: "profile", label: "Profile Information", icon: User },
                  { id: "donations", label: "Donation History", icon: CreditCard },
                  { id: "volunteering", label: "Volunteer Activities", icon: Users },
                  { id: "settings", label: "Account Settings", icon: Shield },
                  { id: "notifications", label: "Notifications", icon: Bell },
                  { id: "help", label: "Help & Support", icon: HelpCircle }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${
                      activeTab === tab.id
                        ? "bg-emerald-50 text-emerald-700 font-semibold"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                      {stat.icon}
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-emerald-600 font-semibold">
                    <TrendingUp className="w-4 h-4" />
                    {stat.change}
                  </div>
                </div>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-3xl shadow-xl p-8">
              {/* Profile Information */}
              {activeTab === "profile" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Profile Information</h2>
                    {!isEditing ? (
                      <button
                        onClick={handleEdit}
                        className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors font-semibold flex items-center gap-2"
                      >
                        <Edit3 className="w-4 h-4" />
                        Edit Profile
                      </button>
                    ) : (
                      <div className="flex gap-3">
                        <button
                          onClick={handleCancel}
                          className="border-2 border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors font-semibold flex items-center gap-2"
                        >
                          <X className="w-4 h-4" />
                          Cancel
                        </button>
                        <button
                          onClick={handleSave}
                          disabled={isLoading}
                          className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors font-semibold flex items-center gap-2 disabled:opacity-50"
                        >
                          {isLoading ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <Save className="w-4 h-4" />
                          )}
                          {isLoading ? "Saving..." : "Save Changes"}
                        </button>
                      </div>
                    )}
                  </div>

                  {isEditing ? (
                    <form className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name</label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">Phone Number</label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-2">Location</label>
                          <input
                            type="text"
                            value={formData.location}
                            onChange={(e) => handleInputChange("location", e.target.value)}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">Bio</label>
                        <textarea
                          rows="4"
                          value={formData.bio}
                          onChange={(e) => handleInputChange("bio", e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                          placeholder="Tell us about yourself and your interests..."
                        />
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <User className="w-5 h-5 text-gray-400" />
                            <div>
                              <p className="text-sm text-gray-600">Full Name</p>
                              <p className="font-semibold text-gray-900">{userData.name}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-gray-400" />
                            <div>
                              <p className="text-sm text-gray-600">Email Address</p>
                              <p className="font-semibold text-gray-900">{userData.email}</p>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-gray-400" />
                            <div>
                              <p className="text-sm text-gray-600">Phone Number</p>
                              <p className="font-semibold text-gray-900">{userData.phone}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <MapPin className="w-5 h-5 text-gray-400" />
                            <div>
                              <p className="text-sm text-gray-600">Location</p>
                              <p className="font-semibold text-gray-900">{userData.location}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border-t pt-6">
                        <div className="flex items-center gap-3 mb-3">
                          <Calendar className="w-5 h-5 text-gray-400" />
                          <div>
                            <p className="text-sm text-gray-600">Member Since</p>
                            <p className="font-semibold text-gray-900">{userData.joinDate}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-2">About</p>
                          <p className="text-gray-900 leading-relaxed">{userData.bio}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Donation History */}
              {activeTab === "donations" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Donation History</h2>
                  <div className="space-y-4">
                    {donationHistory.map((donation) => (
                      <div key={donation.id} className="flex items-center justify-between p-4 border-2 border-gray-100 rounded-xl hover:border-emerald-200 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                            <Heart className="w-6 h-6 text-emerald-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{donation.campaign}</h3>
                            <p className="text-sm text-gray-600">{donation.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-emerald-600">₹{donation.amount.toLocaleString()}</p>
                          <span className="inline-block bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs font-semibold">
                            {donation.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Volunteer Activities */}
              {activeTab === "volunteering" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Volunteer Activities</h2>
                  <div className="space-y-4">
                    {volunteerActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-4 border-2 border-gray-100 rounded-xl hover:border-emerald-200 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                            <Users className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{activity.role}</h3>
                            <p className="text-sm text-gray-600">{activity.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-blue-600">{activity.hours} hours</p>
                          <span className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-semibold">
                            {activity.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Other tabs can be implemented similarly */}
              {activeTab === "settings" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>
                  <p className="text-gray-600">Account settings and preferences will be available here.</p>
                </div>
              )}

              {activeTab === "notifications" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Notification Preferences</h2>
                  <p className="text-gray-600">Manage your notification preferences here.</p>
                </div>
              )}

              {activeTab === "help" && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Help & Support</h2>
                  <p className="text-gray-600">Get help and support for using our platform.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}