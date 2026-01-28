'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaGithub, FaDiscord, FaArrowRight, FaShieldAlt, FaPaintBrush, FaRocket } from 'react-icons/fa';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-dark-bg text-white selection:bg-neon-blue/30 selection:text-neon-blue overflow-hidden">
      {/* Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-blue/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-purple/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-8 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold tracking-tighter"
        >
          guns<span className="text-neon-blue">.</span>lol
        </motion.div>

        <div className="flex items-center gap-6">
          <Link href="/login" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
            Login
          </Link>
          <Link
            href="/register"
            className="px-5 py-2.5 bg-white text-black text-sm font-bold rounded-full hover:bg-gray-200 transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 md:px-12 text-center md:text-left">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-xs font-bold mb-6"
            >
              <FaRocket className="animate-pulse" />
              <span>THE ALL-IN-ONE LINK PLATFORM</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-[1.1]">
              Elevate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink">
                Digital Identify.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-lg leading-relaxed">
              Create a personalized, premium profile that stands out. Custom backgrounds,
              audio players, and interactive effects for developers and creators.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/register"
                className="w-full sm:w-auto px-8 py-4 bg-neon-blue text-white font-bold rounded-xl hover:bg-neon-blue/80 transition-all flex items-center justify-center gap-2 group shadow-[0_0_30px_rgba(0,183,255,0.3)]"
              >
                Claim your URL
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="https://github.com/ahmedajena512/test-guns"
                target="_blank"
                className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <FaGithub />
                Star on GitHub
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 flex items-center gap-8 text-sm text-gray-500">
              <div className="flex flex-col">
                <span className="text-white font-bold text-xl">10k+</span>
                <span>Profiles Created</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-white font-bold text-xl">100%</span>
                <span>Customizable</span>
              </div>
            </div>
          </motion.div>

          {/* Floating Preview Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 100 }}
            className="hidden md:block relative"
          >
            <div className="absolute inset-0 bg-neon-purple/20 blur-[80px] rounded-full animate-pulse" />
            <div className="relative glass border border-white/10 p-2 rounded-[32px] transform perspective-1000 rotate-y-[-10deg] hover:rotate-y-0 transition-transform duration-700">
              <div className="bg-dark-card rounded-[24px] overflow-hidden p-8 aspect-[4/5] flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple mb-6 border-4 border-white/10 shadow-2xl" />
                <h3 className="text-2xl font-bold mb-2">YourName</h3>
                <p className="text-gray-400 text-sm mb-6 max-w-[200px]">Developer & Designer currently building cool things.</p>
                <div className="flex gap-3 mb-8">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center" />
                  ))}
                </div>
                <div className="w-full space-y-3">
                  <div className="h-12 rounded-xl bg-white/5 border border-white/10 w-full" />
                  <div className="h-12 rounded-xl bg-white/5 border border-white/10 w-full" />
                </div>
              </div>
            </div>

            {/* Overlay Microcard */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-10 -right-10 glass border border-white/10 p-4 rounded-2xl shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-green-500/20 text-green-500 flex items-center justify-center">
                  <FaShieldAlt size={14} />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Security Verified</div>
                  <div className="text-[10px] text-gray-500">Firebase Powered</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>

      {/* Feature Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:px-12 border-t border-white/5">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-colors group">
            <div className="w-12 h-12 rounded-2xl bg-neon-blue/20 text-neon-blue flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <FaPaintBrush size={20} />
            </div>
            <h3 className="text-xl font-bold mb-3">Ultra Customizable</h3>
            <p className="text-gray-400 leading-relaxed">
              From colors and fonts to advanced shaders and effects. Your profile, your rules.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-colors group">
            <div className="w-12 h-12 rounded-2xl bg-neon-purple/20 text-neon-purple flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <FaDiscord size={20} />
            </div>
            <h3 className="text-xl font-bold mb-3">Discord Integration</h3>
            <p className="text-gray-400 leading-relaxed">
              Show your status, server data, and roles directly on your profile page.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-colors group">
            <div className="w-12 h-12 rounded-2xl bg-neon-pink/20 text-neon-pink flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <FaShieldAlt size={20} />
            </div>
            <h3 className="text-xl font-bold mb-3">Secure & Fast</h3>
            <p className="text-gray-400 leading-relaxed">
              Built on Next.js 14 and Firebase for lightning-fast loads and rock-solid security.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:px-12 border-t border-white/5 text-center flex flex-col items-center gap-6">
        <div className="text-xl font-bold tracking-tighter">
          guns<span className="text-neon-blue">.</span>lol
        </div>
        <div className="flex gap-6 text-sm text-gray-500">
          <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
          <Link href="/status" className="hover:text-white transition-colors">Status</Link>
        </div>
        <p className="text-xs text-gray-600">
          &copy; {new Date().getFullYear()} guns.lol clone. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
