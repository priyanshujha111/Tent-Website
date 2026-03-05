import React, { useState, useEffect } from 'react'
import pandal1 from '../assets/pandal1.jpg'
import pandal2 from '../assets/pandal2.jpg'

const Home = ({ setPage }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const images = [pandal1, pandal2]
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-white shadow-md fixed w-full top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600">JHA TENT HOUSE</h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
            <li>
              <button onClick={() => setPage('home')} className="hover:text-blue-600 transition">
                Home
              </button>
            </li>
            <li>
              <button onClick={() => setPage('about')} className="hover:text-blue-600 transition">
                About
              </button>
            </li>
            <li>
              <button onClick={() => setPage('services')} className="hover:text-blue-600 transition">
                Services
              </button>
            </li>
            <li>
              <button onClick={() => setPage('contact')} className="hover:text-blue-600 transition">
                Contact
              </button>
            </li>
          </ul>

          <button
            onClick={() => setPage('enquiry')}
            className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Get Started
          </button>

          {/* Mobile Menu Icon */}
          <button
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t px-6 py-4 space-y-3 text-gray-600 font-medium">
            <button onClick={() => setPage('home')} className="block hover:text-blue-600">
              Home
            </button>
            <button onClick={() => setPage('about')} className="block hover:text-blue-600">
              About
            </button>
            <button onClick={() => setPage('services')} className="block hover:text-blue-600">
              Services
            </button>
            <button onClick={() => setPage('enquiry')} className="block hover:text-blue-600">
              Contact
            </button>
            <button
              onClick={() => setPage('enquiry')}
              className="w-full bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Get Started
            </button>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center pt-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">

          <div className="flex-1 text-center md:text-left">
            <span className="bg-blue-100 text-blue-600 text-sm font-semibold px-4 py-1 rounded-full flex items-center gap-2 w-fit">
              ESTD 2000
            </span>

            <h1 className="text-5xl font-extrabold text-gray-800 mt-4 leading-tight">
              Elegant Tent & <span className="text-blue-600">Pandal Designs for Your Perfect Celebration</span>
            </h1>

            <p className="text-black text-lg mt-4 max-w-lg">
              Tent, Pandal, DJ, Sound & Lighting services for weddings and events.
            </p>

            <div className="flex gap-4 mt-8 justify-center md:justify-start">
              <button
                onClick={() => setPage('enquiry')}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
              >
                Book Now
              </button>
              <button
                onClick={() => setPage('about')}
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
              >
                About Us
              </button>
            </div>

            <div className="flex gap-8 mt-10 justify-center md:justify-start">
              <div>
                <p className="text-2xl font-bold text-black">5000+</p>
                <p className="text-black text-sm">Completed Events</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-black">99%</p>
                <p className="text-black text-sm">Satisfaction</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-black">7739170018 ,7079449604</p>
                <p className="text-black text-sm">Contact</p>
              </div>
            </div>
          </div>

          {/* Image Slider */}
          <div className="flex-1 flex justify-center">
            <div className="w-140 h-120 rounded-3xl overflow-hidden shadow-2xl relative">
              <img
                key={current}
                src={images[current]}
                alt="Pandal Decoration"
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
                {images.map((_, i) => (
                  <span
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-3 h-3 rounded-full cursor-pointer ${i === current ? 'bg-white' : 'bg-white/50'}`}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}

export default Home