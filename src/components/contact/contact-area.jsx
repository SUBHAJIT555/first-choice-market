import React from "react";
import Image from "next/image";
import ContactForm from "../forms/contact-form";
import contactInfo, { siteInfo } from "@/data/contact-info";
import contact_icon_1 from "@assets/img/contact/contact-icon-1.png";
import contact_icon_2 from "@assets/img/contact/contact-icon-2.png";

const ContactArea = () => {
  const { address } = contactInfo;

  return (
    <section className="tp-contact-area pb-100">
      <div className="container">
        <div className="tp-contact-inner">
          <div className="row">
            <div className="col-xl-9 col-lg-8">
              <div className="tp-contact-wrapper">
                <h3 className="tp-contact-title">Send a message</h3>
                <p className="mb-30">
                  Reach the {siteInfo.companyName} team. We typically reply within
                  one business day.
                </p>
                <div className="tp-contact-form">
                  <ContactForm />
                  <p className="ajax-response"></p>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4">
              <div className="tp-contact-info-wrapper">
                <div className="tp-contact-info-item">
                  <div className="tp-contact-info-icon">
                    <span>
                      <Image src={contact_icon_1} alt="" />
                    </span>
                  </div>
                  <div className="tp-contact-info-content">
                    <p data-info="mail">
                      <a href={contactInfo.mailtoLink}>{contactInfo.email}</a>
                    </p>
                    <p data-info="phone">
                      <a href={contactInfo.telLink}>{contactInfo.phone}</a>
                    </p>
                  </div>
                </div>
                <div className="tp-contact-info-item">
                  <div className="tp-contact-info-icon">
                    <span>
                      <Image src={contact_icon_2} alt="" />
                    </span>
                  </div>
                  <div className="tp-contact-info-content">
                    <p>
                      <a href={contactInfo.mapLink} target="_blank" rel="noreferrer">
                        {address.line1}
                        <br />
                        {address.line2}
                        <br />
                        {address.city}, {address.state} {address.pin}
                        <br />
                        {address.country}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactArea;
