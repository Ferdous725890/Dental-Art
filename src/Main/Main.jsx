import React from "react";
import Navbar from "../Component/Navbar/Navbar";
import Footer from "../Component/Footer/Footer";
import { Outlet } from "react-router";
import ContactUs from "../Component/Contact-Us/ContactUs";
import HeaderMrquee from "../Component/HeadermMrquee/HeaderMrquee";
import InfinitySlider from "../Component/Slider/Slider";
import TreatmentCost from "../Component/TreatmentCost/TreatmentCost";

const Main = () => {
  return (
    <div>
      <HeaderMrquee />
      <Navbar />
      <InfinitySlider />

      {/* TreatmentCost always visible on home page */}
      <TreatmentCost />

      {/* All routed pages will show here */}
      <div className="min-h-screen container mx-auto">
        <Outlet />
      </div>

      <ContactUs />
      <Footer />
    </div>
  );
};

export default Main;










// import React from "react";
// import Navbar from "../Component/Navbar/Navbar";
// import Footer from "../Component/Footer/Footer";
// import { Outlet } from "react-router";
// import ContactUs from "../Component/Contact-Us/ContactUs";
// import HeaderMrquee from "../Component/HeadermMrquee/HeaderMrquee";
// import TreatmentCost from "../Component/TreatmentCost/TreatmentCost";
// import InfinitySlider from "../Component/Slider/Slider";

// const Main = () => {
//   return (
//     <div>
//       <HeaderMrquee></HeaderMrquee>
//       <Navbar></Navbar>
//       <InfinitySlider></InfinitySlider>
   
//       <div className="min-h-screen  cuontainer mx-auto">
//         <Outlet></Outlet>
//       </div>

//       <ContactUs></ContactUs>

//       <Footer></Footer>
//     </div>
//   );
// };

// export default Main;
