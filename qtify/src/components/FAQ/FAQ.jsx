import React, { useEffect, useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import { fetchFaqs } from "../../api/api";
import styles from "./FAQ.module.css";

const Chevron = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

function FAQ() {
  const [faqs, setFaqs] = useState([]);
  const [expanded, setExpanded] = useState(0);

  useEffect(() => {
    fetchFaqs()
      .then(setFaqs)
      .catch((err) => console.error("Failed to load FAQs:", err));
  }, []);

  return (
    <section className={styles.faq}>
      <h2 className={styles.heading}>FAQs</h2>
      <div className={styles.list}>
        {faqs.map((item, i) => (
          <Accordion
            key={item.question}
            expanded={expanded === i}
            onChange={(_, open) => setExpanded(open ? i : false)}
            disableGutters
            className={styles.accordion}
          >
            <AccordionSummary expandIcon={<Chevron />} className={styles.summary}>
              {item.question}
            </AccordionSummary>
            <AccordionDetails className={styles.details}>{item.answer}</AccordionDetails>
          </Accordion>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
