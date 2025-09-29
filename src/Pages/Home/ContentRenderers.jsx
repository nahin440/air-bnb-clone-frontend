
import React from 'react'
import { ChevronRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import PropertyCard from '../../Components/Properties/PropertyCard/PropertyCard'
import ExperienceCard from '../../Components/ExperienceCard/ExperienceCard'
import ServiceCard from '../../Components/ServiceCard/ServiceCard'

const getSwiperParams = () => ({
    modules: [Navigation],
    slidesPerView: 1,
    spaceBetween: 16,
    navigation: true,
    breakpoints: {
        640: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 4 },
        1280: { slidesPerView: 5 }
    }
})

// Homes Content Renderer
export const renderHomesContent = (properties, locations, getPropertiesByLocation) => (
    <div className="space-y-16">
        {locations.map((location) => {
            const locationProperties = getPropertiesByLocation(location)
            if (locationProperties.length === 0) return null

            return (
                <section key={location} className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-semibold text-gray-900">
                            Popular homes in {location}
                        </h2>
                        <button className="text-sm font-semibold text-gray-900 hover:underline flex items-center gap-1">
                            Show all
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="relative">
                        <Swiper {...getSwiperParams()}>
                            {locationProperties.map((property) => (
                                <SwiperSlide key={property._id}>
                                    <PropertyCard property={property} />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </section>
            )
        })}
    </div>
)

// Experiences Content Renderer
export const renderExperiencesContent = (experiences, experienceCategories, getExperiencesByCategory) => (
    <div className="space-y-16">
        <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-gray-900">
                    Airbnb Originals
                </h2>
                <button className="text-sm font-semibold text-gray-900 hover:underline flex items-center gap-1">
                    Show all
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>
            <p className="text-gray-600 mb-6">
                Unique experiences, exclusively on our platform
            </p>

            <div className="relative">
                <Swiper {...getSwiperParams()}>
                    {experiences.slice(0, 8).map((experience) => (
                        <SwiperSlide key={experience._id}>
                            <ExperienceCard experience={experience} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>

        {experienceCategories.map((category) => {
            const categoryExperiences = getExperiencesByCategory(category)
            if (categoryExperiences.length === 0) return null

            return (
                <section key={category} className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-semibold text-gray-900">
                            {category}
                        </h2>
                        <button className="text-sm font-semibold text-gray-900 hover:underline flex items-center gap-1">
                            Show all
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="relative">
                        <Swiper {...getSwiperParams()}>
                            {categoryExperiences.map((experience) => (
                                <SwiperSlide key={experience._id}>
                                    <ExperienceCard experience={experience} />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </section>
            )
        })}
    </div>
)

// Services Content Renderer
export const renderServicesContent = (services, serviceCategories, getServicesByCategory, getPopularServices, getVerifiedProServices, error) => {
    if (!Array.isArray(services) || services.length === 0) {
        return (
            <div className="text-center py-12">
                <div className="text-gray-500 text-lg mb-4">
                    {error ? 'Failed to fetch services' : 'No services available'}
                </div>
                <button 
                    onClick={() => window.location.reload()}
                    className="bg-rose-500 text-white px-6 py-2 rounded-lg hover:bg-rose-600 transition-colors"
                >
                    Retry
                </button>
            </div>
        )
    }

    return (
        <div className="space-y-16">
            <section className="mb-12">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold text-gray-900">
                        Popular Services
                    </h2>
                    <button className="text-sm font-semibold text-gray-900 hover:underline flex items-center gap-1">
                        Show all
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
                <p className="text-gray-600 mb-6">
                    Most booked and highly rated services
                </p>

                <div className="relative">
                    <Swiper {...getSwiperParams()}>
                        {getPopularServices().map((service) => (
                            <SwiperSlide key={service._id}>
                                <ServiceCard service={service} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>

            <section className="mb-12">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold text-gray-900">
                        Verified Pro Services
                    </h2>
                    <button className="text-sm font-semibold text-gray-900 hover:underline flex items-center gap-1">
                        Show all
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
                <p className="text-gray-600 mb-6">
                    Services from verified professional providers
                </p>

                <div className="relative">
                    <Swiper {...getSwiperParams()}>
                        {getVerifiedProServices().map((service) => (
                            <SwiperSlide key={service._id}>
                                <ServiceCard service={service} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>

            {serviceCategories.map((category) => {
                const categoryServices = getServicesByCategory(category)
                if (categoryServices.length === 0) return null

                return (
                    <section key={category} className="mb-12">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-semibold text-gray-900">
                                {category}
                            </h2>
                            <button className="text-sm font-semibold text-gray-900 hover:underline flex items-center gap-1">
                                Show all
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="relative">
                            <Swiper {...getSwiperParams()}>
                                {categoryServices.map((service) => (
                                    <SwiperSlide key={service._id}>
                                        <ServiceCard service={service} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </section>
                )
            })}
        </div>
    )
}