// // Header/Header.jsx
// import React from 'react'
// import { Globe, Menu, User, Search } from 'lucide-react'

// const Header = ({ onSearchClick, activeTab, onTabChange }) => {
//     return (
//         <header className="border-b border-gray-200">
//             <div className="max-w-7xl mx-auto px-4">
//                 {/* Top Row */}
//                 <div className="flex items-center justify-between py-4">
//                     {/* Logo */}
//                     <div className="flex items-center">
//                         <div className="text-rose-500 text-2xl font-bold">airbnb</div>
//                     </div>

//                     {/* Search Bar - Desktop */}
//                     <div className="hidden md:flex flex-1 max-w-2xl mx-8">
//                         <button
//                             onClick={onSearchClick}
//                             className="flex items-center justify-between w-full max-w-lg px-4 py-3 
//                                      border border-gray-300 rounded-full shadow-sm hover:shadow-md 
//                                      transition-shadow duration-200"
//                         >
//                             <div className="flex items-center space-x-4 text-sm">
//                                 <div className="font-semibold">Anywhere</div>
//                                 <div className="text-gray-300">|</div>
//                                 <div className="font-semibold">Any week</div>
//                                 <div className="text-gray-300">|</div>
//                                 <div className="text-gray-500">Add guests</div>
//                             </div>
//                             <div className="w-8 h-8 bg-rose-500 rounded-full flex items-center justify-center">
//                                 <Search className="w-4 h-4 text-white" />
//                             </div>
//                         </button>
//                     </div>

//                     {/* User Menu */}
//                     <div className="flex items-center space-x-4">
//                         <button className="hidden md:block text-sm font-medium hover:bg-gray-50 px-4 py-2 rounded-full">
//                             Airbnb your home
//                         </button>
                        
//                         <button className="p-2 hover:bg-gray-50 rounded-full">
//                             <Globe className="w-5 h-5" />
//                         </button>
                        
//                         <div className="flex items-center space-x-2 border border-gray-300 rounded-full p-2 hover:shadow-md transition-shadow">
//                             <Menu className="w-5 h-5" />
//                             <div className="bg-gray-500 rounded-full p-1">
//                                 <User className="w-4 h-4 text-white" />
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Mobile Search Bar */}
//                 <div className="md:hidden pb-4">
//                     <button
//                         onClick={onSearchClick}
//                         className="flex items-center justify-between w-full px-4 py-3 
//                                  border border-gray-300 rounded-full shadow-sm"
//                     >
//                         <div className="flex items-center space-x-2">
//                             <Search className="w-4 h-4" />
//                             <div className="text-left">
//                                 <div className="font-semibold text-sm">Anywhere</div>
//                                 <div className="text-xs text-gray-500">Any week · Add guests</div>
//                             </div>
//                         </div>
//                         <div className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center">
//                             <div className="w-1 h-1 bg-gray-500 rounded-full mx-0.5"></div>
//                             <div className="w-1 h-1 bg-gray-500 rounded-full mx-0.5"></div>
//                             <div className="w-1 h-1 bg-gray-500 rounded-full mx-0.5"></div>
//                         </div>
//                     </button>
//                 </div>
//             </div>
//         </header>
//     )
// }

// export default Header