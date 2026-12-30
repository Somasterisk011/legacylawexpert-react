import { Route, Routes } from "react-router";
import Home from "../pages/Home";
import Articles from "../pages/Articles";
import Help from "../pages/Help";
import SingleBlog from "../pages/SingleBlog";
import LegalAreas from "../pages/LegalAreas";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import TermsOfService from "../pages/TermsOfService";
import CivilLitigation from "../pages/CivilLitigation";
import CriminalDefence from "../pages/CriminalDefence";
import CorporatePractice from "../pages/CorporatePractice";
import BankingFinanceLaw from "../pages/BankingFinanceLaw";
import TaxationLaw from "../pages/TaxationLaw";
import HumanRights from "../pages/HumanRights";
import HealthcareMedical from "../pages/HealthcareMedical";
import CyberLaw from "../pages/CyberLaw";
import EducationLaw from "../pages/EducationLaw";
// import BankingArea from "../pages/BankingArea";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/articles" element={<Articles />} />
      <Route path="/help" element={<Help />} />
      <Route path="/blog/:slug" element={<SingleBlog />} />
      <Route path="/all-legal-areas" element={<LegalAreas />} />
      <Route path="/civil-litigation" element={<CivilLitigation />} />
      <Route path="/criminal-defence" element={<CriminalDefence />} />
      <Route path="/corporate-business-law" element={<CorporatePractice />} />
      <Route path="/banking-finance-law" element={<BankingFinanceLaw />} />
      <Route path="/taxation-law" element={<TaxationLaw />} />
      <Route path="/human-rights-law" element={<HumanRights />} />
      <Route path="/healthcare-medical-law" element={<HealthcareMedical />} />
      <Route path="/cyber-technology-law" element={<CyberLaw />} />
      <Route path="/education-law" element={<EducationLaw />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-of-service" element={<TermsOfService />} />
    </Routes>
  );
};

export default AppRoutes;
