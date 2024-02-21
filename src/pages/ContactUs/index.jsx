import "./styles.scss";

const ContactUs = () => {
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
      <div className="form-container">
        <p className="name-container">
          First name
          <input type="text" placeholder="First Name" className="name" />
        </p>
        <p className="name-container">
          Last name
          <input type="text" placeholder="Last Name" className="name" />
        </p>
        <p className="email-container name-container">
          Email
          <input
            type="text"
            placeholder="Enter your Email"
            className="name email"
          />
        </p>
        <p className="phone-container email-container name-container">
          Phone number
          <input
            type="text"
            placeholder="Enter your Phone number"
            className="name email"
          />
        </p>
        <p className="message-container email-container name-container">
          Message
          <textarea type="text" className="name email area"></textarea>
        </p>
        <button className="btn">Send message</button>
      </div>
    </div>
  );
};

export default ContactUs;
