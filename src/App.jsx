import { useState } from 'react';
import {
  Phone,
  MapPin,
  Truck,
  ShieldCheck,
  Handshake,
  ArrowRight,
  CheckCircle2,
  Building2,
  UtensilsCrossed,
  ShoppingBag,
  Store,
  AtSign,
  Menu,
  X,
  PackageCheck,
  Clock,
} from 'lucide-react';
import { assets, MARCAS_LOGOS } from './assets/images';

const CATEGORIAS = [
  {
    titulo: 'Carnes Bovinas e Suínas',
    descricao:
      'Cortes selecionados e peças com procedência garantida para açougues, mercados e cozinhas profissionais.',
  },
  {
    titulo: 'Aves e Cortes',
    descricao:
      'Giro rápido e abastecimento constante em frangos inteiros e cortes resfriados ou congelados.',
  },
  {
    titulo: 'Peixes e Pescados',
    descricao:
      'Linha de pescados com controle rigoroso de temperatura e qualidade para o seu ponto de venda.',
  },
  {
    titulo: 'Embutidos, Queijos e Food Service',
    descricao:
      'Calabresa, bacon, queijos fatiados, requeijão, cream cheese, farinha panko e insumos para cardápio.',
  },
];

const DESTAQUES = [
  {
    imagem: assets.produtos.santaMaria,
    tag: 'Laticínios & Food Service',
    titulo: 'Linha Santa Maria & Cream Cheese',
    descricao: 'Mais sabor e cremosidade para lanchonetes, pizzarias, hamburguerias e padarias.',
  },
  {
    imagem: assets.produtos.sulMontti,
    tag: 'Embutidos',
    titulo: 'Bacon e Calabresa SulMontti',
    descricao: 'Bacon cozido fatiado e linguiça calabresa defumada em embalagens ideais para comércio.',
  },
  {
    imagem: assets.produtos.davaca,
    tag: 'Queijos & Frios',
    titulo: 'Linha Completa Davaca',
    descricao: 'Queijo mussarela, prato, parmesão e requeijão cremoso com alto giro no varejo.',
  },
  {
    imagem: assets.produtos.delamarie,
    tag: 'Empanados & Insumos',
    titulo: 'Linha De La Marie',
    descricao: 'Farinha panko, farinha de rosca, cebola crispy e purê de batata em flocos.',
  },
];

const SEGMENTOS = [
  {
    icone: Store,
    titulo: 'Supermercados e Mercadinhos',
    texto: 'Mix de marcas que o consumidor já conhece e procura todo dia.',
  },
  {
    icone: ShoppingBag,
    titulo: 'Padarias e Delicatessens',
    texto: 'Frios, queijos, laticínios e insumos com reposição ágil.',
  },
  {
    icone: UtensilsCrossed,
    titulo: 'Restaurantes e Hamburguerias',
    texto: 'Carnes, embutidos e produtos food service para padronizar seu cardápio.',
  },
  {
    icone: Building2,
    titulo: 'Hotéis e Cozinhas Industriais',
    texto: 'Atendimento comercial dedicado e entrega programada para sua operação.',
  },
];

