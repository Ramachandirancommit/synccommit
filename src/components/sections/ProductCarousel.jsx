import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productSlides } from '../../config/products.js';
import '../../styles/products.css';

export default function ProductCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const bannerRef = useRef(null);
  const wheelTime = useRef(0);
  const [visible, setVisible] = useState(() => !document.hidden);
  const slide = productSlides[index];
  const move = (step) => setIndex((current) => (current + step + productSlides.length) % productSlides.length);

  useEffect(() => {
    const visibilityChanged = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', visibilityChanged);
    return () => {
      document.removeEventListener('visibilitychange', visibilityChanged);
    };
  }, []);

  useEffect(() => {
    if (paused || !visible) return;
    const timer = window.setInterval(() => move(1), 5000);
    return () => window.clearInterval(timer);
  }, [paused, visible]);

  useEffect(() => {
    const banner = bannerRef.current;
    const onWheel = (event) => {
      if (event.ctrlKey) return;
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(delta) < 8) return;
      event.preventDefault();
      const now = performance.now();
      if (now - wheelTime.current < 650) return;
      wheelTime.current = now;
      move(delta > 0 ? 1 : -1);
    };
    banner.addEventListener('wheel', onWheel, { passive: false });
    return () => banner.removeEventListener('wheel', onWheel);
  }, []);

  useEffect(() => {
    const next = new Image();
    next.src = productSlides[(index + 1) % productSlides.length].src;
  }, [index]);

  return <section className="product-showcase" aria-label="SyncCommit products" aria-roledescription="carousel">
    <div className="product-showcase-heading"><span className="eyebrow"><span className="eyebrow-dot" />Our products</span><h1>One vision. A world of possibilities.</h1><Link to="/contact">Explore with our team <ArrowRight size={16} /></Link></div>
    <div ref={bannerRef} className="product-banner" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${productSlides.length}: ${slide.title}`}>
      <img key={slide.src} src={slide.src} alt={slide.alt} width="1774" height="887" fetchPriority={index === 0 ? 'high' : 'auto'} />
    </div>
    <div className="product-control-panel"><div className="product-toolbar">
      <div className="product-caption" aria-live={paused ? 'polite' : 'off'}><strong>{slide.title}</strong><span>{slide.description}</span></div>
      <div className="product-arrows"><button type="button" onClick={() => move(-1)} aria-label="Previous product"><ArrowLeft size={18} /></button><span>{String(index + 1).padStart(2, '0')} / 16</span><button type="button" onClick={() => move(1)} aria-label="Next product"><ArrowRight size={18} /></button><button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play product slideshow' : 'Pause product slideshow'}>{paused ? <Play size={16} /> : <Pause size={16} />}</button></div>
    </div>
    <div className="product-selectors" role="group" aria-label="Choose a product slide">{productSlides.map((item, position) => <button key={item.slug} type="button" aria-label={`Slide ${position + 1}: ${item.title}`} aria-pressed={position === index} onClick={() => setIndex(position)}><span /></button>)}</div>
    </div>
  </section>;
}
