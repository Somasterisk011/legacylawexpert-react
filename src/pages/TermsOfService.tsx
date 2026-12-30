import LegalPageLayout from "../components/legal/LegalPageLayout";
import Navbar from "../components/Navbar";

export default function TermsOfService() {
  return (
    <>
      <Navbar />
      <LegalPageLayout title="Terms of Service" lastUpdated="30 July 2026">
        <p>
          By accessing this website, you agree to comply with these Terms of
          Service.
        </p>

        <h2>No Legal Advice</h2>

        <p>
          The information provided on this website is for general informational
          purposes only and should not be considered legal advice.
        </p>

        <h2>No Advocate–Client Relationship</h2>

        <p>
          Accessing this website or contacting us through the website does not
          create an advocate-client relationship.
        </p>

        <h2>Website Usage</h2>

        <ul>
          <li>Use this website lawfully.</li>
          <li>Do not misuse or interfere with the website.</li>
          <li>Do not copy website content without permission.</li>
        </ul>

        <h2>Limitation of Liability</h2>

        <p>
          Legacy Law Experts is not responsible for any loss arising from the
          use of this website or reliance upon its contents.
        </p>

        <h2>Governing Law</h2>

        <p>These terms are governed by the laws of India.</p>
      </LegalPageLayout>
    </>
  );
}
