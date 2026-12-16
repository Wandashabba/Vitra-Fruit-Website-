import React from 'react';

const paymentLogos = [
  { src: '/images/payments/visa.svg', alt: 'Visa', height: 22 },
  { src: '/images/payments/mastercard.svg', alt: 'Mastercard', height: 34 },
  { src: '/images/payments/maestro.svg', alt: 'Maestro', height: 34 },
  { src: '/images/payments/samsung-pay.svg', alt: 'Samsung Pay', height: 28 },
  { src: '/images/payments/snapscan.svg', alt: 'SnapScan', height: 24 },
  { src: '/images/payments/zapper.svg', alt: 'Zapper', height: 34 },
  { src: '/images/payments/payfast.svg', alt: 'PayFast', height: 30 }
];

function PaymentRow() {
  return (
    <section className="pay-row" aria-label="Delivery and secure checkout">
      <div className="pay-row-inner">
        <p className="pay-row-label">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          Delivered across South Africa · Secure checkout
        </p>
        <ul className="pay-row-logos" aria-label="Accepted payment methods">
          {paymentLogos.map((logo) => (
            <li key={logo.alt}>
              <img
                src={logo.src}
                alt={logo.alt}
                style={{ height: logo.height }}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default PaymentRow;
