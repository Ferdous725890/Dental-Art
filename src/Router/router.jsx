import { createBrowserRouter } from "react-router";
import Main from "../Main/Main";
import Service from "../Component/Our-service/service";
import PriceList from "../Component/PriceList/PriceList";
import Counsult from "../Component/TreatmentPages/consult";
import EmptyTooth from "../Component/TreatmentPages/emptyTooth";
import Scaling from "../Component/TreatmentPages/scaling";
import Filling from "../Component/TreatmentPages/filling";
import RootCanal from "../Component/TreatmentPages/rootCanal";
import DentalCap from "../Component/TreatmentPages/dentalCap";
import NewTeeth from "../Component/TreatmentPages/newTeeth";
import Braces from "../Component/TreatmentPages/braces";
import ToothRemove from "../Component/TreatmentPages/toothRemove";
import AdultRemove from "../Component/TreatmentPages/adultRemove";
import KidsRemove from "../Component/TreatmentPages/kidsRemove";
import Gap_Filing from "../Component/ServicePage/Gap_Filing";
import RootCanalTreatment from "../Component/ServicePage/root-canal-treatment";
import ScalingPolising from "../Component/ServicePage/ScalingPolising";
import Orthodontics from "../Component/ServicePage/Orthodontics";
import CompositeFilling from "../Component/ServicePage/compositeFilling";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      { index: true, element: <Service /> },

      { path: "price_list", element: <PriceList /> },

      { path: "consult", element: <Counsult /> },
      { path: "emptyTooth", element: <EmptyTooth /> },
      { path: "scaling", element: <Scaling /> },
      { path: "filling", element: <Filling /> },
      { path: "rootCanal", element: <RootCanal /> },
      { path: "dentalCap", element: <DentalCap /> },
      { path: "newTeeth", element: <NewTeeth /> },
      { path: "braces", element: <Braces /> },
      { path: "toothRemove", element: <ToothRemove /> },
      { path: "adultRemove", element: <AdultRemove /> },
      { path: "kidsRemove", element: <KidsRemove /> },
      { path: "gap-filing", element: <Gap_Filing /> },
      { path: "root-canal-treatment", element: <RootCanalTreatment /> },
      {path : "scalign-and-polishing", element : <ScalingPolising></ScalingPolising>},
      {path : "orthodontics", element : <Orthodontics></Orthodontics>},
      {
        path : "composite_filing", element : <CompositeFilling></CompositeFilling>
      }
    ]
  }
])

export default router;
