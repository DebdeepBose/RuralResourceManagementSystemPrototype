import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar/Nav";
import Dashboard from "./Dashboard/Dashboard";
import AuthPage from "./RegisterLogin/AuthPage";
import Hero from "./Hero/Hero";
import About from "./About/About";
import Services from "./ServiceComponent/Servic";
import CTA from "./CTA/CTA";
import Footer from "./Footer/Footer";
import FarmerProfile from "./Dashboard/FarmerProfile";
import CropSuggestions from "./Dashboard/CropSuggestion";
import WeatherUpdates from "./Dashboard/WeatherUpdate";
import MarketInfo from "./Dashboard/MarketInfo";
import Schemes from "./Dashboard/Schemes";
import KnowledgeHub from "./Dashboard/KnowledgeHub";
import Complaints from "./Dashboard/Complaints";
import Forum from "./Dashboard/Forum";

function LandingPage() {
  return (
    <>
      <Navbar />
      <div className="pt-16">
        <Hero />
        <About />
        <Services />
        <CTA />
        <Footer />
      </div>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/dashboard"
        element={
          <>
            <Navbar />
            <div className="pt-16">
              <Dashboard />
            </div>
          </>
        }
      />
      <Route
        path="/dashboard/farmer"
        element={
          <>
            <Navbar />
            <div className="pt-16">
              <FarmerProfile />
            </div>
          </>
        }
      />
      <Route
        path="/dashboard/crops"
        element={
          <>
            <Navbar />
            <div className="pt-16">
              <CropSuggestions />
            </div>
          </>
        }
      />
      <Route
        path="/dashboard/weather"
        element={
          <>
            <Navbar />
            <div className="pt-16">
              <WeatherUpdates />
            </div>
          </>
        }
      />
      <Route
        path="/dashboard/market"
        element={
          <>
            <Navbar />
            <div className="pt-16">
              <MarketInfo />
            </div>
          </>
        }
      />
      <Route
        path="/dashboard/schemes"
        element={
          <>
            <Navbar />
            <div className="pt-16">
              <Schemes />
            </div>
          </>
        }
      />
      <Route
        path="/dashboard/knowledge"
        element={
          <>
            <Navbar />
            <div className="pt-16">
              <KnowledgeHub />
            </div>
          </>
        }
      />
      <Route
        path="/dashboard/complaints"
        element={
          <>
            <Navbar />
            <div className="pt-16">
              <Complaints />
            </div>
          </>
        }
      />
      <Route
        path="/dashboard/forum"
        element={
          <>
            <Navbar />
            <div className="pt-16">
              <Forum />
            </div>
          </>
        }
      />
    </Routes>
  );
}

export default App;
