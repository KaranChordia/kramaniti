"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";
import styles from "./About.module.css";

const method = [
  { name: "Strategy", before: "before tools", question: "What is worth changing?", text: "We start with how the work happens today: where it waits, what repeats, and which decisions depend on one person. Together, we choose the problem worth solving before recommending a tool.", example: "If enquiries are getting missed, first trace who receives them, who replies and where the handoff breaks.", output: "A clear problem, a named owner and a practical next step." },
  { name: "Systems", before: "before scale", question: "What makes the work easier?", text: "We design the simplest useful support around that problem. It might be a clearer workflow, an internal tool or practical AI assistance. Ownership, review and handover belong in the design from the beginning.", example: "Give each enquiry a place, a responsible person and a clear review rule before increasing the volume.", output: "A workflow the people doing the work can understand and use." },
  { name: "Content", before: "after clarity", question: "What value can we communicate?", text: "Once the direction is clear, we turn it into a message people can understand. Founder narratives, cinematic content and communication should reflect the value the business actually creates.", example: "Explain what customers can expect from the enquiry process, using claims the team can support.", output: "A message grounded in what the business does well." },
];

export function AboutExperience() {
  const [active, setActive] = useState(0);
  return (
    <main className={styles.page} id="about-main" data-disable-global-shockwave="true">
      <header className={styles.hero}>
        <p className={styles.eyebrow}>About Kramaniti / The thinking behind the work</p>
        <h1>Better businesses<br />begin with<br /><em>clearer work.</em></h1>
        <div className={styles.heroBottom}>
          <p>Kramaniti connects strategy, practical AI systems and cinematic content. We help businesses understand what needs to change, build useful support around the work, and communicate their value clearly.</p>
          <a className={styles.textLink} href="#why">Follow the thinking <span aria-hidden="true">↓</span></a>
        </div>
        <div className={styles.signal} aria-hidden="true"><i /><i /><i /><span>Clarity</span></div>
        <div className={styles.sequence}><span>01 / Strategy</span><span>02 / Systems</span><span>03 / Content</span></div>
      </header>

      <section className={styles.origin} id="why" aria-labelledby="why-heading">
        <div><p className={styles.eyebrow}>01 / Why we exist</p><h2 id="why-heading">The work and<br />the story belong<br /><em>together.</em></h2></div>
        <div className={styles.body}>
          <p className={styles.lead}>A business can look polished on the outside while important work still gets lost on the inside.</p>
          <p>Requests live in conversations. Decisions depend on memory. Teams add another tool, but the handoff stays unclear. Meanwhile, the message customers hear can drift away from the experience they receive.</p>
          <p>Kramaniti exists to connect these pieces. We look at the operation and its communication as one connected growth system, starting with the work that needs attention.</p>
          <p>Sometimes the useful change is a system. Sometimes it is a clearer decision, a simpler process or a better explanation. The question comes first; the solution follows.</p>
        </div>
      </section>

      <section className={styles.method} id="approach" aria-labelledby="approach-heading">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>02 / Our approach</p><h2 id="approach-heading">A deliberate<br /><em>order of things.</em></h2></div><p>Explore what each principle means in practice. One illustrative enquiry workflow connects the three.</p></div>
        <div className={styles.methodPath} role="group" aria-label="Explore our approach">
          {method.map((step, index) => <button key={step.name} type="button" aria-pressed={active === index} aria-controls="method-detail" onClick={() => setActive(index)}><span className={styles.stepNumber}>0{index + 1}</span><strong>{step.name}</strong><small>{step.before}</small></button>)}
        </div>
        <div className={styles.methodDetail} id="method-detail" aria-live="polite" aria-atomic="true">
          <div><p className={styles.eyebrow}>{method[active].name} in practice</p><h3>{method[active].question}</h3><p>{method[active].text}</p></div>
          <div className={styles.example}><span className={styles.eyebrow}>An illustrative example</span><p>{method[active].example}</p><span className={styles.resultLabel}>What we work towards</span><p className={styles.result}>{method[active].output}</p></div>
        </div>
      </section>

      <section className={styles.founder} id="people" aria-labelledby="founder-heading">
        <figure className={styles.portrait}><Image src="/assets/founder_real.jpg" alt="Karan Chordia, founder of Kramaniti" fill sizes="(max-width: 760px) 100vw, 40vw" /><figcaption>Karan Chordia <span>Founder / Kramaniti</span></figcaption></figure>
        <div className={styles.founderStory}><p className={styles.eyebrow}>03 / The person behind the practice</p><h2 id="founder-heading">From telling<br />the story to<br /><em>shaping the work.</em></h2><p>Karan’s background spans commercial media, workflow design and practical AI systems. Working on how businesses were seen brought him closer to the work happening behind the message.</p><p>That progression shaped Kramaniti: a practice where creative judgment and systems thinking inform each other. A useful system should be understandable. A strong story should have something real behind it.</p><p>Kramaniti is founder-led. Karan leads the strategy, system design and client delivery, keeping the initial diagnosis connected to the build and its handover.</p><p className={styles.accountability}>A clear point of responsibility,<br />from the first question to the final handover.</p></div>
      </section>

      <section className={styles.principles} aria-labelledby="principles-heading">
        <div><p className={styles.eyebrow}>04 / How we make decisions</p><h2 id="principles-heading">Useful work.<br /><em>Human judgment.</em></h2></div>
        <div className={styles.principleList}>
          <article><span>01</span><div><h3>Build only what helps.</h3><p>A system earns its place by making work clearer. Complexity needs a reason, and a good recommendation can be to leave something alone.</p></div></article>
          <article><span>02</span><div><h3>Keep people accountable.</h3><p>AI can prepare, organise and assist. Consequential decisions need a named owner, with clear boundaries for review and override.</p></div></article>
          <article><span>03</span><div><h3>Make the handover part of the work.</h3><p>Instructions, ownership and practical review matter alongside the build. The people using a system should know how it works and when to step in.</p></div></article>
          <article><span>04</span><div><h3>Communicate what can be supported.</h3><p>Content should reflect real capability. Claims need evidence, and uncertainty should stay visible when the evidence is incomplete.</p></div></article>
        </div>
      </section>

      <section className={styles.evidence} aria-labelledby="evidence-heading"><p className={styles.eyebrow}>05 / Explore the thinking in use</p><h2 id="evidence-heading">Something you can<br /><em>look at. Something you can use.</em></h2><div className={styles.destinations}><Link href="/work"><span>Selected work</span><h3>See the practice in context.</h3><p>Explore the project pages, with the work and contribution described.</p><b aria-hidden="true">↗</b></Link><Link href="/library"><span>Kramaniti Kosh</span><h3>Take a useful starting point.</h3><p>Read the public how-to guides, checklists and AI assistant setups. Adapt a pattern to your own work.</p><b aria-hidden="true">↗</b></Link></div></section>

      <section className={styles.invitation} aria-labelledby="invitation-heading"><p className={styles.eyebrow}>A place to begin</p><h2 id="invitation-heading">What feels harder<br /><em>than it should?</em></h2><p>Bring one workflow that gets stuck, repeats or depends too much on memory. Start by making the problem clear, then decide what deserves to change.</p><Link href="/#contact" className={buttonVariants({ variant: "primary" })}>Start with a workflow audit <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
