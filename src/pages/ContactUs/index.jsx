import "./styles.scss";
import { useState } from "react";
const ContactUs = () => {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    textArea: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.values(formData).some((value) => value === "")) {
      alert("Please enter all details.");
      return;
    }
    console.log(formData);
    setFormData({
      firstname: "",
      lastname: "",
      email: "",
      phone: "",
      textArea: "",
    });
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
            name="firstname"
            value={formData.firstname}
            onChange={handleChange}
            required
          />
        </p>
        <p className="name-container">
          Last name
          <input
            type="text"
            name="lastname"
            placeholder="Last Name"
            className="name"
            value={formData.lastname}
            onChange={handleChange}
            required
          />
        </p>
        <p className="email-container name-container">
          Email
          <input
            type="email"
            name="email"
            placeholder="Enter your Email"
            className="name email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </p>
        <p className="phone-container email-container name-container">
          Phone number
          <input
            type="number"
            name="phone"
            placeholder="Enter your Phone number"
            className="name email"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </p>
        <p className="message-container email-container name-container">
          Message
          <textarea
            type="text"
            name="textArea"
            className="name email area"
            value={formData.textArea}
            onChange={handleChange}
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
