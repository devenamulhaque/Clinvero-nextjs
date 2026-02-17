"use client";

import React, { useState } from "react";
import Link from "next/link";

const accordionData = [
    {
        id: "integrate-ehr",
        question: "Does Clinvero integrate with other EHR and clinical tools?",
        answer:
            "Clinvero connects effortlessly with existing EHR systems and essential clinical tools, enabling doctors to work within a unified, interruption-free ecosystem.",
    },
    {
        id: "demo-trial",
        question: "Is there a personalized demo or trial available?",
        answer:
            "Yes, we offer a dedicated 30-day proof-of-concept pilot program where your organization can explore the Clinvero platform's core features on a small scale before committing to a full deployment plan. Contact our sales team to arrange your bespoke trial.",
    },
    {
        id: "customize-workflow",
        question: "Can I customize my clinical workflow within Clinvero?",
        answer:
            "Clinvero allows physicians to tailor clinical workflows to match their practice style—streamlining operations while maintaining full clinical control.",
    },
    {
        id: "data-security",
        question: "How secure is patient and operational data within Clinvero?",
        answer:
            "Clinvero safeguards patient and operational data with advanced encryption, strict access controls, and healthcare-grade security standards trusted by doctors.",
    },
    {
        id: "ai-diagnostic",
        question: "How does the AI-powered diagnostic and risk scoring work?",
        answer:
            "Clinvero's AI analyzes clinical data in real time to support accurate diagnostics and proactive risk scoring—helping doctors make faster, more confident decisions.",
    },
];

const PlusIcon = () => (
    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path
            d="M1 1L7 7L13 1"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const MinusIcon = () => (
    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path
            d="M1 7L7 1L13 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const ServiceAccordion = () => {
    const [openId, setOpenId] = useState<string | null>(null);

    const toggleItem = (id: string) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    return (
        <section className="section-spacing border-t border-card-border" data-sttr-wrapper>
            <div className="container">
                <div className="grid lg:grid-cols-2 gap-5">
                    <div className="lg:max-w-115">
                        <h2 className="text-title font-bold leading-[1.2]" data-sttr-card>
                            Platform Queries Answered
                        </h2>
                        <p className="pt-4 text-base md:text-lg leading-[1.4]" data-sttr-card>
                            Have questions about the Clinvero platform or specific solutions? Here are some of
                            the most common queries from our clients to help you.
                        </p>
                        <p className="pt-10 lg:pt-20 text-base md:text-xl leading-[1.6] text-title" data-sttr-card>
                            Can&apos;t find the answer you&apos;re looking for?{" "}
                            <Link href="/contact" className="text-lg text-primary underline">
                                Contact
                            </Link>{" "}
                            our Support Team for more questions.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4 max-w-173 mx-auto pt-10 lg:pt-0">
                        {accordionData.map((item) => {
                            const isOpen = openId === item.id;
                            return (
                                <div
                                    key={item.id}
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => toggleItem(item.id)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            toggleItem(item.id);
                                        }
                                    }}
                                    className="accordion py-5 px-7.5 bg-text-primary rounded-[20px] cursor-pointer"
                                    data-sttr-card
                                    aria-expanded={isOpen}
                                    aria-controls={`accordion-panel-${item.id}`}
                                    id={`accordion-trigger-${item.id}`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2">
                                            <div>
                                                <span className="font-semibold text-lg text-title leading-[1.4]">
                                                    {item.question}
                                                </span>
                                            </div>
                                            <div
                                                className="icon shrink-0 text-title transition-transform duration-200"
                                                aria-hidden
                                            >
                                                {isOpen ? (
                                                    <MinusIcon />
                                                ) : (
                                                    <PlusIcon />
                                                )}
                                            </div>
                                        </div>
                                        <div
                                            id={`accordion-panel-${item.id}`}
                                            role="region"
                                            aria-labelledby={`accordion-trigger-${item.id}`}
                                            className={isOpen ? "block" : "hidden"}
                                        >
                                            <div className="pt-6 border-b border-border-color" />
                                            <p className="pt-6 max-w-146 text-base text-title leading-[1.4] font-normal">
                                                {item.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceAccordion;
