import { Sparkles } from 'lucide-react';
import starbucksImg from '../assets/images/starbucks.png';
import './FeaturedProject.css';

export default function FeaturedProject() {
  return (
    <section className="featured" id="projetos">
      <div className="featured__inner container">
        <div className="featured__image-stack">
          <div className="featured__frame featured__frame--1" />
          <div className="featured__frame featured__frame--2" />
          <div className="featured__frame featured__frame--3" />
          <div className="featured__image">
            <img src={starbucksImg} alt="Starbucks campaign" />
          </div>
        </div>

        <div className="featured__content">
          <span className="featured__tag">
            <Sparkles size={12} />
            destaque
          </span>

          <h2 className="featured__title">Starbucks</h2>

          <p className="featured__description">
            Campanha natalina com collab especial de artistas locais que desenvolveram as embalagens dos produtos.
          </p>

          <a href="#contato" className="featured__link">
            Ver Detalhes
            <span className="featured__link-line"></span>
          </a>
        </div>
      </div>
    </section>
  );
}
