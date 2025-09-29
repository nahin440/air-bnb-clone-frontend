// ExperienceDetail.jsx - Airbnb Style
import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeft, Star, Heart, Share2, MapPin, Users, 
  Clock, Calendar, Shield, Award, Globe, Check,
  ChevronRight
} from 'lucide-react'
import { experienceAPI } from '../../Services/api'

const ExperienceDetail = () => {
  const { id } = useParams()
  const [experience, setExperience] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [guestCount, setGuestCount] = useState(1)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const fetchExperience = async () => {
      try {
        const response = await experienceAPI.getById(id)
        // Handle nested data structure
        const experienceData = response.data?.data || response.data
        setExperience(experienceData)
        setLoading(false)
      } catch (err) {
        setError('Experience not found')
        setLoading(false)
        console.error('Error fetching experience:', err)
      }
    }

    fetchExperience()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading experience details...</div>
      </div>
    )
  }

  if (error || !experience) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Experience not found</h1>
          <Link to="/" className="bg-[#FF385C] text-white px-6 py-3 rounded-lg inline-flex items-center hover:bg-[#D70466] transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  const totalPrice = experience.price * guestCount
  const serviceFee = totalPrice * 0.1

  // Handle image fallbacks
  const getImageUrl = (image, index) => {
    if (image) return image;
    
    // Fallback images based on index
    const fallbacks = [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400"
    ];
    return fallbacks[index] || fallbacks[0];
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Fixed Header */}
      <div className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center text-gray-600 hover:text-gray-800 p-2 rounded-full hover:bg-gray-100">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center space-x-2">
              <button className="flex items-center text-sm font-medium hover:bg-gray-100 px-4 py-2 rounded-full transition-colors">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </button>
              <button 
                onClick={() => setSaved(!saved)}
                className={`flex items-center text-sm font-medium px-4 py-2 rounded-full transition-colors ${
                  saved ? 'text-[#FF385C]' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Heart className={`w-4 h-4 mr-2 ${saved ? 'fill-current' : ''}`} />
                Save
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* Experience Header */}
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-semibold mb-2 text-[#222222]">{experience.title}</h1>
            <div className="flex flex-wrap items-center gap-3 text-[#717171] text-sm">
              <div className="flex items-center">
                <Star className="w-4 h-4 fill-current text-black mr-1" />
                <span className="font-medium text-black">{experience.rating}</span>
                <span className="ml-1">({experience.reviews} reviews)</span>
              </div>
              <span>·</span>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="underline">{experience.location?.city}, {experience.location?.country}</span>
              </div>
              {experience.host?.isSuperhost && (
                <>
                  <span>·</span>
                  <div className="flex items-center text-[#FF385C]">
                    <Award className="w-4 h-4 mr-1" />
                    <span className="font-medium">Superhost</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Image Gallery */}
          <div className="mb-8 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-4 gap-2 h-[400px]">
              {(experience.images?.slice(0, 5) || [null, null, null, null, null]).map((image, index) => (
                <div
                  key={index}
                  className={`${index === 0 ? 'col-span-2 row-span-2' : 'col-span-1'} relative group cursor-pointer`}
                >
                  <img 
                    src={getImageUrl(image, index)}
                    alt={`${experience.title} ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = getImageUrl(null, index);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-7 gap-8">
            {/* Left Content */}
            <div className="lg:col-span-4">
              {/* Host Info */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-4">
                      <img 
                        src={experience.host?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200"} 
                        alt={experience.host?.name}
                        className="w-16 h-16 rounded-full mr-4"
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200"
                        }}
                      />
                      <div>
                        <h2 className="text-xl font-semibold text-[#222222]">Hosted by {experience.host?.name}</h2>
                        <div className="flex items-center space-x-3 text-[#717171] text-sm mt-1">
                          {experience.host?.isVerified && (
                            <div className="flex items-center">
                              <Shield className="w-4 h-4 mr-1 text-green-500" />
                              <span>Identity verified</span>
                            </div>
                          )}
                          <span>·</span>
                          <span>Joined {new Date(experience.host?.joinedDate).getFullYear()}</span>
                        </div>
                      </div>
                    </div>
                    
                    {experience.host?.isSuperhost && (
                      <div className="flex items-start mb-4">
                        <div className="bg-[#FF385C] text-white px-3 py-1 rounded-md text-sm font-medium mr-3 flex items-center">
                          <Award className="w-4 h-4 mr-1" />
                          SUPERHOST
                        </div>
                        <span className="text-[#717171] text-sm flex-1">
                          {experience.host?.bio || 'Professional experience host'}
                        </span>
                      </div>
                    )}
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="font-semibold text-[#222222]">{experience.host?.responseRate}%</div>
                        <div className="text-[#717171]">Response rate</div>
                      </div>
                      <div>
                        <div className="font-semibold text-[#222222]">{experience.host?.responseTime}</div>
                        <div className="text-[#717171]">Response time</div>
                      </div>
                      <div>
                        <div className="font-semibold text-[#222222]">{experience.languages?.join(', ') || 'English'}</div>
                        <div className="text-[#717171]">Languages</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Experience Highlights */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex items-start">
                    <Clock className="w-6 h-6 mr-4 text-[#222222] mt-1" />
                    <div>
                      <div className="font-semibold text-[#222222]">{experience.duration}</div>
                      <div className="text-[#717171] text-sm">Duration</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Users className="w-6 h-6 mr-4 text-[#222222] mt-1" />
                    <div>
                      <div className="font-semibold text-[#222222]">Up to {experience.maxGuests} people</div>
                      <div className="text-[#717171] text-sm">Group size</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Globe className="w-6 h-6 mr-4 text-[#222222] mt-1" />
                    <div>
                      <div className="font-semibold text-[#222222]">{experience.languages?.join(', ') || 'English'}</div>
                      <div className="text-[#717171] text-sm">Language</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* About this experience */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <h2 className="text-2xl font-semibold mb-6 text-[#222222]">About this experience</h2>
                <p className="text-[#222222] leading-relaxed whitespace-pre-line">{experience.description}</p>
              </div>

              {/* What's included */}
              {(experience.includes || experience.highlights) && (
                <div className="border-b border-gray-200 pb-8 mb-8">
                  <h3 className="text-xl font-semibold mb-6 text-[#222222]">What's included</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(experience.includes || experience.highlights || []).map((item, index) => (
                      <div key={index} className="flex items-center">
                        <Check className="w-5 h-5 text-[#222222] mr-3" />
                        <span className="text-[#222222]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* What we'll do */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <h3 className="text-xl font-semibold mb-6 text-[#222222]">What we'll do</h3>
                <div className="space-y-4 text-[#222222]">
                  <p>{experience.description}</p>
                  {experience.highlights && (
                    <ul className="list-disc list-inside space-y-2">
                      {experience.highlights.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Guest requirements */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <h3 className="text-xl font-semibold mb-6 text-[#222222]">Guest requirements</h3>
                <div className="space-y-4">
                  <div>
                    <div className="font-semibold text-[#222222] mb-2">Age requirement</div>
                    <div className="text-[#717171]">{experience.requirements?.ageRestriction || '12+'}</div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#222222] mb-2">Skill level</div>
                    <div className="text-[#717171]">{experience.difficulty || 'Beginner'}</div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#222222] mb-2">What to bring</div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[#717171]">
                      {(experience.requirements?.whatToBring || ['Comfortable clothing', 'Camera for photos', 'Enthusiasm for cooking', 'Appetite for delicious food']).map((item, index) => (
                        <li key={index} className="flex items-center">
                          <div className="w-1 h-1 bg-[#717171] rounded-full mr-3"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <h3 className="text-xl font-semibold mb-4 text-[#222222]">Where we'll be</h3>
                <div className="text-[#717171] mb-4">{experience.location?.address}</div>
                <div className="h-64 bg-gray-200 rounded-xl flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-gray-400" />
                  <span className="ml-2 text-gray-600">Map location</span>
                </div>
              </div>

              {/* Cancellation policy */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <h3 className="text-xl font-semibold mb-4 text-[#222222]">Cancellation policy</h3>
                <div className="text-[#717171]">
                  {experience.cancellationPolicy === 'flexible' ? (
                    <p>Cancel up to 24 hours before the experience starts for a full refund.</p>
                  ) : (
                    <p>Cancel up to 7 days before the experience starts for a full refund.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Booking Card */}
            <div className="lg:col-span-3">
              <div className="border border-gray-200 rounded-2xl p-6 shadow-xl sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-2xl font-semibold text-[#222222]">${experience.price}</span>
                    <span className="text-[#717171]"> per person</span>
                  </div>
                </div>
                
                {/* Date Selection */}
                <div className="border border-gray-300 rounded-xl mb-4 overflow-hidden">
                  <div className="grid grid-cols-2 border-b border-gray-300">
                    <div className="p-4 border-r border-gray-300">
                      <div className="text-xs font-semibold uppercase tracking-wide text-[#717171] mb-1">DATE</div>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full text-sm focus:outline-none bg-transparent text-[#222222] placeholder-[#717171]"
                        placeholder="Add date"
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-xs font-semibold uppercase tracking-wide text-[#717171] mb-1">TIME</div>
                      <select className="w-full text-sm focus:outline-none bg-transparent text-[#222222]">
                        <option value="">Select time</option>
                        {experience.schedule?.timeSlots?.map((time, index) => (
                          <option key={index} value={time}>{time}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-xs font-semibold uppercase tracking-wide text-[#717171] mb-1">GUESTS</div>
                    <select
                      value={guestCount}
                      onChange={(e) => setGuestCount(parseInt(e.target.value))}
                      className="w-full text-sm focus:outline-none bg-transparent text-[#222222]"
                    >
                      {[...Array(experience.maxGuests || 8)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1} guest{i + 1 > 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <button className="w-full bg-[#FF385C] text-white py-4 rounded-xl font-semibold hover:bg-[#D70466] transition-colors mb-4">
                  Check availability
                </button>
                
                <div className="text-center text-sm text-[#717171] mb-6">
                  You won't be charged yet
                </div>

                {/* Price Breakdown */}
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#717171] underline">${experience.price} × {guestCount} guest{guestCount > 1 ? 's' : ''}</span>
                    <span className="text-[#222222]">${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#717171] underline">Service fee</span>
                    <span className="text-[#222222]">${serviceFee.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-300 pt-4 flex justify-between font-semibold text-base">
                    <span className="text-[#222222]">Total before taxes</span>
                    <span className="text-[#222222]">${(totalPrice + serviceFee).toFixed(2)}</span>
                  </div>
                </div>

                {/* Report this listing */}
                <div className="mt-6 text-center">
                  <button className="text-sm text-[#717171] underline hover:text-[#222222]">
                    Report this listing
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExperienceDetail