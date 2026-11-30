import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Award, BadgeCheck, X } from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import tesdaNc2 from '../assets/certificates/tesda/nc ii_merged_page-0001.jpg';
import azureAi from '../assets/certificates/tesda/ai-Microsoft.jpg';
import aiFundamentals from '../assets/certificates/tesda/ai-tesda.jpg';
import marketingSeminar from '../assets/certificates/bcp/job-bcp.jpg';
import './certificate.css';

const CERTIFICATES = [
  {
    title: 'National Certificate II',
    subject: 'Computer Systems Servicing',
    issuer: 'TESDA',
    date: 'Issued Dec 2025',
    image: tesdaNc2,
    featured: true,
  },
  {
    title: 'Azure AI Fundamentals',
    subject: 'Microsoft Artificial Intelligence Course',
    issuer: 'TESDA Online Program',
    date: 'Nov 2026',
    image: azureAi,
  },
  {
    title: 'AI Fundamentals',
    subject: 'Fundamentals of Artificial Intelligence',
    issuer: 'TESDA Online Program',
    date: 'Oct 2026',
    image: aiFundamentals,
  },
  {
    title: 'Marketing ME Live',
    subject: 'Career Seminar',
    issuer: 'Bestlink College of the Philippines',
    date: 'Oct 2026',
    image: marketingSeminar,
  },
];

const ease = [0.16, 1, 0.3, 1];

function CertificateCard({ certificate, index, onSelect }) {
  return (
    <motion.article
      className={`certificate-card${certificate.featured ? ' certificate-card--featured' : ''}`}
      variants={{
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, delay: index * 0.07, ease } },
      }}
    >
      <button
        className="certificate-card__image-button"
        type="button"
        onClick={() => onSelect(certificate)}
        aria-label={`View ${certificate.title} certificate`}
      >
        <img src={certificate.image} alt={`${certificate.title} certificate`} />
        <span className="certificate-card__view">
          View certificate <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </button>

      <div className="certificate-card__details">
        <div className="certificate-card__topline">
          <span className="certificate-card__issuer">
            <BadgeCheck size={15} strokeWidth={2.5} aria-hidden="true" />
            {certificate.issuer}
          </span>
          <span className="certificate-card__date">{certificate.date}</span>
        </div>
        <h3>{certificate.title}</h3>
        <p>{certificate.subject}</p>
      </div>
    </motion.article>
  );
}

function CertificateDialog({ certificate, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      className="certificate-dialog"
      role="dialog"
      aria-modal="true"
      aria-label={`${certificate.title} certificate preview`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="certificate-dialog__content"
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ duration: 0.25, ease }}
        onClick={(event) => event.stopPropagation()}
      >
        <img src={certificate.image} alt={`${certificate.title} certificate`} />
        <button className="certificate-dialog__close" type="button" onClick={onClose} aria-label="Close preview">
          <X size={20} aria-hidden="true" />
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function CertificateSection() {
  const ref = useRef(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="certificates" aria-labelledby="certificates-heading">
      <motion.div
        ref={ref}
        className="certificates__inner"
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div
          className="certificates__intro"
          variants={{
            hidden: { opacity: 0, y: 24 },
            show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
          }}
        >
          <div>
            <span className="certificates__eyebrow">LEARNING &amp; CREDENTIALS</span>
            <h2 id="certificates-heading">CERTI<span>FICATES.</span></h2>
          </div>
          <p>A growing collection of nationally recognized certifications, professional training, and career development milestones.</p>
        </motion.div>

        <div className="certificates__grid">
          {CERTIFICATES.map((certificate, index) => (
            <CertificateCard
              key={certificate.title}
              certificate={certificate}
              index={index}
              onSelect={setSelectedCertificate}
            />
          ))}
        </div>

        <motion.p
          className="certificates__note"
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 0.35 } } }}
        >
          <Award size={15} aria-hidden="true" /> Select a credential to view the original certificate.
        </motion.p>
      </motion.div>

      <AnimatePresence>
        {selectedCertificate && (
          <CertificateDialog certificate={selectedCertificate} onClose={() => setSelectedCertificate(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
