import Image from 'next/image';
import CUHero from '@/components/CUHero';
import CUMarquee from '@/components/CUMarquee';

export default function HomePage() {
  return (
    <>
      <CUHero />
      <CUMarquee />

      {/* The Union Way */}
      <section className="cu-section">
        <div className="container">
          <div className="cu-union-way">
            <div className="cu-union-way-text">
              <p className="cu-section-label-light">Our philosophy</p>
              <h2 className="cu-heading-xl cu-reveal cu-union-heading">
                The Union<br />
                <span className="cu-accent-text">Way.</span>
              </h2>
              <p className="cu-union-way-lead cu-reveal">
                We take the world&apos;s best chicken formats and make them ours. Korean crunch, Nashville heat, classic Southern fry, all done the Chicken Union way. No shortcuts. No compromises. Just proper fried chicken, every time.
              </p>
              <div className="cu-features-row cu-fan-group">
                <div className="cu-feature-item cu-fan-item">
                  <div className="cu-feature-icon">01</div>
                  <div className="cu-feature-text">
                    <strong>The Crunch</strong>
                    <p>That shatter-crisp bite you can hear across the room. We obsess over texture like nothing else.</p>
                  </div>
                </div>
                <div className="cu-feature-item cu-fan-item">
                  <div className="cu-feature-icon">02</div>
                  <div className="cu-feature-text">
                    <strong>The Sauce</strong>
                    <p>House-made, layered, and never subtle. From sticky hot honey to deep Korean glaze.</p>
                  </div>
                </div>
                <div className="cu-feature-item cu-fan-item">
                  <div className="cu-feature-icon">03</div>
                  <div className="cu-feature-text">
                    <strong>The Experience</strong>
                    <p>Sip. Dip. Bite. A rhythm you&apos;ll come back for. The store, the service, the whole thing.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="cu-union-way-img-wrap">
              <Image
                src="https://images.unsplash.com/photo-1562802378-063ec186a863?w=900&q=80"
                alt="Fried chicken close up showing perfect golden crust"
                fill
                className="cu-union-way-img"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Signature Items */}
      <section className="cu-section cu-section-surface">
        <div className="container">
          <div className="cu-reveal cu-sig-header">
            <p className="cu-section-label-light">What we&apos;re known for</p>
            <h2 className="cu-heading-xl cu-sig-heading">
              The Signatures.
            </h2>
          </div>

          <div className="cu-items-grid cu-stagger-group">
            {/* Featured card */}
            <div className="cu-item-card-featured cu-stagger-item">
              <div className="cu-item-img-wrap-tall">
                <Image
                  src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800&q=80"
                  alt="The Union Bowl - fried chicken on rice with house slaw"
                  fill
                  className="cu-item-img"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <span className="cu-item-badge">Signature</span>
              </div>
              <div className="cu-item-body-featured">
                <p className="cu-item-name-lg">The Union Bowl</p>
                <p className="cu-item-desc">
                  Crispy chicken stacked on steamed rice, buried in house slaw and our signature sauce. Not a bowl. A commitment.
                </p>
                <div className="cu-item-price-row">
                  <span className="cu-item-price">$18</span>
                  <a
                    href="https://order.tabin.co.nz/bb42b545-99d9-430d-bf62-2f4ab244a619"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cu-btn-primary"
                  >
                    Order
                  </a>
                </div>
              </div>
            </div>

            {/* Regular cards */}
            <div className="cu-item-card cu-stagger-item">
              <div className="cu-item-img-wrap-short">
                <Image
                  src="https://images.unsplash.com/photo-1608039755401-742074f0548d?w=600&q=80"
                  alt="Hot Honey Wings - sticky spicy glazed chicken wings"
                  fill
                  className="cu-item-img"
                  sizes="(max-width: 768px) 100vw, 30vw"
                />
              </div>
              <div className="cu-item-body">
                <p className="cu-item-name">Hot Honey Wings</p>
                <p className="cu-item-desc">
                  Sticky, spicy, impossible to eat just one. Glazed with our house hot honey and finished with sesame.
                </p>
                <div className="cu-item-price-row">
                  <span className="cu-item-price">$14</span>
                </div>
              </div>
            </div>

            <div className="cu-item-card cu-stagger-item">
              <div className="cu-item-img-wrap-short">
                <Image
                  src="https://images.unsplash.com/photo-1569058242567-93de6f36f8eb?w=600&q=80"
                  alt="The Classic Box - fried chicken pieces with fries"
                  fill
                  className="cu-item-img"
                  sizes="(max-width: 768px) 100vw, 30vw"
                />
              </div>
              <div className="cu-item-body">
                <p className="cu-item-name">The Classic Box</p>
                <p className="cu-item-desc">
                  Three pieces. Seasoned fries. Your choice of dip. The box that started it all and never gets old.
                </p>
                <div className="cu-item-price-row">
                  <span className="cu-item-price">$16</span>
                </div>
              </div>
            </div>
          </div>

          <div className="cu-reveal cu-sig-cta">
            <a href="/menu" className="cu-btn-primary">
              See Full Menu
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="cu-section cu-section-dark">
        <div className="container">
          <div className="cu-reveal">
            <p className="cu-section-label">What they say</p>
            <h2 className="cu-heading-xl cu-verdict-heading">
              The Verdict.
            </h2>
          </div>

          <div className="cu-testimonials-grid cu-stagger-group">
            <div className="cu-testimonial-card cu-stagger-item">
              <div className="cu-testimonial-stars">
                <span className="cu-star">&#9733;</span>
                <span className="cu-star">&#9733;</span>
                <span className="cu-star">&#9733;</span>
                <span className="cu-star">&#9733;</span>
                <span className="cu-star">&#9733;</span>
              </div>
              <p className="cu-testimonial-text">
                Beautiful store, set up well and the service is 10/10. The crunch? <em>So worthy of an ASMR video.</em> Never thought I&apos;d say that about chicken but here we are. Already planning my next visit.
              </p>
              <p className="cu-testimonial-author">Lokei B.</p>
              <p className="cu-testimonial-meta">Google Review</p>
            </div>

            <div className="cu-testimonial-card cu-stagger-item">
              <div className="cu-testimonial-stars">
                <span className="cu-star">&#9733;</span>
                <span className="cu-star">&#9733;</span>
                <span className="cu-star">&#9733;</span>
                <span className="cu-star">&#9733;</span>
                <span className="cu-star">&#9733;</span>
              </div>
              <p className="cu-testimonial-text">
                Ordered the Spicy Union Bowl and the Hot Honey Wings. Both insanely good. The Korean glaze on the wings hits different: <em>sweet, sticky, with a slow burn that builds up just right.</em> This place is genuinely special for Palmy.
              </p>
              <p className="cu-testimonial-author">Marcus T.</p>
              <p className="cu-testimonial-meta">Google Review</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cu-cta-strip">
        <div className="container">
          <p className="cu-section-label cu-section-label-center">Ready?</p>
          <h2 className="cu-heading-xl cu-reveal cu-cta-heading">
            HUNGRY?<br />
            <span className="cu-accent-text">WE&apos;RE OPEN.</span>
          </h2>
          <p className="cu-cta-strip-sub cu-reveal">
            Tue - Sun, 11AM - 9PM. Order online or come find us at 54 The Square.
          </p>
          <div className="cu-reveal">
            <a
              href="https://order.tabin.co.nz/bb42b545-99d9-430d-bf62-2f4ab244a619"
              target="_blank"
              rel="noopener noreferrer"
              className="cu-btn-dark"
            >
              Order Online Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
