let fotosLinea = document.querySelectorAll('.foto-pintura');
let visor = document.querySelector('.visor');
let visorFoto = document.querySelector('.visor-foto');
let visorTexto = document.querySelector('.visor-texto');

for (let i = 0; i < fotosLinea.length; i++) {
  fotosLinea[i].addEventListener('click', function () {
    // "this" es la foto que se tocó: copio su imagen y su texto alternativo
    visorFoto.src = this.src;
    visorFoto.alt = this.alt;
    visorTexto.innerText = this.alt;
    visor.classList.remove('oculto');
  });
}

visor.addEventListener('click', function () {
  visor.classList.add('oculto');
});

  // 2\. Captura de elementos 
const carrusel = document.querySelector("#carruselPinturas");
 const btnPrev = document.querySelector("#btnPrev"); 
 const btnNext = document.querySelector("#btnNext"); 
 const tarjetas = document.querySelectorAll(".tarjeta-obra");

 // 3\. Controles del carrusel  
  if (carrusel && btnPrev && btnNext) 
    { btnNext.addEventListener("click", () => 
      { carrusel.scrollLeft += 300; }); 
      btnPrev.addEventListener("click", () =>
         { carrusel.scrollLeft -= 300; }); } 

