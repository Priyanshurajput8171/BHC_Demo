import React from "react";
import { Link } from "react-router-dom";
import { FaPhone, FaEnvelope, FaGlobe, FaLocationDot, FaWhatsapp } from "react-icons/fa6";
import { Section, Reveal, usePageMeta } from "./Shared";
import EnquiryForm from "./EnquiryForm";
import { CONTACT, programmes, generalForm } from "../Data";

const row = "flex items-start gap-3 hover:text-eggplant transition";
const ico = "w-9 h-9 shrink-0 rounded-full bg-navy text-gold flex items-center justify-center text-sm";

const Contact = () => {
  usePageMeta("Contact Us | Bhavi Craft", "Get in touch with Bhavi Craft to discuss training requirements for your institution or organisation.");
  return (
    <>
      <Section title="Let’s Craft Future-Ready Skills Together" intro="Have a question about Bhavi Craft or a potential collaboration? Connect with us to discuss your requirements.">
        <h1 className="sr-only">Contact Bhavi Craft</h1>
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <Reveal className="lg:col-span-2">
            <div className="glass rounded-3xl p-7 space-y-4 text-sm">
              <h2 className="font-serif text-2xl font-bold">Get in touch</h2>
              <p className="font-semibold text-base">{CONTACT.company}</p>
              <address className="not-italic space-y-3">
                <a className={row} href={`tel:+91${CONTACT.phone}`}><span className={ico}><FaPhone /></span><span className="pt-1.5">{CONTACT.phoneDisplay}</span></a>
                <a className={row} href={`mailto:${CONTACT.email}`}><span className={ico}><FaEnvelope /></span><span className="pt-1.5 break-all">{CONTACT.email}</span></a>
                <a className={row} href={`https://wa.me/91${CONTACT.phone}`} target="_blank" rel="noreferrer"><span className={ico}><FaWhatsapp /></span><span className="pt-1.5">Chat on WhatsApp</span></a>
                <a className={row} href={`https://www.${CONTACT.site}`} target="_blank" rel="noreferrer"><span className={ico}><FaGlobe /></span><span className="pt-1.5">www.{CONTACT.site}</span></a>
                <p className="flex items-start gap-3"><span className={ico}><FaLocationDot /></span><span className="pt-1.5">{CONTACT.address}</span></p>
              </address>
            </div>
            <div className="glass rounded-3xl p-7 mt-6">
              <h2 className="font-serif text-xl font-bold">Programme enquiries</h2>
              <p className="text-sm text-navy/70 mt-1">Each programme has its own enquiry form.</p>
              <ul className="mt-4 space-y-2 text-sm font-medium">
                {programmes.map((p) => <li key={p.slug}><Link className="underline hover:text-eggplant" to={p.enquirePath}>{p.title}</Link></li>)}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-3">
            <EnquiryForm id="general" title="General Enquiry" subject="General enquiry from bhavicraft.in" fields={generalForm.fields} submitLabel="Send Enquiry" />
          </Reveal>
        </div>
      </Section>
    </>
  );
};
export default Contact;
