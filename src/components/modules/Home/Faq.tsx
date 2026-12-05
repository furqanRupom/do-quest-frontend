// components/faq.tsx
"use client";

import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Reveal from "@/components/animations/Reveal";

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "What is a bounty?",
      answer:
        "A bounty is a specific task or project posted by an organization or individual with a predefined reward. It allows developers and creators to earn compensation by completing verifiable goals.",
    },
    {
      question: "How do I get started?",
      answer:
        "Simply connect your wallet, create a profile highlighting your skills, and start browsing available quests. Once you find a match, click 'Apply' or 'Start Quest' to begin.",
    },
    {
      question: "What types of projects are available?",
      answer:
        "We host everything from smart contract audits and UI/UX design challenges to technical writing and community management quests.",
    },
    {
      question: "How are payments processed?",
      answer:
        "Payments are held in secure escrow smart contracts and released automatically once the bounty submitter approves the work, ensuring trust for both parties.",
    },
    {
      question: "Can I post my own bounty?",
      answer:
        "Absolutely. Use the 'Post Bounty' dashboard to define your requirements, set a budget, and attract top-tier global talent to your project.",
    },
  ];

  return (
    <section className="py-24">
      <div className="mx-auto max-w-3xl px-6">
        {/* Section Header */}
        <Reveal className="mb-14 text-center" stagger={0.1}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
            Answers
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">
            Everything you need to know about the Do.Quest ecosystem.
          </p>
        </Reveal>

        {/* FAQ Accordion */}
        <Reveal>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="overflow-hidden rounded-xl border border-border/70 bg-card/50 px-6 backdrop-blur-sm transition-colors data-[state=open]:border-primary/30 data-[state=open]:bg-card/70"
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold hover:text-primary hover:no-underline md:text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
};

export default FAQ;
