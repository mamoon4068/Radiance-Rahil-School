
import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./component/Navbar.jsx";
import TickerBar from "./component/TickerBar.jsx";
import Hero from "./pages/Hero.jsx";
import Footer from "./component/Footer.jsx"
import About from "./pages/About.jsx";
import Admissions from "./pages/Admission.jsx";
import CoCurricular from "./pages/Co-curricular.jsx";
import Curriculum from "./pages/Curriculum.jsx";
import Contact from "./pages/Contact.jsx";
import NoticesEvents from "./pages/Notice&Event.jsx";
import AdminLogin from "./admin/AdminLogin.jsx";
import AdminTicker from "./admin/AdminTicker.jsx";
import AdminAdmissionEnquiries from "./admin/AdminAdmissionEnquiries.jsx";
import ManageNoticesEvents from "./admin/ManageNoticesEvents.jsx";
import WhatsAppButton from "./component/WhatsAppButton.jsx";
import SmoothScroll from "./component/SmoothScroll.jsx";


export default function App() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (!hash) return;

      const target = document.getElementById(hash.slice(1));
      if (hash === "#contact-form") {
        target?.scrollIntoView({ block: "start", behavior: "instant" });
        target?.focus({ preventScroll: true });
      } else {
        target?.scrollIntoView({ block: hash === "#admission-enquiry" ? "start" : "center" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  if (/^\/admin(?:\/|$)/i.test(pathname)) {
    return (
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/ticker" element={
          sessionStorage.getItem("adminToken")
            ? <AdminTicker />
            : <Navigate to="/admin/login" state={{ from: "/admin/ticker" }} replace />
        } />
        <Route
          path="/admin/notices-events"
          element={
            sessionStorage.getItem("adminToken")
              ? <ManageNoticesEvents />
              : <Navigate to="/admin/login" replace />
          }
        />
        <Route
          path="/admin/admissionenquiries"
          element={
            sessionStorage.getItem("adminToken")
              ? <AdminAdmissionEnquiries />
              : <Navigate to="/admin/login" state={{ from: "/admin/admissionenquiries" }} replace />
          }
        />
        <Route path="/admin/*" element={<Navigate to="/admin/notices-events" replace />} />
      </Routes>
    );
  }

  return (
    <div>
       <SmoothScroll />
      <TickerBar />
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/admission" element={<Navigate to="/admissions" replace />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/co-curricular" element={<CoCurricular />} />
        <Route path="/curriculum" element={<Curriculum />} />
        <Route path="/contect" element={<Contact />} />
         <Route path="/notices&Event" element={<NoticesEvents />} />
        <Route path="*" element={null} />
      </Routes>
      <WhatsAppButton />
      <Footer />
    </div>
  );
}
