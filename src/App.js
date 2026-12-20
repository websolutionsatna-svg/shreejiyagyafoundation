import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import MainLayOut from "./component/MainLayOut";
import { useEffect } from "react";
import Home from "./pages/Home";
import ContactUs from "./pages/contact-us/ContactUs";
import Videos from "./pages/videos/Videos";
import Gallery from "./pages/gallery/Gallery";
// import Blog from "./pages/blog/Blog";
import About from "./pages/about/About";
import DirectorsMessage from "./pages/about/DirectorsMessage";
import AthakAbout from "./pages/about/AthakAbout";
import AstrologyVedic from "./pages/product/vedicyagya/AstrologyVedic";
import BankTransfer from "./pages/BankTransfer";
import RoyalAmritSanjivniYagya from "./pages/product/yagya/RoyalAmritSanjivniYagya";
import PlanetaryYagya from "./pages/product/yagya/PlanetaryYagya";
import TravelProtection from "./pages/product/yagya/TravelProtection";
import BirthdayYagya from "./pages/product/yagya/BirthdayYagya";
import BusinessSuccess from "./pages/product/yagya/BusinessSuccess";
import DailyYagyaProgram from "./pages/product/yagya/DailyYagyaProgram";
import RichYagyas from "./pages/product/yagya/RichYagyas";
import MahamrityunjayRoyalYagya from "./pages/product/yagya/MahamrityunjayRoyalYagya";
import BaglamukhiRoyalYagya from "./pages/product/yagya/BaglamukhiRoyalYagya";
import ShriMahaGanesh from "./pages/product/yagya/ShriMahaGanesh";
import SuperAgatyaKrit from "./pages/product/yagya/SuperAgatyaKrit";
import VastuYagya from "./pages/product/yagya/VastuYagya";
import BirthdaySpecialAyushshuktam from "./pages/product/yagya/BirthdaySpecialAyushshuktam";
import VedicMuhurta from "./pages/product/yagya/VedicMuhurta";
// import TrackOrder from "./pages/track/TrackOrder";


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
function App() {
  return (
    <div>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" exact element={<MainLayOut />}>
            <Route index element={<Home />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/gallery" element={<Gallery />} />
            {/* <Route path="/blog" element={<Blog />} /> */}
            <Route path="/about-us" element={<About />} />
            <Route path="/directors-message" element={<DirectorsMessage />} />
            <Route path="/mr.-matthias-aurelian" element={<AthakAbout />} />
            <Route path="/astrology-vedic" element={<AstrologyVedic />} />
            <Route path="/bank-transfer" element={<BankTransfer />} />

            <Route path="/royal-amrit-sanjivni-yagya" element={<RoyalAmritSanjivniYagya />} />
            <Route path="/planetary-yagya" element={<PlanetaryYagya />} />
            <Route path="/travel-protection-yagya" element={<TravelProtection />} />
            <Route path="/birthday-yagya" element={<BirthdayYagya />} />
            <Route path="/business-success-yagya" element={<BusinessSuccess />} />
            <Route path="/daily-yagya-program" element={<DailyYagyaProgram />} />
            <Route path="/rich-yagyas" element={<RichYagyas />} />
            <Route path="/mahamrityunjay-royal-yagya" element={<MahamrityunjayRoyalYagya />} />
            <Route path="/baglamukhi-royal-yagya" element={<BaglamukhiRoyalYagya />} />
            <Route path="/shri-mahaG-ganesh-royal-yagya" element={<ShriMahaGanesh />} />
            <Route path="/super-agatya-krit-yagya" element={<SuperAgatyaKrit />} />
            <Route path="/vastu-yagya" element={<VastuYagya />} />
            <Route path="/birthday-special-ayushshuktam-yagya" element={<BirthdaySpecialAyushshuktam />} />
            <Route path="/vedic-muhurta" element={<VedicMuhurta />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
