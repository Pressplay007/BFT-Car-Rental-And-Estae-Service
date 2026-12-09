import type React from "react";
import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { Hero } from "./components/hero";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const phoneNumbers = [
  { label: "Office", number: "+233 302 524 020", href: "+233302524020" },
  { label: "Mobile", number: "+233 243 903 036", href: "+233243903036" },
  { label: "Mobile", number: "+233 200 767 808", href: "+233200767808" },
  { label: "WhatsApp", number: "+233 423 919 218", href: "+233423919218" },
];

export function ContactUs() {
  const [formData, setFormData] = useState<FormData>({ name: "", email: "", subject: "", message: "" });

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
    window.location.href = `mailto:info.mybftservices@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="inner-page contact-page">
      <Hero />
      <section className="contact-page-section">
        <div className="site-container contact-page-grid">
          <div className="contact-details">
            <h2>Contact details</h2>
            <p>Call, email or visit the office in Madina. For a specific service, include a few details in your message and the team can direct your enquiry.</p>

            <div className="contact-detail-block">
              <span className="contact-detail-icon"><Phone size={18} /></span>
              <div><h3>Phone</h3>
                {phoneNumbers.map((phone) => <a className="contact-phone-line" href={`tel:${phone.href}`} key={phone.href}><span>{phone.label}</span>{phone.number}</a>)}
              </div>
            </div>

            <div className="contact-detail-block">
              <span className="contact-detail-icon"><Mail size={18} /></span>
              <div><h3>Email</h3><a href="mailto:info.mybftservices@gmail.com">info.mybftservices@gmail.com</a><a href="mailto:gm@mybftservice.com">gm@mybftservice.com</a></div>
            </div>

            <div className="contact-detail-block">
              <span className="contact-detail-icon"><MapPin size={18} /></span>
              <div><h3>Office</h3><p>17 Ataa Avenue, Madina<br />Accra, Ghana</p></div>
            </div>

            <p className="contact-hours">Office support is available 24 hours a day.</p>
          </div>

          <div className="contact-form-panel">
            <h2>Send an enquiry</h2>
            <p>Fill in the details below. Your email app will open with the message ready to send.</p>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-form-row">
                <label>Name<input type="text" name="name" value={formData.name} onChange={handleInputChange} autoComplete="name" required /></label>
                <label>Email<input type="email" name="email" value={formData.email} onChange={handleInputChange} autoComplete="email" required /></label>
              </div>
              <label>What is this about?<input type="text" name="subject" value={formData.subject} onChange={handleInputChange} required /></label>
              <label>Message<textarea name="message" rows={5} value={formData.message} onChange={handleInputChange} required /></label>
              <button type="submit"><Send size={16} /> Prepare email <ArrowUpRight size={15} /></button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ContactUs;
