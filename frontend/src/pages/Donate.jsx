import React, { useState } from "react";
import { Heart, ArrowLeft, CreditCard, Landmark, Smartphone, QrCode, Shield, CheckCircle } from "lucide-react";
import { Link, useNavigate, Navigate } from "react-router-dom";

export default function Donate() {
  const navigate = useNavigate();
  const [donationAmount, setDonationAmount] = useState("");
  const [selectedCampaign, setSelectedCampaign] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const campaigns = [
    {
      id: "clean-water",
      title: "Clean Water Initiative",
      description: "Provide clean drinking water to rural communities",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop"
    },
    {
      id: "education",
      title: "Education for All",
      description: "Support underprivileged children's education",
      image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=400&h=300&fit=crop"
    },
    {
      id: "healthcare",
      title: "Healthcare Access",
      description: "Medical care for impoverished communities",
      image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=400&h=300&fit=crop"
    },
    {
      id: "hunger",
      title: "Fight Hunger",
      description: "Food distribution and nutrition programs",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=300&fit=crop"
    }
  ];

  const presetAmounts = [100, 500, 1000, 2500, 5000];

  const handleDonationSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  const handleNewDonation = () => {
    setIsSuccess(false);
    setDonationAmount("");
    setSelectedCampaign("");
  };

  if (isSuccess) {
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
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Thank You!</h1>
            <p className="text-xl text-gray-600 mb-6">
              Your donation of <span className="font-bold text-emerald-600">₹{donationAmount}</span> has been successfully processed.
            </p>
            <p className="text-gray-600 mb-8">
              Your generosity will help transform lives and create lasting impact in our communities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleNewDonation}
                className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
              >
                Make Another Donation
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

      <div className="max-w-6xl mx-auto py-8 px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Donation Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Make a Donation</h1>
            <p className="text-gray-600 mb-8">
              Your contribution makes a real difference in people's lives
            </p>

            <form onSubmit={handleDonationSubmit} className="space-y-6">
              {/* Campaign Selection */}
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-4">
                  Choose a Campaign
                </label>
                <div className="grid gap-4">
                  {campaigns.map((campaign) => (
                    <div
                      key={campaign.id}
                      className={`border-2 rounded-2xl p-4 cursor-pointer transition-all ${
                        selectedCampaign === campaign.id
                          ? "border-emerald-500 bg-emerald-50"
                          : "border-gray-200 hover:border-emerald-300"
                      }`}
                      onClick={() => setSelectedCampaign(campaign.id)}
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={campaign.image}
                          alt={campaign.title}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{campaign.title}</h3>
                          <p className="text-sm text-gray-600">{campaign.description}</p>
                        </div>
                        {selectedCampaign === campaign.id && (
                          <CheckCircle className="w-6 h-6 text-emerald-500" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Donation Amount */}
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-4">
                  Donation Amount
                </label>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {presetAmounts.map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      className={`py-3 rounded-lg font-semibold transition-all ${
                        donationAmount === amount.toString()
                          ? "bg-emerald-600 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-emerald-100 hover:text-emerald-700"
                      }`}
                      onClick={() => setDonationAmount(amount.toString())}
                    >
                      ₹{amount}
                    </button>
                  ))}
                  <button
                    type="button"
                    className={`py-3 rounded-lg font-semibold border-2 transition-all ${
                      donationAmount && !presetAmounts.includes(parseInt(donationAmount))
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-gray-300 text-gray-700 hover:border-emerald-300"
                    }`}
                    onClick={() => setDonationAmount("")}
                  >
                    Custom
                  </button>
                </div>
                <input
                  type="number"
                  placeholder="Enter custom amount"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                />
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-4">
                  Payment Method
                </label>
                <div className="grid gap-3">
                  {[
                    { id: "card", label: "Credit/Debit Card", icon: CreditCard },
                    { id: "upi", label: "UPI Payment", icon: Smartphone },
                    { id: "netbanking", label: "Net Banking", icon: Landmark },
                    { id: "qr", label: "QR Code", icon: QrCode },
                  ].map((method) => (
                    <div
                      key={method.id}
                      className={`border-2 rounded-2xl p-4 cursor-pointer transition-all ${
                        paymentMethod === method.id
                          ? "border-emerald-500 bg-emerald-50"
                          : "border-gray-200 hover:border-emerald-300"
                      }`}
                      onClick={() => setPaymentMethod(method.id)}
                    >
                      <div className="flex items-center gap-3">
                        <method.icon className="w-6 h-6 text-gray-600" />
                        <span className="font-medium text-gray-900">{method.label}</span>
                        {paymentMethod === method.id && (
                          <CheckCircle className="w-5 h-5 text-emerald-500 ml-auto" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Details */}
              {paymentMethod === "card" && (
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Card Number"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Cardholder Name"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-colors"
                  />
                </div>
              )}

              {/* Security Notice */}
              <div className="bg-emerald-50 rounded-2xl p-4 flex items-start gap-3">
                <Shield className="w-5 h-5 text-emerald-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-emerald-900">Secure Payment</p>
                  <p className="text-sm text-emerald-700">
                    Your payment information is encrypted and secure. We never store your card details.
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!donationAmount || !selectedCampaign || isProcessing}
                className="w-full bg-emerald-600 text-white py-4 rounded-lg hover:bg-emerald-700 transition-colors font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Heart className="w-5 h-5" />
                    Donate ₹{donationAmount || "0"}
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Impact Sidebar */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Impact</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-2xl">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Provide Clean Water</p>
                    <p className="text-sm text-gray-600">₹500 provides water for 1 family for a month</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-2xl">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Education Support</p>
                    <p className="text-sm text-gray-600">₹1000 supports a child's education for 3 months</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-2xl">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Healthcare Access</p>
                    <p className="text-sm text-gray-600">₹2000 provides medical care for 5 people</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-600 rounded-3xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">Why Your Donation Matters</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5" />
                  <span>100% of donations go directly to programs</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5" />
                  <span>Transparent reporting on fund usage</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5" />
                  <span>Tax benefits under 80G</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5" />
                  <span>Regular updates on impact created</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}