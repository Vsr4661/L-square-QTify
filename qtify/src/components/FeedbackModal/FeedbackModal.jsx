import React, { useState } from "react";
import Modal from "@mui/material/Modal";
import styles from "./FeedbackModal.module.css";

const EMPTY = { name: "", email: "", subject: "", description: "" };

function FeedbackModal({ open, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [submitted, setSubmitted] = useState(false);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const close = () => {
    onClose();
    setForm(EMPTY);
    setSubmitted(false);
  };

  const submit = (e) => {
    e.preventDefault();
    // No feedback API exists; the form is validated and acknowledged locally.
    setSubmitted(true);
  };

  return (
    <Modal
      open={open}
      onClose={close}
      aria-labelledby="feedback-title"
      slotProps={{ backdrop: { className: styles.backdrop } }}
    >
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2 id="feedback-title" className={styles.title}>Feedback</h2>
          <button type="button" className={styles.close} onClick={close} aria-label="Close">
            ✕
          </button>
        </div>

        {submitted ? (
          <div className={styles.thanks}>
            <p>Thanks for your feedback, {form.name.split(" ")[0]}!</p>
            <button type="button" className={styles.submit} onClick={close}>
              Close
            </button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={submit}>
            <input name="name" placeholder="Full name" value={form.name} onChange={update} required />
            <input name="email" type="email" placeholder="Email ID" value={form.email} onChange={update} required />
            <input name="subject" placeholder="Subject" value={form.subject} onChange={update} required />
            <textarea
              name="description"
              placeholder="Description"
              rows={5}
              value={form.description}
              onChange={update}
              required
            />
            <button type="submit" className={styles.submit}>
              Submit Feedback
            </button>
          </form>
        )}
      </div>
    </Modal>
  );
}

export default FeedbackModal;
