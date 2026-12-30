import { useEffect } from "react";
import AppRoutes from "./routes/AppRoutes";
import { initCookieConsent } from "./plugins/cookieConsent";
import { DisclaimerProvider } from "./context/DisclaimerContext";
import { Toaster } from "sonner";
import BotpressChat from "./components/BotpressChat";

const App = () => {
  useEffect(() => {
    initCookieConsent();
  }, []); //init cookie consent

  return (
    <>
      <Toaster
        position="top-right"
        richColors
        closeButton
        expand
        duration={4000}
      />
      <DisclaimerProvider>
        <AppRoutes />
      </DisclaimerProvider>
      <BotpressChat />
    </>
  );
};

export default App;
