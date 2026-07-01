import SideNav from "./components/SideNav";
import Hero from "./components/Hero";
import Cases from "./components/Cases";
import Included from "./components/Included";
import WhyAffordable from "./components/WhyAffordable";
import Process from "./components/Process";
import Faq from "./components/Faq";
import Trust from "./components/Trust";
import Contacts from "./components/Contacts";
import Blog from "./components/Blog";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <SideNav />
      <div className="lg:pl-64">
        <main>
          <Hero />
          <Cases />
          <Included />
          <WhyAffordable />
          <Process />
          <Faq />
          <Trust />
          <Blog />
          <Contacts />
        </main>
        <Footer />
      </div>
    </div>
  );
}
