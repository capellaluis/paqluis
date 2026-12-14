var TEQUENOS_SVG = [
'<svg viewBox="8 78 384 324" role="img" aria-label="Tequeños dorados con salsa guasacaca">',
'<ellipse cx="200" cy="278" rx="182" ry="116" fill="#450102" opacity=".18"/>',
'<ellipse cx="200" cy="252" rx="176" ry="116" fill="#FFF1D6"/>',
'<ellipse cx="200" cy="252" rx="146" ry="92" fill="none" stroke="#F0CFA0" stroke-width="3"/>',
'<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85">',
'<path d="M150 150q-12-16 0-32t0-30"/><path d="M205 140q-12-16 0-32t0-30"/><path d="M258 152q-12-16 0-32t0-30"/></g>',
'<g id="t">',
'<g transform="translate(205 200) rotate(-6)"><rect x="-95" y="-17" width="190" height="34" rx="17" fill="#C9791C"/><rect x="-92" y="-14" width="184" height="26" rx="13" fill="#EDAE3F"/><rect x="-78" y="-11" width="150" height="6" rx="3" fill="#F8D27A"/><circle cx="-40" cy="4" r="2.5" fill="#C9791C"/><circle cx="12" cy="6" r="2" fill="#C9791C"/><circle cx="55" cy="3" r="2.5" fill="#C9791C"/></g>',
'<g transform="translate(180 228) rotate(-15)"><rect x="-95" y="-17" width="190" height="34" rx="17" fill="#C9791C"/><rect x="-92" y="-14" width="184" height="26" rx="13" fill="#E9A236"/><rect x="-78" y="-11" width="150" height="6" rx="3" fill="#F8D27A"/><circle cx="-20" cy="5" r="2.5" fill="#C9791C"/><circle cx="35" cy="3" r="2" fill="#C9791C"/><circle cx="68" cy="6" r="2.5" fill="#C9791C"/></g>',
'<g transform="translate(216 238) rotate(5)"><rect x="-95" y="-17" width="190" height="34" rx="17" fill="#C9791C"/><rect x="-92" y="-14" width="184" height="26" rx="13" fill="#EDAE3F"/><rect x="-78" y="-11" width="150" height="6" rx="3" fill="#F8D27A"/><circle cx="-55" cy="5" r="2.5" fill="#C9791C"/><circle cx="-5" cy="3" r="2" fill="#C9791C"/><circle cx="46" cy="6" r="2.5" fill="#C9791C"/></g>',
'<g transform="translate(196 268) rotate(14)"><rect x="-95" y="-17" width="190" height="34" rx="17" fill="#C9791C"/><rect x="-92" y="-14" width="184" height="26" rx="13" fill="#E9A236"/><rect x="-78" y="-11" width="150" height="6" rx="3" fill="#F8D27A"/><circle cx="-30" cy="5" r="2.5" fill="#C9791C"/><circle cx="20" cy="3" r="2" fill="#C9791C"/><circle cx="62" cy="6" r="2.5" fill="#C9791C"/></g>',
'</g>',
'<g transform="translate(128 306) rotate(-24)"><rect x="-70" y="-17" width="150" height="34" rx="17" fill="#C9791C"/><rect x="-66" y="-14" width="144" height="26" rx="13" fill="#EDAE3F"/><rect x="-50" y="-11" width="110" height="6" rx="3" fill="#F8D27A"/>',
'<ellipse cx="-66" cy="0" rx="13" ry="17" fill="#FFF0B0"/><ellipse cx="-67" cy="0" rx="8" ry="12" fill="#FFD95A"/><path d="M-72 8q-4 20 4 22t4-20z" fill="#FFD95A"/></g>',
'<circle cx="322" cy="302" r="40" fill="#FFF8EC" stroke="#E5D3B8" stroke-width="3"/><circle cx="322" cy="302" r="31" fill="#7FA83A"/><path d="M304 296q10-10 22-4" stroke="#B5D26A" stroke-width="5" fill="none" stroke-linecap="round"/>',
'</svg>'].join("");

