import Footer from "../components/Footer";
import LegalPageLayout from "../components/legal/LegalPageLayout";
import Navbar from "../components/Navbar";

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <LegalPageLayout title="Privacy Policy" lastUpdated="30 July 2026">
        <p>
          Legacy Law Experts respects your privacy and is committed to
          protecting your personal information.
        </p>

        <h2>Information We Collect</h2>

        <p>
          We may collect your name, email address, phone number, and any
          information you voluntarily provide through contact forms,
          consultation requests, or other communications.
        </p>

        <h2>How We Use Information</h2>

        <ul>
          <li>Respond to your enquiries.</li>
          <li>Provide requested legal services.</li>
          <li>Improve our website.</li>
          <li>Comply with legal obligations.</li>
        </ul>

        <h2>Cookies</h2>

        <p>
          Our website uses cookies to improve functionality and user experience.
          You can manage your cookie preferences at any time.
        </p>

        <h2>Data Security</h2>

        <p>
          We take reasonable technical and organisational measures to protect
          your information from unauthorised access or disclosure.
        </p>

        <h2>Contact</h2>

        <p>
          If you have questions regarding this Privacy Policy, please contact
          Legacy Law Experts.
        </p>
      </LegalPageLayout>
      <Footer />
    </>
  );
}
