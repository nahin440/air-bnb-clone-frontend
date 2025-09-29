// HomePage.jsx - Main component file
import React, { useState, useEffect } from 'react'
import { propertyAPI, experienceAPI, servicesAPI } from '../../Services/api'
import PropertyCard from '../../Components/Properties/PropertyCard/PropertyCard'
import ExperienceCard from '../../Components/ExperienceCard/ExperienceCard'
import ServiceCard from '../../Components/ServiceCard/ServiceCard'

// Import Swiper React components and modules
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'

// Import components
import GreetingModal from './GreetingModal'
import Header from './Header'
import { ChevronRight } from 'lucide-react'

const locations = [
    "Kuala Lumpur",
    "Bangkok",
    "Tokyo",
    "Paris",
    "New York"
]

const experienceCategories = [
    "Cooking Classes",
    "Adventure Tours",
    "Cultural Immersion",
    "Wellness & Fitness",
    "Art & Creativity"
]

const serviceCategories = [
    "Cleaning Services",
    "Maintenance Services",
    "Technology Services",
    "Guest Services",
    "Management Services"
]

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

const HomePage = () => {
    const [properties, setProperties] = useState([])
    const [experiences, setExperiences] = useState([])
    const [services, setServices] = useState([])
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState('homes')
    const [error, setError] = useState(null)
    const [showModal, setShowModal] = useState(true)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                setLoading(true)
                setError(null)
                
                // Fetch properties
                const propertiesRes = await propertyAPI.getAll()
                
                // Handle different API response structures
                if (propertiesRes.data && Array.isArray(propertiesRes.data)) {
                    setProperties(propertiesRes.data)
                } else if (propertiesRes.data && propertiesRes.data.data && Array.isArray(propertiesRes.data.data)) {
                    setProperties(propertiesRes.data.data)
                } else if (Array.isArray(propertiesRes.data)) {
                    setProperties(propertiesRes.data)
                } else {
                    console.warn('Unexpected properties data structure:', propertiesRes.data)
                    setProperties([])
                }

                // Fetch experiences
                const experiencesRes = await experienceAPI.getAll()
                
                if (experiencesRes.data && Array.isArray(experiencesRes.data)) {
                    setExperiences(experiencesRes.data)
                } else if (experiencesRes.data && experiencesRes.data.data && Array.isArray(experiencesRes.data.data)) {
                    setExperiences(experiencesRes.data.data)
                } else if (Array.isArray(experiencesRes.data)) {
                    setExperiences(experiencesRes.data)
                } else {
                    console.warn('Unexpected experiences data structure:', experiencesRes.data)
                    setExperiences([])
                }

                // Fetch services
                const servicesRes = await servicesAPI.getAll()
                
                if (servicesRes.data && Array.isArray(servicesRes.data)) {
                    setServices(servicesRes.data)
                } else if (servicesRes.data && servicesRes.data.data && Array.isArray(servicesRes.data.data)) {
                    setServices(servicesRes.data.data)
                } else if (Array.isArray(servicesRes.data)) {
                    setServices(servicesRes.data)
                } else {
                    console.warn('Unexpected services data structure:', servicesRes.data)
                    setServices([])
                }
                
                setLoading(false)
            } catch (err) {
                console.error('Error fetching data:', err)
                setError('Failed to fetch data')
                setLoading(false)
            }
        }

        fetchAllData()
    }, [])

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop
            if (scrollTop > 50) {
                setIsScrolled(true)
            } else {
                setIsScrolled(false)
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const getPropertiesByLocation = (location) => {
        return properties.filter(property => {
            const propLocation = property.location
            if (typeof propLocation === 'string') {
                return propLocation.includes(location)
            }
            if (propLocation && typeof propLocation === 'object') {
                return (
                    propLocation.city === location ||
                    propLocation.country === location ||
                    (propLocation.address && propLocation.address.includes(location))
                )
            }
            return false
        }).slice(0, 8)
    }

    const getExperiencesByCategory = (category) => {
        return experiences.filter(exp => exp.category === category).slice(0, 8)
    }

    const getServicesByCategory = (category) => {
        if (!Array.isArray(services)) return []
        return services.filter(service => service.category === category).slice(0, 8)
    }

    const getPopularServices = () => {
        if (!Array.isArray(services)) return []
        return services
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 8)
    }

    const getVerifiedProServices = () => {
        if (!Array.isArray(services)) return []
        return services
            .filter(service => service.provider?.verified)
            .slice(0, 8)
    }

    const renderHomesContent = () => (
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

    const renderExperiencesContent = () => (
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

    const renderServicesContent = () => {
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

    const renderContent = () => {
        switch (activeTab) {
            case 'homes': return renderHomesContent()
            case 'experiences': return renderExperiencesContent()
            case 'services': return renderServicesContent()
            default: return renderHomesContent()
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto mb-4"></div>
                    <p className="text-lg text-gray-600">Loading amazing services...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Greeting Modal */}
            <GreetingModal showModal={showModal} setShowModal={setShowModal} />

            {/* Header with smooth scroll animation */}
            <Header 
                activeTab={activeTab} 
                setActiveTab={setActiveTab}
                mobileMenuOpen={mobileMenuOpen}
                setMobileMenuOpen={setMobileMenuOpen}
                isScrolled={isScrolled}
            />

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                {renderContent()}
            </div>

            <style jsx global>{`
                .swiper-button-next,
                .swiper-button-prev {
                    background: white;
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
                    color: #000;
                }
                
                .swiper-button-next:after,
                .swiper-button-prev:after {
                    font-size: 14px;
                    font-weight: bold;
                }
                
                .swiper-button-disabled {
                    opacity: 0;
                }

                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    )
}

export default HomePage