var PAPAS_SVG = [
'<svg viewBox="20 18 320 290" role="img" aria-label="Papas fritas">',
'<ellipse cx="180" cy="284" rx="125" ry="14" fill="#450102" opacity=".18"/>',
'<rect x="-13" y="-130" width="26" height="160" rx="7" fill="#F2B93B" transform="translate(150 190) rotate(-26)"/><rect x="-13" y="-150" width="26" height="180" rx="7" fill="#F8D067" transform="translate(165 190) rotate(-16)"/><rect x="-13" y="-160" width="26" height="190" rx="7" fill="#F2B93B" transform="translate(180 190) rotate(-6)"/><rect x="-13" y="-150" width="26" height="180" rx="7" fill="#F8D067" transform="translate(195 190) rotate(5)"/><rect x="-13" y="-140" width="26" height="170" rx="7" fill="#F2B93B" transform="translate(210 190) rotate(15)"/><rect x="-13" y="-122" width="26" height="152" rx="7" fill="#F8D067" transform="translate(222 190) rotate(25)"/><rect x="-13" y="-120" width="26" height="150" rx="7" fill="#F8D067" transform="translate(172 190) rotate(-11)"/><rect x="-13" y="-125" width="26" height="155" rx="7" fill="#F2B93B" transform="translate(190 190) rotate(9)"/>',
'<path d="M95 160L265 160L250 282L110 282Z" fill="#D12A1B"/><path d="M95 160L265 160L262 176L98 176Z" fill="#A81E12"/>',
'<path d="M103 205L257 205L253 248L107 248Z" fill="#FFF1D6"/>',
'<text x="180" y="236" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="26" fill="#D12A1B">PAQ’LUIS</text>',
'</svg>'].join("");
var ILUSTRACIONES = { tequenos: TEQUENOS_SVG, papas: PAPAS_SVG };

function wa(t){ return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t); }
function plata(n){ return n > 0 ? "$" + n.toLocaleString("es-AR") : "Consultar"; }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function $(id){ return document.getElementById(id); }
function dims(o){ return (o.ancho && o.alto) ? ' width="' + o.ancho + '" height="' + o.alto + '"' : ""; }

$("canales").innerHTML = "<span>" + esc(CANALES_TEXTO) + "</span>" + OTROS_CANALES.map(function(c){
  return c.url ? '<a class="chip" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.nombre) + '</a>' : '<span class="chip">' + esc(c.nombre) + '</span>';
}).join("");
$("t-club").textContent = CLUB_TITULO;
$("t-club-txt").textContent = CLUB_TEXTO;

var tira = CINTA.map(function(t){ return "<span>" + esc(t) + "</span><span>✦</span>"; }).join("");
$("cinta").innerHTML = tira + tira + tira + tira;

$("lista-productos").innerHTML = PRODUCTOS.map(function(p, pi){
  var f = p.foto ? '<img src="' + esc(p.foto) + '" alt="' + esc(p.alt || p.nombre) + '"' + dims(p) + ' loading="lazy" decoding="async">' : (ILUSTRACIONES[p.ilustracion] ? ILUSTRACIONES[p.ilustracion] : '<span class="ico" aria-hidden="true">' + p.icono + '</span>');
  if (p.opciones) {
    var filas = p.opciones.map(function(o){
      var etq = o.texto || (o.cant + " " + p.nombre.toLowerCase());
      var nom = o.mensaje || etq;
      return '<div class="op' + (o.top ? ' top' : '') + '"><div><b>' + esc(etq) + '</b>' +
        (o.top ? '<span class="tag">Más pedido</span>' : '') + '<div class="pr">' + plata(o.precio) + '</div></div>' +
        '<a class="btn" href="' + wa(o.mensaje || ("Hola, quiero pedir: " + nom)) + '">' + (o.boton || "Lo quiero") + '</a></div>';
    }).join("");
    return '<article class="prod prod-multi' + ((p.aviso || p.especial) ? ' especial' : '') + '" data-tipo="p" data-i="' + pi + '"><div class="foto' + (p.contener ? ' contener' : '') + (p.abajo ? ' abajo' : '') + '" data-zoom>' + f + (p.aviso ? '<span class="et">' + esc(p.aviso) + '</span>' : '') + '</div><div class="cuerpo"><h3>' + esc(p.nombre) + '</h3><p>' + esc(p.detalle) + '</p><div class="opciones">' + filas + '</div>' + (p.nota ? '<p class="nota">📅 ' + esc(p.nota) + '</p>' : '') + '</div></article>';
  }
  var e = p.etiqueta ? '<span class="et">' + esc(p.etiqueta) + '</span>' : "";
  return '<article class="prod" data-tipo="p" data-i="' + pi + '"><div class="foto" data-zoom>' + f + e + '<span class="precio-s">' + plata(p.precio) + '</span></div>' +
    '<div class="cuerpo"><h3>' + esc(p.nombre) + '</h3><p>' + esc(p.detalle) + '</p>' +
    '<a class="btn btn-chico" href="' + wa("Hola, quiero pedir: " + p.nombre) + '">Lo quiero</a></div></article>';
}).join("");

