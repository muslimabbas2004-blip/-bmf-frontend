import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AnimatedBackground from '@/components/AnimatedBackground'

export default function MainLayout({ children, showBackground = true }) {
  return (
    <div className="relative min-h-screen">
      {showBackground && <AnimatedBackground />}
      <div className="relative z-10">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  )
}
