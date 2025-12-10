import ProductCard from "../components/ProductCard"
import Footer from "../components/Footer"
import Hero from "../components/Hero"
import Navbar from "../components/Navbar"
import PlansSection from "../components/PlansSection"
import FloatingWhatsApp from "../components/FloatingWhatsApp"

export default function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <ProductCard />
            <PlansSection />
            <Footer />
            <FloatingWhatsApp />
        </>
    )
}