$("lista-combos").innerHTML = COMBOS.map(function(c, ci){
  var a = c.ahorro ? '<span class="ahorro">' + esc(c.ahorro) + '</span>' : "";
  var media = c.foto ? '<div class="combo-foto' + (c.contener ? ' contener' : '') + '" data-zoom><img src="' + esc(c.foto) + '" alt="' + esc(c.nombre) + '"' + dims(c) + ' loading="lazy" decoding="async"></div>' : '<span class="ico" data-zoom aria-hidden="true">' + c.icono + '</span>';
  return '<article class="combo' + (c.foto ? ' con-foto' : '') + '" data-tipo="c" data-i="' + ci + '">' + a + media + '<h3>' + esc(c.nombre) + '</h3><p>' + esc(c.incluye) + '</p>' +
    '<span class="precio">' + plata(c.precio) + '</span><a class="btn btn-chico" href="' + wa("Hola, quiero pedir: " + c.nombre) + '">Lo quiero</a></article>';
}).join("");

document.querySelectorAll("[data-wa]").forEach(function(a){ a.href = wa(a.getAttribute("data-wa")); });
document.querySelectorAll("[data-ig]").forEach(function(a){ a.href = INSTAGRAM_URL; });
document.querySelectorAll("[data-resena]").forEach(function(a){ a.href = RESENAS_URL; });
if (MOSTRAR_CLUB) { $("club").hidden = false; }

/* ===== Detalle: crossfade, magnification, blur y elemento compartido ===== */
var detalle = $("detalle");
var dImg = $("detalle-img");
var dTit = $("detalle-titulo");
var dDesc = $("detalle-desc");
var dOps = $("detalle-ops");
var dBtn = $("detalle-btn");
var origenFoto = null, ultimoFoco = null, abierto = false;
var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Crossfade de las tarjetas al aparecer en pantalla */
(function(){
  if (!("IntersectionObserver" in window) || reduce) return;
  var obs = new IntersectionObserver(function(list){
    list.forEach(function(en){
      if (en.isIntersecting){ en.target.classList.add("visible"); obs.unobserve(en.target); }
    });
  }, {threshold:.12});
  document.querySelectorAll(".prod, .combo, .razon").forEach(function(el, i){
    el.classList.add("reveal");
    el.style.animationDelay = ((i % 4) * .08) + "s";
    obs.observe(el);
  });
})();

/* Vuelo del elemento compartido (FLIP) */
function volar(desde, hasta, fin){
  if (!desde || !hasta || reduce){ if (fin) fin(); return; }
  var s = desde.getBoundingClientRect(), t = hasta.getBoundingClientRect();
  if (!s.width || !t.width || !s.height || !t.height){ if (fin) fin(); return; }
  var clon = document.createElement("div");
  clon.className = "vuelo";
  var ci = document.createElement("img");
  ci.src = hasta.src || desde.src || "";
  clon.appendChild(ci);
  clon.style.left = s.left + "px";
  clon.style.top = s.top + "px";
  clon.style.width = s.width + "px";
  clon.style.height = s.height + "px";
  document.body.appendChild(clon);
  desde.style.visibility = "hidden";
  hasta.style.visibility = "hidden";
  var dx = t.left - s.left, dy = t.top - s.top;
  var sx = t.width / s.width, sy = t.height / s.height;
  clon.getBoundingClientRect();
  clon.style.transition = "transform .5s cubic-bezier(.2,.8,.2,1),border-radius .5s";
  clon.style.transformOrigin = "top left";
  clon.style.transform = "translate(" + dx + "px," + dy + "px) scale(" + sx + "," + sy + ")";
  clon.style.borderRadius = "12px";
  var listo = false;
  function terminar(){
    if (listo) return; listo = true;
    hasta.style.visibility = "";
    desde.style.visibility = "";
    if (clon.parentNode) clon.parentNode.removeChild(clon);
    if (fin) fin();
  }
  clon.addEventListener("transitionend", terminar, {once:true});
  setTimeout(terminar, 650);
}

