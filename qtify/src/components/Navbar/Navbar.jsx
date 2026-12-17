import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../Logo/Logo";
import Search from "../Search/Search";
import Button from "../Button/Button";
import FeedbackModal from "../FeedbackModal/FeedbackModal";
import styles from "./Navbar.module.css";

function Navbar({ searchData }) {
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <Link to="/">
        <Logo />
      </Link>
      <Search placeholder="Search a album of your choice" searchData={searchData} />
      <Button onClick={() => setFeedbackOpen(true)}>Give Feedback</Button>
      <FeedbackModal open={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </nav>
  );
}

export default Navbar;
