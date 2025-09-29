import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-airbnb-gray-500">
              <li><a href="#" className="hover:underline">Help Center</a></li>
              <li><a href="#" className="hover:underline">AirCover</a></li>
              <li><a href="#" className="hover:underline">Safety information</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Community</h3>
            <ul className="space-y-2 text-sm text-airbnb-gray-500">
              <li><a href="#" className="hover:underline">Airbnb.org</a></li>
              <li><a href="#" className="hover:underline">Support refugees</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Hosting</h3>
            <ul className="space-y-2 text-sm text-airbnb-gray-500">
              <li><a href="#" className="hover:underline">Host your home</a></li>
              <li><a href="#" className="hover:underline">AirCover for Hosts</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Airbnb</h3>
            <ul className="space-y-2 text-sm text-airbnb-gray-500">
              <li><a href="#" className="hover:underline">Newsroom</a></li>
              <li><a href="#" className="hover:underline">Careers</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-airbnb-gray-500">
            © 2024 Airbnb, Inc. · Privacy · Terms · Sitemap
          </div>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <button className="text-sm font-semibold">English (US)</button>
            <button className="text-sm font-semibold">$ USD</button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer