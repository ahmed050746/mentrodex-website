/* Auto-generated from shopify-course/index.html — edit via scripts/convert-home-body.mjs */
import { SiteBrand } from "@/components/SiteBrand";
import { DesktopHeroFallbackPhoto } from "@/components/home/DesktopHeroFallbackPhoto";
import { SITE_LOGO_HEADER, SITE_LOGO_HERO } from "@/lib/site-seo";
import { LayoutGatedClient } from "@/components/LayoutGatedClient";
import { LectureVideoSection } from "@/components/home/LectureVideoSection";
import { TestimonialVideoSection } from "@/components/home/TestimonialVideoSection";

export default function HomeLegacyMarkup() {
  return (
    <>
      
        
        
      
        
        <div className="layout layout--mobile" id="layout-mobile">
          <div className="m-shell">
            <div className="m-stage">
            <header className="m-header">
              <div className="m-header__inner">
                <a className="m-logo" href="/" aria-label="Mentrodex home">
                  <span className="m-logo__brand m-logo__brand--hero">
                    <SiteBrand
                      height={40}
                      src={SITE_LOGO_HERO}
                      lockup={false}
                    />
                  </span>
                  <span className="m-logo__brand m-logo__brand--scrolled">
                    <SiteBrand
                      height={40}
                      src={SITE_LOGO_HEADER}
                      lockup={false}
                    />
                  </span>
                </a>
                <div className="m-header__actions">
                  <a href="/portal" className="nav-login m-header__login">
                    <span className="nav-login__label">Login</span>
                  </a>
                  <a href="/pay" className="nav-enroll">
                    <span className="nav-enroll__label">Enroll Now</span>
                  </a>
                </div>
              </div>
            </header>
      
              <section className="m-hero" aria-labelledby="m-hero-title">
                <div className="m-hero__decor" aria-hidden="true">
                  <span className="m-hero__grid" aria-hidden="true"></span>
                  <img
                    className="m-hero__photo"
                    src="/img/hero-mentor.webp?v=20261119perfB"
                    alt="MD Ahmed Ali"
                    width={390}
                    height={260}
                    decoding="sync"
                    fetchPriority="high"
                    style={{ aspectRatio: "390 / 260" }}
                  />
                  <span className="m-hero__shade"></span>
                </div>
      
                <div className="m-hero__inner">
                  <div className="m-hero__content">
                    <h1 id="m-hero-title" className="m-hero__title">
                      <span className="m-hero__punch">
                        <span
                          className="m-hero__deal"
                          aria-label="Job ke saath apna online business shuru karo. Fee Rs 4,500. Three day refund policy. Includes recorded course and weekly live Q and A."
                        >
                          <span className="m-hero__deal-head">
                            <span className="m-hero__refund m-hero__refund--deal-top" aria-label="3 day refund policy">
                              3-Days Refund Policy
                            </span>
                            <span className="m-hero__deal-price" aria-label="Course fee Rs 4,500">
                              <span className="m-hero__deal-price-cur">Rs</span>
                              <span className="m-hero__deal-price-amt">4,500</span>
                            </span>
                          </span>
                          <span className="m-hero__deal-body">
                            <span className="m-hero__lead">
                              Job ke saath apna{" "}
                              <span className="m-hero__lead-accent">online business</span> shuru
                              karo.
                            </span>
                          </span>
                          <span className="m-hero__deal-foot">
                            <ul className="m-hero__offer-list">
                              <li>Recorded course</li>
                              <li>Weekly live Q&amp;A</li>
                            </ul>
                          </span>
                          <span className="m-hero__deal-cta">
                            <a className="m-hero__cta" href="/pay">
                              Enroll Now
                            </a>
                          </span>
                        </span>
                      </span>
                    </h1>
                  </div>
                </div>
                <span className="m-hero__scroll-fade" aria-hidden="true" />
                <a className="m-hero__scroll-cue" href="#m-main" aria-label="Scroll down for more">
                  <span className="m-hero__scroll-cue-track" aria-hidden="true">
                    <span className="m-hero__scroll-cue-thumb" />
                  </span>
                  <svg
                    className="m-hero__scroll-cue-chev"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </a>
              </section>
            </div>
      
            <main className="m-main" id="m-main">
              
              <LayoutGatedClient layout="mobile">
                <TestimonialVideoSection layout="mobile" />
              </LayoutGatedClient>
      
              <section className="m-fit" aria-labelledby="m-fit-title">
                <div className="m-fit__inner">
                  <header className="m-fit__head">
                    <span className="m-fit__eyebrow">Self-check</span>
                    <h2 id="m-fit-title" className="m-fit__title">Is this mentorship <span className="m-fit__title-accent">for you</span>?</h2>
                  </header>
      
                  <div className="m-fit__yes">
                  <p className="m-fit__label m-fit__label--yes">
                    <span className="m-fit__label-icon" aria-hidden="true">✓</span>
                    This is for you if you…
                  </p>
                  <ul className="m-fit__list">
                    <li className="m-fit__item">
                      <span className="m-fit__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21v-9"/><path d="M12 12C12 8 9 5 5 5c0 4 3 7 7 7z"/><path d="M12 14c0-3 2.5-5.5 6-5.5 0 3.5-2.5 5.5-6 5.5z"/></svg>
                      </span>
                      <div className="m-fit__copy">
                        <p className="m-fit__item-title">You are a complete beginner</p>
                        <p className="m-fit__item-text">And you are not sure where to start.</p>
                      </div>
                    </li>
                    <li className="m-fit__item">
                      <span className="m-fit__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>
                      </span>
                      <div className="m-fit__copy">
                        <p className="m-fit__item-title">You are a student or working professional</p>
                        <p className="m-fit__item-text">And you want to learn e-commerce on the side.</p>
                      </div>
                    </li>
                    <li className="m-fit__item">
                      <span className="m-fit__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9h16l-1.2-4.2A1 1 0 0 0 17.8 4H6.2a1 1 0 0 0-1 .8L4 9z"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9"/><path d="M10 20v-5h4v5"/></svg>
                      </span>
                      <div className="m-fit__copy">
                        <p className="m-fit__item-title">You want to run a business</p>
                        <p className="m-fit__item-text">And you want to start the right way.</p>
                      </div>
                    </li>
                    <li className="m-fit__item">
                      <span className="m-fit__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/></svg>
                      </span>
                      <div className="m-fit__copy">
                        <p className="m-fit__item-title">You have tried before</p>
                        <p className="m-fit__item-text">But product selection or the business model still felt unclear.</p>
                      </div>
                    </li>
                  </ul>
                  <div className="m-fit__cta">
                    <a href="/pay" className="m-btn m-btn--submit m-fit__btn" data-highlight-enroll>Yes, this is for me</a>
                  </div>
                  </div>
      
                  <div className="m-fit__not">
                    <p className="m-fit__label m-fit__label--no">
                      <span className="m-fit__label-icon" aria-hidden="true">✕</span>
                      This is not for you if you…
                    </p>
                    <ul className="m-fit__not-list">
                      <li>You want guaranteed income without learning</li>
                      <li>You expect overnight results</li>
                      <li>You cannot make time to learn and practice</li>
                    </ul>
                  </div>
                </div>
              </section>
      
              <section className="m-learn" aria-labelledby="m-learn-title">
                <div className="m-learn__inner">
                  <header className="m-learn__head">
                    <span className="m-learn__eyebrow">Learning outcomes</span>
                    <h2 id="m-learn-title" className="m-learn__title">What You'll <span className="m-learn__title-accent">Learn</span> From This Mentorship.</h2>
                    <p className="m-learn__sub">Not just topics — see where and how to apply each skill in your business.</p>
                  </header>
      
                  <ol className="m-learn__list">
                    <li className="m-learn__item">
                      <details className="m-learn__details" name="m-learn">
                        <summary className="m-learn__summary">
                          <span className="m-learn__num" aria-hidden="true">01</span>
                          <span className="m-learn__item-title">Shopify and dropshipping fundamentals</span>
                          <span className="m-learn__chev" aria-hidden="true"></span>
                        </summary>
                        <p className="m-learn__item-text">Run your first store confidently without holding inventory.</p>
                      </details>
                    </li>
                    <li className="m-learn__item">
                      <details className="m-learn__details" name="m-learn">
                        <summary className="m-learn__summary">
                          <span className="m-learn__num" aria-hidden="true">02</span>
                          <span className="m-learn__item-title">Product research and sourcing</span>
                          <span className="m-learn__chev" aria-hidden="true"></span>
                        </summary>
                        <p className="m-learn__item-text">Find winning products and source from reliable suppliers.</p>
                      </details>
                    </li>
                    <li className="m-learn__item">
                      <details className="m-learn__details" name="m-learn">
                        <summary className="m-learn__summary">
                          <span className="m-learn__num" aria-hidden="true">03</span>
                          <span className="m-learn__item-title">Store setup and order fulfillment</span>
                          <span className="m-learn__chev" aria-hidden="true"></span>
                        </summary>
                        <p className="m-learn__item-text">Set up your store and deliver every order to customers.</p>
                      </details>
                    </li>
                    <li className="m-learn__item">
                      <details className="m-learn__details" name="m-learn">
                        <summary className="m-learn__summary">
                          <span className="m-learn__num" aria-hidden="true">04</span>
                          <span className="m-learn__item-title">Business costs and profit calculation</span>
                          <span className="m-learn__chev" aria-hidden="true"></span>
                        </summary>
                        <p className="m-learn__item-text">Calculate real profit per product and price correctly.</p>
                      </details>
                    </li>
                    <li className="m-learn__item">
                      <details className="m-learn__details" name="m-learn">
                        <summary className="m-learn__summary">
                          <span className="m-learn__num" aria-hidden="true">05</span>
                          <span className="m-learn__item-title">Paid and free marketing strategies</span>
                          <span className="m-learn__chev" aria-hidden="true"></span>
                        </summary>
                        <p className="m-learn__item-text">Use paid ads and organic channels to reach buyers and grow sales.</p>
                      </details>
                    </li>
                  </ol>
                </div>
              </section>
      
              <section className="m-diff" aria-labelledby="m-diff-title">
                <div className="m-diff__inner">
                  <header className="m-diff__head">
                    <span className="m-diff__eyebrow">Why us</span>
                    <h2 id="m-diff-title" className="m-diff__title">Why Choose <span className="m-diff__title-accent">Our Mentorship</span>?</h2>
                  </header>
      
                  <ul className="m-diff__list">
                    <li className="m-diff__item">
                      <span className="m-diff__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>
                      </span>
                      <div>
                        <p className="m-diff__item-title">Learn directly from your mentor</p>
                        <p className="m-diff__item-text">Benefit from 16+ years of business and IT experience.</p>
                      </div>
                    </li>
                    <li className="m-diff__item">
                      <span className="m-diff__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3"/></svg>
                      </span>
                      <div>
                        <p className="m-diff__item-title">Weekly live Q&amp;A</p>
                        <p className="m-diff__item-text">Ask questions every week in live online sessions and get clear answers.</p>
                      </div>
                    </li>
                    <li className="m-diff__item">
                      <span className="m-diff__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5.5-3.5L10 8.5z"/></svg>
                      </span>
                      <div>
                        <p className="m-diff__item-title">Learn at your own pace</p>
                        <p className="m-diff__item-text">Watch recorded lessons on your schedule and master each concept.</p>
                      </div>
                    </li>
                    <li className="m-diff__item">
                      <span className="m-diff__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5"/><path d="M12 16h.01"/></svg>
                      </span>
                      <div>
                        <p className="m-diff__item-title">Guidance when you need it</p>
                        <p className="m-diff__item-text">Discuss business confusion and questions in weekly Q&amp;A sessions.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </section>
      
              <section className="m-curr" aria-labelledby="m-curr-title">
                <div className="m-curr__inner">
                  <header className="m-curr__head">
                    <span className="m-curr__eyebrow">Curriculum</span>
                    <h2 id="m-curr-title" className="m-curr__title">What will be <span className="m-curr__title-accent">covered in the course</span>?</h2>
                  </header>
      
                  <div className="m-curr__list">
                    <details className="m-curr__item" name="m-curriculum" open>
                      <summary className="m-curr__summary"><span className="m-curr__num">01</span><span className="m-curr__name">E-commerce fundamentals</span><span className="m-curr__chev" aria-hidden="true"></span></summary>
                      <div className="m-curr__body">
                        <p className="m-curr__text">How online business works, which models exist, and what to understand before you start.</p>
                        <p className="m-curr__outcome"><strong>Outcome:</strong> You will choose the right business model for you.</p>
                      </div>
                    </details>
                    <details className="m-curr__item" name="m-curriculum">
                      <summary className="m-curr__summary"><span className="m-curr__num">02</span><span className="m-curr__name">Product research</span><span className="m-curr__chev" aria-hidden="true"></span></summary>
                      <div className="m-curr__body">
                        <p className="m-curr__text">Judge products using demand, competition, and trends, plus proven ways to spot winners.</p>
                        <p className="m-curr__outcome"><strong>Outcome:</strong> You will pick products that sell based on data.</p>
                      </div>
                    </details>
                    <details className="m-curr__item" name="m-curriculum">
                      <summary className="m-curr__summary"><span className="m-curr__num">03</span><span className="m-curr__name">Suppliers and sourcing</span><span className="m-curr__chev" aria-hidden="true"></span></summary>
                      <div className="m-curr__body">
                        <p className="m-curr__text">Find reliable suppliers, negotiate samples and pricing, and compare local vs international sourcing.</p>
                        <p className="m-curr__outcome"><strong>Outcome:</strong> You will source inventory at fair prices from the right suppliers.</p>
                      </div>
                    </details>
                    <details className="m-curr__item" name="m-curriculum">
                      <summary className="m-curr__summary"><span className="m-curr__num">04</span><span className="m-curr__name">Shopify and store setup</span><span className="m-curr__chev" aria-hidden="true"></span></summary>
                      <div className="m-curr__body">
                        <p className="m-curr__text">From Shopify account to theme, product pages, payments, and shipping — build the full store step by step.</p>
                        <p className="m-curr__outcome"><strong>Outcome:</strong> You will launch a professional store yourself.</p>
                      </div>
                    </details>
                    <details className="m-curr__item" name="m-curriculum">
                      <summary className="m-curr__summary"><span className="m-curr__num">05</span><span className="m-curr__name">Marketing and order management</span><span className="m-curr__chev" aria-hidden="true"></span></summary>
                      <div className="m-curr__body">
                        <p className="m-curr__text">Bring customers with social media and paid ads, process orders, and handle delivery and returns.</p>
                        <p className="m-curr__outcome"><strong>Outcome:</strong> You will drive sales and fulfill orders smoothly.</p>
                      </div>
                    </details>
                    <details className="m-curr__item" name="m-curriculum">
                      <summary className="m-curr__summary"><span className="m-curr__num">06</span><span className="m-curr__name">Marketplace business models</span><span className="m-curr__chev" aria-hidden="true"></span></summary>
                      <div className="m-curr__body">
                        <p className="m-curr__text">How marketplaces like Daraz, eBay, Walmart, and Etsy work, and which fits your business.</p>
                        <p className="m-curr__outcome"><strong>Outcome:</strong> You will scale your business onto new marketplaces.</p>
                      </div>
                    </details>
                  </div>
                </div>
              </section>
      
              <LayoutGatedClient layout="mobile">
                <LectureVideoSection titleId="m-lec-title" />
              </LayoutGatedClient>
      
              <section className="price" aria-labelledby="m-price-title">
                <div className="price__inner">
                  <header className="price__head">
                    <span className="price__eyebrow">Pricing</span>
                    <h2 id="m-price-title" className="price__title">Course <span className="price__title-accent">Fee</span></h2>
                  </header>
      
                  <div className="price__card">
                    <div className="price__top">
                      <span className="price__badge">Limited-time discount</span>
                      <div className="price__amounts">
                        <p className="price__old" aria-label="Original price Rs 6,900"><s>Rs 6,900</s></p>
                        <span className="price__off">35% OFF</span>
                      </div>
                      <p className="price__now" aria-label="Discount price Rs 4,500"><span className="price__cur">Rs</span>4,500</p>
                      <p className="price__save">You save Rs 2,400</p>
                    </div>
      
                    <ul className="price__list">
                      <li>Recorded lectures at your own pace</li>
                      <li>Weekly live Q&amp;A session</li>
                      <li>Direct mentor guidance on business questions</li>
                    </ul>
      
                    <a href="/pay" className="m-btn m-btn--submit price__btn">Enroll Now — Rs 4,500</a>
                    <p className="price__note" data-shine="Price returns to Rs 6,900 when the discount ends.">Price returns to Rs 6,900 when the discount ends.</p>
                  </div>
                </div>
              </section>
      
            </main>
      
            <footer className="m-footer">
              <div className="m-footer__brand">
                <SiteBrand height={48} lockup={false} />
              </div>
              <p className="m-footer__legal">© 2026 Mentrodex. All rights reserved.</p>
            </footer>
          </div>
        </div>
      
        
        <div className="layout layout--desktop" id="layout-desktop">
          <div className="d-stage m-stage d-stage--static-fallback" id="desktop-hero-stage">
            <header className="d-header d-header--fallback">
              <div className="d-header__inner">
                <a className="d-logo" href="/" aria-label="Mentrodex home">
                  <span className="d-logo__brand d-logo__brand--hero">
                    <SiteBrand
                      height={44}
                      src={SITE_LOGO_HERO}
                      lockup={false}
                    />
                  </span>
                  <span className="d-logo__brand d-logo__brand--scrolled">
                    <SiteBrand
                      height={44}
                      src={SITE_LOGO_HEADER}
                      lockup={false}
                    />
                  </span>
                </a>
                <div className="d-header__actions">
                  <a href="/portal" className="nav-login d-header__login">
                    <span className="nav-login__label">Login</span>
                  </a>
                  <a href="/pay" className="nav-enroll d-nav-enroll">
                    <span className="nav-enroll__label">Enroll Now</span>
                  </a>
                </div>
              </div>
            </header>
            <section className="d-hero-fallback" aria-labelledby="d-hero-fallback-title">
              <span className="m-hero__grid" aria-hidden="true" />
              <div className="d-hero-fallback__media" aria-hidden="true">
                <DesktopHeroFallbackPhoto />
              </div>
              <div className="d-hero-fallback__scrim" aria-hidden="true" />
              <div className="d-hero-fallback__inner">
                <div className="d-hero-fallback__copy">
                  <h1 id="d-hero-fallback-title" className="d-hero-fallback__title">
                    <span className="d-hero-fallback__lead">
                      Job ke saath apna online business shuru karo.
                    </span>
                    <span className="d-hero-fallback__headline">
                      <span className="d-hero-fallback__accent">Rs 4,500,</span>
                    </span>
                    <span className="d-hero-fallback__offer">
                      recorded course + weekly live Q&amp;A.
                    </span>
                  </h1>
                  <a
                    className="d-btn d-btn--submit d-hero-fallback__cta"
                    href="/pay"
                  >
                    Enroll Now
                  </a>
                </div>
              </div>
            </section>
          </div>
      <main className="d-main">
            <LayoutGatedClient layout="desktop" reserveMinHeight={520}>
              <TestimonialVideoSection layout="desktop" />
            </LayoutGatedClient>
      
            <section className="d-fit" aria-labelledby="d-fit-title">
              <div className="d-fit__inner">
                <header className="d-fit__head">
                  <span className="d-fit__eyebrow">Self-check</span>
                  <h2 id="d-fit-title" className="d-fit__title">Is this mentorship <span className="d-fit__title-accent">for you</span>?</h2>
                  <p className="d-fit__sub">See if any of these situations sound like you.</p>
                </header>
      
                <div className="d-fit__grid">
                  <div className="d-fit__yes">
                    <p className="d-fit__label d-fit__label--yes">
                      <span className="d-fit__label-icon" aria-hidden="true">✓</span>
                      This is for you if you…
                    </p>
                    <ul className="d-fit__list">
                      <li className="d-fit__item">
                        <span className="d-fit__icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21v-9"/><path d="M12 12C12 8 9 5 5 5c0 4 3 7 7 7z"/><path d="M12 14c0-3 2.5-5.5 6-5.5 0 3.5-2.5 5.5-6 5.5z"/></svg>
                        </span>
                        <p className="d-fit__item-title">You are a complete beginner</p>
                        <p className="d-fit__item-text">And you are not sure where to start.</p>
                      </li>
                      <li className="d-fit__item">
                        <span className="d-fit__icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>
                        </span>
                        <p className="d-fit__item-title">You are a student or working professional</p>
                        <p className="d-fit__item-text">And you want to learn e-commerce on the side.</p>
                      </li>
                      <li className="d-fit__item">
                        <span className="d-fit__icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9h16l-1.2-4.2A1 1 0 0 0 17.8 4H6.2a1 1 0 0 0-1 .8L4 9z"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9"/><path d="M10 20v-5h4v5"/></svg>
                        </span>
                        <p className="d-fit__item-title">You want to run a business</p>
                        <p className="d-fit__item-text">And you want to start the right way.</p>
                      </li>
                      <li className="d-fit__item">
                        <span className="d-fit__icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/></svg>
                        </span>
                        <p className="d-fit__item-title">You have tried before</p>
                        <p className="d-fit__item-text">But product selection or the business model still felt unclear.</p>
                      </li>
                    </ul>
                  </div>
      
                  <div className="d-fit__no">
                    <p className="d-fit__label d-fit__label--no">
                      <span className="d-fit__label-icon" aria-hidden="true">✕</span>
                      This is not for you if you…
                    </p>
                    <ul className="d-fit__list">
                      <li className="d-fit__item">
                        <span className="d-fit__icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15 9h-4.5a1.5 1.5 0 0 0 0 3h3a1.5 1.5 0 0 1 0 3H9"/><path d="M12 7.5v1.5m0 6v1.5"/></svg>
                        </span>
                        <p className="d-fit__item-title">You want guaranteed income without learning</p>
                        <p className="d-fit__item-text">There are no shortcuts here — you build skill and clarity.</p>
                      </li>
                      <li className="d-fit__item">
                        <span className="d-fit__icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg>
                        </span>
                        <p className="d-fit__item-title">You expect overnight results</p>
                        <p className="d-fit__item-text">Building a business takes time and consistency.</p>
                      </li>
                      <li className="d-fit__item">
                        <span className="d-fit__icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
                        </span>
                        <p className="d-fit__item-title">You cannot make time to learn and practice</p>
                        <p className="d-fit__item-text">You need to work on your store after each session.</p>
                      </li>
                    </ul>
                  </div>
                </div>
      
                <div className="d-fit__cta">
                  <p className="d-fit__cta-text">See yourself on the left? <span>Let's get started.</span></p>
                  <a href="/pay" className="d-btn d-btn--submit d-fit__btn" data-highlight-enroll>Yes, this is for me</a>
                </div>
              </div>
            </section>
      
            <section className="d-learn" aria-labelledby="d-learn-title">
              <div className="d-learn__inner">
                <header className="d-learn__head">
                  <span className="d-learn__eyebrow">Learning outcomes</span>
                  <h2 id="d-learn-title" className="d-learn__title">What You'll <span className="d-learn__title-accent">Learn</span> From This Mentorship.</h2>
                  <p className="d-learn__sub">Not just topics — you will see where and how to apply each skill in your business.</p>
                </header>
      
                <ol className="d-learn__list">
                  <li className="d-learn__item">
                    <span className="d-learn__num" aria-hidden="true">01</span>
                    <div>
                      <p className="d-learn__item-title">Shopify and dropshipping fundamentals</p>
                      <p className="d-learn__item-text">Run your first store confidently without holding inventory.</p>
                    </div>
                  </li>
                  <li className="d-learn__item">
                    <span className="d-learn__num" aria-hidden="true">02</span>
                    <div>
                      <p className="d-learn__item-title">Product research and sourcing</p>
                      <p className="d-learn__item-text">Find winning products and source from reliable suppliers.</p>
                    </div>
                  </li>
                  <li className="d-learn__item">
                    <span className="d-learn__num" aria-hidden="true">03</span>
                    <div>
                      <p className="d-learn__item-title">Store setup and order fulfillment</p>
                      <p className="d-learn__item-text">Set up your store and deliver every order to customers.</p>
                    </div>
                  </li>
                  <li className="d-learn__item">
                    <span className="d-learn__num" aria-hidden="true">04</span>
                    <div>
                      <p className="d-learn__item-title">Business costs and profit calculation</p>
                      <p className="d-learn__item-text">Calculate real profit per product and price correctly.</p>
                    </div>
                  </li>
                  <li className="d-learn__item">
                    <span className="d-learn__num" aria-hidden="true">05</span>
                    <div>
                      <p className="d-learn__item-title">Paid and free marketing strategies</p>
                      <p className="d-learn__item-text">Use paid ads and organic channels to reach buyers and grow sales.</p>
                    </div>
                  </li>
                </ol>
              </div>
            </section>
      
            <section className="d-diff" aria-labelledby="d-diff-title">
              <div className="d-diff__inner">
                <header className="d-diff__head">
                  <span className="d-diff__eyebrow">Why us</span>
                  <h2 id="d-diff-title" className="d-diff__title">Why Choose <span className="d-diff__title-accent">Our Mentorship</span>?</h2>
                </header>
      
                <ul className="d-diff__grid">
                  <li className="d-diff__card">
                    <span className="d-diff__icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>
                    </span>
                    <p className="d-diff__card-title">Learn directly from your mentor</p>
                    <p className="d-diff__card-text">Benefit from 16+ years of business and IT experience.</p>
                  </li>
                  <li className="d-diff__card">
                    <span className="d-diff__icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3"/></svg>
                    </span>
                    <p className="d-diff__card-title">Weekly live Q&amp;A</p>
                    <p className="d-diff__card-text">Ask questions every week in live online sessions and get clear answers.</p>
                  </li>
                  <li className="d-diff__card">
                    <span className="d-diff__icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5.5-3.5L10 8.5z"/></svg>
                    </span>
                    <p className="d-diff__card-title">Learn at your own pace</p>
                    <p className="d-diff__card-text">Watch recorded lessons on your schedule and master each concept.</p>
                  </li>
                  <li className="d-diff__card">
                    <span className="d-diff__icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5"/><path d="M12 16h.01"/></svg>
                    </span>
                    <p className="d-diff__card-title">Guidance when you need it</p>
                    <p className="d-diff__card-text">Discuss business confusion and questions in weekly Q&amp;A sessions.</p>
                  </li>
                </ul>
              </div>
            </section>
      
            <section className="d-curr" aria-labelledby="d-curr-title">
              <div className="d-curr__inner">
                <header className="d-curr__head">
                  <span className="d-curr__eyebrow">Curriculum</span>
                  <h2 id="d-curr-title" className="d-curr__title">What will be <span className="d-curr__title-accent">covered in the course</span>?</h2>
                  <p className="d-curr__sub">6 practical modules — know what you can do after each one.</p>
                </header>
      
                <div className="d-curr__list">
                  <details className="d-curr__item" name="d-curriculum" open>
                    <summary className="d-curr__summary"><span className="d-curr__num">01</span><span className="d-curr__name">E-commerce fundamentals</span><span className="d-curr__chev" aria-hidden="true"></span></summary>
                    <div className="d-curr__body">
                      <p className="d-curr__text">How online business works, which models exist, and what to understand before you start.</p>
                      <p className="d-curr__outcome"><strong>Outcome:</strong> You will choose the right business model for you.</p>
                    </div>
                  </details>
                  <details className="d-curr__item" name="d-curriculum">
                    <summary className="d-curr__summary"><span className="d-curr__num">02</span><span className="d-curr__name">Product research</span><span className="d-curr__chev" aria-hidden="true"></span></summary>
                    <div className="d-curr__body">
                      <p className="d-curr__text">Judge products using demand, competition, and trends, plus proven ways to spot winners.</p>
                      <p className="d-curr__outcome"><strong>Outcome:</strong> You will pick products that sell based on data.</p>
                    </div>
                  </details>
                  <details className="d-curr__item" name="d-curriculum">
                    <summary className="d-curr__summary"><span className="d-curr__num">03</span><span className="d-curr__name">Suppliers and sourcing</span><span className="d-curr__chev" aria-hidden="true"></span></summary>
                    <div className="d-curr__body">
                      <p className="d-curr__text">Find reliable suppliers, negotiate samples and pricing, and compare local vs international sourcing.</p>
                      <p className="d-curr__outcome"><strong>Outcome:</strong> You will source inventory at fair prices from the right suppliers.</p>
                    </div>
                  </details>
                  <details className="d-curr__item" name="d-curriculum">
                    <summary className="d-curr__summary"><span className="d-curr__num">04</span><span className="d-curr__name">Shopify and store setup</span><span className="d-curr__chev" aria-hidden="true"></span></summary>
                    <div className="d-curr__body">
                      <p className="d-curr__text">From Shopify account to theme, product pages, payments, and shipping — build the full store step by step.</p>
                      <p className="d-curr__outcome"><strong>Outcome:</strong> You will launch a professional store yourself.</p>
                    </div>
                  </details>
                  <details className="d-curr__item" name="d-curriculum">
                    <summary className="d-curr__summary"><span className="d-curr__num">05</span><span className="d-curr__name">Marketing and order management</span><span className="d-curr__chev" aria-hidden="true"></span></summary>
                    <div className="d-curr__body">
                      <p className="d-curr__text">Bring customers with social media and paid ads, process orders, and handle delivery and returns.</p>
                      <p className="d-curr__outcome"><strong>Outcome:</strong> You will drive sales and fulfill orders smoothly.</p>
                    </div>
                  </details>
                  <details className="d-curr__item" name="d-curriculum">
                    <summary className="d-curr__summary"><span className="d-curr__num">06</span><span className="d-curr__name">Marketplace business models</span><span className="d-curr__chev" aria-hidden="true"></span></summary>
                    <div className="d-curr__body">
                      <p className="d-curr__text">How marketplaces like Daraz, eBay, Walmart, and Etsy work, and which fits your business.</p>
                      <p className="d-curr__outcome"><strong>Outcome:</strong> You will scale your business onto new marketplaces.</p>
                    </div>
                  </details>
                </div>
              </div>
            </section>
      
            <LayoutGatedClient layout="desktop" reserveMinHeight={480}>
              <LectureVideoSection titleId="d-lec-title" />
            </LayoutGatedClient>
      
            <section className="price" aria-labelledby="d-price-title">
              <div className="price__inner">
                <header className="price__head">
                  <span className="price__eyebrow">Pricing</span>
                  <h2 id="d-price-title" className="price__title">Course <span className="price__title-accent">Fee</span></h2>
                  <p className="price__sub">No subscription — enroll once and join the full program.</p>
                </header>
      
                <div className="price__card">
                  <div className="price__top">
                    <span className="price__badge">Limited-time discount</span>
                    <div className="price__amounts">
                      <p className="price__old" aria-label="Original price Rs 6,900"><s>Rs 6,900</s></p>
                      <span className="price__off">35% OFF</span>
                    </div>
                    <p className="price__now" aria-label="Discount price Rs 4,500"><span className="price__cur">Rs</span>4,500</p>
                    <p className="price__save">You save Rs 2,400</p>
                    <a href="/pay" className="d-btn d-btn--submit price__btn">Enroll Now — Rs 4,500</a>
                    <p className="price__note">Price returns to Rs 6,900 when the discount ends.</p>
                  </div>
      
                  <div className="price__side">
                    <p className="price__side-title">What is included</p>
                    <ul className="price__list">
                      <li>Recorded lectures at your own pace</li>
                      <li>Weekly live Q&amp;A session</li>
                      <li>Direct mentor guidance on business questions</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
      
          </main>
      
          <footer className="d-footer">
            <div className="d-footer__brand">
              <SiteBrand height={52} lockup={false} className="d-footer__logo" />
            </div>
            <p className="d-footer__legal">© 2026 Mentrodex. All rights reserved.</p>
          </footer>
        </div>
      
        
        <div className="fab-bar" aria-label="Quick actions">
          <div className="fab-wa-wrap">
            <div
              className="fab-wa-panel"
              id="fabWaPanel"
              role="dialog"
              aria-modal="false"
              aria-labelledby="fabWaTitle"
              hidden
            >
              <header className="fab-wa-panel__head">
                <div className="fab-wa-panel__brand">
                  <span className="fab-wa-panel__avatar" aria-hidden="true">
                    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
                      <path fill="currentColor" d="M16.003 3C9.374 3 4 8.373 4 14.883c0 2.496.65 4.93 1.887 7.073L4 29l7.16-1.87a11.9 11.9 0 005.84 1.51h.005c6.63 0 12.003-5.372 12.003-11.882C28.008 8.373 22.633 3 16.003 3zm6.96 16.9c-.3.84-1.68 1.55-2.33 1.65-.6.1-1.37.11-2.22-.1-.51-.11-1.17-.35-2.02-.69-3.56-1.53-5.87-5.1-6.05-5.34-.18-.24-1.45-1.93-1.45-3.68s.92-2.62 1.25-2.98c.33-.36.72-.45.96-.45s.48 0 .69.01c.22 0 .52-.08.81.62l1.11 2.7c.07.15.12.33-.02.53-.14.2-.26.33-.51.51l-.69.48c-.21.16-.45.35-.19.69.26.33 1.15 1.9 2.48 3.06 1.7 1.52 3.13 2 3.57 2.23.44.22.7.19.96-.12.26-.31 1.1-1.28 1.39-1.72.29-.44.48-.37.81-.22.33.15 2.1.99 2.46 1.17.36.18.6.27.69.42.09.15.09.88-.21 1.72z"/>
                    </svg>
                  </span>
                  <div>
                    <h2 className="fab-wa-panel__title" id="fabWaTitle">Mentrodex</h2>
                    <p className="fab-wa-panel__status">Typically replies within a day</p>
                  </div>
                </div>
                <button type="button" className="fab-wa-panel__close" id="fabWaClose" aria-label="Close chat">
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12l-4.89 4.89a1 1 0 1 0 1.41 1.42L12 13.41l4.89 4.89a1 1 0 0 0 1.42-1.41L13.41 12l4.89-4.89a1 1 0 0 0-.01-1.4z"/></svg>
                </button>
              </header>
              <div className="fab-wa-panel__body">
                <p className="fab-wa-panel__hint">Write your message — we’ll open WhatsApp so you can send it from there.</p>
                <label className="fab-wa-panel__label" htmlFor="fabWaMessage">Your message</label>
                <textarea
                  id="fabWaMessage"
                  className="fab-wa-panel__input"
                  rows={4}
                  placeholder="Hi, I’d like to know more about the mentorship…"
                >Hi, I'd like to know more about the Mentrodex e-commerce mentorship (Rs. 4,500).</textarea>
              </div>
              <footer className="fab-wa-panel__foot">
                <button type="button" className="fab-wa-panel__send" id="fabWaSend">
                  Send on WhatsApp
                </button>
              </footer>
            </div>
            <button
              type="button"
              className="fab-whatsapp"
              id="fabWaToggle"
              aria-label="Chat on WhatsApp"
              aria-expanded="false"
              aria-controls="fabWaPanel"
              title="WhatsApp"
            >
              <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
                <path fill="currentColor" d="M16.003 3C9.374 3 4 8.373 4 14.883c0 2.496.65 4.93 1.887 7.073L4 29l7.16-1.87a11.9 11.9 0 005.84 1.51h.005c6.63 0 12.003-5.372 12.003-11.882C28.008 8.373 22.633 3 16.003 3zm6.96 16.9c-.3.84-1.68 1.55-2.33 1.65-.6.1-1.37.11-2.22-.1-.51-.11-1.17-.35-2.02-.69-3.56-1.53-5.87-5.1-6.05-5.34-.18-.24-1.45-1.93-1.45-3.68s.92-2.62 1.25-2.98c.33-.36.72-.45.96-.45s.48 0 .69.01c.22 0 .52-.08.81.62l1.11 2.7c.07.15.12.33-.02.53-.14.2-.26.33-.51.51l-.69.48c-.21.16-.45.35-.19.69.26.33 1.15 1.9 2.48 3.06 1.7 1.52 3.13 2 3.57 2.23.44.22.7.19.96-.12.26-.31 1.1-1.28 1.39-1.72.29-.44.48-.37.81-.22.33.15 2.1.99 2.46 1.17.36.18.6.27.69.42.09.15.09.88-.21 1.72z"/>
              </svg>
            </button>
          </div>
        </div>
      
        <div className="thank-modal" id="thankYouModal" role="dialog" aria-modal="true" aria-labelledby="thankModalTitle" hidden>
          <div className="thank-modal__backdrop" id="thankYouModalBackdrop"></div>
          <div className="thank-modal__dialog" role="document">
            <h2 className="thank-modal__title" id="thankModalTitle">Thank You!</h2>
            <p className="thank-modal__text">We have received your details and our team will contact you shortly.</p>
            <button type="button" className="thank-modal__close" id="thankYouModalClose">Close</button>
          </div>
        </div>
        
        
      
    </>
  );
}
