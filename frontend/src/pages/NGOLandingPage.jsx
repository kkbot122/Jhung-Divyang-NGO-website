import React, { useState } from 'react';
import { Heart, Users, Droplet, Leaf, Utensils, ChevronRight, Menu, X, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; 

export default function NGOLandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  //const [showAuthModal, setShowAuthModal] = useState(false);
  //const [authMode, setAuthMode] = useState('signin');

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

  const blogPosts = [
    {
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=250&fit=crop",
      date: "December 18, 2024",
      category: "Donations",
      title: "Navigating Clean Water and Water Access in New York State"
    },
    {
      image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=400&h=250&fit=crop",
      date: "December 15, 2024",
      category: "Education",
      title: "Solutions Provided Helping The in East Ukraine"
    },
    {
      image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=400&h=250&fit=crop",
      date: "December 12, 2024",
      category: "Healthcare",
      title: "Nutrition Kits: Safe Water and Healthcare is Every Child's Need"
    }
  ];

  
//   const AuthModal = () => (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl max-w-md w-full p-8 relative">
//         <button 
//           onClick={() => setShowAuthModal(false)}
//           className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
//         >
//           <X className="w-6 h-6" />
//         </button>
        
//         <div className="flex gap-4 mb-6 border-b">
//           <button
//             onClick={() => setAuthMode('signin')}
//             className={`pb-3 px-1 font-semibold ${authMode === 'signin' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-gray-400'}`}
//           >
//             Sign In
//           </button>
//           <button
//             onClick={() => setAuthMode('signup')}
//             className={`pb-3 px-1 font-semibold ${authMode === 'signup' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-gray-400'}`}
//           >
//             Sign Up
//           </button>
//         </div>

//         <form className="space-y-4">
//           {authMode === 'signup' && (
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
//               <input
//                 type="text"
//                 placeholder="Enter your name"
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
//               />
//             </div>
//           )}
          
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
//             />
//           </div>
          
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
//             <input
//               type="password"
//               placeholder="Enter your password"
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
//             />
//           </div>

//           {authMode === 'signin' && (
//             <div className="flex items-center justify-between text-sm">
//               <label className="flex items-center">
//                 <input type="checkbox" className="mr-2" />
//                 <span className="text-gray-600">Remember me</span>
//               </label>
//               <a href="#" className="text-emerald-600 hover:text-emerald-700">Forgot password?</a>
//             </div>
//           )}

//           <button
//             type="submit"
//             className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
//           >
//             {authMode === 'signin' ? 'Sign In' : 'Create Account'}
//           </button>
//         </form>

//         <div className="mt-6 text-center text-sm text-gray-600">
//           {authMode === 'signin' ? (
//             <p>Don't have an account? <button onClick={() => setAuthMode('signup')} className="text-emerald-600 font-semibold">Sign up</button></p>
//           ) : (
//             <p>Already have an account? <button onClick={() => setAuthMode('signin')} className="text-emerald-600 font-semibold">Sign in</button></p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
    const handleDonateClick = () => {
    navigate('/'); // Redirect to auth page
  };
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
              <span className="text-xl font-bold text-gray-900">Jhung Divyang Sanstha</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              {/* <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">Home</a>
              <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">About</a>
              <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">Donations</a>
              <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">Campaigns</a>
              <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">Blogs</a> */}
              <button 
                onClick={handleDonateClick}
                className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors font-medium"
              >
                Donate Now
              </button>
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
              <a href="#" className="block text-gray-700 hover:text-emerald-600 font-medium">Home</a>
              <a href="#" className="block text-gray-700 hover:text-emerald-600 font-medium">About</a>
              <a href="#" className="block text-gray-700 hover:text-emerald-600 font-medium">Donations</a>
              <a href="#" className="block text-gray-700 hover:text-emerald-600 font-medium">Campaigns</a>
              <a href="#" className="block text-gray-700 hover:text-emerald-600 font-medium">Blogs</a>
              <button 
                onClick={handleDonateClick}
                className="w-full bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors font-medium"
              >
                Donate Now
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-300 to-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Uniting for Change, Building a Brighter Future
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Join us in creating lasting impact through collaboration, compassion, and action
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                onClick={handleDonateClick}
                className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold flex items-center gap-2">
                  Join Now
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button 
                  onClick={handleDonateClick}
                  className="border-2 border-emerald-600 text-emerald-600 px-8 py-3 rounded-lg hover:bg-emerald-50 transition-colors font-semibold flex items-center gap-2"
                >
                  <Heart className="w-5 h-5" />
                  Start Giving
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img 
                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=300&h=300&fit=crop" 
                    alt="Children studying"
                    className="rounded-2xl shadow-lg w-full h-48 object-cover"
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=300&h=300&fit=crop" 
                    alt="Community support"
                    className="rounded-2xl shadow-lg w-full h-48 object-cover"
                  />
                </div>
                <div className="space-y-4 mt-8">
                  <img 
                    src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=300&h=300&fit=crop" 
                    alt="Healthcare"
                    className="rounded-2xl shadow-lg w-full h-48 object-cover"
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=300&h=300&fit=crop" 
                    alt="Food distribution"
                    className="rounded-2xl shadow-lg w-full h-48 object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6">
                <div className="text-4xl font-bold text-emerald-600">150</div>
                <div className="text-sm text-gray-600">Happy Donors</div>
                <div className="flex -space-x-2 mt-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 border-2 border-white"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&h=600&fit=crop" 
                alt="Children learning"
                className="rounded-3xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-emerald-600 text-white rounded-2xl p-6 shadow-xl">
                <Heart className="w-12 h-12 mb-2" />
                <div className="text-2xl font-bold">10K+</div>
                <div className="text-sm">Lives Changed</div>
              </div>
            </div>
            
            <div>
              <div className="text-emerald-600 font-semibold mb-2">KNOW ABOUT US</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Creating A Safe Haven for Children with Special Needs
              </h2>
              <p className="text-gray-600 mb-6">
                We are dedicated to creating a nurturing environment where children with special needs can thrive. Through targeted programs and compassionate support, we empower families and transform communities.
              </p>
              <p className="text-gray-600 mb-8">
                Our holistic approach addresses education, healthcare, and social integration, ensuring every child has access to resources and opportunities they deserve for a brighter future.
              </p>
              <button 
              onClick={handleDonateClick}
              className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold flex items-center gap-2">
                Read More
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-emerald-600 font-semibold mb-2">OUR IMPACT</div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Your Donation Brings Smiles And Transforms Lives
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8 mt-16">
            {impactAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <div className="bg-emerald-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {area.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{area.title}</h3>
                <p className="text-gray-600 mb-4">{area.description}</p>
                <button className="text-emerald-600 font-semibold hover:text-emerald-700 flex items-center gap-1 mx-auto">
                  See All Campaigns
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <button 
          onClick={handleDonateClick}
          className="mt-12 bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold">
            View All Impacts
          </button>
        </div>
      </section>

      {/* Campaigns */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-emerald-600 font-semibold mb-2">JOIN THE MOVEMENT</div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Together For Change: Join Our Mission To Make A Difference
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {campaigns.map((campaign, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative">
                  <img 
                    src={campaign.image}
                    alt={campaign.title}
                    className="w-full h-56 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-emerald-600">
                    {campaign.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{campaign.title}</h3>
                  <p className="text-gray-600 mb-6">{campaign.description}</p>
                  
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

                  <button 
                  onClick={handleDonateClick}   
                  className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold">
                    Donate Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Where Your Giving Goes: Transparency & Impact
              </h2>
              <p className="text-gray-600 mb-8">
                Tracking every donation allows a vital difference to see how your generosity is transforming lives.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-emerald-600 rounded-full"></div>
                  <span className="text-gray-700">70% Healthy Food</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-emerald-400 rounded-full"></div>
                  <span className="text-gray-700">10% Pure Water</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                  <span className="text-gray-700">17% Pure Water</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-orange-400 rounded-full"></div>
                  <span className="text-gray-700">3% Healthy Life style</span>
                </div>
              </div>
            </div>
            
            <div className="relative h-96 flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <circle cx="100" cy="100" r="80" fill="none" stroke="#10b981" strokeWidth="40" strokeDasharray="351.86 351.86" transform="rotate(-90 100 100)" />
                <circle cx="100" cy="100" r="80" fill="none" stroke="#34d399" strokeWidth="40" strokeDasharray="35.19 351.86" strokeDashoffset="-351.86" transform="rotate(-90 100 100)" />
                <circle cx="100" cy="100" r="80" fill="none" stroke="#fbbf24" strokeWidth="40" strokeDasharray="59.82 351.86" strokeDashoffset="-387.05" transform="rotate(-90 100 100)" />
                <circle cx="100" cy="100" r="80" fill="none" stroke="#fb923c" strokeWidth="40" strokeDasharray="10.56 351.86" strokeDashoffset="-446.87" transform="rotate(-90 100 100)" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-emerald-600 font-semibold mb-2">From The Blog</div>
            <h2 className="text-4xl font-bold text-gray-900">Our Latest News And Articles</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <img 
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span>{post.date}</span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                    <span className="text-emerald-600">{post.category}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{post.title}</h3>
                  <button
                  onClick={handleDonateClick} 
                  className="text-emerald-600 font-semibold hover:text-emerald-700 flex items-center gap-2">
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
            onClick={handleDonateClick} 
            className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold">
              See All Posts
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200&h=400&fit=crop"
              alt="Volunteers"
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-emerald-600/80 flex items-center justify-center">
              <div className="text-center text-white px-4">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Join Us Together</h2>
                <p className="text-xl mb-8 max-w-2xl mx-auto">
                  Be part of the change. Your contribution makes a real difference in people's lives.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <button 
                  onClick={handleDonateClick}
                  className="bg-white text-emerald-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold">
                    Donate
                  </button>
                  <button className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-emerald-600 transition-colors font-semibold">
                    FOOD DONATION
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Unity in Action</span>
              </div>
              <p className="text-sm">
                Unity in Action is bringing People Together to Fight For a Better Future & Creating Change.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400">About us</a></li>
                <li><a href="#" className="hover:text-emerald-400">Leadership</a></li>
                <li><a href="#" className="hover:text-emerald-400">Careers</a></li>
                <li><a href="#" className="hover:text-emerald-400">News & Article</a></li>
                <li><a href="#" className="hover:text-emerald-400">Legal</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-400">Help Center</a></li>
                <li><a href="#" className="hover:text-emerald-400">FAQ</a></li>
                <li><a href="#" className="hover:text-emerald-400">Contact Us</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Stay up to date</h4>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-emerald-500"
                />
                <button className="bg-emerald-600 px-4 py-2 rounded-lg hover:bg-emerald-700">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* {showAuthModal && <AuthModal />} */}
    </div>
  );
}