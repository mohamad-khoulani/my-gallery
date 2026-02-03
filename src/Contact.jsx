import React from "react";

const Contact = () => (
  <div className="text-end mt-5">
    <h2>تواصل مع المرسم</h2>
    <div className="mb-3 mt-4">
      <input
        type="email"
        className="form-control text-end"
        placeholder="بريدك الإلكتروني"
      />
    </div>
    <div className="mb-3">
      <textarea
        className="form-control text-end"
        rows="5"
        placeholder="رسالتك "
      ></textarea>
    </div>
    <button className="btn btn-dark w-100">إرسال الآن</button>
  </div>
);

export default Contact;
