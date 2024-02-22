import "./styles.scss";
import { useState } from "react";

const ContactUs = () => {
  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [textArea, setTextArea] = useState("");

  const handleSubmit = async (e) => {
    // e.preventDefault();
    if (
      firstname === "" ||
      lastname === "" ||
      email === "" ||
      phone === "" ||
      textArea === ""
    ) {
      alert("Please enter all details.");
      return;
    }
    console.log(firstname + lastname + email + phone + textArea);
  };

  return (
    <div className="wrapper">
      <div className="text-container">
        <div className="head-container">
          <div className="head">Support Form</div>
          <div className="main-head">Get in touch</div>
        </div>
        <div className="sub-head">
          We’d love to hear from you. Please fill out this form.
        </div>
      </div>
      <form className="form-container">
        <p className="name-container">
          First name
          <input
            type="text"
            placeholder="First Name"
            className="name"
            value={firstname}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </p>
        <p className="name-container">
          Last name
          <input
            type="text"
            placeholder="Last Name"
            className="name"
            value={lastname}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </p>
        <p className="email-container name-container">
          Email
          <input
            type="email"
            placeholder="Enter your Email"
            className="name email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </p>
        <p className="phone-container email-container name-container">
          Phone number
          <input
            type="number"
            placeholder="Enter your Phone number"
            className="name email"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </p>
        <p className="message-container email-container name-container">
          Message
          <textarea
            type="text"
            className="name email area"
            value={textArea}
            onChange={(e) => setTextArea(e.target.value)}
            required
          ></textarea>
        </p>
        <button className="btn" type="submit" onClick={handleSubmit}>
          Send message
        </button>
      </form>
    </div>
  );
};

export default ContactUs;
