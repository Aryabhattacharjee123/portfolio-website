import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
} from "./components";

const App = () => {
  return (
    <BrowserRouter>
    <div className="relative z-0 bg-primary">
    <div
    className="min-h-screen relative"
    style={{
      backgroundImage: "url('/herobg.png')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
   >
    {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

     {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
      </div>
      </div>
      <About />
      <Experience />
      <Tech />
      <Works />
      <Feedbacks />
      <div className="relative z-0">
        <Contact />
        <StarsCanvas />

      </div>
    </div>
    </BrowserRouter>
   
  )
}

export default App