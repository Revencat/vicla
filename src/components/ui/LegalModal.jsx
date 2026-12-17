import Modal from './Modal.jsx'
import { legalDocuments } from '../../config/legal.js'

/** Ventana emergente con los textos legales configurables. */
export default function LegalModal({ doc, onClose }) {
  const content = doc ? legalDocuments[doc] : null

  return (
    <Modal open={Boolean(content)} onClose={onClose} labelledBy="legal-modal-title" size="max-w-3xl">
      {content && (
        <article>
          <p className="eyebrow pr-14 text-graphite/55">
            <span className="eyebrow-dot" aria-hidden="true" />
            Información legal
          </p>
          <h2 id="legal-modal-title" className="mt-4 pr-10 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
            {content.title}
          </h2>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-graphite/45">{content.updated}</p>
          <p className="mt-6 rounded-2xl border border-amber-500/20 bg-amber-50 px-4 py-3 text-[14px] leading-relaxed text-amber-900/80">
            {content.intro}
          </p>

          <div className="mt-8 space-y-7">
            {content.sections.map((section) => (
              <section key={section.heading}>
                <h3 className="text-[17px] font-bold tracking-[-0.02em] text-ink">{section.heading}</h3>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mt-2 text-[15px] leading-relaxed text-graphite/75">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      )}
    </Modal>
  )
}
