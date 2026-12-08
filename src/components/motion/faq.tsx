"use client";

import { Plus } from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { useState } from "react";
import { questions } from "@/data/services";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <LazyMotion features={domAnimation}>
      <div className="faq-list">
        {questions.map(({ question, answer }, index) => {
          const expanded = open === index;
          return (
            <div className="faq-item" key={question}>
              <h3>
                <button
                  id={"faq-button-" + index}
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={"faq-answer-" + index}
                  onClick={() => setOpen(expanded ? null : index)}
                >
                  {question}<Plus size={20} aria-hidden="true" />
                </button>
              </h3>
              <m.div
                id={"faq-answer-" + index}
                className="faq-answer"
                aria-hidden={!expanded}
                initial={false}
                animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
                transition={{ duration: reduced ? 0 : 0.24, ease: "easeOut" }}
              >
                <p>{answer}</p>
              </m.div>
            </div>
          );
        })}
      </div>
    </LazyMotion>
  );
}
