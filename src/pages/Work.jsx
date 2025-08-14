import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import video1 from '../assets/video1.mp4'
import video2 from '../assets/video2.mp4'
import video3 from '../assets/video3.mp4'
import video4 from '../assets/video4.mp4'
import image1 from '../assets/image1.jpg' // Placeholder image
import image2 from '../assets/image2.jpg' // Placeholder image
import video5 from '../assets/video5.mp4' // Placeholder video
import video6 from '../assets/video6.mp4' // Placeholder video

gsap.registerPlugin(ScrollTrigger)

const Work = () => {
  const sectionRef = useRef(null)
  const videoEditingRef = useRef(null)
  const designDevelopmentRef = useRef(null)
  const videoRefs = useRef([])
  const [playing, setPlaying] = useState(new Array(6).fill(true)) // Initialize play state for 6 videos

  useEffect(() => {
    const refs = [sectionRef, videoEditingRef, designDevelopmentRef]
    refs.forEach((ref) => {
      if (ref.current) {
        gsap.fromTo(
          ref.current,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }
    })

    // Cleanup ScrollTrigger on unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  const videoEditing = [
    {
      title: 'College Event Coverage',
      src: video1,
      desc: 'This video was a collaborative project between me and my editor partner, crafted for our college event coverage. From planning the visual narrative to the final edit, we ensured every second captured the energy, vibe, and essence of student life. The transitions, sync with the beats, and storytelling flow made it one of our most appreciated works on campus. It was more than just editing — it was about capturing memories and turning them into a cinematic experience. Our efforts received outstanding feedback and recognition from peers and faculty alike.',
      type: 'video',
    },
    {
      title: 'Friend’s Content Creation Launch',
      src: video2,
      desc: 'This video marks the beginning of our friend’s content creation journey — and we were proud to be part of it. As a team, my editor partner and I helped shape the visual direction and executed the post-production process with a creative edge. While supporting a friend, we treated this project with professional focus, offering our skills at a minimal fee to help kickstart his brand. The result? A high-quality, engaging video that reflects his vision and our growing expertise in content editing. It’s a perfect blend of friendship, creativity, and entrepreneurship.',
      type: 'video',
    },
    {
      title: 'Holi Festival Celebration',
      src: video3,
      desc: '🌈 This Holi festival video was shot and edited by me and my editor partner to capture the joy, colors, and chaos of celebration at our college. From energetic dance shots to slow-motion color throws, we focused on storytelling through visuals that truly reflected the spirit of the event. We handled everything—from camera direction to post-production—with precision and creativity. The final output was praised for its cinematic touch and engaging flow, making it one of the most talked-about event edits on campus. A true example of how we turn moments into memories through our lens and editing craft.',
      type: 'video',
    },
    {
      title: 'Rap Music Video Debut',
      src: video4,
      desc: '🎤 This project was our contribution to a friend’s debut in the rap music industry. As he began building his identity as a rapper, my editor partner and I stepped in to handle the complete video production — from shooting to final editing — giving it a raw yet cinematic feel that aligns with his personal style. We offered our creative support at a minimal fee to help him launch professionally without budget pressure. The result is a bold and expressive music video that reflects both his lyrical energy and our visual storytelling abilities. A true blend of passion, support, and emerging talent on both sides.',
      type: 'video',
    },
  ]

  const designDevelopment = [
    {
      title: 'E-Commerce UI Design',
      src: image1,
      desc: 'A sleek and modern UI design for an e-commerce platform, focusing on user-friendly navigation and vibrant visuals. Created using Figma, this design emphasizes intuitive layouts and a cohesive color scheme to enhance the shopping experience.',
      type: 'image',
    },
    {
      title: 'Portfolio Website Development',
      src: video5,
      desc: 'A dynamic video showcasing the development process of a personal portfolio website. Built with React and TailwindCSS, this project highlights responsive design, smooth animations, and optimized performance for a professional online presence.',
      type: 'video',
    },
    {
      title: 'Mobile App Mockup',
      src: image2,
      desc: 'A high-fidelity mockup for a mobile app, designed to showcase a clean and minimal interface. Crafted in Figma, this project focuses on seamless user interactions and a modern aesthetic tailored to mobile users.',
      type: 'image',
    },
    {
      title: 'Interactive Dashboard Demo',
      src: video6,
      desc: 'A video demonstrating an interactive dashboard built with React and GSAP. This project features real-time data visualization, smooth transitions, and a futuristic UI, designed to provide an engaging user experience for data-driven applications.',
      type: 'video',
    },
  ]

  const togglePlay = (index) => {
    const video = videoRefs.current[index]
    if (video) {
      const newPlaying = [...playing]
      if (video.paused) {
        video.play().catch((error) => console.error('Video play error:', error))
        newPlaying[index] = true
      } else {
        video.pause()
        newPlaying[index] = false
      }
      setPlaying(newPlaying)
    }
  }

  return (
    <div className="bg-darkBg text-white font-inter min-h-screen">
      <section ref={sectionRef} className="pt-24 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-center text-white">Our Work</h2>
            <h3 className="text-2xl font-semibold text-left mt-2 text-white">Video Editing</h3>
          </div>
          <div className="space-y-12" ref={videoEditingRef}>
            {videoEditing.map((item, idx) => (
              <motion.div
                key={`video-editing-${idx}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}
              >
                <div className="w-full md:w-1/2 relative">
                  <video
                    ref={(el) => (videoRefs.current[idx] = el)}
                    src={item.src}
                    loop
                    autoPlay
                    muted
                    className="w-full max-h-96 object-contain rounded shadow-neon cursor-pointer"
                    onClick={() => togglePlay(idx)}
                  />
                  <div
                    className={`absolute inset-0 flex items-center justify-center transition-opacity ${
                      playing[idx] ? 'opacity-0' : 'opacity-100'
                    }`}
                  >
                    <span className="text-neonCyan text-4xl">⏯️</span>
                  </div>
                </div>
                <div className="w-full md:w-1/2">
                  <h3 className="text-xl font-semibold mb-4 text-neonCyan">{item.title}</h3>
                  <p className="text-gray-300">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-gray-300 text-lg">
              Edited By - <span className="text-neonCyan">@Harshit_Upadhyay</span>
            </p>
          </div>
          <div className="mt-16 mb-12">
            <h3 className="text-2xl font-semibold text-left text-white">Design and Development</h3>
          </div>
          <div className="space-y-12" ref={designDevelopmentRef}>
            {designDevelopment.map((item, idx) => (
              <motion.div
                key={`design-development-${idx}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}
              >
                <div className="w-full md:w-1/2 relative">
                  {item.type === 'video' ? (
                    <>
                      <video
                        ref={(el) => (videoRefs.current[idx + videoEditing.length] = el)}
                        src={item.src}
                        loop
                        autoPlay
                        muted
                        className="w-full max-h-96 object-contain rounded shadow-neonMagenta cursor-pointer"
                        onClick={() => togglePlay(idx + videoEditing.length)}
                      />
                      <div
                        className={`absolute inset-0 flex items-center justify-center transition-opacity ${
                          playing[idx + videoEditing.length] ? 'opacity-0' : 'opacity-100'
                        }`}
                      >
                        <span className="text-neonMagenta text-4xl">⏯️</span>
                      </div>
                    </>
                  ) : (
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full max-h-96 object-contain rounded shadow-neonMagenta"
                    />
                  )}
                </div>
                <div className="w-full md:w-1/2">
                  <h3 className="text-xl font-semibold mb-4 text-neonMagenta">{item.title}</h3>
                  <p className="text-gray-300">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-gray-300 text-lg">
              Design and Developed by - <span className="text-neonMagenta">@Vinit_Vishwakarma</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Work