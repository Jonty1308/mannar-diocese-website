import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import ContactForm from "../../components/contact/ContactForm";
import ContactHero from "../../components/contact/ContactHero";
import ContactNotice from "../../components/contact/ContactNotice";
import DepartmentContacts from "../../components/contact/DepartmentContacts";
import FaqSection from "../../components/contact/FaqSection";
import MadhuPilgrimageContact from "../../components/contact/MadhuPilgrimageContact";
import MapSection from "../../components/contact/MapSection";
import OfficeContactCards from "../../components/contact/OfficeContactCards";
import QuickHelpSection from "../../components/contact/QuickHelpSection";
import SocialLinks from "../../components/contact/SocialLinks";
import {
  departments,
  faqs,
  inquiryTypes,
  officeDetails,
  quickHelpLinks,
  socialLinks,
} from "../../data/contact";

function Contact() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <ContactHero />

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-semibold uppercase tracking-wide text-yellow-600">
            Official Communication Platform
          </p>
          <h2 className="mt-3 text-3xl font-bold text-blue-950">
            Connect with the Catholic Diocese of Mannar
          </h2>
          <p className="mt-5 max-w-4xl leading-8 text-gray-700">
            The Contact Us page helps visitors, parish members, pilgrims, and
            the faithful communicate with the Catholic Diocese of Mannar.
            Visitors can use this page to find Diocese office details, send
            inquiries, request information, locate the Diocese office, or
            contact the relevant department.
          </p>
        </div>
      </section>

      <OfficeContactCards details={officeDetails} />
      <ContactForm inquiryTypes={inquiryTypes} />
      <MapSection />
      <DepartmentContacts departments={departments} />
      <QuickHelpSection links={quickHelpLinks} />
      <MadhuPilgrimageContact />
      <SocialLinks links={socialLinks} />
      <ContactNotice />
      <FaqSection faqs={faqs} />

      <Footer />
    </div>
  );
}

export default Contact;
