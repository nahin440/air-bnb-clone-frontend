// ExperienceCard.jsx - Fixed to handle location object
import React from 'react'
import { Star, Heart, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

const ExperienceCard = ({ experience }) => {
    // Helper function to format location
    const formatLocation = (location) => {
        if (typeof location === 'string') {
            return location
        }
        if (location && typeof location === 'object') {
            // Return city and country, or just city, or address - whatever makes sense
            if (location.city && location.country) {
                return `${location.city}, ${location.country}`
            }
            if (location.city) {
                return location.city
            }
            if (location.address) {
                return location.address
            }
            return 'Location not specified'
        }
        return 'Location not available'
    }

    return (
        <div className="cursor-pointer group">
            <Link to={`/experience/${experience._id}`} className="block">
                <div className="relative mb-3">
                    <img
                        src={experience.image || "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400"}
                        alt={experience.title}
                        className="w-full h-48 sm:h-52 object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                            e.target.src = "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400"
                        }}
                    />

                    <button
                        className="absolute top-3 right-3 p-2 bg-white rounded-full hover:scale-110 transition-all duration-200 shadow-md"
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                        }}
                    >
                        <Heart className="w-4 h-4 text-gray-600 hover:text-red-500" />
                    </button>
                </div>

                <div className="space-y-1 px-1">
                    <div className="flex justify-between items-start gap-2">
                        <h3 className="font-semibold text-[15px] text-gray-900 line-clamp-2 flex-1 pr-2 leading-tight">
                            {experience.title}
                        </h3>
                    </div>

                    <p className="text-sm text-gray-500 line-clamp-1 mb-1">
                        {formatLocation(experience.location)}
                    </p>

                    <p className="text-sm text-gray-500 line-clamp-1 mb-1">
                        {experience.duration} • Up to {experience.maxGuests} guests
                    </p>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                            <span className="font-semibold text-[15px] text-gray-900">
                                ${experience.price}
                            </span>
                            <span className="text-sm text-gray-600">guest</span>
                        </div>

                        <div className="flex items-center gap-1 flex-shrink-0">
                            <Star className="w-3 h-3 fill-black text-black" />
                            <span className="text-sm font-medium">{experience.rating}</span>
                            <span className="text-sm text-gray-500">({experience.reviews})</span>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    )
}

export default ExperienceCard