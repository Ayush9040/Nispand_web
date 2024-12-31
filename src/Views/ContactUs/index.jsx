import "./styles.scss";
import { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { bookDemo } from "./Api";
import { notification } from "antd";
import { Helmet } from 'react-helmet';


const ContactUs = () => {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    textArea: "",
  });

  const [errors, setErrors] = useState({
    firstname: false,
    lastname: false,
    email: false,
    phone: false,
    textArea: false,
  });
  const openNotification = () => {
    notification.open({
      message: 'We will contact you soon!',
      // description: 'The download link has been sent to the provided phone number.Please check',
      style: {
        backgroundColor: 'lightgreen', 
         
      }
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let error = false;

    switch (name) {
      case "firstname":
      case "lastname":
        if (value.trim().length < 2) {
          error = "Incorrect Name";
        }
        break;
      case "phone":
        if (!/^\d{10}$/.test(value)) {
          error = "Incorrect Phone";
        }
        break;
      case "email":
        if (!/\S+@\S+\.\S+/.test(value)) {
          error = "Incorrect Email";
        }
        break;
      case "textArea":
        if (value.trim().split(/\s+/).length < 10) {
          error = "Message must contain at least 10 words";
        }else if (value.trim().split(/\s+/).length > 50) {
          error = "Message cannot exceed 50 words";
        }
        break;
      default:
        break;
    }

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: error,
    }));
  };

  const notify = () => toast.success("We will contact you soon!");
  const notifyError = () => toast.error("Please enter all fields correctly")

  const handleSubmit = async () => {
    try {
       await bookDemo({
        firstName:formData.firstname,
        lastName:formData.lastname,
        email:formData.email,
        phoneNumber:formData.phone,
        message:formData.textArea,
        countryCode:"+91"
      })
      toast.success('Successfully submitted!');
    } catch (error) {
      toast.error("Please enter all fields correctly")
      console.log(error)
    }
    setFormData({
      firstname: "",
      lastname: "",
      email: "",
      phone: "",
      textArea: "",
    });
    setErrors({
      firstname: false,
      lastname: false,
      email: false,
      phone: false,
      textArea: false,
    });
    // openNotification()
  };

  return (
    <div className="wrapper">
      {/* <Helmet>
        <title>Contact Us - Nispand Wellness Superapp</title>
        <meta name="description" content="Stay connected with Nispand Wellness Superapp experts for any query." />
      </Helmet> */}
      <div className="text-container">
        <div className="head-container">
          <div className="head">Support Form</div>
          <div className="main-head">Get in touch</div>
        </div>
        <div className="sub-head">
          We’d love to hear from you. Please fill out this form.
        </div>
      </div>
      <form className="form-container" >
        <p className={`name-container${errors.firstname ? ' error' : ''}`}>
          First Name *
          <input
            type="text"
            placeholder="First Name"
            className="name"
            name="firstname"
            value={formData.firstname}
            onChange={handleChange}
            required
          />
          {errors.firstname && <span className="error-msg" style={{ color: 'red', fontWeight: 'bold', fontSize: '12px' }}>{errors.firstname}</span>}
        </p>
        <p className={`name-container${errors.lastname ? ' error' : ''}`}>
          Last Name *
          <input
            type="text"
            name="lastname"
            placeholder="Last Name"
            className="name"
            value={formData.lastname}
            onChange={handleChange}
            required
          />
          {errors.lastname && <span className="error-msg" style={{ color: 'red', fontWeight: 'bold', fontSize: '12px' }}>{errors.lastname}</span>}
        </p>
        <p className={`email-container name-container${errors.email ? ' error' : ''}`}>
          Email *
          <input
            type="email"
            name="email"
            placeholder="Enter your Email"
            className="name email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          {errors.email && <span className="error-msg" style={{ color: 'red', fontWeight: 'bold', fontSize: '12px' }}>{errors.email}</span>}
        </p>
        <p className={`phone-container email-container name-container${errors.phone ? ' error' : ''}`}>
          Phone Number *
          <input
            type="text"
            name="phone"
            placeholder="Enter your Phone number"
            className="name email"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          {errors.phone && <span className="error-msg" style={{ color: 'red', fontWeight: 'bold', fontSize: '12px' }}>{errors.phone}</span>}
        </p>
        <p className={`message-container email-container name-container${errors.textArea ? ' error' : ''}`}>
          Message *
          <textarea
            type="text"
            name="textArea"
            className="name email area"
            value={formData.textArea}
            onChange={handleChange}
            required
          ></textarea>
          {errors.textArea && <span className="error-msg" style={{ color: 'red', fontWeight: 'bold', fontSize: '12px' }}>{errors.textArea}</span>}
        </p>
        <button className="btn" type="button" onClick={()=>handleSubmit()}>
          Send message
        </button>
        <ToastContainer />
      </form>
    </div>
  );
};

export default ContactUs;
