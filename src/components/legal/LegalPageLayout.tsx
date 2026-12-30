import type { ReactNode } from "react";
import { Link } from "react-router";
import "./LegalPageLayout.css";

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}

export default function LegalPageLayout({
  title,
  lastUpdated,
  children,
}: LegalPageLayoutProps) {
  return (
    <main className="legal-page bg-white dark:bg-black text-black dark:text-white">
      <div className="legal-container">
        <Link to="/" className="legal-back">
          ← Back to Home
        </Link>

        <h1>{title}</h1>

        <div className="legal-divider"></div>

        <p className="legal-date">Last Updated: {lastUpdated}</p>

        <div className="legal-content">{children}</div>
      </div>
    </main>
  );
}
