
import { ArrowRight, Sparkles, PackageCheck, MousePointer2, Smartphone, BadgeCheck } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

type Product = {
  name: string;
  image: string;
  accent: string;
  desc: string;
  tag: string;
};

const products: Product[] = [
  {
    name: 'Classic Coffee',
    image: '/classic-coffee.png',
    accent: '#c48a45',
    desc: 'Bold coffee swirl with creamy depth and roasted bean energy.',
    tag: 'Original',
  },
  {
    name: 'Strawberry Chocolate',
    image: '/strawberry-chocolate.png',
    accent: '#ff86ac',
    desc: 'Sweet strawberry cream meets rich chocolate in a playful premium blend.',
    tag: 'Sweet Drop',
  },
  {
    name: 'Matcha Oreo',
    image: '/matcha-oreo.png',
    accent: '#9fca75',
    desc: 'Smooth matcha richness layered with cookies-and-cream crunch.',
    tag: 'Green Mood',
  },
];

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return progress;
}

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      }),
      { threshold: 0.13 }
    );

    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function App() {
  const progress = useScrollProgress();
  useReveal();

  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      if (!heroRef.current || window.innerWidth < 900) return;
      const x = (window.innerWidth / 2 - event.clientX) / 42;
      const y = (window.innerHeight / 2 - event.clientY) / 42;
      heroRef.current.style.transform = `rotateX(${4 + y}deg) rotateY(${-9 - x}deg) translateY(-8px)`;
    };

    const onLeave = () => {
      if (heroRef.current) heroRef.current.style.transform = '';
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const motionStyle = useMemo(() => {
    const rotateY = -24 + progress * 130;
    const rotateX = 8 - progress * 18;
    const y = Math.sin(progress * Math.PI * 6) * 16;
    return { transform: `translateY(${y}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)` };
  }, [progress]);

  return (
    <>
      <div className="noise" />
      <nav className="nav">
        <a className="brand" href="#top">
          <span className="brandMark">CS</span>
          <span>CoffeeSpin</span>
        </a>
        <div className="navLinks">
          <a href="#products">Products</a>
          <a href="#story">Brand Story</a>
          <a href="#motion">Motion</a>
          <a href="#pricing">Pricing</a>
        </div>
        <a className="btn primary" href="#pricing">Book Consultation</a>
      </nav>

      <main id="top">
        <section className="hero container">
          <div className="heroCopy reveal">
            <div className="pill"><span className="pulse" /> 3 Signature Flavors</div>
            <h1 className="display">Spin the flavor. <span>Sip the premium.</span></h1>
            <p>
              CoffeeSpin is a premium bottled drink brand concept built around cinematic flavor visuals,
              dark studio styling, and motion-first digital presentation.
            </p>

            <div className="actions">
              <a className="btn primary" href="#products">Explore Products <ArrowRight size={18} /></a>
              <a className="btn ghost" href="#pricing">View RM2,500 Package</a>
            </div>

            <div className="stats">
              <div><strong>3</strong><small>Hero products only</small></div>
              <div><strong>3D</strong><small>Scroll animation</small></div>
              <div><strong>RM2,500</strong><small>Client-ready package</small></div>
            </div>
          </div>

          <div className="heroStage reveal">
            <div className="orbit one" />
            <div className="orbit two" />
            <div className="orbit three" />

            <div className="floatTag t1">Premium Bottled Drink</div>
            <div className="floatTag t2">Campaign-Ready Branding</div>
            <div className="floatTag t3">Dark Studio Visuals</div>

            <div className="heroProduct" ref={heroRef}>
              <img src="/classic-coffee.png" alt="CoffeeSpin Classic Coffee" />
            </div>
          </div>
        </section>

        <section id="products" className="container section">
          <div className="sectionHead reveal">
            <p className="eyebrow">Featured Products</p>
            <h2 className="display">Three flavors. One premium system.</h2>
            <p>
              CoffeeSpin focuses on only three bottled drinks, each designed with its own flavor world
              while keeping one consistent cinematic brand direction.
            </p>
          </div>

          <div className="productGrid">
            {products.map((product) => (
              <article className="productCard reveal" key={product.name} style={{ ['--accent' as string]: product.accent }}>
                <img src={product.image} alt={product.name} />
                <div className="productOverlay">
                  <div className="productTop">
                    <h3 className="display">{product.name}</h3>
                    <span>{product.tag}</span>
                  </div>
                  <p>{product.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="story" className="container section storyGrid">
          <div className="storyVisual reveal">
            <img src="/strawberry-chocolate.png" alt="CoffeeSpin strawberry chocolate visual" />
          </div>
          <div className="storyText reveal">
            <p className="eyebrow">Brand Story</p>
            <h2 className="display">Built to make simple product photos feel high-value.</h2>
            <p>
              CoffeeSpin is designed as a premium beverage presentation website. The goal is not just to show bottles,
              but to make each flavor feel like a campaign: glossy, bold, cinematic, and memorable.
            </p>
            <div className="featureStack">
              <div><Sparkles /><span>Dark luxury beverage aesthetic</span></div>
              <div><PackageCheck /><span>Focused three-product showcase</span></div>
              <div><MousePointer2 /><span>Interactive product motion</span></div>
            </div>
          </div>
        </section>

        <section id="motion" className="container section motionGrid">
          <div className="motionSticky reveal">
            <div className="motionProduct" style={motionStyle}>
              <img src="/matcha-oreo.png" alt="CoffeeSpin matcha oreo motion visual" />
            </div>
          </div>
          <div className="motionText">
            <div className="sectionHead reveal">
              <p className="eyebrow">3D Motion Experience</p>
              <h2 className="display">The product moves while the brand story unfolds.</h2>
              <p>
                Scroll-based movement gives the page a 3D campaign feel without needing heavy 3D models.
                It stays fast, mobile-friendly, and strong for client presentation.
              </p>
            </div>

            <div className="motionCards">
              <div className="reveal"><strong>01 — Hero Motion</strong><p>Floating product card, orbit lines, and premium dark lighting.</p></div>
              <div className="reveal"><strong>02 — Scroll Rotation</strong><p>The product rotates smoothly as the user scrolls through the page.</p></div>
              <div className="reveal"><strong>03 — Conversion CTA</strong><p>Clear action for client consultation, proposal, or campaign launch.</p></div>
            </div>
          </div>
        </section>

        <section className="container section">
          <div className="sectionHead reveal">
            <p className="eyebrow">Why This Works</p>
            <h2 className="display">A product website that feels like an ad campaign.</h2>
          </div>

          <div className="whyGrid">
            <div className="whyCard reveal"><BadgeCheck /><h3>Premium Visual Branding</h3><p>Transforms ordinary product images into a high-value brand presentation.</p></div>
            <div className="whyCard reveal"><Smartphone /><h3>Mobile-Ready Experience</h3><p>Clean responsive layout for buyers, distributors, customers, and social traffic.</p></div>
            <div className="whyCard reveal"><Sparkles /><h3>Strong First Impression</h3><p>Helps the brand look more serious before customers even taste the product.</p></div>
          </div>
        </section>

        <section id="pricing" className="container section pricingGrid">
          <div className="priceCard reveal">
            <p className="eyebrow">Consulting Package</p>
            <h2 className="display price">RM2,500</h2>
            <p>Premium one-page product website concept for a focused three-product brand.</p>
            <div className="deliverables">
              <span>Premium one-page website</span>
              <span>3 featured product sections</span>
              <span>Mobile responsive layout</span>
              <span>3D scroll animation + reveal effects</span>
              <span>Brand copywriting + CTA structure</span>
              <span>Firebase/Vercel deployment-ready setup</span>
            </div>
            <a className="btn primary full" href="https://wa.me/" target="_blank" rel="noreferrer">Claim This Package</a>
          </div>

          <div className="proposalCard reveal">
            <h2 className="display">Turn 3 products into a premium digital brand.</h2>
            <p>
              CoffeeSpin shows how strong visual direction and motion-first design can make bottled drinks look
              campaign-ready, premium, and client-presentable.
            </p>
            <a className="btn ghost" href="#top">Back to Top</a>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <span>© 2026 CoffeeSpin. Premium beverage brand concept.</span>
        <span>Built for a RM2,500 client-ready website package.</span>
      </footer>
    </>
  );
}

export default App;
