import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Award,
  ArrowUpRight,
  X,
  Calendar,
  ShieldCheck,
  Sparkles,
  FileText,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certificates } from "../data/certificates";

const categories = [
  "All",
  "Professional & IT",
  "AI & Hackathon",
  "Data Science",
  "Innovation & Pitching",
  "Engineering",
];

export default function Certifications({ onOpenPdf, onOpenImage }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCert, setSelectedCert] = useState(null);
  const reducedMotion = useReducedMotion();

  const filteredCertificates = certificates.filter(
    (c) => activeCategory === "All" || c.category === activeCategory
  );

  const handleViewCert = (cert) => {
    if (cert.pdf && onOpenPdf) {
      onOpenPdf({
        pdfUrl: cert.pdf,
        title: cert.title,
        downloadUrl: cert.pdf,
      });
    } else if (cert.image && onOpenImage) {
      onOpenImage({
        images: [cert.image],
        title: cert.title,
      });
    } else {
      setSelectedCert(cert);
    }
  };

  return (
    <section
      id="certifications"
      className="relative py-18 sm:py-22 lg:py-24 border-b border-border-soft/70 bg-bg-soft/30"
      aria-labelledby="certifications-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header Row + Live Count */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div id="certifications-heading">
            <SectionHeading
              number="07"
              label="CERTIFICATIONS"
              title="Verified"
              accent="Credentials"
              subtitle="Compact overview of courses, hackathons, and technical achievements."
            />
          </div>

          <span className="self-start md:self-end font-mono text-xs text-ink-muted px-3 py-1.5 rounded-full bg-surface border border-border-soft">
            <strong className="text-orange font-semibold">{filteredCertificates.length}</strong>{" "}
            {filteredCertificates.length === 1 ? "certificate" : "certificates"}
          </span>
        </div>

        {/* Clean Animated Filter Pills */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2 pb-6 border-b border-border-soft/80"
          role="tablist"
          aria-label="Filter certificates"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                data-cursor-hover
                className={`relative px-3.5 py-1.5 rounded-full font-mono text-[11px] tracking-wide transition-colors ${
                  isActive
                    ? "text-bg font-semibold"
                    : "bg-surface border border-border-soft text-ink-muted hover:text-ink hover:border-orange/40"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="cert-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-orange"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Compact Horizontal Credential Ticket Grid (2-col tight matrix) */}
        <motion.ul
          layout
          className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredCertificates.map((cert, i) => {
              const displayNum = String(i + 1).padStart(2, "0");

              return (
                <motion.li
                  layout
                  key={cert.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { duration: 0.3, delay: Math.min(i * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }
                  }
                >
                  <button
                    type="button"
                    onClick={() => handleViewCert(cert)}
                    data-cursor-hover
                    aria-label={`View certificate: ${cert.title}`}
                    className="group relative w-full h-full flex items-stretch gap-0 rounded-2xl border border-border bg-surface text-left overflow-hidden transition-all duration-250 hover:border-orange/55 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(59,130,246,0.12)] focus-visible:outline-2 focus-visible:outline-orange focus-visible:outline-offset-3"
                  >
                    {/* Left Mini Certificate Preview */}
                    <div className="relative w-26 sm:w-32 shrink-0 p-2.5 flex items-center justify-center bg-surface-2/60 border-r border-dashed border-border">
                      {/* Subtle ticket notch dots */}
                      <span
                        aria-hidden="true"
                        className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-bg border border-border"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1.5 -right-1.5 w-3 h-3 rounded-full bg-bg border border-border"
                      />

                      <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden border border-border-soft bg-bg shadow-xs">
                        {cert.image ? (
                          <img
                            src={cert.image}
                            alt={cert.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-350 group-hover:scale-108"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-orange">
                            <Award size={20} />
                          </div>
                        )}
                      </div>

                      {cert.pdf && (
                        <span className="absolute bottom-2 left-2.5 px-1.5 py-0.5 rounded bg-orange text-bg font-mono text-[8px] font-bold uppercase tracking-wider shadow-xs">
                          PDF
                        </span>
                      )}
                    </div>

                    {/* Right Compact Credential Details */}
                    <div className="flex-1 min-w-0 p-3.5 sm:p-4 flex flex-col justify-between gap-2">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-2 font-mono text-[10px] text-ink-muted min-w-0">
                            <span className="text-orange font-semibold shrink-0">{displayNum}</span>
                            <span className="h-2.5 w-px bg-border shrink-0" aria-hidden="true" />
                            <span className="inline-flex items-center gap-1 truncate">
                              <Calendar size={10} className="shrink-0" aria-hidden="true" />
                              {cert.date}
                            </span>
                          </div>

                          <span
                            aria-hidden="true"
                            className="flex items-center justify-center w-6 h-6 rounded-full border border-border-soft text-ink-muted transition-all duration-250 group-hover:bg-orange group-hover:border-orange group-hover:text-bg shrink-0"
                          >
                            <ArrowUpRight size={12} />
                          </span>
                        </div>

                        <h3 className="font-display font-semibold text-sm sm:text-[15px] text-ink group-hover:text-orange transition-colors leading-snug line-clamp-2">
                          {cert.title}
                        </h3>

                        <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-mono text-ink-soft truncate max-w-full">
                          <ShieldCheck size={12} className="text-orange shrink-0" aria-hidden="true" />
                          <span className="truncate">{cert.issuer}</span>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-border-soft/70">
                        {cert.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-md bg-surface-2 border border-border-soft/70 font-mono text-[9.5px] text-ink-muted"
                          >
                            {skill}
                          </span>
                        ))}
                        {cert.skills.length > 3 && (
                          <span className="font-mono text-[9.5px] text-ink-muted px-0.5">
                            +{cert.skills.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>

      {/* Fallback Modal for Certificate Details */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[300] bg-black/85 backdrop-blur-md p-4 sm:p-6 md:p-10 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-surface border border-border rounded-2xl overflow-hidden shadow-2xl my-auto flex flex-col max-h-[90vh]"
            >
              <div className="p-4 sm:p-5 border-b border-border-soft flex items-center justify-between gap-4 bg-surface-2/50">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-orange mb-1">
                    <Sparkles size={13} />
                    {selectedCert.issuer}
                  </div>
                  <h3 className="font-display font-bold text-lg text-ink">
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  data-cursor-hover
                  className="p-2 rounded-full border border-border-soft text-ink-muted hover:text-ink hover:border-orange/50 transition-colors"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="relative overflow-auto p-4 sm:p-6 flex items-center justify-center bg-black/40 min-h-[260px]">
                {selectedCert.image ? (
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="max-h-[58vh] w-auto max-w-full object-contain rounded-lg shadow-lg border border-border-soft"
                  />
                ) : (
                  <p className="text-ink-muted font-mono text-sm">Certificate file available</p>
                )}
              </div>

              <div className="p-4 sm:p-5 border-t border-border-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-surface-2/30">
                <div>
                  <p className="text-sm text-ink-soft mb-1">{selectedCert.description}</p>
                  {selectedCert.certId && (
                    <p className="text-xs font-mono text-ink-muted">
                      Certificate ID: <span className="text-orange">{selectedCert.certId}</span>
                    </p>
                  )}
                </div>

                {selectedCert.pdf && (
                  <button
                    type="button"
                    onClick={() => {
                      const certPdf = selectedCert.pdf;
                      const certTitle = selectedCert.title;
                      setSelectedCert(null);
                      if (onOpenPdf) {
                        onOpenPdf({ pdfUrl: certPdf, title: certTitle, downloadUrl: certPdf });
                      }
                    }}
                    data-cursor-hover
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-orange text-bg font-medium px-5 py-2 rounded-full hover:brightness-110 transition-all text-xs shrink-0"
                  >
                    <FileText size={14} />
                    <span>View PDF</span>
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
