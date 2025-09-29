// PropertyDetail.jsx - Fixed Version
import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeft, Star, Heart, Share2, MapPin, 
  Users, Home, Shield, Award, Check,
  Calendar,
  Clock
} from 'lucide-react'
import { 
  FaWifi, 
  FaUtensils, 
  FaHotTub, 
  FaCar, 
  FaSnowflake,
  FaSun,
  FaTv,
  FaDumbbell,
  FaCoffee,
  FaCamera,
  FaShower,
  FaCouch,
  FaSwimmingPool,
  FaKey
} from 'react-icons/fa'
import { MdDry, MdLocalLaundryService, MdKitchen } from 'react-icons/md'
import { GiBarbecue } from 'react-icons/gi'
import { propertyAPI, extractData } from '../../Services/api'

const PropertyDetail = () => {
  const { id } = useParams()
  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedDates, setSelectedDates] = useState({ checkIn: '', checkOut: '' })
  const [guestCount, setGuestCount] = useState(1)
  const [saved, setSaved] = useState(false)
  const [showAllAmenities, setShowAllAmenities] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true)
        const response = await propertyAPI.getById(id)
        const propertyData = extractData(response)
        
        if (propertyData) {
          setProperty(propertyData)
        } else {
          setError('Property data not found')
        }
      } catch (err) {
        setError('Property not found')
        console.error('Error fetching property:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProperty()
  }, [id])

  // Enhanced amenity icons mapping
  const amenityIcons = {
    'wifi': FaWifi,
    'kitchen': FaUtensils,
    'hot tub': FaHotTub,
    'parking': FaCar,
    'air conditioning': FaSnowflake,
    'heating': FaSun,
    'washer': FaShower,
    'dryer': MdDry,
    'tv': FaTv,
    'gym': FaDumbbell,
    'coffee': FaCoffee,
    'camera': FaCamera,
    'security': FaCamera,
    'netflix': FaTv,
    'workspace': FaCouch,
    'pool': FaSwimmingPool,
    'laundry': MdLocalLaundryService,
    'bbq': GiBarbecue,
    'essentials': MdKitchen
  }

  const getAmenityIcon = (amenity) => {
    const amenityLower = amenity.toLowerCase()
    for (const [key, Icon] of Object.entries(amenityIcons)) {
      if (amenityLower.includes(key)) {
        return Icon
      }
    }
    return Check
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading property details...</div>
      </div>
    )
  }

  if (error || !property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Property not found</h1>
          <Link to="/" className="bg-[#FF385C] text-white px-6 py-3 rounded-lg inline-flex items-center hover:bg-[#D70466] transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  // Calculate pricing with fallbacks
  const nights = property?.nights || 1
  const basePrice = property?.discountedPrice || property?.originalPrice || 0
  const cleaningFee = property?.cleaningFee || 45
  const serviceFee = basePrice * 0.12
  const totalPrice = (basePrice * nights) + cleaningFee + serviceFee

  const displayedAmenities = showAllAmenities ? 
    (property?.amenities || []) : 
    (property?.amenities?.slice(0, 10) || [])

  // Get images with fallbacks
  const propertyImages = property?.images || property?.image ? 
    (Array.isArray(property.images) ? property.images : [property.image]) : 
    ['https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=800']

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
          {/* Property Header */}
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-semibold mb-2 text-[#222222]">{property?.title}</h1>
            <div className="flex flex-wrap items-center gap-3 text-[#717171] text-sm">
              <div className="flex items-center">
                <Star className="w-4 h-4 fill-current text-black mr-1" />
                <span className="font-medium text-black">{property?.rating || '4.8'}</span>
                <span className="ml-1">({property?.reviews || 0} reviews)</span>
              </div>
              <span>·</span>
              {property?.host?.isSuperhost && (
                <>
                  <div className="flex items-center text-[#FF385C]">
                    <Award className="w-4 h-4 mr-1" />
                    <span className="font-medium">Superhost</span>
                  </div>
                  <span>·</span>
                </>
              )}
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="underline">{property?.location}</span>
              </div>
            </div>
          </div>

          {/* Image Gallery - Fixed */}
          <div className="mb-8 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-4 gap-2 h-[400px]">
              {propertyImages.slice(0, 5).map((image, index) => (
                <div
                  key={index}
                  className={`${index === 0 ? 'col-span-2 row-span-2' : 'col-span-1'} relative group cursor-pointer`}
                  onClick={() => setCurrentImageIndex(index)}
                >
                  <img 
                    src={image} 
                    alt={`${property?.title} ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=800"
                    }}
                  />
                  {index === 4 && propertyImages.length > 5 && (
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center text-white font-semibold text-lg">
                      +{propertyImages.length - 5} more
                    </div>
                  )}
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
                      <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold text-xl mr-4">
                        {property?.host?.name?.charAt(0) || 'H'}
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold text-[#222222]">Hosted by {property?.host?.name || 'Host'}</h2>
                        <div className="flex items-center space-x-3 text-[#717171] text-sm mt-1">
                          <span>{property?.host?.hostingYears || '2'}+ years hosting</span>
                          {property?.host?.isSuperhost && (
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
                    </div>
                    
                    {property?.host?.isSuperhost && (
                      <div className="flex items-start mb-4">
                        <div className="bg-[#FF385C] text-white px-3 py-1 rounded-md text-sm font-medium mr-3 flex items-center">
                          <Award className="w-4 h-4 mr-1" />
                          SUPERHOST
                        </div>
                        <span className="text-[#717171] text-sm flex-1">
                          Superhosts are experienced, highly rated hosts who are committed to providing great stays for guests.
                        </span>
                      </div>
                    )}
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="font-semibold text-[#222222]">{property?.host?.responseRate || '100'}%</div>
                        <div className="text-[#717171]">Response rate</div>
                      </div>
                      <div>
                        <div className="font-semibold text-[#222222]">{property?.host?.responseTime || 'within an hour'}</div>
                        <div className="text-[#717171]">Response time</div>
                      </div>
                      <div>
                        <div className="font-semibold text-[#222222]">{property?.host?.languages?.join(', ') || 'English'}</div>
                        <div className="text-[#717171]">Languages</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Property Highlights */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="flex flex-col">
                    <Home className="w-6 h-6 text-[#222222] mb-2" />
                    <div className="font-semibold text-[#222222]">{property?.propertyType || 'Entire apartment'}</div>
                    <div className="text-[#717171] text-sm">Entire home</div>
                  </div>
                  <div className="flex flex-col">
                    <Users className="w-6 h-6 text-[#222222] mb-2" />
                    <div className="font-semibold text-[#222222]">Up to {property?.guests || 2} guests</div>
                    <div className="text-[#717171] text-sm">Guests</div>
                  </div>
                  <div className="flex flex-col">
                    <div className="w-6 h-6 text-[#222222] mb-2">🛏️</div>
                    <div className="font-semibold text-[#222222]">{property?.bedrooms || 1} bedroom{property?.bedrooms > 1 ? 's' : ''}</div>
                    <div className="text-[#717171] text-sm">Bedrooms</div>
                  </div>
                  <div className="flex flex-col">
                    <div className="w-6 h-6 text-[#222222] mb-2">🛁</div>
                    <div className="font-semibold text-[#222222]">{property?.bathrooms || 1} bathroom{property?.bathrooms > 1 ? 's' : ''}</div>
                    <div className="text-[#717171] text-sm">Bathrooms</div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <h2 className="text-2xl font-semibold mb-6 text-[#222222]">About this space</h2>
                <p className="text-[#222222] leading-relaxed whitespace-pre-line">{property?.description}</p>
              </div>

              {/* Amenities */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <h3 className="text-xl font-semibold mb-6 text-[#222222]">What this place offers</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {displayedAmenities.map((amenity, index) => {
                    const IconComponent = getAmenityIcon(amenity)
                    return (
                      <div key={index} className="flex items-center">
                        <IconComponent className="w-5 h-5 text-[#222222] mr-3" />
                        <span className="text-[#222222]">{amenity}</span>
                      </div>
                    )
                  })}
                </div>
                {property?.amenities?.length > 10 && (
                  <button
                    onClick={() => setShowAllAmenities(!showAllAmenities)}
                    className="mt-4 text-[#222222] font-semibold underline hover:no-underline"
                  >
                    {showAllAmenities ? 'Show less' : `Show all ${property.amenities.length} amenities`}
                  </button>
                )}
              </div>

              {/* Sleeping Arrangements */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <h3 className="text-xl font-semibold mb-6 text-[#222222]">Where you'll sleep</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[...Array(property?.bedrooms || 1)].map((_, index) => (
                    <div key={index} className="border border-gray-200 rounded-xl p-6">
                      <div className="text-4xl mb-4">🛏️</div>
                      <div className="font-semibold text-[#222222]">Bedroom {index + 1}</div>
                      <div className="text-[#717171] text-sm">{property?.beds || 1} {property?.beds === 1 ? 'bed' : 'beds'}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <div className="flex items-center mb-6">
                  <Star className="w-6 h-6 fill-current text-black mr-2" />
                  <span className="text-2xl font-semibold text-[#222222]">{property?.rating}</span>
                  <span className="text-[#717171] ml-2">· {property?.reviews} reviews</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {property?.reviewsList?.slice(0, 4).map((review, index) => (
                    <div key={index} className="space-y-4">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-gray-300 rounded-full mr-4 flex items-center justify-center text-white font-semibold">
                          {review.user?.charAt(0) || 'G'}
                        </div>
                        <div>
                          <div className="font-semibold text-[#222222]">{review.user}</div>
                          <div className="text-[#717171] text-sm">{review.date}</div>
                        </div>
                      </div>
                      <p className="text-[#222222]">{review.comment}</p>
                    </div>
                  ))}
                </div>
                {property?.reviewsList?.length > 4 && (
                  <button className="mt-6 text-[#222222] font-semibold py-3 px-6 border border-gray-800 rounded-lg hover:bg-gray-50 transition-colors">
                    Show all {property.reviews} reviews
                  </button>
                )}
              </div>

              {/* Location */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <h3 className="text-xl font-semibold mb-4 text-[#222222]">Where you'll be</h3>
                <div className="text-[#717171] mb-4">{property?.location}</div>
                <div className="h-64 bg-gray-200 rounded-xl flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-gray-400" />
                  <span className="ml-2 text-gray-600">Map location</span>
                </div>
              </div>

              {/* House Rules */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <h3 className="text-xl font-semibold mb-6 text-[#222222]">Things to know</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="font-semibold mb-4 text-[#222222]">House rules</h4>
                    <div className="space-y-2 text-sm text-[#717171]">
                      <div>Check-in: {property?.houseRules?.checkIn || '3:00 PM - 10:00 PM'}</div>
                      <div>Check-out: {property?.houseRules?.checkOut || '11:00 AM'}</div>
                      <div>Self check-in with {property?.hostingDetails?.checkinMethod || 'smart lock'}</div>
                      {!property?.houseRules?.smokingAllowed && <div>No smoking</div>}
                      {!property?.houseRules?.petsAllowed && <div>No pets</div>}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-4 text-[#222222]">Safety & property</h4>
                    <div className="space-y-2 text-sm text-[#717171]">
                      {property?.safetyFeatures?.map((feature, index) => (
                        <div key={index}>{feature}</div>
                      )) || (
                        <>
                          <div>Smoke alarm</div>
                          <div>Carbon monoxide alarm</div>
                          <div>First aid kit</div>
                        </>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-4 text-[#222222]">Cancellation policy</h4>
                    <div className="text-sm text-[#717171]">
                      {property?.houseRules?.cancellationPolicy === 'Flexible' ? (
                        <p>Cancel before check-in for a full refund.</p>
                      ) : (
                        <p>Cancel up to 48 hours before check-in for a full refund.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Card */}
            <div className="lg:col-span-3">
              <div className="border border-gray-200 rounded-2xl p-6 shadow-xl sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    {property?.discountedPrice ? (
                      <>
                        <span className="text-2xl font-semibold text-[#222222]">${property.discountedPrice}</span>
                        <span className="text-[#717171] line-through ml-2">${property.originalPrice}</span>
                        <div className="text-[#FF385C] font-medium text-sm mt-1">
                          Save ${(property.originalPrice - property.discountedPrice).toFixed(2)}
                        </div>
                      </>
                    ) : (
                      <span className="text-2xl font-semibold text-[#222222]">${property?.originalPrice}</span>
                    )}
                    <span className="text-[#717171]"> night</span>
                  </div>
                </div>
                
                {/* Date Selection */}
                <div className="border border-gray-300 rounded-xl mb-4 overflow-hidden">
                  <div className="grid grid-cols-2 border-b border-gray-300">
                    <div className="p-4 border-r border-gray-300">
                      <div className="text-xs font-semibold uppercase tracking-wide text-[#717171] mb-1">CHECK-IN</div>
                      <input
                        type="date"
                        value={selectedDates.checkIn}
                        onChange={(e) => setSelectedDates({...selectedDates, checkIn: e.target.value})}
                        className="w-full text-sm focus:outline-none bg-transparent text-[#222222] placeholder-[#717171]"
                        placeholder="Add date"
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-xs font-semibold uppercase tracking-wide text-[#717171] mb-1">CHECKOUT</div>
                      <input
                        type="date"
                        value={selectedDates.checkOut}
                        onChange={(e) => setSelectedDates({...selectedDates, checkOut: e.target.value})}
                        className="w-full text-sm focus:outline-none bg-transparent text-[#222222] placeholder-[#717171]"
                        placeholder="Add date"
                      />
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-xs font-semibold uppercase tracking-wide text-[#717171] mb-1">GUESTS</div>
                    <select
                      value={guestCount}
                      onChange={(e) => setGuestCount(parseInt(e.target.value))}
                      className="w-full text-sm focus:outline-none bg-transparent text-[#222222]"
                    >
                      {[...Array(property?.guests || 4)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1} guest{i + 1 > 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <button className="w-full bg-[#FF385C] text-white py-4 rounded-xl font-semibold hover:bg-[#D70466] transition-colors mb-4">
                  {property?.hostingDetails?.instantBook ? 'Reserve' : 'Check availability'}
                </button>
                
                <div className="text-center text-sm text-[#717171] mb-6">
                  You won't be charged yet
                </div>

                {/* Price Breakdown */}
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#717171] underline">${basePrice} × {nights} night{nights > 1 ? 's' : ''}</span>
                    <span className="text-[#222222]">${(basePrice * nights).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#717171] underline">Cleaning fee</span>
                    <span className="text-[#222222]">${cleaningFee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#717171] underline">Service fee</span>
                    <span className="text-[#222222]">${serviceFee.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-300 pt-4 flex justify-between font-semibold text-base">
                    <span className="text-[#222222]">Total</span>
                    <span className="text-[#222222]">${totalPrice.toFixed(2)}</span>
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

export default PropertyDetail