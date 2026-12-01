/**
 * @title Guia Interativo - Performance de Vendas
 * @description Porta de entrada inteligente com buscador semântico, storytelling da arquitetura de painéis e fluxo de solicitação de viabilidade.
 */

import { LitElement, html } from 'https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js';

export const elementName = 'guia-performance-vendas';

const CONTATO_VIABILIDADE = 'lucas@totvs.com.br';

const DASHBOARDS_DB = [
  // PILARES
  {
    id: 'performance-vendas',
    tipo: 'pilar',
    nome: 'Performance de Vendas',
    foco: 'TIPO DE RECEITA',
    desc: 'Visão macro da produção, meta, atingimento e ticket médio, separados por linha de receita (SaaS, CDU, etc).',
    tags: ['receita', 'produção', 'meta', 'atingimento', 'volume', 'ticket médio', 'saas', 'cdu', 'recorrente', 'geral', 'resultado'],
    url: '?dash=performance-vendas',
    previewPath: '/apps/Performance_vendas/app.js'
  },
  {
    id: 'performance-segmentos',
    tipo: 'pilar',
    nome: 'Performance dos Segmentos V2',
    foco: 'SEGMENTO',
    desc: 'Análise de atingimento, crescimento ano contra ano (YoY) e delta orçado pelas grandes verticais da companhia.',
    tags: ['segmento', 'atingimento', 'yoy', 'orçado', 'setor', 'industria', 'crescimento', 'vertical', 'manufatura', 'varejo', 'servicos'],
    url: '?dash=performance-segmentos',
    previewPath: '/apps/Performance_segmentos_v2/app.js'
  },
  {
    id: 'performance-unidades',
    tipo: 'pilar',
    nome: 'Performance das Unidades',
    foco: 'TIPO DE UNIDADE',
    desc: 'Raio-X volumétrico comparando o desempenho macro entre os canais de distribuição.',
    tags: ['unidade', 'filial', 'franquia', 'canal', 'volume', 'delta', 'distribuição', 'atingimento canais'],
    url: '?dash=performance-unidades',
    previewPath: '/apps/Performance_unidades/app.js'
  },
  {
    id: 'composicao-vendas',
    tipo: 'pilar',
    nome: 'Composição das Vendas V2',
    foco: 'TIPO DE VENDA',
    desc: 'Cockpit executivo detalhando o comportamento de vendas para a Base vs Novos Clientes e histórico de 13 meses.',
    tags: ['composição', 'tipo de venda', 'base', 'novo', 'new name', 'histórico', '13m', 'rosca', 'cockpit'],
    url: '?dash=composicao-vendas',
    previewPath: '/apps/Composicao_vendas_v2/app.js'
  },

  // COMPLEMENTARES
  {
    id: 'subsegmentos',
    tipo: 'comp',
    nome: 'Performance dos Subsegmentos',
    foco: 'ZOOM EM SEGMENTO',
    desc: 'Aprofundamento da produção, YoY e representatividade na granularidade de subsegmentos.',
    tags: ['subsegmento', 'produção', 'yoy', 'rep', 'detalhe segmento', 'micro'],
    url: '?dash=subsegmentos',
    previewPath: '/apps/Performance_subsegmentos/app.js'
  },
  {
    id: 'unidades-analitico',
    tipo: 'comp',
    nome: 'Unidades Analítico',
    foco: 'ZOOM EM CANAIS',
    desc: 'Abertura fina por Filiais, Franquias, Verticais e MI Internacional, cruzando metas e realizados locais.',
    tags: ['unidade analitico', 'filial detalhe', 'franquia detalhe', 'vertical', 'mi internacional', 'operação externa'],
    url: '?dash=unidades-analitico',
    previewPath: '/apps/Unidades_analitico/app.js'
  },
  {
    id: 'ofertas-analitico',
    tipo: 'comp',
    nome: 'Ofertas Analíticas',
    foco: 'PRODUTO',
    desc: 'Acompanhamento do mix de produtos vendidos (Ofertas Core, Intera, etc) e flutuação de Ticket Médio.',
    tags: ['oferta', 'produto', 'core', 'intera', 'ticket médio', 'mix', 'venda produto', 'software'],
    url: '?dash=ofertas-analitico',
    previewPath: '/apps/Ofertas_analiticos/app.js'
  },
  {
    id: 'curva-abc',
    tipo: 'comp',
    nome: 'Curva ABC de Vendas',
    foco: 'PORTFÓLIO',
    desc: 'Análise de Pareto (80/20) para identificar as ofertas ou unidades que concentram o maior volume de receita.',
    tags: ['curva abc', 'pareto', 'concentração', 'volume', 'portfolio', '80/20', 'curva a', 'curva b', 'curva c'],
    url: '?dash=curva-abc',
    previewPath: '/apps/Curva_abc/app.js'
  },
  {
    id: 'ranking-clientes',
    tipo: 'comp',
    nome: 'Ranking de Clientes',
    foco: 'CONTAS',
    desc: 'Top 5 contas do período em receita CDU e Recorrente, comparando Base vs Novo e detalhando ofertas associadas.',
    tags: ['ranking', 'cliente', 'top 5', 'cdu', 'recorrente', 'conta', 'maiores vendas', 'big deals'],
    url: '?dash=ranking-clientes',
    previewPath: '/apps/Ranking_clientes/app.js'
  },

  // WIP
  {
    id: 'parceiros',
    tipo: 'wip',
    nome: 'Parceiros Homologados',
    foco: 'CANAIS INDIRETOS',
    desc: 'Dados de parceiros ainda não disponibilizados no Looker.',
    tags: ['parceiro', 'homologado', 'canal indireto', 'terceiros'],
    url: '?dash=parceiros'
  },
  {
    id: 'producao-churn',
    tipo: 'wip',
    nome: 'Produção x Churn',
    foco: 'RETENÇÃO',
    desc: 'Métricas de cancelamento (Churn) ainda não refletidas no Looker.',
    tags: ['churn', 'cancelamento', 'evasão', 'perda', 'retenção', 'saída'],
    url: '?dash=producao-churn'
  }
];

