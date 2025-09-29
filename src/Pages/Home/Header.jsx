// Header.jsx - Header component with sticky top menu
import React from 'react'
import { Home, Zap, Settings, Globe, Menu, User, ChevronRight } from 'lucide-react'
import SearchFilters from '../../Components/Search-Filter/SearchFilters'

const Header = ({ 
    activeTab, 
    setActiveTab, 
    mobileMenuOpen, 
    setMobileMenuOpen, 
    isScrolled 
}) => (
    <header className="bg-white border-b">
        {/* Sticky Top Menu Bar */}
        <div className={`bg-white transition-all duration-300 ${
            isScrolled 
                ? 'sticky top-0 z-40 shadow-sm transform translate-y-0' 
                : 'relative'
        }`}>
            <div className="max-w-7xl mx-auto px-4">
                {/* Top Bar with Logo and Navigation */}
                <div className={`flex items-center justify-between transition-all duration-300 ${
                    isScrolled ? 'py-3' : 'py-4'
                }`}>
                    {/* Logo */}
                    <div className="flex items-center">
                        <div className="text-2xl font-semibold text-rose-500">airbnb</div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex space-x-8 overflow-x-auto scrollbar-hide">
                        {[
                            { id: 'homes', icon: Home, label: 'Homes', badge: null },
                            { id: 'experiences', icon: Zap, label: 'Experiences', badge: 'New' },
                            { id: 'services', icon: Settings, label: 'Services', badge: 'Pro' }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 py-3 border-b-2 font-semibold text-sm transition-all duration-200 whitespace-nowrap ${
                                    activeTab === tab.id 
                                        ? 'border-gray-900 text-gray-900 scale-105' 
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:scale-100'
                                }`}
                            >
                                <tab.icon className="w-4 h-4" />
                                <span>{tab.label}</span>
                                {tab.badge && (
                                    <span className="bg-rose-500 text-white text-xs px-2 py-1 rounded-full">
                                        {tab.badge}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center space-x-4">
                        {/* Become a Host */}
                        <button className="hidden md:block text-sm font-semibold hover:text-gray-600 transition-colors">
                            Become a Host
                        </button>

                        {/* Language/Currency */}
                        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <Globe className="w-5 h-5" />
                        </button>

                        {/* User Menu */}
                        <div className="flex items-center border border-gray-300 rounded-full p-2 space-x-2 hover:shadow-md transition-shadow cursor-pointer">
                            <Menu className="w-4 h-4" />
                            <div className="bg-gray-500 rounded-full p-1">
                                <User className="w-4 h-4 text-white" />
                            </div>
                        </div>

                        {/* Mobile Menu Button */}
                        <button 
                            className="md:hidden p-2"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t py-4">
                        <nav className="flex flex-col space-y-4">
                            {['Stays', 'Experiences', 'Online Experiences', 'Become a Host'].map((item) => (
                                <button
                                    key={item}
                                    className="font-semibold text-left hover:text-gray-600 transition-colors py-2"
                                >
                                    {item}
                                </button>
                            ))}
                        </nav>
                    </div>
                )}
            </div>
        </div>

        {/* Dynamic Search Filters - NOT sticky */}
        <div className="max-w-7xl mx-auto px-4 pb-4">
            <SearchFilters activeTab={activeTab} />
        </div>
    </header>
)

export default Header