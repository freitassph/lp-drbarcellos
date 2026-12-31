export function iniciarMedicao(id, origem, numeros) {
  // Uma escolha de cookies anterior não autoriza esta medição.
  if (!/^G-[A-Z0-9]{6,15}$/.test(id) || location.origin !== origem || location.pathname !== '/') return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
  const chave = 'preferencia-estatisticas-v1-' + id;
  const validade = 180 * 86400000;
  let ativo = false, observador, ultimaSaida = -Infinity;
  const caixa = document.createElement('aside');
  caixa.setAttribute('aria-label', 'Medição de visitas');
  caixa.style.cssText = 'position:fixed;inset:auto 12px max(12px,env(safe-area-inset-bottom));max-width:600px;max-height:85dvh;overflow:auto;margin:auto;padding:20px;background:#fff;color:#182821;box-shadow:0 5px 26px #142f252e;border:1px solid #c5d3cd;border-radius:14px;font:16px/1.5 system-ui;z-index:11000';
  caixa.textContent = 'Podemos usar cookies do Google Analytics para contar visitas e cliques no WhatsApp? É opcional. Você pode mudar sua escolha no fim da página.';
  const linha = document.createElement('div');
  linha.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;margin-top:14px';
  caixa.append(linha);
  function botao(texto, pai) {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.cssText = 'font:600 15px/1.4 system-ui;min-height:44px;padding:10px 16px;border:1px solid #254b40;border-radius:8px;color:#fff;background:#21463d;cursor:pointer;flex:1';
    b.textContent = texto;
    pai.append(b);
    return b;
  }
  const negar = botao('Recusar', linha);
  const permitir = botao('Permitir', linha);
  const barra = document.createElement('div');
  barra.style.cssText = 'text-align:center;padding:16px 8px 88px;background:#fff';
  const abrir = botao('Preferências de cookies', barra);
  document.body.append(barra, caixa);
  abrir.onclick = () => { caixa.hidden = false; negar.focus({ preventScroll: true }); };
  const destino = a => a?.origin === 'https://wa.me' && !a.username && !a.password && numeros.includes(a.pathname.slice(1));
  const ler = () => {
    try {
      const salvo = JSON.parse(localStorage.getItem(chave));
      if (salvo?.ate > Date.now() && salvo.ate <= Date.now() + validade && typeof salvo.sim === 'boolean') return salvo.sim;
    } catch { /* Sem armazenamento a decisão vale nesta página. */ }
    return null;
  };
  function tag() { window.dataLayer.push(arguments); }
  const pagina = { page_location: origem + '/', page_title: 'Site', page_referrer: '', send_to: id };
  const evento = nome => { if (ativo) tag('event', nome, pagina); };
  function iniciar() {
    if (ativo) return;
    ativo = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    tag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    tag('js', new Date());
    tag('config', id, { send_page_view: false, page_location: origem + '/', page_title: 'Site', page_referrer: '',
      cookie_domain: 'none', cookie_expires: 7776000, cookie_update: false, allow_google_signals: false, allow_ad_personalization_signals: false });
    evento('page_view');
    evento('landing_ready');
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
    if ('IntersectionObserver' in window) {
      observador = new IntersectionObserver((itens, obs) => {
        if (!ativo || !itens.some(i => i.isIntersecting && i.intersectionRatio >= .5 && destino(i.target))) return;
        obs.disconnect();
        evento('whatsapp_visible');
      }, { threshold: .5 });
      for (const a of document.links) if (destino(a)) observador.observe(a);
    }
  }
  function parar() {
    if (!ativo) return;
    ativo = false;
    observador?.disconnect();
    window['ga-disable-' + id] = true;
    for (const nome of ['_ga', '_ga_' + id.slice(2)]) document.cookie = nome + '=; Max-Age=0; Path=/; Secure';
    location.reload();
  }
  document.addEventListener('click', e => {
    if (!ativo || e.defaultPrevented || !destino(e.target.closest('a[href]')) || performance.now() - ultimaSaida < 1200) return;
    ultimaSaida = performance.now();
    evento('whatsapp_click');
  });
  function escolher(sim) {
    try { localStorage.setItem(chave, JSON.stringify({sim, ate: Date.now() + validade})); } catch { /* Só nesta visita. */ }
    caixa.hidden = true;
    if (sim) iniciar(); else parar();
  }
  negar.onclick = () => escolher(false);
  permitir.onclick = () => escolher(true);
  window.addEventListener('storage', e => { if ((e.key === chave || e.key === null) && ler() !== true) parar(); });
  const anterior = ler();
  caixa.hidden = anterior !== null;
  if (anterior) iniciar();
}
