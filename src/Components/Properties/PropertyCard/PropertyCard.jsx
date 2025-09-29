// PropertyCard.jsx - Updated with proper routing
import React from 'react'
import { Link } from 'react-router-dom'
import { Star, Heart, MapPin } from 'lucide-react'

const PropertyCard = ({ property }) => {
  const hasDiscount = property.discountedPrice && property.discountedPrice < property.originalPrice

  return (
    <Link to={`/property/${property._id}`} className="block group">
      <div className="relative">
        <div className="relative overflow-hidden rounded-xl mb-3">
          <img 
            src={property.images?.[0] || property.image} 
            alt={property.title}
            className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=800"
            }}
          />
          <button className="absolute top-3 right-3 p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all">
            <Heart className="w-4 h-4" />
          </button>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 truncate group-hover:underline">
              {property.title}
            </h3>
            <div className="flex items-center">
              <Star className="w-3 h-3 fill-current mr-1" />
              <span className="text-sm font-medium">{property.rating}</span>
            </div>
          </div>
          
          <div className="flex items-center text-gray-500 text-sm">
            <MapPin className="w-3 h-3 mr-1" />
            <span className="truncate">{property.location}</span>
          </div>
          
          <div className="flex items-center space-x-1">
            {hasDiscount ? (
              <>
                <span className="font-semibold">${property.discountedPrice}</span>
                <span className="text-gray-500 line-through text-sm">${property.originalPrice}</span>
              </>
            ) : (
              <span className="font-semibold">${property.originalPrice}</span>
            )}
            <span className="text-gray-500">night</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default PropertyCard