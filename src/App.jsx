import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Swiper from 'swiper'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import logo from './assets/logo.png' // Assuming the logo is named logo.png in src/assets
import vinitPhoto from './assets/logo.svg' // Assuming your photo is named vinit.jpg in src/assets; replace with actual filename
import Work from './pages/Work.jsx'
import Company from './pages/Company.jsx'
import Mission from './pages/Mission.jsx'
import Contact from './pages/Contact.jsx'

gsap.registerPlugin(ScrollTrigger)

const App = () => {
  const sectionsRef = useRef([])
  const navRef = useRef(null)

  useEffect(() => {
    // GSAP Scroll Animations
    sectionsRef.current.forEach((section) => {
      if (section) {
        gsap.fromTo(
          section,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }
    })

    // Swiper Initialization (kept for potential future use, though not used now)
    new Swiper('.swiper', {
      modules: [Navigation, Pagination],
      slidesPerView: 1,
      spaceBetween: 20,
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
    })

    // Sticky Nav
    gsap.to(navRef.current, {
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const progress = self.progress * 100
          navRef.current.style.setProperty('--scroll-progress', `${progress}%`)
        },
      },
    })

    // Cleanup ScrollTrigger on unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  const services = [
    {
      title: 'UI/UX Design',
      icon: 'fas fa-paint-brush',
      desc: 'Crafting intuitive and visually stunning interfaces.',
    },
    {
      title: 'Web Development',
      icon: 'fas fa-code',
      desc: 'Building responsive, high-performance websites.',
    },
    {
      title: 'Video Editing',
      icon: 'fas fa-video',
      desc: 'Creating engaging and dynamic video content.',
    },
  ]

  return (
    <Router>
      <div className="bg-darkBg text-white font-inter">
        {/* Navigation */}
        <nav ref={navRef} className="fixed top-0 w-full bg-darkBg/50 backdrop-blur-md z-50">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <motion.img
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              src={logo}
              alt="vini_techie logo"
              className="w-16 h-16 rounded-full shadow-neon"
            />
            <div className="space-x-6">
              {['Home', 'Work', 'Company', 'Mission', 'Contact'].map((item) => (
                <Link
                  key={item}
                  to={item === 'Work' ? '/work' : item === 'Company' ? '/company' : item === 'Mission' ? '/mission' : item === 'Contact' ? '/contact' : `/#${item.toLowerCase()}`}
                  className="hover:text-neonCyan transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
          <div className="h-1 bg-neonCyan" style={{ width: 'var(--scroll-progress, 0%)' }} />
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <>
                {/* Hero Section */}
                <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
                  <motion.img
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    src={logo}
                    alt="vini_techie logo"
                    className="absolute top-4 left-4 w-20 h-20 z-20 rounded-full shadow-neon"
                  />
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 bg-gradient-to-br from-neonCyan/10 to-neonMagenta/10"
                  />
                  <div className="text-center z-10">
                    <motion.h1
                      initial={{ y: -50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-5xl md:text-7xl font-bold mb-4"
                    >
                      <span className="text-neonCyan">vini_techie</span>
                    </motion.h1>
                    <motion.p
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.7 }}
                      className="text-2xl md:text-4xl mb-8"
                    >
                      <span className="text-neonCyan">Designing Interfaces</span> &{' '}
                      <span className="text-neonMagenta">Developing Experiences</span>
                    </motion.p>
                    <Link
                      to="/contact"
                      className="px-10 py-4 bg-neonCyan text-darkBg rounded-full font-semibold text-lg"
                    >
                      Hire Me
                    </Link>
                  </div>
                </section>

                {/* Services Section */}
                <section id="services" ref={(el) => (sectionsRef.current[0] = el)} className="py-20">
                  <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-white">Services</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {services.map((service, idx) => (
                        <motion.div
                          key={idx}
                          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255, 0, 230, 0.3)' }}
                          className="p-6 bg-cardBg rounded-lg border border-neonMagenta/20 backdrop-blur-sm"
                        >
                          <i className={`${service.icon} text-4xl text-neonCyan mb-4`}></i>
                          <h3 className="text-xl font-semibold mb-2 text-neonCyan">{service.title}</h3>
                          <p className="text-gray-300">{service.desc}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* About Section */}
                <section id="about" ref={(el) => (sectionsRef.current[1] = el)} className="py-20">
                  <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-white">About Me</h2>
                    <div className="flex flex-col md:flex-row items-center gap-8">
                      <motion.img
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        src={vinitPhoto}
                        alt="Vinit"
                        className="w-64 h-64 rounded-full border-4 border-neonMagenta"
                      />
                      <div>
                        <p className="text-gray-300 mb-4">
                          I'm Vinit, a passionate freelancer operating as{' '}
                          <span className="text-neonCyan">vini_techie</span>. I specialize in creating
                          stunning UI/UX designs, robust web applications, and captivating video content.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Footer */}
                <footer className="py-6 bg-darkBg border-t border-neonCyan/20">
                  <div className="container mx-auto px-4 text-center">
                    <p className="text-gray-300">&copy; 2025 vini_techie. All rights reserved.</p>
                  </div>
                </footer>
              </>
            }
          />
          <Route path="/work" element={<Work />} />
          <Route path="/company" element={<Company />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App