const PERGUNTAS_RAPIDAS = [
  "Como foi a venda de franquias vs filiais?",
  "Quais produtos concentram 80% da receita?",
  "Quero ver o atingimento da Manufatura ano contra ano",
  "Top 5 maiores vendas do mês",
  "Como foi o mix de Base vs Novos clientes?"
];

export class GuiaPerformanceVendas extends LitElement {
  static properties = {
    termoBusca: { type: String },
    avisoPreview: { type: String },
    emailCopiado: { type: Boolean },
    modalViabilidadeAberto: { type: Boolean },
    solicitacaoTema: { type: String },
    solicitacaoJustificativa: { type: String },
    solicitacaoEnviada: { type: Boolean },
    textoSolicitacaoCopiado: { type: Boolean }
  };

  constructor() {
    super();
    this.termoBusca = '';
    this.avisoPreview = '';
    this.emailCopiado = false;
    this.modalViabilidadeAberto = false;
    this.solicitacaoTema = '';
    this.solicitacaoJustificativa = '';
    this.solicitacaoEnviada = false;
    this.textoSolicitacaoCopiado = false;
    this.isInPreviewSandbox = window.self !== window.top || window.location.protocol === 'about:';

    this._onKeyDown = (e) => {
      if (e.key === 'Escape' && this.modalViabilidadeAberto) {
        this.fecharModalViabilidade();
      }
    };
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('keydown', this._onKeyDown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this._onKeyDown);
  }

  buscarDashboards() {
    const termo = (this.termoBusca || '').trim().toLowerCase();
    if (!termo) return [];

    const normalize = (str) => str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const termoNorm = normalize(termo);

    const stopWords = new Set(['de', 'da', 'do', 'dos', 'das', 'em', 'no', 'na', 'para', 'com', 'como', 'quero', 'ver', 'o', 'a', 'os', 'as', 'foi', 'sao', 'quais', 'qual', 'vs']);
    const palavras = termoNorm.replace(/[.,/?!]/g, '')
                              .split(/\s+/)
                              .filter(p => !stopWords.has(p) && p.length > 1);

    const resultados = DASHBOARDS_DB.map(dash => {
      let score = 0;
      const nomeNorm = normalize(dash.nome);
      const focoNorm = normalize(dash.foco);
      const descNorm = normalize(dash.desc);

      palavras.forEach(p => {
        if (nomeNorm.includes(p)) score += 10;
        if (focoNorm.includes(p)) score += 8;

        dash.tags.forEach(tag => {
          const tagNorm = normalize(tag);
          if (tagNorm.includes(p) || p.includes(tagNorm)) score += 5;
        });

        if (descNorm.includes(p)) score += 2;
      });

      return { ...dash, score };
    }).filter(d => d.score > 0).sort((a, b) => b.score - a.score);

    return resultados;
  }

