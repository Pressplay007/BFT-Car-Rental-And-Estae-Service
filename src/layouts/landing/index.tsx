import { Outlet } from "react-router-dom";
import Navbar from "../../components/navbar";
import { Footer } from "../../components/footer";
import { Analytics } from "@vercel/analytics/react";

function LandingLayout() {
  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
      {import.meta.env.PROD && <Analytics />}
    </div>
  );
}

export default LandingLayout;
