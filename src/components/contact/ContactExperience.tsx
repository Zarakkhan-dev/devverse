'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react';
import SiteHeader from '@/components/home/SiteHeader';
import SiteFooter from '@/components/home/SiteFooter';
import ImmersiveVisual from '@/components/ImmersiveVisual';
import { useToast } from '@/components/Toast';
import ContactTrust from './ContactTrust';
import ContactVision from './ContactVision';
import { productCatalog } from '@/lib/products';
import type { SiteInfoData } from '@/lib/siteInfo';

type Props = {
  siteInfo: SiteInfoData;
};

function resolveTopic(value: string | null) {
  if (!value) return null;
  const cleaned = value.trim().slice(0, 60);
  if (!cleaned) return null;
  const match = productCatalog.find(
    (product) => product.name.toLowerCase() === cleaned.toLowerCase() || product.slug === cleaned.toLowerCase(),
  );
  return match ? match.name : cleaned;
}

export default function ContactExperience({ siteInfo }: Props) {
  const searchParams = useSearchParams();
  const initialTopic = resolveTopic(searchParams.get('product'));
  const [topic, setTopic] = useState<string | null>(initialTopic);
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: initialTopic ? `Hi Devverse team, I’d like to know more about ${initialTopic}.` : '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const primaryHours = siteInfo.workingHours[0];

  const clearTopic = () => {
    setTopic(null);
    setForm((prev) => ({
      ...prev,
      message: prev.message === `Hi Devverse team, I’d like to know more about ${topic}.` ? '' : prev.message,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = { name: form.name.trim(), email: form.email.trim(), message: form.message.trim() };

    if (!payload.name || !payload.email || !payload.message) {
      showToast('warning', 'Please fill in all fields before sending.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error('Request failed');
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
      setTopic(null);
      showToast('success', 'Message sent successfully! We will contact you shortly.');
    } catch {
      showToast('error', 'Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="dvx">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="dvx-pg-hero dvx-ct-hero" aria-labelledby="dvx-contact-title">
          <div className="dvx-pg-hero__decor" aria-hidden="true">
            <span className="dvx-ring dvx-ring--lime dvx-pg-hero__ring-a" />
            <span className="dvx-ring dvx-ring--chrome dvx-pg-hero__ring-b" />
          </div>

          <div className="dvx-wrap dvx-pg-hero__inner">
            <div>
              <p className="dvx-eyebrow dvx-rise">We would love to hear from you</p>
              <h1 id="dvx-contact-title" className="dvx-pg-hero__title dvx-rise" style={{ animationDelay: '120ms' }}>
                Get in
                <em>touch.</em>
              </h1>
              <p className="dvx-pg-hero__lead dvx-rise" style={{ animationDelay: '220ms' }}>
                Have a project in mind? Send us a message and we will respond as soon as possible.
              </p>

              <div className="dvx-pg-hero__actions dvx-rise" style={{ animationDelay: '300ms' }}>
                <a href="#contact-form" className="dvx-btn dvx-btn--dark">
                  Send us a message <ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
                </a>
                <Link href="/products" className="dvx-textlink">
                  Explore our products <ArrowRight size={16} strokeWidth={1.9} aria-hidden="true" />
                </Link>
              </div>

              <div className="dvx-pg-hero__meta dvx-rise" style={{ animationDelay: '360ms' }}>
                <span>
                  <b>24hr</b> response time
                </span>
                <span>
                  <b>{siteInfo.address}</b> — working worldwide
                </span>
              </div>
            </div>

            <div className="dvx-ct-hero__stage dvx-rise" style={{ animationDelay: '240ms' }}>
              <ImmersiveVisual label="DEVVERSE / GET IN TOUCH" />

              {primaryHours && !primaryHours.closed && (
                <div className="dvx-ct-chip dvx-ct-chip--a">
                  <Clock size={20} strokeWidth={1.7} aria-hidden="true" />
                  <span>
                    <b>{primaryHours.day}</b>
                    <small>{primaryHours.hours}</small>
                  </span>
                </div>
              )}

              <div className="dvx-ct-chip dvx-ct-chip--b">
                <MapPin size={20} strokeWidth={1.7} aria-hidden="true" />
                <span>
                  <b>{siteInfo.address}</b>
                  <small>Remote — global support</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact info + form */}
        <section className="dvx-ct-main" aria-label="Contact details and message form">
          <div className="dvx-wrap dvx-ct-grid">
            <div className="dvx-ct-info">
              <p className="dvx-eyebrow">Contact details</p>
              <h2 className="dvx-h2">Let’s start a conversation.</h2>
              <p className="dvx-ct-info__text">
                Reach us directly, or send a message using the form. We usually respond within 24 hours.
              </p>

              <div className="dvx-ct-details">
                <div className="dvx-ct-detail">
                  <span className="dvx-ct-detail__icon" aria-hidden="true">
                    <MapPin size={17} strokeWidth={1.8} />
                  </span>
                  <div className="dvx-ct-detail__body">
                    <span className="dvx-ct-detail__label">Address</span>
                    <span className="dvx-ct-detail__value">{siteInfo.address}</span>
                  </div>
                </div>

                <div className="dvx-ct-detail">
                  <span className="dvx-ct-detail__icon" aria-hidden="true">
                    <Mail size={17} strokeWidth={1.8} />
                  </span>
                  <div className="dvx-ct-detail__body">
                    <span className="dvx-ct-detail__label">Email</span>
                    {siteInfo.emails.map((email) => (
                      <a key={email} href={`mailto:${email}`} className="dvx-ct-detail__value">
                        {email}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="dvx-ct-detail">
                  <span className="dvx-ct-detail__icon" aria-hidden="true">
                    <Phone size={17} strokeWidth={1.8} />
                  </span>
                  <div className="dvx-ct-detail__body">
                    <span className="dvx-ct-detail__label">Phone</span>
                    {siteInfo.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                        className="dvx-ct-detail__value"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="dvx-ct-detail">
                  <span className="dvx-ct-detail__icon" aria-hidden="true">
                    <Clock size={17} strokeWidth={1.8} />
                  </span>
                  <div className="dvx-ct-detail__body">
                    <span className="dvx-ct-detail__label">Working hours</span>
                    <div className="dvx-ct-hours">
                      {siteInfo.workingHours.map((entry) => {
                        const isClosed = Boolean(entry.closed) || !entry.hours;
                        return (
                          <div key={entry.day} className={`dvx-ct-hours__row${isClosed ? ' is-closed' : ''}`}>
                            <span>{entry.day}</span>
                            <b>{isClosed ? 'Closed' : entry.hours}</b>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="dvx-ct-panel" id="contact-form">
              {submitted ? (
                <div className="dvx-ct-success" role="status">
                  <span className="dvx-ct-success__icon" aria-hidden="true">
                    <CheckCircle size={32} strokeWidth={1.8} />
                  </span>
                  <h3>Message sent!</h3>
                  <p>Thank you for reaching out. We will get back to you within 24 hours.</p>
                  <button type="button" className="dvx-btn dvx-btn--ghost" onClick={() => setSubmitted(false)}>
                    Send another message <Send size={15} strokeWidth={1.9} aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <>
                  <div className="dvx-ct-panel__head">
                    <div>
                      <h3 className="dvx-ct-panel__title">Send us a message</h3>
                      <p className="dvx-ct-panel__sub">Fill out the form below and we’ll get back to you.</p>
                    </div>
                    <span className="dvx-ct-panel__icon" aria-hidden="true">
                      <MessageCircle size={21} strokeWidth={1.7} />
                    </span>
                  </div>

                  <form className="dvx-ct-form" onSubmit={handleSubmit}>
                    {topic && (
                      <span className="dvx-ct-topic">
                        Regarding: {topic}
                        <button type="button" onClick={clearTopic} aria-label={`Remove ${topic} from your message`}>
                          <X size={12} strokeWidth={2.4} aria-hidden="true" />
                        </button>
                      </span>
                    )}

                    <div className="dvx-ct-form__row">
                      <div className="dvx-ct-field">
                        <label htmlFor="ct-name">Your Name</label>
                        <input
                          id="ct-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="John Doe"
                          value={form.name}
                          onChange={(event) => setForm({ ...form, name: event.target.value })}
                        />
                      </div>
                      <div className="dvx-ct-field">
                        <label htmlFor="ct-email">Email Address</label>
                        <input
                          id="ct-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="john@example.com"
                          value={form.email}
                          onChange={(event) => setForm({ ...form, email: event.target.value })}
                        />
                      </div>
                    </div>

                    <div className="dvx-ct-field">
                      <label htmlFor="ct-message">Message</label>
                      <textarea
                        id="ct-message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell us about your project, idea, or question..."
                        value={form.message}
                        onChange={(event) => setForm({ ...form, message: event.target.value })}
                      />
                    </div>

                    <div className="dvx-ct-form__foot">
                      <p className="dvx-ct-form__note">
                        We reply within 24 hours on business days. Your details stay private.
                      </p>
                      <button type="submit" className="dvx-btn dvx-btn--lime dvx-ct-submit" disabled={submitting}>
                        {submitting ? (
                          <>
                            <Loader2 size={17} className="animate-spin" aria-hidden="true" /> Sending...
                          </>
                        ) : (
                          <>
                            Send Message <Send size={16} strokeWidth={1.9} aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>

        <ContactTrust />
        <ContactVision />
      </main>

      <SiteFooter />
    </div>
  );
}