function abrirDetalle(media){
  var card = media.closest(".prod,.combo");
  if (!card) return;
  var tipo = card.getAttribute("data-tipo");
  var i = parseInt(card.getAttribute("data-i"), 10);
  var d = (tipo === "c") ? COMBOS[i] : PRODUCTOS[i];
  if (!d) return;
  origenFoto = media;
  ultimoFoco = document.activeElement;
  dTit.textContent = d.nombre;
  dDesc.textContent = d.detalle || d.incluye || "";
  var img = media.querySelector("img");
  dImg.innerHTML = "";
  if (img){
    var nimg = document.createElement("img");
    nimg.src = img.getAttribute("src");
    nimg.alt = d.alt || d.nombre;
    dImg.appendChild(nimg);
  } else {
    dImg.innerHTML = media.innerHTML;
  }
  if (d.opciones){
    dOps.innerHTML = d.opciones.map(function(o){
      var etq = o.texto || (o.cant + " " + d.nombre.toLowerCase());
      return '<div class="detalle-op"><span>' + esc(etq) + '</span><span class="pr">' + plata(o.precio) + '</span></div>';
    }).join("");
  } else {
    dOps.innerHTML = '<div class="detalle-op"><span>' + esc(d.incluye || d.nombre) + '</span><span class="pr">' + plata(d.precio) + '</span></div>';
  }
  var primera = (d.opciones && d.opciones[0]) ? d.opciones[0] : null;
  dBtn.href = wa(primera && primera.mensaje ? primera.mensaje : ("Hola, quiero pedir: " + d.nombre));
  dBtn.textContent = (primera && primera.boton) ? primera.boton : "Lo quiero";
  detalle.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(function(){
    detalle.classList.add("abierto");
    volar(img, dImg.querySelector("img"), function(){
      abierto = true;
      var c = detalle.querySelector(".detalle-cerrar");
      if (c) c.focus();
    });
  });
}

function cerrarDetalle(){
  if (detalle.hidden) return;
  abierto = false;
  var tImg = dImg.querySelector("img");
  var sImg = origenFoto ? origenFoto.querySelector("img") : null;
  detalle.classList.remove("abierto");
  function ocultar(){
    detalle.hidden = true;
    document.body.style.overflow = "";
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
    origenFoto = null;
  }
  if (tImg && sImg){ volar(tImg, sImg, ocultar); }
  else { setTimeout(ocultar, reduce ? 0 : 300); }
}

/* Abrir el detalle tocando la foto */
document.querySelectorAll("[data-zoom]").forEach(function(m){
  m.setAttribute("tabindex", "0");
  m.setAttribute("role", "button");
  m.setAttribute("aria-label", "Ver detalle");
  m.addEventListener("click", function(e){ e.preventDefault(); abrirDetalle(m); });
  m.addEventListener("keydown", function(e){
    if (e.key === "Enter" || e.key === " "){ e.preventDefault(); abrirDetalle(m); }
  });
});

detalle.addEventListener("click", function(e){
  if (e.target.closest("[data-cerrar]")) cerrarDetalle();
});
document.addEventListener("keydown", function(e){
  if (e.key === "Escape" && !detalle.hidden) cerrarDetalle();
});
/* Magnification al tocar la foto del detalle */
dImg.addEventListener("click", function(e){
  var im = e.target.closest("img");
  if (im) im.classList.toggle("zoom");
});
