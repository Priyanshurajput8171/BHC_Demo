import React from "react";
import { Link } from "react-router-dom";
import { Section, CtaBand, Reveal, HexStar, Tri, Btn } from "./Shared";
import { usePageMeta } from "./Shared";
import { programmes } from "../Data";

const Block = ({ title, children }) => (
  <Reveal className="h-full"><article className="glass rounded-3xl p-7 h-full"><h3 className="font-serif text-2xl font-bold">{title}</h3><p className="mt-3 text-navy/80 leading-relaxed">{children}</p></article></Reveal>
);

const About = () => {
  usePageMeta("About Us | Bhavi Craft", "Why Bhavi Craft was founded, our vision, mission and philosophy of experiential, audience-centric capability development.");
  return (
    <>
      <section className="px-4 md:px-6 pt-8">
        <div className="navy-band max-w-6xl mx-auto rounded-[2rem] shadow-2xl shadow-navy/30">
          <div className="px-8 md:px-14 py-14 md:py-16 relative">
            <img src="/images/bhc-logo.png" alt="" aria-hidden="true" className="absolute right-6 top-1/2 -translate-y-1/2 w-56 md:w-72 opacity-10 rounded-full pointer-events-none" />
            <p className="text-gold text-sm font-semibold tracking-widest">ABOUT US</p>
            <h1 className="font-serif text-4xl md:text-5xl font-extrabold mt-3 max-w-3xl leading-tight">Potential is not found. <span className="gold-text">It is crafted.</span></h1>
          </div>
        </div>
      </section>

      <Section title="Why Bhavi Craft was founded">
        <p className="max-w-3xl text-navy/80 text-lg leading-relaxed">Bhavi Craft was founded with the belief that knowledge alone does not always translate into capability. In academic and professional environments, people may possess knowledge and potential yet hesitate to express ideas, take initiative, make decisions or face unfamiliar challenges. Our purpose is to create opportunities for people to discover what they are capable of and develop the confidence to apply it independently.</p>
      </Section>

      <Section className="!pt-0">
        <div className="grid md:grid-cols-2 gap-6">
          <Block title="Our vision">To bridge academic knowledge and professional expectations, and foster workplaces where people communicate clearly, collaborate effectively, lead responsibly and approach challenges with confidence, empathy and accountability.</Block>
          <Block title="Our mission">To facilitate self-discovery, capability building and meaningful transformation through contextualised, experiential and practical development interventions.</Block>
        </div>
      </Section>

      <Section title="Our Founder">
        <Reveal>
          <div className="glass rounded-3xl p-8 flex flex-col sm:flex-row gap-8 items-start max-w-3xl">
            {/* Approved portrait goes here once supplied. */}
            <div className="w-36 h-36 shrink-0 rounded-2xl bg-gradient-to-br from-navy to-eggplant flex items-center justify-center"><HexStar className="w-24 h-24" /></div>
            <div>
              <h3 className="font-serif text-2xl font-bold">H. N. Kishor</h3>
              <p className="text-eggplant text-sm font-semibold">Founder &amp; CEO</p>
              <p className="mt-3 text-navy/80 leading-relaxed">With over 14 years of experience in training and development across academic and corporate environments, H. N. Kishor brings an audience-centric, activity-led approach to professional development. Her experience informs Bhavi Craft’s emphasis on understanding people before designing interventions.</p>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section dark title="Our philosophy">
        <Reveal>
          <p className="font-serif text-2xl text-gold">Skilling<Tri />Developing<Tri />Transforming</p>
          <p className="mt-4 text-xl text-ivory/90 leading-relaxed max-w-2xl">Experience before explanation. Discovery before instruction. Application beyond the training room.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn to="/#craft" variant="light" className="!py-2.5 text-sm">See the CRAFT Framework</Btn>
            {programmes.map((p) => <Btn key={p.slug} to={p.path} variant="light" className="!py-2.5 text-sm">{p.title}</Btn>)}
          </div>
        </Reveal>
      </Section>
      <div className="pt-12"><CtaBand /></div>
    </>
  );
};
export default About;
