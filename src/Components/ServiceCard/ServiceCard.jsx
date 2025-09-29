// ServiceCard.jsx - Fixed with better error handling
import React from 'react'
import { Star, Heart, MapPin, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'

const ServiceCard = ({ service }) => {
    // Safe data extraction with fallbacks
    // const {
    //     _id = '',
    //     title = 'Service Title',
    //     image = "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400",
    //     location = 'Location not specified',
    //     duration = 'Duration not specified',
    //     price = 0,
    //     rating = 0,
    //     reviews = 0,
    //     provider = {}
    // } = service || {}

    const {_id, image, title, location, duration, rating, provider, price, reviews} = service

    return (
        <div className="cursor-pointer group">
            <Link to={`/service/${_id}`} className="block">
                <div className="relative mb-3">
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-48 sm:h-52 object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                            e.target.src = "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400"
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

                    {provider?.verified && (
                        <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
                            <Shield className="w-3 h-3 text-green-600" />
                            Verified Pro
                        </div>
                    )}
                </div>

                <div className="space-y-1 px-1">
                    <div className="flex justify-between items-start gap-2">
                        <h3 className="font-semibold text-[15px] text-gray-900 line-clamp-2 flex-1 pr-2 leading-tight">
                            {title}
                        </h3>
                    </div>

                    <p className="text-sm text-gray-500 line-clamp-1 mb-1">
                        {location}
                    </p>

                    <p className="text-sm text-gray-500 line-clamp-1 mb-1">
                        {duration}
                    </p>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                            <span className="font-semibold text-[15px] text-gray-900">
                                ${typeof price === 'number' ? price : 'N/A'}
                            </span>
                        </div>

                        <div className="flex items-center gap-1 flex-shrink-0">
                            <Star className="w-3 h-3 fill-black text-black" />
                            <span className="text-sm font-medium">{rating}</span>
                            <span className="text-sm text-gray-500">({reviews})</span>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    )
}

export default ServiceCard