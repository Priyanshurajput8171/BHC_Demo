import React from "react";
import { Section, CtaBand, Reveal, PhotoTile, Btn, usePageMeta } from "./Shared";
import { programmes } from "../Data";

const two = [programmes[0], programmes[2]];
const blurb = {
  "campus-to-corporate": "Developing professional confidence, communication, employability and workplace readiness.",
  ttt: "Strengthening faculty and facilitator capabilities through practical, audience-centric development.",
};
const steps = ["Understand institutional requirements", "Align developmental objectives", "Design a customised intervention", "Facilitate the programme", "Share agreed observations and feedback"];

const Institutions = () => {
  usePageMeta("For Institutions | Bhavi Craft", "Partnering with colleges, universities and higher education institutions for professional readiness and facilitation excellence.");
  return (
    <>
      <section className="px-4 md:px-6 pt-8">
        <div className="navy-band max-w-6xl mx-auto rounded-[2rem] shadow-2xl shadow-navy/30">
          <div className="px-8 md:px-14 py-14">
            <p className="text-gold text-sm font-semibold tracking-widest">FOR INSTITUTIONS</p>
            <h1 className="font-serif text-3xl md:text-5xl font-extrabold mt-3 max-w-3xl leading-tight">Partnering for professional readiness and facilitation excellence</h1>
          </div>
        </div>
      </section>
      <Section title="Our institutional partnerships" intro="Bhavi Craft collaborates with colleges, universities and higher education institutions to design interventions aligned with institutional aspirations and professional expectations.">
        <div className="grid md:grid-cols-2 gap-6">
          {two.map((p, n) => (
            <Reveal key={p.slug} delay={n * 0.08} className="h-full">
              <article className="card-dark rounded-3xl overflow-hidden h-full flex flex-col">
                <PhotoTile src={p.image} alt={p.alt} className="aspect-[16/8]" pos={p.slug === "ttt" ? "center 30%" : "center"} />
                <div className="p-6 flex flex-col flex-1">
                  <h2 className="font-serif text-2xl font-bold text-gold">{p.title}</h2>
                  <p className="mt-3 text-ivory/90 leading-relaxed">{blurb[p.slug]}</p>
                  <div className="mt-auto pt-5 flex flex-col sm:flex-row gap-3">
                    <Btn to={p.path} className="!py-2.5 text-sm">{p.explore}</Btn>
                    <Btn to={p.enquirePath} variant="light" className="!py-2.5 text-sm">{p.enquire}</Btn>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section title="How we collaborate" className="!pt-0">
        <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((s, k) => (
            <Reveal key={s} delay={k * 0.05} className="h-full"><li className="glass rounded-2xl p-5 h-full"><span className="font-serif text-3xl font-bold text-eggplant">{k + 1}</span><p className="mt-2 text-sm font-medium leading-snug">{s}</p></li></Reveal>
          ))}
        </ol>
      </Section>
      <CtaBand title="Discuss Your Institutional Requirements" text="Share your institution’s aspirations and we will connect with you to discuss them." primary={["Discuss Your Institutional Requirements", "/contact"]} secondary={["Explore Programmes", "/programmes"]} />
    </>
  );
};
export default Institutions;
