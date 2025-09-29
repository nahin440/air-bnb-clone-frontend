// GreetingModal.jsx - Modal component
import React from 'react'
import { Heart } from 'lucide-react'

const GreetingModal = ({ showModal, setShowModal }) => {
    if (!showModal) return null

    return (
        <div className="fixed inset-0 bg-black/20 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full mx-auto shadow-xl">
                {/* Modal Header */}
                <div className="p-6 text-center border-b">
                    <div className="flex justify-center mb-4">
                        <div className="bg-rose-100 p-3 rounded-full">
                            <Heart className="w-8 h-8 text-rose-500" />
                        </div>
                    </div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                        Welcome to Airbnb!
                    </h2>
                    <p className="text-gray-600">
                        Discover amazing places to stay and unique experiences around the world.
                    </p>
                </div>

                {/* Modal Content */}
                <div className="p-6 space-y-4">
                    <div className="text-center">
                        <p className="text-sm text-gray-500 mb-6">
                            Start your journey with us and find your perfect getaway.
                        </p>
                        
                        <button 
                            onClick={() => setShowModal(false)}
                            className="w-full bg-rose-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-rose-600 transition-colors duration-200"
                        >
                            Get Started
                        </button>
                        
                        <button 
                            onClick={() => setShowModal(false)}
                            className="w-full mt-3 text-gray-600 py-3 px-6 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
                        >
                            Maybe Later
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default GreetingModal