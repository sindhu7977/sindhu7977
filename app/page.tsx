import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import SampleOutput from "@/components/SampleOutput";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import StickyFooter from "@/components/StickyFooter";

export default function Home() {
  return (
    <main className="relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:p-4 focus:bg-lime focus:text-black focus:font-bold"
      >
        Skip to content
      </a>
      
      <Navigation />
      
      <div id="main-content">
        <Hero />
        <HowItWorks />
        <Features />
        <SampleOutput />
        <Pricing />
        <Testimonials />
      </div>
      
      <StickyFooter />
      
      <footer className="bg-black text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 lowercase">creator outrank</h3>
              <p className="text-white/70 text-sm">
                Data-driven insights to help creators outrank their competition.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#features" className="hover:text-lime transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-lime transition-colors">Pricing</a></li>
                <li><a href="/demo" className="hover:text-lime transition-colors">Demo</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-lime transition-colors">About</a></li>
                <li><a href="#" className="hover:text-lime transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-lime transition-colors">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-lime transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-lime transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-lime transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-8 text-center text-sm text-white/70">
            <p>&copy; {new Date().getFullYear()} Creator Outrank. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
