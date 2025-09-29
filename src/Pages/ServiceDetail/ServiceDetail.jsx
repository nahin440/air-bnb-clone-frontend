// ServiceDetail.jsx - Fixed image display and data handling
import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeft, Star, Heart, Share2, MapPin, Clock, 
  Shield, CheckCircle, Award, Calendar, Users
} from 'lucide-react'
import { servicesAPI } from '../../Services/api'

const ServiceDetail = () => {
  const { id } = useParams()
  const [service, setService] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await servicesAPI.getById(id)
        // Handle nested data structure from API
        const serviceData = response.data?.data || response.data
        setService(serviceData)
        setLoading(false)
      } catch (err) {
        setError('Service not found')
        setLoading(false)
        console.error('Error fetching service:', err)
      }
    }

    fetchService()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading service details...</div>
      </div>
    )
  }

  if (error || !service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Service not found</h1>
          <Link to="/" className="bg-[#FF385C] text-white px-6 py-3 rounded-lg inline-flex items-center hover:bg-[#D70466] transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  // Get main image - handle both image and images array
  const mainImage = service.images?.[0] || service.image || "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800"
  const platformFee = service.price * 0.05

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
          {/* Service Header */}
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-semibold mb-2 text-[#222222]">{service.title}</h1>
            <div className="flex flex-wrap items-center gap-3 text-[#717171] text-sm">
              <div className="flex items-center">
                <Star className="w-4 h-4 fill-current text-black mr-1" />
                <span className="font-medium text-black">{service.rating}</span>
                <span className="ml-1">({service.reviews} reviews)</span>
              </div>
              <span>·</span>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="underline">{service.location}</span>
              </div>
              <span>·</span>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span>{service.duration}</span>
              </div>
            </div>
          </div>

          {/* Main Image */}
          <div className="mb-8 rounded-2xl overflow-hidden h-96">
            <img 
              src={mainImage}
              alt={service.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800"
              }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-7 gap-8">
            {/* Left Content */}
            <div className="lg:col-span-4">
              {/* Provider Info */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-xl mr-4">
                        {service.provider?.name?.charAt(0) || 'P'}
                      </div>
                      <div>
                        <div className="flex items-center">
                          <h2 className="text-xl font-semibold text-[#222222] mr-3">Provided by {service.provider?.name}</h2>
                          {service.provider?.verified && (
                            <div className="flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                              <Shield className="w-4 h-4 mr-1" />
                              Verified Pro
                            </div>
                          )}
                        </div>
                        <div className="flex items-center space-x-3 text-[#717171] text-sm mt-1">
                          <span>Response time: {service.provider?.responseTime}</span>
                          {service.provider?.completedJobs && (
                            <>
                              <span>·</span>
                              <span>{service.provider?.completedJobs}+ jobs completed</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {service.provider?.verified && (
                      <div className="flex items-start mb-4">
                        <div className="bg-[#FF385C] text-white px-3 py-1 rounded-md text-sm font-medium mr-3 flex items-center">
                          <Award className="w-4 h-4 mr-1" />
                          VERIFIED PRO
                        </div>
                        <span className="text-[#717171] text-sm flex-1">
                          Background-checked professional committed to quality service.
                        </span>
                      </div>
                    )}
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="font-semibold text-[#222222]">{service.provider?.yearsInBusiness || '5'}+ years</div>
                        <div className="text-[#717171]">In business</div>
                      </div>
                      <div>
                        <div className="font-semibold text-[#222222]">{service.provider?.totalServices?.toLocaleString() || '1,000'}+</div>
                        <div className="text-[#717171]">Services completed</div>
                      </div>
                      <div>
                        <div className="font-semibold text-[#222222]">{service.provider?.responseTime || '1 hour'}</div>
                        <div className="text-[#717171]">Response time</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Features */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex items-start">
                    <Clock className="w-6 h-6 mr-4 text-[#222222] mt-1" />
                    <div>
                      <div className="font-semibold text-[#222222]">{service.duration}</div>
                      <div className="text-[#717171] text-sm">Duration</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Calendar className="w-6 h-6 mr-4 text-[#222222] mt-1" />
                    <div>
                      <div className="font-semibold text-[#222222]">{service.availability || '24/7'}</div>
                      <div className="text-[#717171] text-sm">Availability</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Clock className="w-6 h-6 mr-4 text-[#222222] mt-1" />
                    <div>
                      <div className="font-semibold text-[#222222]">{service.minNotice || '24 hours'}</div>
                      <div className="text-[#717171] text-sm">Minimum notice</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <h2 className="text-2xl font-semibold mb-6 text-[#222222]">About this service</h2>
                <p className="text-[#222222] leading-relaxed whitespace-pre-line">{service.description}</p>
              </div>

              {/* What's included */}
              {(service.features || service.whatsIncluded) && (
                <div className="border-b border-gray-200 pb-8 mb-8">
                  <h3 className="text-xl font-semibold mb-6 text-[#222222]">What's included</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(service.features || service.whatsIncluded || []).map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-[#222222] mr-3" />
                        <span className="text-[#222222]">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Service Process */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <h3 className="text-xl font-semibold mb-6 text-[#222222]">How it works</h3>
                <div className="space-y-8">
                  <div className="flex">
                    <div className="flex-shrink-0 w-10 h-10 bg-[#222222] text-white rounded-full flex items-center justify-center font-semibold mr-6">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2 text-[#222222]">Book the service</h4>
                      <p className="text-[#717171]">Select your preferred date and time for the service.</p>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="flex-shrink-0 w-10 h-10 bg-[#222222] text-white rounded-full flex items-center justify-center font-semibold mr-6">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2 text-[#222222]">Professional service</h4>
                      <p className="text-[#717171]">Our verified professional will arrive at the scheduled time.</p>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="flex-shrink-0 w-10 h-10 bg-[#222222] text-white rounded-full flex items-center justify-center font-semibold mr-6">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2 text-[#222222]">Quality assurance</h4>
                      <p className="text-[#717171]">We ensure the service meets our high quality standards.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Area */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <h3 className="text-xl font-semibold mb-4 text-[#222222]">Service area</h3>
                <div className="text-[#717171] mb-4">
                  {service.serviceArea?.join(', ') || service.location}
                </div>
                <div className="h-64 bg-gray-200 rounded-xl flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-gray-400" />
                  <span className="ml-2 text-gray-600">Service area map</span>
                </div>
              </div>

              {/* Cancellation Policy */}
              <div className="border-b border-gray-200 pb-8 mb-8">
                <h3 className="text-xl font-semibold mb-4 text-[#222222]">Cancellation policy</h3>
                <div className="text-[#717171]">
                  {service.cancellationPolicy === 'flexible' ? (
                    <p>Cancel up to 24 hours before the service starts for a full refund.</p>
                  ) : (
                    <p>Cancel up to 7 days before the service starts for a full refund.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Booking Card */}
            <div className="lg:col-span-3">
              <div className="border border-gray-200 rounded-2xl p-6 shadow-xl sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-2xl font-semibold text-[#222222]">${service.price}</span>
                    <span className="text-[#717171]"> service</span>
                  </div>
                </div>
                
                {/* Date & Time Selection */}
                <div className="border border-gray-300 rounded-xl mb-4 overflow-hidden">
                  <div className="p-4 border-b border-gray-300">
                    <div className="text-xs font-semibold uppercase tracking-wide text-[#717171] mb-2">DATE</div>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full text-sm focus:outline-none bg-transparent text-[#222222] placeholder-[#717171]"
                      placeholder="Add date"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-xs font-semibold uppercase tracking-wide text-[#717171] mb-2">TIME</div>
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full text-sm focus:outline-none bg-transparent text-[#222222]"
                    >
                      <option value="">Select time</option>
                      <option value="09:00">9:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="16:00">4:00 PM</option>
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
                    <span className="text-[#717171] underline">Service fee</span>
                    <span className="text-[#222222]">${service.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#717171] underline">Platform fee</span>
                    <span className="text-[#222222]">${platformFee.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-300 pt-4 flex justify-between font-semibold text-base">
                    <span className="text-[#222222]">Total</span>
                    <span className="text-[#222222]">${(service.price + platformFee).toFixed(2)}</span>
                  </div>
                </div>

                {/* Service Guarantee */}
                {service.serviceGuarantee && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="flex items-center mb-2">
                      <Shield className="w-5 h-5 text-green-600 mr-2" />
                      <span className="font-semibold text-[#222222]">Service Guarantee</span>
                    </div>
                    <p className="text-sm text-[#717171]">
                      Your satisfaction is guaranteed. If you're not happy with the service, we'll make it right.
                    </p>
                  </div>
                )}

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

export default ServiceDetail