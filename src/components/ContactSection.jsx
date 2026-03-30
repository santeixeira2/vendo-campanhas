import { useState } from 'react';
import { CalendarClock, Mail } from 'lucide-react';
import './ContactSection.css';

export default function ContactSection() {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    celular: '',
    empresa: '',
    mensagem: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ nome: '', email: '', celular: '', empresa: '', mensagem: '' });
  };

  return (
    <section className="contact" id="contato">
      <div className="contact__inner container">
        <div className="contact__info">
          <h2 className="contact__heading">Contato</h2>
          <p className="contact__text">
            Deseja ter um primeiro contato mais direto?
          </p>
          <p className="contact__text">
            Confira nossa agenda abaixo e marque um encontro com a gente.
          </p>
          <a href="#" className="contact__schedule" id="schedule-link">
            <CalendarClock size={16} />
            Marcar Horário
            <span className="contact__schedule-line"></span>
          </a>
        </div>

        <form className="contact__form" onSubmit={handleSubmit} id="contact-form">
          <div className="contact__form-row">
            <div className="contact__field">
              <label className="contact__label" htmlFor="contact-nome">
                Nome <span className="contact__required">*</span>
              </label>
              <input
                type="text"
                id="contact-nome"
                name="nome"
                className="contact__input"
                placeholder="João dos Santos"
                value={form.nome}
                onChange={handleChange}
                required
              />
            </div>
            <div className="contact__field">
              <label className="contact__label" htmlFor="contact-email">
                E-mail <span className="contact__required">*</span>
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                className="contact__input"
                placeholder="Seu melhor e-mail..."
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="contact__form-row">
            <div className="contact__field">
              <label className="contact__label" htmlFor="contact-celular">
                Celular <span className="contact__required">*</span>
              </label>
              <input
                type="tel"
                id="contact-celular"
                name="celular"
                className="contact__input"
                placeholder="(00) 0 0000-0000"
                value={form.celular}
                onChange={handleChange}
                required
              />
            </div>
            <div className="contact__field">
              <label className="contact__label" htmlFor="contact-empresa">
                Empresa
              </label>
              <input
                type="text"
                id="contact-empresa"
                name="empresa"
                className="contact__input"
                placeholder="Em que empresa você trabalha?"
                value={form.empresa}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="contact__field contact__field--full">
            <label className="contact__label" htmlFor="contact-mensagem">
              Mensagem <span className="contact__required">*</span>
            </label>
            <textarea
              id="contact-mensagem"
              name="mensagem"
              className="contact__input contact__textarea"
              placeholder="Sua mensagem aqui..."
              rows="5"
              value={form.mensagem}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact__form-actions">
            <button type="submit" className="contact__submit" id="contact-submit">
              <Mail size={16} />
              {submitted ? 'Enviado!' : 'Enviar Mensagem'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
