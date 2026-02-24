'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { menuData } from '@/data/menuData';
import Button from '@/components/shortCode/ui/Button';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<{ text: string; success: boolean } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (value: string): boolean => {
    const trimmed = value.trim();
    if (!trimmed) return false;
    return EMAIL_REGEX.test(trimmed);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Please enter your email.');
      return;
    }
    if (!validateEmail(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_NEWSLETTER_TEMPLATE_ID || process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setMessage({
        text: 'Newsletter signup is not configured. Please add EmailJS environment variables.',
        success: false,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await emailjs.send(serviceId, templateId, { email: trimmedEmail, type: 'newsletter' }, publicKey);
      setMessage({ text: 'Thanks! You\'re subscribed to our newsletter.', success: true });
      setEmail('');
    } catch (err) {
      console.error('EmailJS newsletter error:', err);
      setMessage({
        text: err instanceof Error ? err.message : 'Subscription failed. Please try again later.',
        success: false,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter menu items for footer (exclude Pages dropdown)
  const footerMenuItems = menuData.filter(item => item.type !== 'submenu' && item.type !== 'mega');

  return (
    <footer className="bg-title pt-15 md:pt-25 overflow-hidden w-full" data-sttr-wrapper>
      <div className="container">
        <div className="lg:flex flex-row justify-between lg:gap-10">
          <div className="max-w-152" data-sttr-card>
            <h2 className="text-white font-bold leading-[1.2]">
              Stay Ahead of the Curve in Health Tech
            </h2>
            <div className="flex gap-6 pt-10 lg:pt-15">
              <div>
                <Link href="javascript:void(0)">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M23.6665 3.94727H27.7576L18.8221 14.1573L29.3332 28.0528H21.1054L14.6565 19.6273L7.28539 28.0528H3.18761L12.7432 17.1295L2.6665 3.94727H11.1032L16.9265 11.6484L23.6665 3.94727ZM22.2298 25.6073H24.4954L9.86873 6.26504H7.43539L22.2298 25.6073Z" fill="white"/>
                  </svg>
                </Link>
              </div>
              <div>
                <Link href="javascript:void(0)">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_2516_732)">
                      <path d="M32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 23.9859 5.85094 30.6053 13.5 31.8056V20.625H9.4375V16H13.5V12.475C13.5 8.465 15.8888 6.25 19.5434 6.25C21.2934 6.25 23.125 6.5625 23.125 6.5625V10.5H21.1075C19.12 10.5 18.5 11.7334 18.5 13V16H22.9375L22.2281 20.625H18.5V31.8056C26.1491 30.6053 32 23.9859 32 16Z" fill="white"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_2516_732">
                        <rect width="32" height="32" rx="16" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                </Link>
              </div>
              <div>
                <Link href="javascript:void(0)">
                  <svg width="31" height="32" viewBox="0 0 31 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M26.1314 27.2676H21.5859V19.84C21.5859 18.0711 21.557 15.792 19.2229 15.792C16.8547 15.792 16.4953 17.7227 16.4953 19.7156V27.2676H11.9498V11.9964H16.3096V14.0836H16.3726C16.9791 12.8836 18.463 11.6178 20.6761 11.6178C25.2813 11.6178 26.1331 14.7787 26.1331 18.8924V27.2676H26.1314ZM6.82333 9.91111C6.47699 9.91146 6.13398 9.84063 5.81388 9.70265C5.49377 9.56467 5.20285 9.36226 4.95771 9.10696C4.71257 8.85166 4.51803 8.54847 4.38518 8.21472C4.25233 7.88097 4.18378 7.52318 4.18344 7.16178C4.18311 6.80038 4.25099 6.44245 4.38322 6.10843C4.51545 5.77441 4.70943 5.47083 4.95409 5.21504C5.19876 4.95924 5.48931 4.75624 5.80915 4.61762C6.129 4.47899 6.47188 4.40746 6.81822 4.40711C7.51769 4.4064 8.18877 4.69567 8.68385 5.21127C9.17892 5.72687 9.45743 6.42657 9.45811 7.15644C9.45879 7.88632 9.18158 8.58658 8.68746 9.10318C8.19335 9.61978 7.5228 9.9104 6.82333 9.91111ZM4.54548 27.2676H9.09778V11.9964H4.54378L4.54548 27.2676ZM28.3973 0H2.26252C1.0137 0 0 1.03289 0 2.30756V29.6907C0 30.9653 1.0137 32 2.26252 32H28.3973C29.6479 32 30.6667 30.9653 30.6667 29.6907V2.30756C30.6667 1.03289 29.6479 0 28.3973 0Z" fill="white"/>
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:max-w-106 pt-7 lg:pt-0" data-sttr-card>
            <p className="text-white text-lg">
              Join the Clinvero mailing list to receive our latest insights, case studies, and product updates.
            </p>
            <form
              className="flex flex-wrap md:flex-nowrap pt-6 gap-3 items-center justify-center sm:justify-normal"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="w-full md:max-w-[280px]">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={`email w-full border px-6 py-3 rounded-full text-white placeholder-text-secondary outline-none transition-colors ${
                    error ? 'border-red-400' : 'border-white'
                  }`}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError(null);
                    setMessage(null);
                  }}
                  disabled={isSubmitting}
                  aria-invalid={!!error}
                  aria-describedby={error || message ? 'footer-email-error' : undefined}
                />
                {(error || message) && (
                  <p
                    id="footer-email-error"
                    className={`mt-2 text-sm ${message?.success ? 'text-green-300' : 'text-red-300'}`}
                  >
                    {error || message?.text}
                  </p>
                )}
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="px-6 font-semibold text-base whitespace-nowrap disabled:opacity-70"
              >
                {isSubmitting ? 'Subscribing…' : 'Subscribe Now'}
              </Button>
            </form>
          </div>
        </div>

        <div className="border-b border-white/20 pt-8"></div>

        <div className="flex justify-center sm:justify-between pt-8 pb-12 flex-wrap gap-5" data-sttr-card>
          <div>
            <ul className="flex items-center flex-wrap gap-3 xl:gap-1">
              {footerMenuItems.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.link}
                    className="text-text-secondary font-secondary text-base hover:text-white font-normal px-5 py-3 rounded-3xl transition duration-400"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-white">© 2026 Clinvero LLC. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
