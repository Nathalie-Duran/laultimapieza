import primeras from './noches1.js';
import faro from './noches3.js';
import familia from './noches5.js';
import alicia from './noches8.js';
import vigilia from './noches10.js';

export const nights=[...primeras.slice(0,2),...faro,...familia,...alicia,...vigilia];
export const saga=['La desaparición','La familia perfecta','La verdad'];
export const people=i=>({a:'Clara',b:i<24?'Marcos':'Vera'});
export const progressText=i=>'Sesión '+(1+Math.floor(i/6))+' · Prueba '+(1+i%6);
export const at=i=>nights[Math.floor(i/6)].steps[i%6];
export const pad=i=>String(i).padStart(2,'0');
export const escape=s=>String(s??'').replace(/[<>"'&]/g,c=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[c]));
export function correct(d,picks){
  if(!Array.isArray(picks)||!d?.answer||picks.length!==d.answer.length)return false;
  return d.type==='multi'?d.answer.every(x=>picks.includes(x)):d.answer.every((x,j)=>x===picks[j]);
}
export const lastDecision={
  prompt:'La cámara se enciende. Gabriel te tiende la mano.',
  options:[['Entregar el expediente y dejar que Vera hable','',1],['Aceptar el trato de Gabriel','',0],['Interrumpir la vigilia y acusarlo ante las cámaras','',0]]
};
export const endings=[
  {title:'La verdad',text:'«Hace veintisiete años perdí a mi pequeña Vera». La voz de Gabriel sale de todos los altavoces a la vez.\n\n—Entonces hoy es tu día de suerte, papá.\n\nVera atraviesa las filas de velas. Cuando lo abraza, le dice al oído que se ha terminado. Para entonces el juzgado ya tiene una copia de los negativos, la carta de Alicia y los nombres de quienes pueden confirmar lo ocurrido.\n\nLa excavación se detiene. Meses después, junto al limonero, Clara coloca una copia de la única fotografía que nunca pudieron hacerse las cuatro. Dos retratos de madre e hija, unidos por el borde. Esta vez no ha recortado a nadie.'},
  {title:'La hija perfecta',text:'Las copas chocan. Por la mañana las máquinas llegan al faro. Vera, Alba y Elena dejan de recibir llamadas.\n\nUn año después, una sala entera se pone en pie para aplaudir a la nueva presidenta de la fundación. Clara abre la carpeta de su primer discurso. Bajo los folios hay una fotografía de una mujer y una niña.\n\n«Expediente 47. Localizadas. Pendiente de informar al solicitante».\n\nSu padre le sonríe desde la primera fila. El micrófono está abierto.'},
  {title:'La versión oficial',text:'Gabriel abraza a Vera delante de las cámaras. Dice que acaba de saber que está viva. Cuando le preguntan quién se la llevó, pronuncia el nombre de Elena.\n\nAl amanecer, la foto del abrazo ocupa todas las portadas. Las declaraciones que faltan dejan el caso en suspenso. Vera vuelve a Portugal con Alba.\n\nMeses después llega una postal sin remite. La imagen muestra el faro, todavía en pie. En el reverso, una sola pregunta.\n\n«Clara, ¿qué hicimos con el pájaro?»'}
];
export function ending(history){
  if(history[11]===1)return endings[1];
  const support=nights.slice(0,11).reduce((n,chapter,i)=>n+(chapter.decision?.options[history[i]]?.[2]===1?1:0),0);
  return endings[history[11]===0&&support>=5?0:2];
}
export const tip={
  order:'Pide que te dicten las posiciones de una en una. Vuelve a pulsar una ficha para retirarla.',
  map:'Cada casilla cuenta. Incluye la salida. Las letras avanzan hacia la derecha y los números hacia abajo.',
  signal:'Leed la clave despacio. Pulsad una vez por cada destello y escuchad el resultado antes de transmitir.',
  code:'Lee la cifra de cada posición en voz alta. El cero también ocupa una posición.',
  multi:'Compara cada opción con las condiciones del otro documento. Marca solo las que encajan.',
  choose:'Describid la diferencia entre las opciones que aún parecen posibles. Buscad el dato que descarta una de ellas.',
  dial:'Leed la referencia de izquierda a derecha. Las ruedas se pueden hacer girar en los dos sentidos.'
};
// A small set of custom line engravings on the paper pieces.
const paths={
 key:'M13 10a5 5 0 1 1-3-3L20 17l-3 3-2-2 2-2m-5-7 6 6M6 6h.1',
 time:'M12 3a9 9 0 1 1-.1 0M12 7v5l4 2',
 mail:'M3 5h18v14H3zM3 6l9 7 9-7M3 19l6-8m12 8-6-8',
 camera:'M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0M19 10h.2',
 wave:'M2 10q3-4 5 0t5 0 5 0 5 0M2 16q3-4 5 0t5 0 5 0 5 0',
 bird:'M2 7q8 1 10 5 3-6 10-7l-6 9 2 6-6-4-7 3 3-5Z',
 bell:'M3 17h18l-3-4V9a6 6 0 1 0-12 0v4zM10 20q2 3 4 0',
 leaf:'M4 19C1 7 12 6 21 3c-1 14-8 19-17 16zM3 21l12-11',
 moon:'M19 16A9 9 0 0 1 9 3a9 9 0 1 0 10 13z',
 light:'M9 19h6m-5 3h4M9 16c0-4-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8z',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 show:'M2 12Q12-2 22 12 12 26 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 sound:'M3 10v4m4-8v12m5-15v18m5-13v8m4-6v4',
 home:'M2 12 12 3l10 9m-17-2v11h14V10M10 21v-7h4v7',
 help:'M12 21a9 9 0 1 1 .1 0M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.1',
 undo:'M3 10h11a5 5 0 0 1 0 10H9M8 5l-5 5 5 5',
 swap:'M4 8h16l-4-4M20 16H4l4 4',
 close:'M5 5l14 14m0-14L5 19',
 ribbon:'M6 3h12v18l-6-5-6 5z',
 file:'M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h6',
 next:'M4 12h16m-6-6 6 6-6 6',
 button:'M12 3a9 9 0 1 1-.01 0M9 10h.1m5 0h.1M9 14h.1m5 0h.1'
};
export const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]||paths.file}"/></svg>`;
export function objectIcon(s,i=0){
  const k=[[/llave|candado|cerradur/i,'key'],[/hora|reloj|minuto|\d\d[:.]\d\d/i,'time'],[/carta|sobre|correo|postal/i,'mail'],[/cámara|foto|negativ|carrete|vídeo|cine/i,'camera'],[/olas?|^mar$|puerto|barca|marea|agua/i,'wave'],[/golondrina|pájaro|ala/i,'bird'],[/campana|timbre/i,'bell'],[/flor|limón|limonero|hoja|camelia|árbol|rama/i,'leaf'],[/luna|noche/i,'moon'],[/luz|linterna|faro|vela/i,'light'],[/diario|libro|cuaderno|álbum/i,'book'],[/audio|cinta|ruido|voz|sonido/i,'sound'],[/botón/i,'button']].find(([re])=>re.test(s));
  return icon(k?.[1]||['file','ribbon','show'][i%3]);
}
