import ProductCard from "../components/ProductCard"
import Footer from "../components/Footer"
import Hero from "../components/Hero"
import Navbar from "../components/Navbar"
import Precos from "../components/Precos"

export default function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <ProductCard />
            <Footer />
        </>
    )
}