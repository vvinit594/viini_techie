import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Mission = () => {
  const missionRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    if (missionRef.current) {
      gsap.fromTo(
        missionRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: missionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }

    // Typewriter effect with increased speed (reduced interval from 50ms to 20ms)
    if (textRef.current) {
      const text = textRef.current.textContent
      textRef.current.textContent = ''
      let i = 0
      const timer = setInterval(() => {
        if (i < text.length) {
          textRef.current.textContent += text.charAt(i)
          i++
        } else {
          clearInterval(timer)
        }
      }, 20) // Increased typing speed
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <div className="bg-darkBg text-white font-inter min-h-screen pt-24">
      <section ref={missionRef} className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-8 text-white">Our Mission</h2>
          <div className="bg-cardBg p-8 rounded-lg border border-neonMagenta/20 backdrop-blur-sm max-w-3xl mx-auto shadow-neonMagenta">
            <p ref={textRef} className="text-gray-300 text-lg leading-relaxed typewriter">
              My journey began with a simple belief — that creativity and technology, when combined with passion, can create solutions that truly make a difference. From my early days as a developer and designer to now building a platform where ideas turn into impactful products, every step has been driven by curiosity, hard work, and a relentless commitment to growth. My future goals extend far beyond completing projects; I aim to build innovative SaaS platforms, craft exceptional digital experiences, and help brands and creators tell their stories in the most engaging way possible. With my teammate Harshit, whose editing skills bring visions to life, we are committed to pushing boundaries, embracing challenges, and delivering excellence. This is not just work for us — it’s our mission, our ambition, and our dedication to making something that lasts.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Mission