  setPergunta(pergunta) {
    this.termoBusca = pergunta;
    this.avisoPreview = '';
    this.requestUpdate();
  }

  abrirPainel(dash, e) {
    if (this.isInPreviewSandbox) {
      e.preventDefault();
      this.avisoPreview = `Destino mapeado: "${dash.nome}" (${dash.previewPath}). No ambiente publicado (Vercel), este botão abre diretamente ${dash.url}.`;
      this.requestUpdate();
    }
  }

  copiarTexto(texto, flagProp) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).catch(() => this._fallbackCopy(texto));
    } else {
      this._fallbackCopy(texto);
    }
    this[flagProp] = true;
    this.requestUpdate();
    setTimeout(() => {
      this[flagProp] = false;
      this.requestUpdate();
    }, 2600);
  }

  _fallbackCopy(texto) {
    const ta = document.createElement('textarea');
    ta.value = texto;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
  }

  abrirModalViabilidade(temaInicial = '') {
    this.solicitacaoTema = temaInicial || this.termoBusca.trim();
    this.solicitacaoJustificativa = '';
    this.solicitacaoEnviada = false;
    this.textoSolicitacaoCopiado = false;
    this.modalViabilidadeAberto = true;
    this.requestUpdate();
  }

  fecharModalViabilidade() {
    this.modalViabilidadeAberto = false;
    this.requestUpdate();
  }

  registrarSolicitacao(e) {
    e.preventDefault();
    if (!this.solicitacaoTema.trim()) return;
    this.solicitacaoEnviada = true;
    this.requestUpdate();
  }

  getResumoSolicitacao() {
    return [
      `Para: ${CONTATO_VIABILIDADE}`,
      `Assunto: [Análise de Viabilidade - Hub Dashboards] ${this.solicitacaoTema.trim()}`,
      ``,
      `Olá Lucas,`,
      `Gostaria de solicitar uma análise de viabilidade para uma nova visão no Hub:`,
      `• Visão / Análise desejada: ${this.solicitacaoTema.trim()}`,
      `• Objetivo de negócio: ${this.solicitacaoJustificativa.trim() || 'Não detalhado'}`
    ].join('\n');
  }

  renderCard(dash, matchType = '') {
    const isWip = dash.tipo === 'wip';

    let matchBadge = '';
    if (matchType === 'best') {
      matchBadge = html`<span class="match-badge best">Melhor Resultado</span>`;
    } else if (matchType === 'related') {
      matchBadge = html`<span class="match-badge related">Relacionado</span>`;
    }

    return html`
      <div class="dash-card ${isWip ? 'wip' : ''} ${matchType}">
        ${matchBadge ? html`<div class="card-head">${matchBadge}</div>` : ''}
        <h3 class="card-title">${dash.nome}</h3>
        <p class="card-desc">${dash.desc}</p>

        <div class="card-foot">
          ${isWip
            ? html`<div class="btn-indisponivel">Aguardando dados no Looker</div>`
            : html`
                <a href="${dash.url}" class="btn-acessar" @click="${(e) => this.abrirPainel(dash, e)}">
                  <span>Acessar Painel</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              `
          }
        </div>
      </div>
    `;
  }

  renderCardViabilidade() {
    return html`
      <div class="dash-card suggest-card">
        <h3 class="card-title">Não encontrou a visão que precisa?</h3>
        <p class="card-desc">
          Caso precise de uma análise mais aprofundada que ainda não existe no Hub, solicite uma <strong>verificação de viabilidade</strong>. Avaliamos a disponibilidade dos dados e o impacto no negócio antes de seguir com a construção.
        </p>

        <div class="contact-strip">
          <span class="contact-lbl">Ponto focal:</span>
          <span class="contact-mail">${CONTATO_VIABILIDADE}</span>
          <button
            type="button"
            class="btn-copy-mail"
            @click="${() => this.copiarTexto(CONTATO_VIABILIDADE, 'emailCopiado')}"
            title="Copiar e-mail">
            ${this.emailCopiado ? '✓ Copiado' : 'Copiar'}
          </button>
        </div>

        <div class="card-foot">
          <button
            type="button"
            class="btn-solicitar"
            @click="${() => this.abrirModalViabilidade()}">
            <span>Solicitar Análise de Viabilidade</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    `;
  }

  renderModalViabilidade() {
    if (!this.modalViabilidadeAberto) return '';

    const resumo = this.getResumoSolicitacao();

    return html`
      <div class="modal-backdrop" @click="${() => this.fecharModalViabilidade()}">
        <div class="modal-box" @click="${(e) => e.stopPropagation()}">
          <div class="modal-header">
            <div>
              <span class="modal-kicker">GOVERNANÇA DE DASHBOARDS</span>
              <h3 class="modal-title">Solicitação de Análise de Viabilidade</h3>
            </div>
            <button type="button" class="modal-close" @click="${() => this.fecharModalViabilidade()}">✕</button>
          </div>

          <div class="modal-notice">
            ℹ️ <strong>Importante:</strong> O envio abre uma verificação junto ao time de BI (<strong>${CONTATO_VIABILIDADE}</strong>) para avaliar se os dados existem no Looker e se faz sentido seguir com o desenvolvimento.
          </div>

          ${!this.solicitacaoEnviada ? html`
            <form class="modal-form" @submit="${(e) => this.registrarSolicitacao(e)}">
              <label class="field-group">
                <span>Qual visão ou indicador você precisa? *</span>
                <input
                  type="text"
                  required
                  placeholder="Ex: Abertura de atingimento por gerente regional..."
                  .value="${this.solicitacaoTema}"
                  @input="${(e) => { this.solicitacaoTema = e.target.value; }}"
                />
              </label>

              <label class="field-group">
                <span>Qual pergunta de negócio isso ajuda a responder?</span>
                <textarea
                  rows="3"
                  placeholder="Descreva rapidamente o contexto ou decisão que essa visão apoia..."
                  .value="${this.solicitacaoJustificativa}"
                  @input="${(e) => { this.solicitacaoJustificativa = e.target.value; }}"
                ></textarea>
              </label>

              <div class="modal-actions">
                <button type="button" class="btn-sec" @click="${() => this.fecharModalViabilidade()}">Cancelar</button>
                <button type="submit" class="btn-pri">Gerar Solicitação</button>
              </div>
            </form>
          ` : html`
            <div class="modal-success">
              <div class="success-banner">
                ✅ Solicitação estruturada! Copie o texto abaixo e envie para <strong>${CONTATO_VIABILIDADE}</strong> para iniciar a verificação de viabilidade.
              </div>
              <pre class="resumo-pre">${resumo}</pre>
              <div class="modal-actions">
                <button
                  type="button"
                  class="btn-sec"
                  @click="${() => this.copiarTexto(CONTATO_VIABILIDADE, 'emailCopiado')}">
                  ${this.emailCopiado ? '✓ E-mail Copiado!' : `Copiar ${CONTATO_VIABILIDADE}`}
                </button>
                <button
                  type="button"
                  class="btn-pri"
                  @click="${() => this.copiarTexto(resumo, 'textoSolicitacaoCopiado')}">
                  ${this.textoSolicitacaoCopiado ? '✓ Mensagem Copiada!' : 'Copiar Mensagem Completa'}
                </button>
              </div>
            </div>
          `}
        </div>
      </div>
    `;
  }

  render() {
    const isBuscando = this.termoBusca.trim().length > 0;
    const resultados = this.buscarDashboards();

    const pilares = DASHBOARDS_DB.filter(d => d.tipo === 'pilar');
    const comps = DASHBOARDS_DB.filter(d => d.tipo === 'comp');
    const wips = DASHBOARDS_DB.filter(d => d.tipo === 'wip');

    return html`
      <style>
        * { box-sizing: border-box; }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .guia-container {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          background-color: #e2e8f0;
          min-height: 100vh;
          color: #0f172a;
          padding: 24px 28px 60px 28px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        /* HERO & BUSCA */
        .search-hero {
          background: #ffffff;
          border-radius: 16px;
          padding: 32px;
          box-shadow: 0 10px 30px -5px rgba(15, 23, 42, 0.08);
          border: 1px solid #cbd5e1;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .search-hero::before {
          content: "";
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 6px;
          background: linear-gradient(90deg, #0a192f 0%, #7c3aed 50%, #0ea5e9 100%);
        }

        .sh-title {
          font-size: 26px;
          font-weight: 900;
          color: #0f172a;
          margin: 10px 0 6px 0;
          letter-spacing: -0.5px;
        }

        .sh-subtitle {
          font-size: 14px;
          color: #475569;
          margin: 0 0 24px 0;
          max-width: 600px;
          line-height: 1.5;
        }

        .search-bar-wrap {
          position: relative;
          width: 100%;
          max-width: 640px;
          margin-bottom: 18px;
        }

        .search-bar-wrap svg {
          position: absolute;
          left: 18px;
          top: 50%;
          transform: translateY(-50%);
          color: #64748b;
          width: 20px;
          height: 20px;
        }

        .search-input {
          width: 100%;
          background: #f8fafc;
          border: 2px solid #cbd5e1;
          border-radius: 12px;
          padding: 16px 20px 16px 48px;
          font-size: 16px;
          font-weight: 600;
          color: #0f172a;
          outline: none;
          transition: all 0.2s ease;
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
        }

        .search-input:focus {
          border-color: #7c3aed;
          background: #ffffff;
          box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.1);
        }

        .clear-btn {
          position: absolute;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          background: #e2e8f0;
          border: none;
          width: 24px; height: 24px;
          border-radius: 50%;
          color: #475569;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .clear-btn:hover { background: #cbd5e1; color: #0f172a; }

        .quick-prompts {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          max-width: 800px;
        }

        .prompt-chip {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          color: #475569;
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 11.5px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s;
        }

        .prompt-chip:hover {
          background: #f3e8ff;
          border-color: #d8b4fe;
          color: #6d28d9;
        }

        .preview-toast {
          background: #0f172a;
          color: #f8fafc;
          border: 1.5px solid #7c3aed;
          border-radius: 10px;
          padding: 12px 18px;
          font-size: 13px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          animation: fadeIn 0.2s ease;
        }

        .preview-toast button {
          background: transparent;
          border: none;
          color: #94a3b8;
          font-weight: 800;
          cursor: pointer;
          font-size: 14px;
        }

        /* RESULTADOS DA BUSCA */
        .results-area {
          animation: fadeIn 0.3s ease;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .results-header {
          font-size: 16px;
          font-weight: 800;
          color: #172e4d;
          border-bottom: 2px solid #cbd5e1;
          padding-bottom: 8px;
        }

        .results-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 16px;
        }

        .no-results {
          background: #ffffff;
          border-radius: 12px;
          padding: 36px 24px;
          text-align: center;
          border: 1px dashed #cbd5e1;
          color: #475569;
          font-size: 14px;
          line-height: 1.55;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }

        /* STORYTELLING (PILARES E COMPLEMENTARES) */
        .story-section {
          animation: fadeIn 0.4s ease;
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 10px;
        }

        .story-header {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .story-num {
          background: #002b49;
          color: #ffffff;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 900;
        }

        .story-title {
          font-size: 18px;
          font-weight: 900;
          color: #0f172a;
          margin: 0;
          letter-spacing: -0.3px;
        }

        .story-desc {
          font-size: 13.5px;
          color: #475569;
          margin: 0 0 4px 40px;
          line-height: 1.5;
          max-width: 800px;
        }

        .story-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 16px;
          margin-left: 40px;
        }

        .story-grid.wip {
          grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
        }

        /* CARDS */
        .dash-card {
          background: #ffffff;
          border-radius: 12px;
          padding: 20px;
          border: 1px solid #cbd5e1;
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
          display: flex;
          flex-direction: column;
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
          position: relative;
        }

        .dash-card:hover:not(.wip) {
          transform: translateY(-3px);
          box-shadow: 0 10px 22px rgba(15, 23, 42, 0.08);
          border-color: #6366f1;
        }

        .dash-card.best {
          border: 2px solid #7c3aed;
          background: #faf5ff;
        }

        .dash-card.wip {
          background: #f8fafc;
          border-style: dashed;
          opacity: 0.88;
        }

        .dash-card.suggest-card {
          background: linear-gradient(180deg, #ffffff 0%, #faf5ff 100%);
          border: 1.5px dashed #a855f7;
        }

        .dash-card.suggest-card:hover {
          border-color: #7c3aed;
          box-shadow: 0 10px 24px rgba(124, 58, 237, 0.12);
        }

        .card-head {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          margin-bottom: 10px;
          gap: 8px;
        }

        .match-badge {
          font-size: 10px;
          font-weight: 800;
          padding: 3px 8px;
          border-radius: 6px;
        }
        .match-badge.best { background: #7c3aed; color: #fff; }
        .match-badge.related { background: #e2e8f0; color: #475569; }

        .card-title {
          font-size: 16px;
          font-weight: 900;
          color: #0f172a;
          margin: 0 0 8px 0;
          line-height: 1.25;
        }

        .card-desc {
          font-size: 12.5px;
          color: #475569;
          margin: 0 0 16px 0;
          line-height: 1.5;
          flex: 1;
        }

        .contact-strip {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 7px 10px;
          margin-bottom: 12px;
          font-size: 11.5px;
        }

        .contact-lbl {
          color: #64748b;
          font-weight: 700;
        }

        .contact-mail {
          color: #0f172a;
          font-weight: 800;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .btn-copy-mail {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          color: #475569;
          border-radius: 5px;
          padding: 2px 8px;
          font-size: 10.5px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.15s;
        }

        .btn-copy-mail:hover {
          border-color: #7c3aed;
          color: #7c3aed;
        }

        .card-foot {
          margin-top: auto;
        }

        .btn-acessar {
          width: 100%;
          background: #0f172a;
          color: #ffffff;
          border: none;
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          text-decoration: none;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-acessar:hover {
          background: #7c3aed;
        }

        .btn-solicitar {
          width: 100%;
          background: #7c3aed;
          color: #ffffff;
          border: none;
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
        }

        .btn-solicitar:hover {
          background: #6d28d9;
        }

        .btn-indisponivel {
          width: 100%;
          background: #e2e8f0;
          color: #64748b;
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 11.5px;
          font-weight: 700;
          text-align: center;
        }

        /* INFO AI LAYER */
        .ai-hint {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          color: #1e3a8a;
          padding: 12px;
          border-radius: 8px;
          font-size: 12.5px;
          font-weight: 600;
          margin-left: 40px;
          margin-bottom: 20px;
          max-width: 800px;
        }

        /* MODAL VIABILIDADE */
        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.55);
          backdrop-filter: blur(4px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeIn 0.18s ease;
        }

        .modal-box {
          background: #ffffff;
          border-radius: 16px;
          width: 100%;
          max-width: 520px;
          padding: 24px 26px;
          box-shadow: 0 24px 48px -12px rgba(15, 23, 42, 0.35);
          border: 1px solid #cbd5e1;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }

        .modal-kicker {
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 0.6px;
          color: #7c3aed;
          text-transform: uppercase;
        }

        .modal-title {
          margin: 2px 0 0 0;
          font-size: 18px;
          font-weight: 900;
          color: #0f172a;
        }

        .modal-close {
          background: #f1f5f9;
          border: none;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          color: #475569;
          font-weight: 800;
          cursor: pointer;
        }

        .modal-close:hover {
          background: #e2e8f0;
          color: #0f172a;
        }

        .modal-notice {
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          border-left: 4px solid #7c3aed;
          border-radius: 8px;
          padding: 10px 12px;
          font-size: 12px;
          color: #334155;
          line-height: 1.45;
        }

        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .field-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 12px;
          font-weight: 800;
          color: #1e293b;
        }

        .field-group input,
        .field-group textarea {
          width: 100%;
          border: 1.5px solid #cbd5e1;
          border-radius: 8px;
          padding: 10px 12px;
          font-family: inherit;
          font-size: 13px;
          color: #0f172a;
          background: #f8fafc;
          outline: none;
          resize: vertical;
        }

        .field-group input:focus,
        .field-group textarea:focus {
          border-color: #7c3aed;
          background: #ffffff;
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 4px;
        }

        .btn-sec {
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          color: #334155;
          padding: 9px 14px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
        }

        .btn-sec:hover {
          background: #e2e8f0;
        }

        .btn-pri {
          background: #7c3aed;
          border: none;
          color: #ffffff;
          padding: 9px 16px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
        }

        .btn-pri:hover {
          background: #6d28d9;
        }

        .modal-success {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .success-banner {
          background: #ecfdf5;
          border: 1px solid #a7f3d0;
          color: #065f46;
          padding: 10px 12px;
          border-radius: 8px;
          font-size: 12.5px;
          line-height: 1.45;
        }

        .resumo-pre {
          background: #0f172a;
          color: #e2e8f0;
          padding: 12px 14px;
          border-radius: 8px;
          font-size: 11.5px;
          line-height: 1.5;
          white-space: pre-wrap;
          margin: 0;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        }

        @media (max-width: 768px) {
          .story-desc, .story-grid, .ai-hint { margin-left: 0; }
        }
      </style>

      <div class="guia-container">

        <div class="search-hero">
          <h1 class="sh-title">O que você precisa analisar hoje?</h1>
          <p class="sh-subtitle">Digite sua dúvida de negócio, um KPI ou um filtro. Nosso motor inteligente indicará o painel exato para sua resposta.</p>

          <div class="search-bar-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              class="search-input"
              placeholder="Ex: atingimento de franquias yoy..."
              .value="${this.termoBusca}"
              @input="${(e) => this.setPergunta(e.target.value)}"
            />
            ${this.termoBusca ? html`
              <button class="clear-btn" @click="${() => this.setPergunta('')}">✕</button>
            ` : ''}
          </div>

          <div class="quick-prompts">
            ${PERGUNTAS_RAPIDAS.map(p => html`
              <button class="prompt-chip" @click="${() => this.setPergunta(p)}">${p}</button>
            `)}
          </div>
        </div>

        ${this.avisoPreview ? html`
          <div class="preview-toast">
            <span>🔗 ${this.avisoPreview}</span>
            <button @click="${() => { this.avisoPreview = ''; this.requestUpdate(); }}">✕</button>
          </div>
        ` : ''}

        ${isBuscando ? html`
          <div class="results-area">
            <div class="results-header">Resultados para "${this.termoBusca}"</div>
            ${resultados.length > 0 ? html`
              <div class="results-grid">
                ${resultados.map((d, i) => this.renderCard(d, i === 0 ? 'best' : 'related'))}
              </div>
            ` : html`
              <div class="no-results">
                <div style="font-size: 24px;">🕵️</div>
                <div>
                  Nenhum dashboard mapeado responde diretamente a <strong>"${this.termoBusca}"</strong>.<br/>
                  Você pode abrir uma solicitação para verificarmos a viabilidade de construir essa visão.
                </div>
                <button
                  type="button"
                  class="btn-solicitar"
                  style="width: auto; padding: 10px 20px;"
                  @click="${() => this.abrirModalViabilidade(this.termoBusca)}">
                  <span>Solicitar Análise de Viabilidade</span>
                </button>
              </div>
            `}
          </div>
        ` : html`
          <div class="story-section">
            <div class="story-header">
              <div class="story-num">1</div>
              <h2 class="story-title">Os 4 Grandes Pilares (Portas de Entrada)</h2>
            </div>
            <p class="story-desc">Nossa arquitetura foi desenhada em torno dos eixos principais de negócio. Se você precisa de uma visão executiva e cruzamentos macro, sua resposta estará em um destes 4 painéis.</p>

            <div class="ai-hint">
              <span>💡</span>
              <span><strong>Dica:</strong> Para análises dinâmicas em linguagem natural, utilize o <strong>Gemini no Looker</strong> nestes painéis ao invés de buscar a antiga <em>One Page</em>.</span>
            </div>

            <div class="story-grid">
              ${pilares.map(d => this.renderCard(d))}
            </div>
          </div>

          <div class="story-section" style="margin-top: 24px;">
            <div class="story-header">
              <div class="story-num" style="background: #7c3aed;">2</div>
              <h2 class="story-title">Aprofundando a Análise (Visões Especialistas)</h2>
            </div>
            <p class="story-desc">Precisa investigar o porquê de um número? Estes painéis funcionam como "lentes de aumento", permitindo quebrar as visões macro na granularidade máxima (produto a produto, cliente a cliente).</p>

            <div class="story-grid">
              ${comps.map(d => this.renderCard(d))}
            </div>
          </div>

          <div class="story-section" style="margin-top: 24px;">
            <div class="story-header">
              <div class="story-num" style="background: #94a3b8; color: #fff;">3</div>
              <h2 class="story-title">No Radar (Em Construção)</h2>
            </div>
            <p class="story-desc">Mapeamento de frentes que já foram solicitadas — mas que aguardam dados estruturados no Looker — e canal direto para sugestão de novas visões.</p>

            <div class="story-grid wip">
              ${wips.map(d => this.renderCard(d))}
              ${this.renderCardViabilidade()}
            </div>
          </div>
        `}

        ${this.renderModalViabilidade()}
      </div>
    `;
  }
}

customElements.define(elementName, GuiaPerformanceVendas);