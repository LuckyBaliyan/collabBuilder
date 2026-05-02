import React from 'react'
import Hero from './components/ui/Hero/Hero';
import Features from './components/ui/Features/Features';
import Benefits from './components/ui/Benifits/Benefits';
import Footer from './components/ui/Footer/Footer';
import useLenis from './hooks/useLenis';

const App = () => {
  useLenis(); // for smooth scrolling

  return (
    <main>
       <div>
           <Hero />
       </div>
       <div>
          <Features />
       </div>
       <div>
         <Benefits />
       </div>
       <footer>
         <Footer />
       </footer>
    </main>
  )
}

export default App;