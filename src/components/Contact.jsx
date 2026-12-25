import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { company } from '../data/content';
import Reveal from './Reveal';
import Icon from './Icon';
import PhoneSwap from './PhoneSwap';
import './Contact.css';

const budgets = ['< $10k', '$10k – $50k', '$50k – $100k', '$100k+'];

export default function Contact() {
  const [budget, setBudget] = useState(budgets[1]);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceID || !templateID || !publicKey) {
      setError('Our inquiry service is temporarily unavailable. Please email us directly.');
      setLoading(false);
      return;
    }

    const companyName = String(formData.get('company') || '').trim();
    const templateParams = {
      from_name: String(formData.get('name') || '').trim(),
      from_email: String(formData.get('email') || '').trim(),
      phone: String(formData.get('phone') || '').trim() || 'Not provided',
      services: `Case Study Inquiry | Budget: ${budget}${companyName ? ` | Company: ${companyName}` : ''}`,
      message: String(formData.get('message') || '').trim() || 'No project details provided',
      to_email: company.email,
    };

    try {
      await emailjs.send(serviceID, templateID, templateParams, publicKey);
      setSent(true);
      form.reset();
      setBudget(budgets[1]);
    } catch {
      setError('Unable to send your request. Please try again or email us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section section--soft contact" id="contact">
      <div className="container contact__layout">
        <Reveal className="contact__info" variant="left">
          <span className="eyebrow">Contact</span>
          <h2>Let's build something <span className="grad-text">great</span> together</h2>
          <p>Tell us about your project and we'll get back to you within one business day.</p>
          <ul>
            <li><span><Icon name="phone" size={18} /></span><a href={company.phoneHref}><PhoneSwap /></a></li>
            <li><span><Icon name="mail" size={18} /></span><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><span><Icon name="pin" size={18} /></span>{company.address}</li>
          </ul>
        </Reveal>

        <Reveal className="contact__card" variant="right">
          {sent ? (
            <div className="contact__done">
              <span><Icon name="check" size={34} stroke={3} /></span>
              <h3>Thanks, we got your message!</h3>
              <p>Someone from the NYABIX team will reply shortly.</p>
              <button className="btn btn--outline" onClick={() => setSent(false)}>Send another</button>
            </div>
          ) : (
            <form onSubmit={onSubmit}>
              <div className="field-row">
                <label className="field"><input required placeholder=" " name="name" /><span>Full name</span></label>
                <label className="field"><input required type="email" placeholder=" " name="email" /><span>Work email</span></label>
              </div>
              <div className="field-row">
                <label className="field"><input placeholder=" " name="company" /><span>Company</span></label>
                <label className="field"><input placeholder=" " name="phone" type="tel" /><span>Phone</span></label>
              </div>
              <div className="budget">
                <p>Project budget</p>
                <div>
                  {budgets.map((b) => (
                    <button type="button" key={b} className={b === budget ? 'is-active' : ''} onClick={() => setBudget(b)}>{b}</button>
                  ))}
                </div>
              </div>
              <label className="field"><textarea required placeholder=" " rows={4} name="message" /><span>Tell us about your project</span></label>
              {error && <p role="alert" style={{ color: '#b91c1c', fontSize: 14, marginBottom: 12 }}>{error}</p>}
              <button className="btn btn--primary contact__submit" type="submit" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'} {!loading && <Icon name="arrow" size={18} />}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
