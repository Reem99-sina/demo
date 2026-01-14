import "./App.css";
import Header from "./components/common/header";
import CtaAndFooter from "./components/sections/CtaAndFooter";
import Hero from "./components/sections/Hero";
import StoriesCarousel from "./components/sections/queue";
import SetappInYourWords from "./components/sections/SetAppInYoursWord";
import WhatYouGetSection from "./components/sections/WhatYouGetSection";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-main-color  ">
        <Header />
        <Hero />
        <WhatYouGetSection />
        <div className="relative h-auto">
        <StoriesCarousel />
        </div>
        <SetappInYourWords/>
<CtaAndFooter/>
      </div>
    </div>
  );
}

export default App;
