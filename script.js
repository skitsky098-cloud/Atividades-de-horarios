const agora = new date ();

const hora = agora.gethours();
const minutos =agora. getminutes();
const minutosFormatados = string(minutos).padStart(2,'0');

const pagina = document.getElementById('pagina');
const emojiEL = document.getElementById('emoji');
const  saudacaoEL = document.getElementById('saudacao');
const horarioEl = document.getElementById('horario');

let turno = '';
let emojiStr = '';
let msg = '';

if (hora>=5&& hora < 12) {
    let turno = 'manha';
let emojiStr = '';
let msg = 'Bom Dia';
} else if (hora>= 12 && hora < 18) {
     turno = 'tarde';
 emojiStr = '';
 msg = 'Boa tarde';
} else {
     turno = 'madrugada';
 emojiStr = '';
 msg = 'Boa madrugada';
}