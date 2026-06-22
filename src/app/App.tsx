import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Products } from "./components/Products";
import { Partners } from "./components/Partners";
import { Reviews } from "./components/Reviews";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Products />
        <Partners />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}
