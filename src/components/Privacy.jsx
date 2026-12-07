import React from "react";
import { Section, usePageMeta } from "./Shared";
import { CONTACT } from "../Data";

// DRAFT for legal review. Replace with the approved policy before launch.
const Privacy = () => {
  usePageMeta("Privacy Policy | Bhavi Craft");
  return (
    <Section title="Privacy Policy" intro="Draft pending approval. This summary describes how enquiry details are handled.">
      <div className="glass rounded-3xl p-8 max-w-3xl space-y-4 text-navy/80 leading-relaxed">
        <p><strong>What we collect.</strong> The details you enter in our enquiry forms, such as your name, organisation, designation, email, phone number and requirements.</p>
        <p><strong>Why.</strong> To respond to your enquiry and discuss training requirements or a proposal with you.</p>
        <p><strong>Sharing and retention.</strong> [To be confirmed by Bhavi Craft: retention period, any service providers used for form delivery and analytics.]</p>
        <p><strong>Your choices.</strong> You can ask us to correct or delete your details by emailing <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>
      </div>
    </Section>
  );
};
export default Privacy;
