import React, { useRef } from "react";
import ClinicHours from "../ClinicHours/ClinicHours";

const ContactUs = () => {
  const nameRef = useRef();
  const phoneRef = useRef();
  const dateRef = useRef();
  const emailRef = useRef();
  const serviceRef = useRef();
  const messageRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      name: nameRef.current.value,
      phone: phoneRef.current.value,
      date: dateRef.current.value,
      email: emailRef.current.value,
      service: serviceRef.current.value,
      message: messageRef.current.value,
    };

    console.log(formData);
    alert("Form submitted!");
  };

  return (
    <div className="p-10 grid grid-cols-2 border">
      <div>
        <ClinicHours></ClinicHours>
      </div>
<div>
<h3>Make An Appointment</h3>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-7">
        <input
          type="text"
          placeholder="Your Name"
          className="input input-bordered"
          ref={nameRef}
        />

        <input
          type="text"
          placeholder="Phone Number"
          className="input input-bordered"
          ref={phoneRef}
        />

        <input type="date" className="input input-bordered" ref={dateRef} />

        <input
          type="email"
          placeholder="Email Address"
          className="input input-bordered"
          ref={emailRef}
        />

        <select className="select select-bordered" ref={serviceRef}>
          <option disabled selected>
            Select a Service
          </option>
          <option>Dental Checkup</option>
          <option>Root Canal</option>
          <option>Teeth Whitening</option>
        </select>

        <input
          type="text"
          placeholder="Your Message"
          className="input input-bordered"
          ref={messageRef}
        />

        <button className="btn btn-primary" type="submit">
          Submit
        </button>
      </form>

</div>
    </div>
  );
};

export default ContactUs;
