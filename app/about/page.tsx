import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About | Chicken Union Palmerston North',
  description: 'The story behind Chicken Union. Opened March 2024 at 54 The Square, Palmerston North. Crispy, saucy, bold fried chicken.',
};

export default function AboutPage() {
  return (
    <>
      <div className="cu-about-hero">
        <div className="container">
          <p className="cu-section-label">Our story</p>
          <h1 className="cu-heading-xl cu-about-main-heading">
            More than<br />
            <span className="cu-accent-text">just chicken.</span>
          </h1>
          <p className="cu-about-hero-sub">
            Opened March 2024. Built on crunch, craft, and community.
          </p>
        </div>
      </div>

      {/* Story section */}
      <section className="cu-section">
        <div className="container">
          <div className="cu-about-story cu-stagger-group">
            <div className="cu-about-story-text cu-stagger-item">
              <p className="cu-section-label-light">Since March 2024</p>
              <h2 className="cu-heading-lg cu-about-story-heading">
                The Union was born.
              </h2>
              <p>
                On March 21, 2024, we opened the doors at 54 The Square, Palmerston North. The idea was simple: take the world&apos;s favourite chicken styles, Korean crunch, Nashville heat, classic Southern fry, and do them the Chicken Union way.
              </p>
              <p>
                No frozen shortcuts. No generic sauces. Every piece of chicken made fresh, every bowl built with intention. We wanted to bring something to Palmy that felt genuinely special: not a franchise, not a chain, but a proper local institution.
              </p>
              <p>
                The name says it all. A union of flavours, techniques, and people who care about the same thing: getting the crunch right every single time.
              </p>
            </div>

            <div className="cu-about-img-wrap cu-stagger-item">
              <Image
                src="https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=900&q=80"
                alt="Chicken Union store interior and fried chicken"
                width={900}
                height={500}
                className="cu-about-img"
              />
              <div className="cu-about-img-badge">
                <strong>2024</strong>
                <span>Est. March</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="cu-section-dark cu-values-section">
        <div className="cu-values-grid cu-fan-group">
          <div className="cu-value-card cu-fan-item">
            <span className="cu-value-num">01</span>
            <p className="cu-value-title">The Crunch</p>
            <p className="cu-value-text">
              We are obsessed with texture. The golden shatter. The crisp that holds up even when the sauce hits. We test every batch until the crunch is exactly right. It&apos;s the non-negotiable.
            </p>
          </div>
          <div className="cu-value-card cu-fan-item">
            <span className="cu-value-num">02</span>
            <p className="cu-value-title">The Community</p>
            <p className="cu-value-text">
              We are building regulars, not just customers. Palmy is a tight-knit city and we take that seriously. Come in once and we will remember your order. Come in again and we will have it ready.
            </p>
          </div>
          <div className="cu-value-card cu-fan-item">
            <span className="cu-value-num">03</span>
            <p className="cu-value-title">The Craft</p>
            <p className="cu-value-text">
              Every piece made fresh. Every sauce house-made. Every bowl built to order. The craft is not a marketing line. It is the reason we get up early and stay late. No cutting corners.
            </p>
          </div>
        </div>
      </section>

      {/* Sign-off */}
      <section className="cu-section">
        <div className="container">
          <div className="cu-about-signoff cu-reveal">
            <p className="cu-about-signoff-text">With love and hot oil,</p>
            <p className="cu-about-signoff-name">The Chicken Union Team</p>
            <a
              href="https://order.tabin.co.nz/bb42b545-99d9-430d-bf62-2f4ab244a619"
              target="_blank"
              rel="noopener noreferrer"
              className="cu-btn-primary"
            >
              Order Online
            </a>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="cu-cta-strip">
        <div className="container">
          <h2 className="cu-heading-xl cu-reveal cu-cta-heading">
            COME FIND<br />
            <span className="cu-accent-text">THE UNION.</span>
          </h2>
          <p className="cu-cta-strip-sub cu-reveal">
            54 The Square, Palmerston North. Tue-Sun 11AM-9PM.
          </p>
          <div className="cu-reveal">
            <a
              href="https://order.tabin.co.nz/bb42b545-99d9-430d-bf62-2f4ab244a619"
              target="_blank"
              rel="noopener noreferrer"
              className="cu-btn-dark"
            >
              Order Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
