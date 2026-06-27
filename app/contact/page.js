import { PageHero } from "../../components/page-hero";
import { SectionHeading } from "../../components/section-heading";
import { siteMeta } from "../../content/site";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="page-main">
      <PageHero
        eyebrow="Contact"
        title="Department contact information."
        description="Use this page for enquiries, communication, and directions to the department."
      />

      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Contact Details"
            title="Official department channels"
            description="Students, applicants, alumni, and visitors can use these channels to reach the department."
          />

          <div className="contact-grid">
            <article className="contact-card">
              <h3>Department Contact Information</h3>
              <div className="form-note">
                <strong>Current communication focus:</strong>
                <p>Students can use this page to ask for clarification and updates.</p>
                <p>Level pages remain the main location for course materials.</p>
                <p>Keep messages clear and specific so they can be handled properly.</p>
              </div>
              <div className="contact-list">
                <div className="contact-line">
                  <strong>Office Address</strong>
                  <span>{siteMeta.officeAddress}</span>
                </div>
                <div className="contact-line">
                  <strong>Email</strong>
                  <span>{siteMeta.email}</span>
                </div>
                <div className="contact-line">
                  <strong>Phone</strong>
                  <span>{siteMeta.phone}</span>
                </div>
                <div className="contact-line">
                  <strong>WhatsApp</strong>
                  <span>{siteMeta.whatsapp}</span>
                </div>
              </div>
            </article>

            <article className="contact-card">
              <h3>Contact Form</h3>
              <form className="contact-form">
                <input type="text" placeholder="Full name" />
                <input type="email" placeholder="Email address" />
                <input type="text" placeholder="Subject" />
                <textarea placeholder="Write your message here" />
                <div className="form-note">
                  Online form delivery can be connected here when the preferred
                  submission method is confirmed.
                </div>
              </form>
            </article>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="surface-panel">
          <SectionHeading
            eyebrow="Location"
            title="Department location"
            description="A campus map or Google Map embed can be added here for easier navigation."
          />

          <div className="map-placeholder">
            <div>
              <strong>Map Area</strong>
              <p>Embed the department office location here.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
