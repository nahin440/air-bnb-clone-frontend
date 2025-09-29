// SearchFilters.jsx - Dynamic search filters component
import React from 'react'
import { Search, MapPin, Calendar, Users } from 'lucide-react'

const SearchFilters = ({ activeTab }) => {
    const getFiltersByTab = () => {
        switch (activeTab) {
            case 'homes':
                return [
                    { icon: MapPin, label: 'Location', description: 'Where are you going?' },
                    { icon: Calendar, label: 'Check in', description: 'Add dates' },
                    { icon: Calendar, label: 'Check out', description: 'Add dates' },
                    { icon: Users, label: 'Guests', description: 'Add guests' }
                ]
            case 'experiences':
                return [
                    { icon: MapPin, label: 'Location', description: 'Where to?' },
                    { icon: Calendar, label: 'Date', description: 'When?' },
                    { icon: Users, label: 'Group size', description: 'How many?' }
                ]
            case 'services':
                return [
                    { icon: MapPin, label: 'Location', description: 'Service area' },
                    { icon: Calendar, label: 'Schedule', description: 'When needed?' },
                    { icon: Users, label: 'Service type', description: 'What service?' }
                ]
            default:
                return []
        }
    }

    const filters = getFiltersByTab()

    return (
        <div className="flex flex-col lg:flex-row items-center gap-4 p-4 border border-gray-300 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            {/* Search Filters */}
            <div className="flex flex-1 flex-wrap lg:flex-nowrap gap-2 lg:gap-0 w-full">
                {filters.map((filter, index) => (
                    <button
                        key={filter.label}
                        className={`flex-1 flex flex-col lg:flex-row items-start lg:items-center gap-2 p-3 lg:p-4 text-left hover:bg-gray-50 rounded-xl transition-colors ${
                            index < filters.length - 1 ? 'lg:border-r border-gray-200' : ''
                        }`}
                    >
                        <div className="flex items-center gap-2 w-full">
                            <filter.icon className="w-4 h-4 text-gray-600 flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                                <div className="font-semibold text-sm text-gray-900">{filter.label}</div>
                                <div className="text-sm text-gray-500 truncate">{filter.description}</div>
                            </div>
                        </div>
                    </button>
                ))}
            </div>

            {/* Search Button */}
            <button className="w-full lg:w-auto bg-rose-500 text-white p-3 lg:p-4 rounded-xl hover:bg-rose-600 transition-colors flex items-center justify-center gap-2">
                <Search className="w-4 h-4" />
                <span className="font-semibold">Search</span>
            </button>
        </div>
    )
}

export default SearchFilters