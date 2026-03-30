import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ChevronRight, X, Plus, Mail } from 'lucide-react';
import './Simulador.css';

const PROJECT_TYPES = [
  'Campanha Publicitária',
  'Branding',
  'Social Media',
  'Vídeo Institucional',
];

const SERVICES = [
  { id: 'fotografia', label: 'Fotografia', price: 2500, recommended: false },
  { id: 'direcao-arte', label: 'Direção de Arte', price: 3800, recommended: true },
  { id: 'locacao', label: 'Locação', price: 1500, recommended: true },
  { id: 'modelos', label: '02 Modelos', price: 2000, recommended: true },
  { id: 'videografia', label: 'Videografia', price: 4500, recommended: false },
  { id: 'edicao', label: 'Edição', price: 1800, recommended: false },
  { id: 'campanha', label: 'Campanha Publicitária', price: 5000, recommended: true },
];

const RECOMMENDED_IDS = ['direcao-arte', 'locacao', 'modelos', 'campanha'];

export default function Simulador() {
  const [projectType, setProjectType] = useState('Campanha Publicitária');
  const [selected, setSelected] = useState(['campanha']);
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const breakdown = useMemo(() => {
    return SERVICES.filter((s) => selected.includes(s.id));
  }, [selected]);

  const total = useMemo(() => {
    return breakdown.reduce((sum, s) => sum + s.price, 0);
  }, [breakdown]);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
    }).format(val);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const recommended = SERVICES.filter((s) => RECOMMENDED_IDS.includes(s.id));
  const others = SERVICES.filter((s) => !RECOMMENDED_IDS.includes(s.id));

  return (
    <main className="simulador" id="simulador-page">
      <div className="simulador__inner container">
        {/* Breadcrumb */}
        <nav className="simulador__breadcrumb" id="breadcrumb">
          <Link to="/" className="simulador__breadcrumb-link">Home</Link>
          <ChevronRight size={14} />
          <span className="simulador__breadcrumb-current">Simulador</span>
        </nav>

        <div className="simulador__grid">
          {/* Left Column */}
          <div className="simulador__left">
            <h1 className="simulador__title" id="simulador-title">
              <Clock size={24} />
              Simulador de Orçamento
            </h1>

            {/* Project Type */}
            <div className="simulador__field">
              <label className="simulador__label" htmlFor="project-type">
                Tipo de Projeto <span className="simulador__required">*</span>
              </label>
              <div className="simulador__select-wrapper">
                <select
                  id="project-type"
                  className="simulador__select"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Recommended Services */}
            <div className="simulador__section">
              <h3 className="simulador__section-title">Recomendado</h3>
              <div className="simulador__services-grid">
                {recommended.map((service) => (
                  <button
                    key={service.id}
                    className={`simulador__service-card ${selected.includes(service.id) ? 'simulador__service-card--selected' : ''}`}
                    onClick={() => toggleService(service.id)}
                    id={`service-${service.id}`}
                  >
                    {selected.includes(service.id) && (
                      <span className="simulador__service-remove">
                        <X size={14} />
                      </span>
                    )}
                    <span className="simulador__service-label">{service.label}</span>
                  </button>
                ))}

                {/* Other services */}
                {others.map((service) => (
                  <button
                    key={service.id}
                    className={`simulador__service-card ${selected.includes(service.id) ? 'simulador__service-card--selected' : ''}`}
                    onClick={() => toggleService(service.id)}
                    id={`service-${service.id}`}
                  >
                    {selected.includes(service.id) ? (
                      <span className="simulador__service-remove">
                        <X size={14} />
                      </span>
                    ) : (
                      <span className="simulador__service-add">
                        <Plus size={14} />
                      </span>
                    )}
                    <span className="simulador__service-label">{service.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Summary */}
          <div className="simulador__right">
            <p className="simulador__hint">
              Escolha o serviço desejado, preencha os dados conforme seu interesse e tenha uma previsão do valor aproximado.
            </p>

            <div className="simulador__summary" id="price-summary">
              <h3 className="simulador__summary-label">Total</h3>
              <div className="simulador__summary-total">
                {formatCurrency(total)}
              </div>

              <div className="simulador__breakdown">
                {SERVICES.map((service) => (
                  <div className="simulador__breakdown-item" key={service.id}>
                    <span>+ {service.label}</span>
                    <span>{formatCurrency(selected.includes(service.id) ? service.price : 0)}</span>
                  </div>
                ))}
              </div>

              <button
                className="simulador__submit"
                onClick={handleSubmit}
                id="submit-proposal"
              >
                <Mail size={16} />
                {submitted ? 'Proposta Enviada!' : 'Enviar Proposta'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
