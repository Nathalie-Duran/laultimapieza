import {escape as esc} from './aventura.js';
import {castFor} from './reparto.js';

const folios = {
  1: {
    lugar:'Gran Hotel Belladonna', accion:'Examinar la factura',
    documento:`<div class="av-papel av-hotel">
      <small>Copia del huésped · Habitación 312</small>
      <strong>Gran Hotel Belladonna</strong>
      <div class="av-renglon"><span>Descanso nocturno</span><b>8 horas</b></div>
      <div class="av-renglon"><span>Horas pendientes de devolución</span><b>08 h 00</b></div>
      <em>Rogamos conserve esta copia hasta saldar su cuenta.</em>
    </div>`
  },
  2: {
    lugar:'Valle del Nilo · Egipto', accion:'Desplegar el mapa',
    documento:`<div class="av-papel av-egipto">
      <small>Cuaderno de campo · Egipto</small>
      <strong>El mapa de las cinco civilizaciones</strong>
      <svg viewBox="0 0 320 100" role="img" aria-label="Cinco rutas trazadas en tintas distintas se cruzan en un punto al oeste del Nilo.">
        <g stroke="currentColor" opacity=".22" stroke-width=".7">
          <path d="M25 0v100M70 0v100M115 0v100M160 0v100M205 0v100M250 0v100M295 0v100M0 22h320M0 50h320M0 78h320"/>
        </g>
        <g fill="none" stroke-linecap="round">
          <path stroke="#316863" stroke-width="4" d="M268 98q-12-24-9-33t-17-20q-24-9-7-27l14-15"/>
          <path stroke="#316863" stroke-width="2" d="M230 26q-1-18-20-24m24 19 1-19"/>
          <path stroke="#775232" stroke-width="1.8" d="M42 13 74 42 121 32 156 59M16 70l39-13 57 16 44-14"/>
          <path stroke="#a34026" stroke-width="1.8" stroke-dasharray="4 4" d="M149 6 133 20 156 59 203 32 284 24M200 94l-44-35"/>
          <circle cx="156" cy="59" r="8" stroke="#923122" stroke-width="2"/>
        </g>
        <text x="273" y="74" fill="#163f43" font-size="15" font-style="italic">Nilo</text>
      </svg>
      <em>«He calcado cada ruta en una hoja. Ponlas una encima de otra, a contraluz».</em>
    </div>`
  },
  3: {
    lugar:'París · Francia', accion:'Abrir el primer sobre',
    documento:`<div class="av-papel av-paris">
      <small>Librería de París · Sobre 01 de 12</small>
      <strong>Para Carlota</strong>
      <span>Una fotografía de 1998 y dos billetes de tren sin usar.</span>
      <em>«Mira el cristal de la ventana. ¿Recuerdas quién hizo la foto?»</em>
    </div>`
  },
  4: {
    lugar:'Barcelona · 02:48', accion:'Consultar el expediente 013',
    documento:`<div class="av-papel av-archivo">
      <small>Barcelona · 17/11/2026 · 02:48</small>
      <strong>Expediente 013</strong>
      <div class="av-renglon"><span>Huellas coincidentes</span><b>12 de 12</b></div>
      <div class="av-renglon"><span>Desaparición prevista</span><b>18/11/2026</b></div>
      <em>El parte se ha firmado un día antes de la desaparición.</em>
    </div>`
  }
};

function ficha({name,age,role}){
  return `<div class="av-persona">
    <span aria-hidden="true">${esc(name[0])}</span>
    <div><strong>${esc(name)}</strong>${age?` <small>· ${esc(age)} años</small>`:''}
      <div>${esc(role)}</div></div>
  </div>`;
}

export function presentacion(i,w,first,art){
  const {lugar,accion,documento}=folios[i];
  const resto=first?castFor(w.id).filter(p=>p.id!==first.id):[];
  return `<div class="av-pase av-m${i}">
    <div class="av-cartel">${art}<span class="av-lugar">${lugar}</span></div>
    <div class="av-texto">
      <p class="atlas-hook">${esc(w.hook)}</p>
      ${first?ficha(first):''}
      <details class="av-documento"><summary>${accion}</summary>${documento}</details>
      ${resto.length?`<details class="av-reparto"><summary>Conocer a los personajes</summary>
        ${resto.map(ficha).join('')}</details>`:''}
    </div>
  </div>`;
}
