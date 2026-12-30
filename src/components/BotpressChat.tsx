import { useState } from "react";
import chatbotLogo from "/images/legacy_favicon.webp";
const BOTPRESS_INJECT_URL = "https://cdn.botpress.cloud/webchat/v3.3/inject.js";

const BOTPRESS_CONFIG_URL =
  "https://files.bpcontent.cloud/2025/10/25/08/20251025085338-N1SQO06D.js";

const BotpressChat = () => {
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const loadBotpress = () => {
    // Already loaded → open chat
    if (loaded && window.botpress) {
      window.botpress.open();
      return;
    }

    if (loading) return;

    if (!navigator.onLine) {
      console.warn("Chatbot temporarily unavailable.");
      return;
    }

    setLoading(true);

    // Prevent loading the scripts more than once
    if (document.getElementById("botpress-inject-script")) {
      setLoading(false);
      setLoaded(true);

      window.botpress?.open();
      return;
    }

    const injectScript = document.createElement("script");

    injectScript.id = "botpress-inject-script";
    injectScript.src = BOTPRESS_INJECT_URL;
    injectScript.async = true;

    injectScript.onload = () => {
      const configScript = document.createElement("script");

      configScript.id = "botpress-config-script";
      configScript.src = BOTPRESS_CONFIG_URL;
      configScript.async = true;

      configScript.onload = () => {
        setLoading(false);
        setLoaded(true);

        // Wait for Botpress to initialize
        setTimeout(() => {
          window.botpress?.open();
        }, 500);
      };

      configScript.onerror = () => {
        setLoading(false);
        console.warn("Unable to load Botpress configuration.");
      };

      document.body.appendChild(configScript);
    };

    injectScript.onerror = () => {
      setLoading(false);
      console.warn("Unable to load Botpress Webchat.");
    };

    document.body.appendChild(injectScript);
  };

  return (
    <button
      type="button"
      onClick={loadBotpress}
      disabled={loading}
      aria-label="Open legal assistant chatbot"
      className="botpress-trigger fixed bottom-7 right-6 z-1000 w-14 h-14 rounded-full shadow-lg bg-white dark:bg-gray-950 text-black dark:text-white border border-gray-200 dark:border-gray-700 flex items-center justify-center overflow-hidden"
    >
      <span
        className={`botpress-icon ${
          loading || loaded ? "botpress-icon-active" : ""
        }`}
      >
        {!loading && !loaded ? (
          <img
            src={chatbotLogo}
            alt="Legacy Law Expert"
            className="w-14 h-14 object-contain"
          />
        ) : (
          <span className="text-2xl">{loading ? "⏳" : "💬"}</span>
        )}
      </span>
    </button>
  );
};

export default BotpressChat;
