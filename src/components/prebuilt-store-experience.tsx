import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ChevronDown, LockKeyhole, MousePointerClick, Smartphone } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  formatPrebuiltPrice,
  prebuiltCheckout,
  prebuiltFaqs,
  prebuiltFinalCta,
  prebuiltHero,
  prebuiltIncluded,
  prebuiltNiches,
  prebuiltPackages,
  prebuiltReasons,
  prebuiltSections,
  prebuiltSteps,
  prebuiltStoreImages,
} from "@/components/prebuilt-store-data";

function StoreGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = prebuiltStoreImages[activeIndex] ?? prebuiltStoreImages[0];
  const showPrevious = () => setActiveIndex((current) => (current - 1 + prebuiltStoreImages.length) % prebuiltStoreImages.length);
  const showNext = () => setActiveIndex((current) => (current + 1) % prebuiltStoreImages.length);

  return (
    <div className="prebuilt-gallery" aria-label="Pre-built Shopify store image gallery">
      <div className="prebuilt-gallery-main">
        <img
          key={activeImage.id}
          className="prebuilt-gallery-image"
          src={activeImage.src}
          alt={activeImage.alt}
          width={activeImage.width}
          height={activeImage.height}
          fetchPriority="high"
        />
        <span className="prebuilt-gallery-count" aria-live="polite">{String(activeIndex + 1).padStart(2, "0")} / {String(prebuiltStoreImages.length).padStart(2, "0")}</span>
        {prebuiltStoreImages.length > 1 && (
          <div className="prebuilt-gallery-controls">
            <Button type="button" variant="outline" size="icon" onClick={showPrevious} aria-label="Previous store image"><ArrowLeft aria-hidden="true" /></Button>
            <Button type="button" variant="outline" size="icon" onClick={showNext} aria-label="Next store image"><ArrowRight aria-hidden="true" /></Button>
          </div>
        )}
      </div>
      <div className="prebuilt-thumbnails" aria-label="Choose a store preview">
        {prebuiltStoreImages.map((image, index) => (
          <button
            type="button"
            className="prebuilt-thumbnail"
            key={image.id}
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${image.label}`}
            aria-current={index === activeIndex ? "true" : undefined}
          >
            <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" />
            <span>{image.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function PrebuiltStoreExperience() {
  const [selectedPackageId, setSelectedPackageId] = useState(prebuiltPackages[0].id);
  const [selectedNiche, setSelectedNiche] = useState<string>(prebuiltNiches[0]);
  const selectedPackage = prebuiltPackages.find((item) => item.id === selectedPackageId) ?? prebuiltPackages[0];
  const checkoutUrl = prebuiltCheckout.url;

  return (
    <>
      <section className="prebuilt-product" id="prebuilt-product" aria-labelledby="prebuilt-heading">
        <div className="prebuilt-product-layout">
          <StoreGallery />
          <div className="prebuilt-product-info">
            <p className="prebuilt-eyebrow">{prebuiltHero.eyebrow}</p>
            <h1 id="prebuilt-heading">{prebuiltHero.title}</h1>
            <p className="prebuilt-product-copy">{prebuiltHero.description}</p>
            <ul className="prebuilt-hero-trust" aria-label="Store benefits">
              {prebuiltHero.trust.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}
            </ul>

            <div className="prebuilt-config-panel">
              <fieldset className="prebuilt-package-fieldset">
                <legend>{prebuiltSections.labels.chooseStore}</legend>
                <div className="prebuilt-package-grid">
                  {prebuiltPackages.map((item) => (
                    <label className="prebuilt-package-option" key={item.id}>
                      <input
                        type="radio"
                        name="store-package"
                        value={item.id}
                        checked={selectedPackage.id === item.id}
                        onChange={(event) => setSelectedPackageId(event.target.value)}
                      />
                      <span className="prebuilt-package-card">
                        <span className="prebuilt-package-topline">
                          <strong>{item.name}</strong>
                          <span className="prebuilt-radio-mark" aria-hidden="true"><Check /></span>
                        </span>
                        <span className="prebuilt-package-description">{item.description}</span>
                        <span className="prebuilt-package-price">
                          {item.previousPrice !== null && <del>{formatPrebuiltPrice(item.previousPrice)}</del>}
                          <strong>{formatPrebuiltPrice(item.price)}</strong><small>USD</small>
                        </span>
                        <span className="prebuilt-package-features">
                          {item.features.map((feature) => <span key={feature}><Check aria-hidden="true" />{feature}</span>)}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="prebuilt-niche-field">
                <label htmlFor="prebuilt-niche">{prebuiltSections.labels.chooseNiche}</label>
                <div className="prebuilt-select-wrap">
                  <select id="prebuilt-niche" value={selectedNiche} onChange={(event) => setSelectedNiche(event.target.value)}>
                    {prebuiltNiches.map((niche) => <option value={niche} key={niche}>{niche}</option>)}
                  </select>
                  <ChevronDown aria-hidden="true" />
                </div>
              </div>

              <p className="prebuilt-selection-summary" aria-live="polite">
                <span>{selectedPackage.name}</span>
                <span>{selectedNiche}</span>
                <strong>{formatPrebuiltPrice(selectedPackage.price)} USD</strong>
              </p>

              {checkoutUrl ? (
                <Button asChild variant="project" className="prebuilt-buy-button">
                  <a href={checkoutUrl} target="_blank" rel="noopener noreferrer">{prebuiltCheckout.label} <ArrowRight aria-hidden="true" /></a>
                </Button>
              ) : (
                <Button type="button" variant="project" className="prebuilt-buy-button" disabled aria-describedby="prebuilt-checkout-note">
                  {prebuiltCheckout.label} <ArrowRight aria-hidden="true" />
                </Button>
              )}
              <p className="prebuilt-checkout-note" id="prebuilt-checkout-note">{prebuiltCheckout.note}</p>
              <p className="prebuilt-buy-caption">{prebuiltSections.labels.buyCaption}</p>
              <ul className="prebuilt-security-row" aria-label="Purchase information">
                <li><LockKeyhole aria-hidden="true" />{prebuiltSections.labels.secureCheckout}</li>
                <li><Check aria-hidden="true" />{prebuiltSections.labels.shopifyCompatible}</li>
                <li><Smartphone aria-hidden="true" />{prebuiltSections.labels.mobileOptimized}</li>
                <li><MousePointerClick aria-hidden="true" />{prebuiltSections.labels.conversionFocused}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="prebuilt-included" aria-labelledby="prebuilt-included-heading">
        <div className="prebuilt-section-heading">
          <p className="prebuilt-eyebrow">{prebuiltSections.included.eyebrow}</p>
          <h2 id="prebuilt-included-heading">{prebuiltSections.included.title}</h2>
        </div>
        <ul className="prebuilt-included-grid">
          {prebuiltIncluded.map((feature, index) => (
            <li key={feature.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="prebuilt-how" aria-labelledby="prebuilt-how-heading">
        <div className="prebuilt-section-heading">
          <p className="prebuilt-eyebrow">{prebuiltSections.how.eyebrow}</p>
          <h2 id="prebuilt-how-heading">{prebuiltSections.how.title}</h2>
        </div>
        <ol className="prebuilt-timeline">
          {prebuiltSteps.map((step) => (
            <li key={step.number}>
              <span className="prebuilt-step-number">{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="prebuilt-why" aria-labelledby="prebuilt-why-heading">
        <div className="prebuilt-why-panel">
          <div className="prebuilt-why-copy">
            <p className="prebuilt-eyebrow">{prebuiltSections.why.eyebrow}</p>
            <h2 id="prebuilt-why-heading">{prebuiltSections.why.title}</h2>
            <p>{prebuiltSections.why.description}</p>
          </div>
          <ul className="prebuilt-reason-grid">
            {prebuiltReasons.map((reason) => (
              <li key={reason.number}><span>{reason.number}</span><h3>{reason.title}</h3><p>{reason.description}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="prebuilt-showcase" aria-labelledby="prebuilt-showcase-heading">
        <div className="prebuilt-section-heading">
          <p className="prebuilt-eyebrow">{prebuiltSections.showcase.eyebrow}</p>
          <h2 id="prebuilt-showcase-heading">{prebuiltSections.showcase.title}</h2>
          <p>{prebuiltSections.showcase.description}</p>
        </div>
        <div className="prebuilt-showcase-grid">
          {prebuiltStoreImages.map((image) => (
            <figure key={image.id} className={`prebuilt-showcase-item prebuilt-showcase-${image.id}`}>
              <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
              <figcaption>{image.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="prebuilt-faq" aria-labelledby="prebuilt-faq-heading">
        <div className="prebuilt-faq-intro">
          <p className="prebuilt-eyebrow">{prebuiltSections.faq.eyebrow}</p>
          <h2 id="prebuilt-faq-heading">{prebuiltSections.faq.title}</h2>
          <p>{prebuiltSections.faq.description}</p>
        </div>
        <Accordion type="single" collapsible defaultValue={prebuiltFaqs[0].id} className="prebuilt-faq-list">
          {prebuiltFaqs.map((faq, index) => (
            <AccordionItem value={faq.id} className="prebuilt-faq-item" key={faq.id}>
              <AccordionTrigger className="prebuilt-faq-question">
                <span><small>{String(index + 1).padStart(2, "0")}</small>{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="prebuilt-faq-answer">
                <p>{faq.answer}</p>
                {faq.link && <Link to={faq.link.href}>{faq.link.label}<ArrowRight aria-hidden="true" /></Link>}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="prebuilt-final" aria-labelledby="prebuilt-final-heading">
        <div className="prebuilt-final-panel">
          <p className="prebuilt-eyebrow">{prebuiltFinalCta.eyebrow}</p>
          <h2 id="prebuilt-final-heading">{prebuiltFinalCta.title}</h2>
          <p>{prebuiltFinalCta.description}</p>
          <div className="prebuilt-final-actions">
            <Button asChild variant="project"><a href="#prebuilt-product">{prebuiltFinalCta.primaryLabel}<ArrowRight aria-hidden="true" /></a></Button>
            <Button asChild variant="audit"><Link to="/contact">{prebuiltFinalCta.secondaryLabel}<ArrowRight aria-hidden="true" /></Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
