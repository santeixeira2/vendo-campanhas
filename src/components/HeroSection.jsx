import { useState, useEffect, useCallback } from 'react';
import { Sparkles } from 'lucide-react';
import hero1 from '../assets/images/hero-1.png';
import hero2 from '../assets/images/hero-2.png';
import hero3 from '../assets/images/hero-3.png';
import './HeroSection.css';

const slides = [
  {
    tags: ['newww', 'campanha de lançamento'],
    title: 'SK888',
    description: 'A maior marca do momento tem nome e sua última campanha foi totalmente desenvolvida pela nossa equipe.',
    images: [hero1, hero2, hero3],
  },
  {
    tags: ['destaque', 'campanha digital'],
    title: 'NOVA ERA',
    description: 'Uma campanha inovadora que redefiniu os padrões do mercado com criatividade e estratégia.',
    images: [hero2, hero3, hero1],
  },
  {
    tags: ['trending', 'branding'],
    title: 'URBAN',
    description: 'Conectando marcas ao estilo urbano com autenticidade e impacto visual incomparável.',
    images: [hero3, hero1, hero2],
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback((idx) => {
    if (isAnimating || idx === current) return;
    setIsAnimating(true);
    setCurrent(idx);
    setTimeout(() => setIsAnimating(false), 700);
  }, [isAnimating, current]);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [current, goTo]);

  const slide = slides[current];

  return (
    <section className="hero" id="hero">
      <div className="hero__inner container">
        <div className="hero__content">
          <div className="hero__tags" key={`tags-${current}`}>
            {slide.tags.map((tag, i) => (
              <span
                className={`hero__tag ${i % 2 === 1 ? 'hero__tag--pink' : ''}`}
                key={tag}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <Sparkles size={12} />
                {tag}
              </span>
            ))}
          </div>

          <h1 className="hero__title" key={`title-${current}`}>
            {slide.title}
          </h1>

          <p className="hero__description" key={`desc-${current}`}>
            {slide.description}
          </p>

          <a href="#projetos" className="hero__link">
            Ver Detalhes
            <span className="hero__link-line"></span>
          </a>
        </div>

        <div className="hero__gallery" key={`gallery-${current}`}>
          <div className="hero__gallery-stack">
            {slide.images.map((img, i) => (
              <div
                className={`hero__gallery-card hero__gallery-card--${i + 1}`}
                key={i}
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <img src={img} alt={`Campaign photo ${i + 1}`} />
              </div>
            ))}
            <div className="hero__gallery-decoration">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M16 0L19.5 12.5L32 16L19.5 19.5L16 32L12.5 19.5L0 16L12.5 12.5L16 0Z" fill="var(--color-accent-pink)" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero__dot ${i === current ? 'hero__dot--active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            id={`hero-dot-${i}`}
          />
        ))}
      </div>

      <div className="hero__bg-glow hero__bg-glow--green" />
      <div className="hero__bg-glow hero__bg-glow--pink" />
    </section>
  );
}
