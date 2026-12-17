import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-[#f8f8f8] border-t border-gray-200 mt-10">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-10">

          <div>
            <h1 className="text-3xl font-bold text-[#e23744]">
              zomato
            </h1>

            <p className="text-gray-500 mt-2">
              Better food. Better mood.
            </p>
          </div>

        </div>


        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">

          {/* About */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-4 uppercase text-sm">
              About Zomato
            </h2>

            <ul className="space-y-3 text-gray-500 text-sm">

              <li>
                <a href="#" className="hover:text-black">
                  Who We Are
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-black">
                  Blog
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-black">
                  Work With Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-black">
                  Investor Relations
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-black">
                  Report Fraud
                </a>
              </li>

            </ul>
          </div>


          {/* For Restaurants */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-4 uppercase text-sm">
              For Restaurants
            </h2>

            <ul className="space-y-3 text-gray-500 text-sm">

              <li>
                <a href="#" className="hover:text-black">
                  Partner With Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-black">
                  Apps For You
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-black">
                  Restaurant Dashboard
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-black">
                  Restaurant Consulting
                </a>
              </li>

            </ul>
          </div>


          {/* Learn More */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-4 uppercase text-sm">
              Learn More
            </h2>

            <ul className="space-y-3 text-gray-500 text-sm">

              <li>
                <a href="#" className="hover:text-black">
                  Privacy
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-black">
                  Security
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-black">
                  Terms
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-black">
                  Help & Support
                </a>
              </li>

            </ul>
          </div>


          {/* Social Links */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-4 uppercase text-sm">
              Social Links
            </h2>

            <div className="flex gap-3">

              <a
                href="#"
                className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition"
              >
                <i className="ri-instagram-line"></i>
              </a>

              <a
                href="#"
                className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition"
              >
                <i className="ri-facebook-fill"></i>
              </a>

              <a
                href="#"
                className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition"
              >
                <i className="ri-twitter-x-line"></i>
              </a>

              <a
                href="#"
                className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition"
              >
                <i className="ri-linkedin-fill"></i>
              </a>

            </div>
          </div>


          {/* Download App */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-4 uppercase text-sm">
              Download App
            </h2>

            <div className="space-y-3">

              <button className="bg-black text-white px-4 py-2 rounded-lg w-full text-left">
                <p className="text-xs">
                  Download on the
                </p>
                <p className="font-semibold">
                  App Store
                </p>
              </button>

              <button className="bg-black text-white px-4 py-2 rounded-lg w-full text-left">
                <p className="text-xs">
                  Get it on
                </p>
                <p className="font-semibold">
                  Google Play
                </p>
              </button>

            </div>
          </div>

        </div>


        {/* Divider */}
        <div className="border-t border-gray-300 mt-10 pt-6">

          <p className="text-gray-500 text-xs leading-5">
            By continuing past this page, you agree to our Terms of Service,
            Privacy Policy and Content Policies.
          </p>

        </div>

      </div>


      {/* Bottom */}
      <div className="border-t border-gray-200">

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3">

          <p className="text-sm text-gray-500">
            © 2026 Zomato Clone. All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Made with ❤️ for food lovers
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer