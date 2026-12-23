import { Clock, MapPin, ShieldCheck, Star } from 'lucide-react';

const points = [
  { icon: ShieldCheck, title: 'End-to-End Encryption', caption: 'Your message stays private' },
  { icon: Clock, title: '24hr Response Time', caption: 'We reply within one business day' },
  { icon: Star, title: '98% Client Satisfaction', caption: 'Clients who value the work' },
  { icon: MapPin, title: 'Global Support', caption: 'Remote, working worldwide' },
];

export default function ContactTrust() {
  return (
    <section className="dvx-ct-trust" aria-label="Why reach out to Devverse">
      <div className="dvx-wrap">
        <ul className="dvx-ct-trust__grid">
          {points.map(({ icon: Icon, title, caption }) => (
            <li key={title} className="dvx-ct-trust__item">
              <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
              <div>
                <b>{title}</b>
                <span>{caption}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
