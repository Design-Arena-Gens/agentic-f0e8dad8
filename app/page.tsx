'use client'

import { useState } from 'react'

export default function Home() {
  const [activeSection, setActiveSection] = useState('about')

  const films = [
    {
      title: 'Neural Dreams',
      year: '2024',
      description: 'An exploration of consciousness through AI-generated visuals and narrative.',
      tech: 'Runway, Midjourney, Custom GPT'
    },
    {
      title: 'Digital Echoes',
      year: '2024',
      description: 'A documentary exploring the intersection of human creativity and artificial intelligence.',
      tech: 'Stable Diffusion, Pika, ElevenLabs'
    },
    {
      title: 'Synthetic Memories',
      year: '2023',
      description: 'A short film entirely generated and directed through AI collaboration.',
      tech: 'DALL-E, Runway Gen-2, ChatGPT'
    }
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black z-10"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="relative z-20 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent animate-fade-in">
            AI FILMMAKER
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Crafting Stories at the Intersection of Art & Technology
          </p>
          <button
            onClick={() => setActiveSection('work')}
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-white font-semibold hover:scale-105 transition-transform duration-300"
          >
            View My Work
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-center space-x-8">
          {['about', 'work', 'process', 'contact'].map((section) => (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              className={`text-sm uppercase tracking-wider transition-colors ${
                activeSection === section
                  ? 'text-purple-400 font-bold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {section}
            </button>
          ))}
        </div>
      </nav>

      {/* Content Sections */}
      <div className="max-w-6xl mx-auto px-4 py-20">

        {/* About Section */}
        {activeSection === 'about' && (
          <section className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">About</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  I'm a filmmaker pushing the boundaries of storytelling through artificial intelligence.
                  My work explores the creative potential of AI tools to craft compelling narratives that
                  challenge our perception of reality and creativity.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed">
                  With a background in traditional filmmaking and a passion for emerging technology,
                  I bridge the gap between human imagination and machine learning to create unique
                  cinematic experiences.
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 p-8 rounded-2xl border border-purple-500/20">
                <h3 className="text-2xl font-bold mb-4 text-purple-400">Skills & Tools</h3>
                <ul className="space-y-3 text-gray-300">
                  <li>• AI Video Generation (Runway, Pika, Stable Diffusion)</li>
                  <li>• AI Image Synthesis (Midjourney, DALL-E, Stable Diffusion)</li>
                  <li>• AI Writing & Narrative (GPT-4, Claude)</li>
                  <li>• Traditional Filmmaking & Editing</li>
                  <li>• Sound Design & AI Audio (ElevenLabs)</li>
                  <li>• Creative Direction & Storytelling</li>
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Work Section */}
        {activeSection === 'work' && (
          <section className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">Featured Work</h2>
            <div className="space-y-12">
              {films.map((film, index) => (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-gray-900 to-black p-8 rounded-2xl border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                        {film.title}
                      </h3>
                      <p className="text-gray-500 text-sm">{film.year}</p>
                    </div>
                    <span className="mt-4 md:mt-0 text-sm text-purple-400 bg-purple-500/10 px-4 py-2 rounded-full">
                      AI Film
                    </span>
                  </div>
                  <p className="text-gray-300 text-lg mb-4 leading-relaxed">
                    {film.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {film.tech.split(', ').map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs bg-gray-800 text-gray-400 px-3 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Process Section */}
        {activeSection === 'process' && (
          <section className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">Creative Process</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'Conceptualize',
                  description: 'Every project begins with a story. I develop narratives that leverage AI\'s unique capabilities while maintaining emotional resonance.'
                },
                {
                  step: '02',
                  title: 'Generate',
                  description: 'Using cutting-edge AI tools, I create visual assets, dialogue, and soundscapes. This is where human creativity meets machine learning.'
                },
                {
                  step: '03',
                  title: 'Refine',
                  description: 'I curate and edit AI outputs, adding human touch and artistic direction to create cohesive, compelling final works.'
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 p-8 rounded-2xl border border-purple-500/20"
                >
                  <div className="text-5xl font-bold text-purple-400/30 mb-4">{item.step}</div>
                  <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact Section */}
        {activeSection === 'contact' && (
          <section className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">Get In Touch</h2>
            <div className="max-w-2xl">
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Interested in collaborating on an AI film project or want to learn more about my work?
                I'm always open to discussing new opportunities and pushing creative boundaries.
              </p>
              <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 p-8 rounded-2xl border border-purple-500/20">
                <div className="space-y-4 text-gray-300">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                      <span className="text-purple-400">📧</span>
                    </div>
                    <span>hello@aifilmmaker.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                      <span className="text-purple-400">🎬</span>
                    </div>
                    <span>@aifilmmaker</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                      <span className="text-purple-400">💼</span>
                    </div>
                    <span>linkedin.com/in/aifilmmaker</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 mt-20">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-500">
          <p>© 2024 AI Filmmaker. Crafted with AI & Human Creativity.</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </main>
  )
}
