import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productSlides } from '../../config/products.js';
import '../../styles/products.css';

export default function ProductCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [visible, setVisible] = useState(() => !document.hidden);
  const slide = productSlides[index];
  const move = (step) => setIndex((current) => (current + step + productSlides.length) % productSlides.length);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionChanged = () => setReducedMotion(media.matches);
    const visibilityChanged = () => setVisible(!document.hidden);
    media.addEventListener('change', motionChanged);
    document.addEventListener('visibilitychange', visibilityChanged);
    return () => {
      media.removeEventListener('change', motionChanged);
      document.removeEventListener('visibilitychange', visibilityChanged);
    };
  }, []);

  useEffect(() => {
    if (paused || interacting || reducedMotion || !visible) return;
    const timer = window.setTimeout(() => move(1), 5000);
    return () => window.clearTimeout(timer);
  }, [index, paused, interacting, reducedMotion, visible]);

  useEffect(() => {
    const next = new Image();
    next.src = productSlides[(index + 1) % productSlides.length].src;
  }, [index]);

  return <section className="product-showcase" aria-label="SyncCommit products" aria-roledescription="carousel"
    onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}
    onFocusCapture={() => setInteracting(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
    <div className="product-showcase-heading"><span className="eyebrow"><span className="eyebrow-dot" />Our products</span><h1>One vision. A world of possibilities.</h1><Link to="/contact">Explore with our team <ArrowRight size={16} /></Link></div>
    <div className="product-banner" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${productSlides.length}: ${slide.title}`}>
      <img key={slide.src} src={slide.src} alt={slide.alt} width="1774" height="887" fetchPriority={index === 0 ? 'high' : 'auto'} />
    </div>
    <div className="product-toolbar">
      <div className="product-caption" aria-live={paused || interacting ? 'polite' : 'off'}><strong>{slide.title}</strong><span>{slide.description}</span></div>
      <div className="product-arrows"><button type="button" onClick={() => move(-1)} aria-label="Previous product"><ArrowLeft size={18} /></button><span>{String(index + 1).padStart(2, '0')} / 16</span><button type="button" onClick={() => move(1)} aria-label="Next product"><ArrowRight size={18} /></button><button type="button" onClick={() => setPaused(!paused)} disabled={reducedMotion} aria-label={paused ? 'Play product slideshow' : 'Pause product slideshow'}>{paused || reducedMotion ? <Play size={16} /> : <Pause size={16} />}</button></div>
    </div>
    <div className="product-selectors" role="group" aria-label="Choose a product slide">{productSlides.map((item, position) => <button key={item.slug} type="button" aria-label={`Slide ${position + 1}: ${item.title}`} aria-pressed={position === index} onClick={() => setIndex(position)}><span /></button>)}</div>
  </section>;
}
