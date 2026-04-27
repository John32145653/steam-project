import { useState } from "react";
import styles from "./HardwareSurvey.module.css";

export default function HardwareSurvey({ onClose }) {
  const [answers, setAnswers] = useState({
    cpu: "",
    gpu: "",
    ram: "",
    feedback: ""
  });

  function handleChange(e) {
    setAnswers({ ...answers, [e.target.name]: e.target.value });
  }

  function handleSubmit() {
    console.log("Survey submitted:", answers);
    onClose();
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.box}>
        <h2>Steam Hardware Survey – 2015 Edition</h2>
        <p>
          Help us improve Steam by answering a few quick questions about your
          system.
        </p>

        <label>What CPU do you use?</label>
        <select name="cpu" onChange={handleChange}>
          <option value="">Select...</option>
          <option value="Intel">Intel</option>
          <option value="AMD">AMD</option>
          <option value="Other">Other</option>
        </select>

        <label>What GPU do you use?</label>
        <select name="gpu" onChange={handleChange}>
          <option value="">Select...</option>
          <option value="NVIDIA">NVIDIA</option>
          <option value="AMD">AMD</option>
          <option value="Intel">Intel Integrated</option>
        </select>

        <label>How much RAM do you have?</label>
        <select name="ram" onChange={handleChange}>
          <option value="">Select...</option>
          <option value="4GB">4 GB</option>
          <option value="8GB">8 GB</option>
          <option value="16GB">16 GB</option>
          <option value="32GB+">32 GB or more</option>
        </select>

        <label>Additional Feedback</label>
        <textarea
          name="feedback"
          placeholder="Tell us anything else..."
          onChange={handleChange}
        />

        <button className={styles.submit} onClick={handleSubmit}>
          Submit Survey
        </button>
      </div>
    </div>
  );
}
