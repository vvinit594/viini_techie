import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import emailjs from 'emailjs-com'

gsap.registerPlugin(ScrollTrigger)

const Contact = () => {
  const contactRef = useRef(null)

  useEffect(() => {
    if (contactRef.current) {
      gsap.fromTo(
        contactRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contactRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  const services = ['UI/UX Design', 'Web Development', 'Video Editing', 'Other']

  const handleSubmit = (e) => {
    e.preventDefault()

    emailjs.sendForm('service_keth97m', 'template_3uo54r1', e.target, 'I9prwkuB4SpR8xGje')
      .then((result) => {
        alert('Message sent successfully!')
        e.target.reset()
      }, (error) => {
        alert('Failed to send message, please try again.')
        console.error(error.text)
      })
  }

  return (
    <div className="bg-darkBg text-white font-inter min-h-screen pt-24">
      <section ref={contactRef} className="py-20 bg-darkBg">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Get in Touch</h2>
          <div className="max-w-md mx-auto bg-cardBg p-8 rounded-lg border border-neonCyan/20 backdrop-blur-sm shadow-neonCyan">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <motion.input
                whileFocus={{ borderColor: '#00F0FF', boxShadow: '0 0 10px rgba(0, 240, 255, 0.5)' }}
                type="text"
                name="name" // Added for emailjs
                placeholder="Full Name"
                className="w-full p-4 bg-darkBg/50 border border-neonCyan/20 rounded focus:outline-none text-white placeholder-gray-300"
                required
              />

              {/* Email */}
              <motion.input
                whileFocus={{ borderColor: '#00F0FF', boxShadow: '0 0 10px rgba(0, 240, 255, 0.5)' }}
                type="email"
                name="email" // Added for emailjs
                placeholder="Email"
                className="w-full p-4 bg-darkBg/50 border border-neonCyan/20 rounded focus:outline-none text-white placeholder-gray-300"
                required
              />

              {/* Phone/WhatsApp */}
              <motion.input
                whileFocus={{ borderColor: '#00F0FF', boxShadow: '0 0 10px rgba(0, 240, 255, 0.5)' }}
                type="tel"
                name="phone" // Added for emailjs
                placeholder="Phone/WhatsApp"
                className="w-full p-4 bg-darkBg/50 border border-neonCyan/20 rounded focus:outline-none text-white placeholder-gray-300"
              />

              {/* Service Required */}
              <motion.select
                whileFocus={{ borderColor: '#00F0FF', boxShadow: '0 0 10px rgba(0, 240, 255, 0.5)' }}
                name="service" // Added for emailjs
                className="w-full p-4 bg-darkBg/50 border border-neonCyan/20 rounded focus:outline-none text-white placeholder-gray-300 appearance-none"
              >
                <option value="" disabled selected className="text-gray-300">
                  Service Required
                </option>
                {services.map((service, idx) => (
                  <option key={idx} value={service} className="text-gray-300 bg-darkBg">
                    {service}
                  </option>
                ))}
              </motion.select>

              {/* Project Title */}
              <motion.input
                whileFocus={{ borderColor: '#00F0FF', boxShadow: '0 0 10px rgba(0, 240, 255, 0.5)' }}
                type="text"
                name="project_title" // Added for emailjs
                placeholder="Project Title"
                className="w-full p-4 bg-darkBg/50 border border-neonCyan/20 rounded focus:outline-none text-white placeholder-gray-300"
                required
              />

              {/* Brief Description */}
              <motion.textarea
                whileFocus={{ borderColor: '#00F0FF', boxShadow: '0 0 10px rgba(0, 240, 255, 0.5)' }}
                name="description" // Added for emailjs
                placeholder="Brief Description (1–3 sentences)"
                className="w-full p-4 bg-darkBg/50 border border-neonCyan/20 rounded focus:outline-none text-white placeholder-gray-300"
                rows="3"
                required
              />

              {/* Deadline / Timeline */}
              <motion.input
                whileFocus={{ borderColor: '#00F0FF', boxShadow: '0 0 10px rgba(0, 240, 255, 0.5)' }}
                type="text"
                name="deadline" // Added for emailjs
                placeholder="Deadline / Timeline"
                className="w-full p-4 bg-darkBg/50 border border-neonCyan/20 rounded focus:outline-none text-white placeholder-gray-300"
              />

              {/* References / Inspiration Links */}
              <motion.input
                whileFocus={{ borderColor: '#00F0FF', boxShadow: '0 0 10px rgba(0, 240, 255, 0.5)' }}
                type="text"
                name="references" // Added for emailjs
                placeholder="References / Inspiration Links (optional)"
                className="w-full p-4 bg-darkBg/50 border border-neonCyan/20 rounded focus:outline-none text-white placeholder-gray-300"
              />

              {/* Consent Checkbox */}
              <div className="flex items-center">
                <input type="checkbox" id="consent" name="consent" className="mr-2 accent-neonCyan" required />
                <label htmlFor="consent" className="text-gray-300">
                  I agree to be contacted about my project.
                </label>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 240, 255, 0.5)' }}
                type="submit"
                className="w-full p-4 bg-neonCyan text-darkBg rounded-full font-semibold"
              >
                Send Message
              </motion.button>
            </form>
            <div className="flex justify-center gap-6 mt-8">
              {['Instagram', 'LinkedIn', 'GitHub'].map((social, idx) => (
                <motion.a
                  key={idx}
                  whileHover={{ scale: 1.2, color: '#FF00E6' }}
                  href="#"
                  className="text-2xl"
                >
                  {social[0]}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact