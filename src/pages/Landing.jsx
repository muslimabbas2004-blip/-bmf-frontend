import { motion } from 'framer-motion'
import MainLayout from '@/layouts/MainLayout'
import Hero from '@/components/sections/Hero'
import Highlights from '@/components/sections/Highlights'
import Schedule from '@/components/sections/Schedule'
import Speakers from '@/components/sections/Speakers'
import FAQ from '@/components/sections/FAQ'
import CTABanner from '@/components/sections/CTABanner'

export default function Landing() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <MainLayout>
        <Hero />
        <Highlights />
        <Schedule />
        <Speakers />
        <CTABanner />
        <FAQ />
      </MainLayout>
    </motion.div>
  )
}