export default function App() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [form, setForm] = useState({
    nome: '',
    empresa: '',
    telefone: '',
    segmento: 'Supermercado / Mercadinho',
    mensagem: '',
  });
  const [enviado, setEnviado] = useState(false);

  function selecionarProduto(titulo) {
    setForm((prev) => ({
      ...prev,
      mensagem: `Olá! Gostaria de solicitar cotação no atacado para: ${titulo}.`,
    }));
    const el = document.getElementById('contato');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setEnviado(true);
  }

  return (
    <div>
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#inicio" className="brand-link" aria-label="Penaforte Alimentos">
            <img src={assets.logo} alt="Penaforte" className="brand-logo" />
            <span className="brand-sub">ALIMENTOS</span>
          </a>

          <nav className="nav-links">
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre</a>
            <a href="#produtos">Produtos</a>
            <a href="#marcas">Marcas</a>
            <a href="#contato">Contato</a>
          </nav>

          <div className="nav-actions">
            <a href="#contato" className="btn btn-white">
              Solicitar Cotação
            </a>
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuAberto(!menuAberto)}
              aria-label="Abrir menu"
            >
              {menuAberto ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuAberto && (
          <div className="mobile-menu">
            <a href="#inicio" onClick={() => setMenuAberto(false)}>Início</a>
            <a href="#sobre" onClick={() => setMenuAberto(false)}>Sobre</a>
            <a href="#produtos" onClick={() => setMenuAberto(false)}>Produtos</a>
            <a href="#marcas" onClick={() => setMenuAberto(false)}>Marcas</a>
            <a href="#contato" onClick={() => setMenuAberto(false)}>Contato</a>
          </div>
        )}
      </header>

      <section id="inicio" className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-badge">
              <MapPin size={15} />
              <span>Desde 2010 • Carpina e Região</span>
            </div>
            <h1>Abastecimento completo em alimentos para o seu negócio</h1>
            <p>
              Somos uma distribuidora atacadista com 16 anos de experiência atendendo
              supermercados, padarias, açougues, restaurantes e hotéis com qualidade
              garantida e entrega ágil.
            </p>
            <div className="hero-cta">
              <a href="#contato" className="btn btn-white">
                Falar com Representante
                <ArrowRight size={17} />
              </a>
              <a href="#produtos" className="btn btn-outline-white">
                Ver Linhas de Produtos
              </a>
            </div>
            <div className="hero-highlights">
              <span>
                <CheckCircle2 size={16} /> Carnes, aves, peixes e embutidos
              </span>
              <span>
                <CheckCircle2 size={16} /> Marcas líderes no estoque
              </span>
              <span>
                <CheckCircle2 size={16} /> Atendimento B2B direto
              </span>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-card">
              <img
                src={assets.hero}
                alt="Caminhão da Penaforte Alimentos na estrada"
              />
            </div>
            <div className="hero-floating">
              <Truck size={24} color="#f97316" />
              <div>
                <strong>Logística e Entrega Ágil</strong>
                <small>Atendendo Carpina e toda a região</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          <div className="stat-item">
            <strong>Desde 2010</strong>
            <span>16 anos de atuação no comércio atacadista de alimentos</span>
          </div>
          <div className="stat-item">
            <strong>Matriz & Filial</strong>
            <span>Estrutura própria consolidada em Carpina - PE</span>
          </div>
          <div className="stat-item">
            <strong>12+ Marcas</strong>
            <span>Grandes frigoríficos e marcas que giram rápido</span>
          </div>
          <div className="stat-item">
            <strong>Atendimento B2B</strong>
            <span>Representantes dedicados para o seu comércio</span>
          </div>
        </div>
      </section>

      <section id="sobre" className="section">
        <div className="container about-grid">
          <div className="about-photo">
            <img
              src={assets.fachada}
              alt="Fachada da Penaforte Alimentos em Carpina - PE"
            />
            <div className="about-photo-caption">
              <MapPin size={16} color="#f97316" />
              <span>Av. Profa. Amélia Lemos, 425 — Carpina, Pernambuco</span>
            </div>
          </div>

          <div>
            <span className="eyebrow">Quem é a Penaforte</span>
            <h2>Parceira de confiança para abastecer o seu comércio</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>
              Fundada em 2010 em Carpina-PE, a Penaforte Comércio e Distribuição de
              Alimentos nasceu com o propósito de oferecer variedade, preço justo no
              atacado e um atendimento que realmente entende a rotina de quem vende todo dia.
            </p>

            <div className="about-list">
              <div className="about-item">
                <div className="icon-box">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4>Qualidade e Procedência</h4>
                  <p>Produtos selecionados de grandes frigoríficos e marcas reconhecidas.</p>
                </div>
              </div>
              <div className="about-item">
                <div className="icon-box">
                  <Truck size={20} />
                </div>
                <div>
                  <h4>Entrega Eficiente</h4>
                  <p>Agilidade na separação e entrega para não faltar mercadoria no seu estoque.</p>
                </div>
              </div>
              <div className="about-item">
                <div className="icon-box">
                  <Handshake size={20} />
                </div>
                <div>
                  <h4>Atendimento Próximo</h4>
                  <p>Fale direto com nossos representantes comerciais para montar seu pedido.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="produtos" className="section section-gray">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">O que temos para você</span>
            <h2>Diversidade completa para o seu estoque</h2>
            <p>
              Trabalhamos com linhas essenciais para varejo e food service, mantendo
              estoque preparado para pedidos recorrentes.
            </p>
          </div>

          <div className="categories-grid">
            {CATEGORIAS.map((cat) => (
              <div key={cat.titulo} className="category-card">
                <h3>{cat.titulo}</h3>
                <p>{cat.descricao}</p>
              </div>
            ))}
          </div>

          <h3 className="showcase-title">
            <PackageCheck size={22} color="#bc360f" />
            Destaques em Estoque
          </h3>

          <div className="showcase-grid">
            {DESTAQUES.map((item) => (
              <article key={item.titulo} className="product-card">
                <img src={item.imagem} alt={item.titulo} />
                <div className="product-body">
                  <span className="product-tag">{item.tag}</span>
                  <h3>{item.titulo}</h3>
                  <p>{item.descricao}</p>
                  <button
                    type="button"
                    className="product-link"
                    style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                    onClick={() => selecionarProduto(item.titulo)}
                  >
                    Cotar no atacado <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="marcas" className="section">
        <div className="container">
          <div className="section-header centered" style={{ marginBottom: '12px' }}>
            <span className="eyebrow">Marcas Parceiras</span>
            <h2>As marcas que você confia, o estoque que o seu comércio precisa</h2>
            <p>
              Aqui não é só mais um distribuidor. É onde o seu comércio encontra as
              marcas que giram rápido e fidelizam o cliente, com entrega rápida e
              qualidade garantida pra você vender sem preocupação.
            </p>
          </div>

          <div className="brands-carousel-wrap" aria-label="Carrossel de marcas parceiras">
            <div className="brands-track">
              {[...MARCAS_LOGOS, ...MARCAS_LOGOS].map((marca, idx) => (
                <div key={`${marca.nome}-${idx}`} className="brand-logo-card" title={marca.nome}>
                  <img src={marca.logo} alt={marca.nome} />
                </div>
              ))}
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <a href="#contato" className="btn btn-brand">
              Consultar Tabela Comercial
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="section section-brand">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Quem Atendemos</span>
            <h2>Soluções sob medida para cada tipo de negócio</h2>
            <p>
              Do pequeno mercadinho ao grande restaurante, nossa equipe comercial ajuda
              a escolher os itens ideais para o seu público.
            </p>
          </div>

          <div className="segments-grid">
            {SEGMENTOS.map((seg) => {
              const Icone = seg.icone;
              return (
                <div key={seg.titulo} className="segment-card">
                  <Icone size={26} />
                  <h3>{seg.titulo}</h3>
                  <p>{seg.texto}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contato" className="section section-gray">
        <div className="container contact-grid">
          <div>
            <div className="section-header" style={{ marginBottom: '26px' }}>
              <span className="eyebrow">Fale Conosco</span>
              <h2>Solicite uma cotação para o seu comércio</h2>
              <p>
                Entre em contato pelos nossos telefones ou envie uma mensagem para
                falar com um representante da Penaforte Alimentos.
              </p>
            </div>

            <div className="contact-info">
              <div className="contact-box">
                <div className="icon-box">
                  <Phone size={20} />
                </div>
                <div>
                  <h4>Telefones e WhatsApp para Cotação</h4>
                  <a href="https://wa.me/5581997570205" target="_blank" rel="noreferrer">
                    (81) 99757-0205
                  </a>
                  <a href="https://wa.me/5581997570196" target="_blank" rel="noreferrer">
                    (81) 99757-0196
                  </a>
                  <a href="tel:558136214453">(81) 3621-4453 (Fixo)</a>
                </div>
              </div>

              <div className="contact-box">
                <div className="icon-box">
                  <Clock size={20} />
                </div>
                <div>
                  <h4>Horário de Atendimento</h4>
                  <p>
                    Segunda a sexta: 8h às 18h
                    <br />
                    Sábado: 8h às 12h
                  </p>
                </div>
              </div>

              <div className="contact-box">
                <div className="icon-box">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4>Endereço</h4>
                  <p>
                    Rua Professora Amélia Lemos, 425 — Santa Cruz / São José
                    <br />
                    Carpina - PE, CEP 55811-220
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Penaforte+Alimentos+Carpina+PE"
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: 'var(--brand)', fontWeight: 600, marginTop: '6px' }}
                  >
                    Abrir no Google Maps →
                  </a>
                </div>
              </div>

              <div className="contact-box">
                <div className="icon-box">
                  <AtSign size={20} />
                </div>
                <div>
                  <h4>Redes Sociais</h4>
                  <a
                    href="https://www.instagram.com/penafortealimentos/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    @penafortealimentos
                  </a>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Pedido de Cotação Rápida</h3>
            <p>Preencha os dados abaixo e nossa equipe retorna para atender seu negócio.</p>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="nome">Seu nome</label>
                <input
                  id="nome"
                  type="text"
                  required
                  placeholder="Ex: João Silva"
                  value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="empresa">Nome do comércio</label>
                <input
                  id="empresa"
                  type="text"
                  required
                  placeholder="Ex: Mercadinho Central"
                  value={form.empresa}
                  onChange={(e) => setForm({ ...form, empresa: e.target.value })}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="telefone">WhatsApp / Telefone</label>
                <input
                  id="telefone"
                  type="tel"
                  required
                  placeholder="(81) 9 0000-0000"
                  value={form.telefone}
                  onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="segmento">Segmento</label>
                <select
                  id="segmento"
                  value={form.segmento}
                  onChange={(e) => setForm({ ...form, segmento: e.target.value })}
                >
                  <option>Supermercado / Mercadinho</option>
                  <option>Padaria / Lanchonete</option>
                  <option>Restaurante / Hamburgueria</option>
                  <option>Açougue / Frigorífico</option>
                  <option>Hotel / Outros</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="mensagem">O que você precisa cotar?</label>
              <textarea
                id="mensagem"
                rows="4"
                required
                placeholder="Informe os produtos ou marcas de interesse..."
                value={form.mensagem}
                onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-brand" style={{ width: '100%' }}>
              Enviar Solicitação de Cotação
              <ArrowRight size={17} />
            </button>

            {enviado && (
              <div className="form-feedback">
                Solicitação registrada neste protótipo! Em produção, esta mensagem pode ir
                direto para o WhatsApp comercial ou e-mail da Penaforte Alimentos.
              </div>
            )}
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div className="brand-link">
              <img src={assets.logo} alt="Penaforte" className="brand-logo" />
              <span className="brand-sub">ALIMENTOS</span>
            </div>
            <div style={{ fontSize: '14px' }}>
              Penaforte Comércio e Distribuição de Alimentos Ltda. • (81) 99757-0205 / (81) 99757-0196
            </div>
          </div>
          <div className="footer-bottom">
            <span>CNPJ: 12.848.171/0001-54 • Carpina - Pernambuco</span>
            <span>Protótipo institucional desenvolvido para apresentação comercial</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
