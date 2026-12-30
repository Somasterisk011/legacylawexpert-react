import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { ReactNode } from "react";

import DisclaimerModal from "../components/disclaimer/DisclaimerModal";

const STORAGE_KEY = "lle_disclaimer_v1";

interface DisclaimerContextType {
  showDisclaimer: () => void;
}

const DisclaimerContext = createContext<DisclaimerContextType | null>(null);

interface DisclaimerProviderProps {
  children: ReactNode;
}

export function DisclaimerProvider({ children }: DisclaimerProviderProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem(STORAGE_KEY);

    if (accepted !== "true") {
      setOpen(true);
    }
  }, []);

  const showDisclaimer = useCallback(() => {
    setOpen(true);
  }, []);

  const closeDisclaimer = useCallback(() => {
    setOpen(false);
  }, []);

  const acceptDisclaimer = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, "true");
    setOpen(false);
  }, []);

  return (
    <DisclaimerContext.Provider
      value={{
        showDisclaimer,
      }}
    >
      {children}

      <DisclaimerModal
        open={open}
        onAccept={acceptDisclaimer}
        onClose={closeDisclaimer}
      />
    </DisclaimerContext.Provider>
  );
}

export function useDisclaimerContext() {
  const context = useContext(DisclaimerContext);

  if (!context) {
    throw new Error(
      "useDisclaimerContext must be used inside DisclaimerProvider",
    );
  }

  return context;
}
