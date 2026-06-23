import React, { useState } from 'react';
import contactInfo, { siteInfo } from '@/data/contact-info';

const faqData = ({ email, phone, companyName, domain }) => [
  {
    id: 1,
    question: `What is ${companyName}?`,
    answer: `${companyName} (${domain}) is your neighbourhood marketplace for fresh groceries and daily essentials — including fruits, vegetables, dairy, pantry staples, snacks, beverages, and household items. Browse our Shop, build your cart, and request a quote for the items you need.`,
  },
  {
    id: 2,
    question: 'How do I place an order or request a quote?',
    answer: 'Visit the Shop page, add products to your cart, and proceed to checkout. Select "Request Quote" and enter your contact details. Our team will review your request and send a personalized quote to your email within 1–2 business days. No account is required.',
  },
  {
    id: 3,
    question: 'What products do you carry?',
    answer: `We stock a wide range of everyday essentials: fresh produce, dairy, frozen foods, packaged groceries, snacks, beverages, cleaning supplies, and more. Use the category filters on our Shop page to browse, or contact us if you are looking for a specific item.`,
  },
  {
    id: 4,
    question: 'Do you offer delivery?',
    answer: 'Yes. Delivery options and estimated times depend on your location and the items in your order. Shipping details and costs will be included in your quote. For urgent or bulk orders, call us or email us and we will do our best to accommodate your needs.',
  },
  {
    id: 5,
    question: 'What is your return or refund policy?',
    answer: 'We want you to be happy with every order. Perishable items (such as fresh produce and opened food) may not be eligible for return. For damaged, incorrect, or defective items, please contact us within the timeframe listed on our Refund Policy page. See the full policy for eligibility and how to start a return.',
  },
  {
    id: 6,
    question: 'How can I contact customer support?',
    answer: `Reach us anytime via the Contact page, by email at ${email}, or by phone at ${phone}. Whether you have a question about an order, delivery, a product, or a quote — the ${companyName} team is here to help.`,
  },
  {
    id: 7,
    question: 'Do I need an account to shop?',
    answer: `No. You can browse, add items to your cart, and request a quote without creating an account. We will follow up using the email and phone number you provide at checkout.`,
  },
  {
    id: 8,
    question: 'Are your prices fixed on the website?',
    answer: 'Prices shown on the Shop are indicative. Because availability and market rates can change — especially for fresh produce — your final quote may differ slightly. We always confirm the total with you before your order is processed.',
  },
];

const FaqArea = () => {
  const [openId, setOpenId] = useState(null);
  const faqs = faqData({
    email: contactInfo.email,
    phone: contactInfo.phone,
    companyName: siteInfo.companyName,
    domain: siteInfo.domain,
  });

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <>
      <section className="tp-terms-area pt-120 pb-120">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="tp-terms-wrapper">
                <div className="tp-section-title-wrapper-4 mb-50">
                  <span className="tp-section-title-pre-4">{siteInfo.domain}</span>
                  <h3 className="tp-section-title-4 mb-20">Frequently Asked Questions</h3>
                  <p style={{ fontSize: '16px', color: '#555', maxWidth: '720px' }}>
                    Everything you need to know about shopping with {siteInfo.companyName} — orders, delivery, quotes, and support.
                  </p>
                </div>
                <div className="tp-faq-content">
                  {faqs.map((item) => (
                    <div
                      key={item.id}
                      className={`tp-faq-item mb-15 ${openId === item.id ? 'active' : ''}`}
                      style={{
                        border: '1px solid #e5e5e5',
                        borderRadius: '8px',
                        overflow: 'hidden',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => toggle(item.id)}
                        className="tp-faq-question w-100 text-start d-flex align-items-center justify-content-between p-4"
                        style={{
                          background: openId === item.id ? '#f9f9f9' : '#fff',
                          border: 'none',
                          fontSize: '16px',
                          fontWeight: '600',
                          color: 'var(--tp-heading-secondary)',
                          cursor: 'pointer',
                        }}
                      >
                        {item.question}
                        <span style={{ fontSize: '20px', transition: 'transform 0.2s', transform: openId === item.id ? 'rotate(180deg)' : 'rotate(0)' }}>
                          <i className="fa-solid fa-chevron-down" />
                        </span>
                      </button>
                      <div
                        className="tp-faq-answer"
                        style={{
                          maxHeight: openId === item.id ? '800px' : '0',
                          overflow: 'hidden',
                          transition: 'max-height 0.3s ease',
                        }}
                      >
                        <p className="p-4 pt-0 mb-0" style={{ fontSize: '15px', lineHeight: '1.8', color: '#555' }}>
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FaqArea;
