import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Company = () => {
  const sectionRefs = useRef([])

  useEffect(() => {
    sectionRefs.current.forEach((section) => {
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

    // Animate flowchart lines and diamonds in loop
    const tl = gsap.timeline({ repeat: -1, yoyo: true, paused: true })
    tl.fromTo(
      '.flowchart-line',
      { scaleY: 0 },
      { scaleY: 1, duration: 0.5, stagger: 0.2, ease: 'power2.inOut' }
    ).fromTo(
      '.flowchart-diamond',
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.3, stagger: 0.2, ease: 'back.out(1.7)' },
      '-=1'
    )

    tl.play()

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
      tl.kill()
    }
  }, [])

  const flowchartSteps = [
    'Cold Email outreach',
    'Approach clients through social media handles',
    'Schedule Meeting / Send out contract or negotiation email',
    'Start working on client projects',
    'update them on their major or minor works',
    'Get to know about progress',
    'Completion on time',
    'Happy client',
  ]

  return (
    <div className="bg-darkBg text-white font-inter min-h-screen pt-24">
      {/* About Me (Vinit) Section */}
      <section ref={(el) => (sectionRefs.current[0] = el)} className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-neonCyan">About Me (Vinit)</h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-center">
            I’m a passionate developer and designer who loves turning ideas into visually appealing,
            functional products. Whether it’s coding a smooth, responsive interface or designing an
            engaging user experience, I’m always focused on creating something unique and impactful.
          </p>
        </div>
      </section>

      {/* About Harshit Section */}
      <section ref={(el) => (sectionRefs.current[1] = el)} className="py-20 bg-darkBg">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-neonMagenta">About Harshit</h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-center">
            Harshit is a talented video editor with a great eye for detail and storytelling. He knows
            how to bring ideas to life through clean, engaging, and professional edits that capture
            attention and leave a lasting impression.
          </p>
        </div>
      </section>

      {/* Way of Working Section */}
      <section ref={(el) => (sectionRefs.current[2] = el)} className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Way of Working</h2>
          <div className="flex flex-col items-center space-y-8">
            {flowchartSteps.map((step, index) => (
              <div key={index} className="relative">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-cardBg px-6 py-4 rounded-full shadow-neon text-center text-gray-300 w-80"
                >
                  {step}
                </motion.div>
                {index < flowchartSteps.length - 1 && (
                  <>
                    <div className="flowchart-line absolute top-full left-1/2 transform -translate-x-1/2 w-1 bg-neonMagenta h-12"></div>
                    <div className="flowchart-diamond absolute top-[calc(100%+2.5rem)] left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-neonMagenta rotate-45"></div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Company