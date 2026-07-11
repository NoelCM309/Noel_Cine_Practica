const edadInput=document.getElementById("edad");
const recomendacionTexto=document.getElementById("recomendacion");
const mensajeError=document.getElementById("mensajeError");
const botonesGenero=document.querySelectorAll("[data-genero]");

const peliculasMenores={
  drama:"Karate kid",
  comedia:"Una pelicula de huevos",
  musical:"ViVo",
  crimen:"Trolls"
};

const peliculasAdultos={
  drama:"El Guason",
  comedia:"SUPERCOOL",
  musical:"Fiesta,Musica y Amigos",
  crimen:"EL INFIERNO"
};

botonesGenero.forEach((boton)=>{
  boton.addEventListener("click",()=>{
    recomendarPelicula(boton.dataset.genero);
  });
});

function recomendarPelicula(genero){
  const edad=Number(edadInput.value);
  mensajeError.textContent="";

  if(!edad||edad<1||edad>120){
    recomendacionTexto.textContent="Sin recomendación";
    mensajeError.textContent="Ingresa una edad válida entre 1 y 120 años.";
    return;
  }

  const lista=edad<18?peliculasMenores:peliculasAdultos;
  recomendacionTexto.textContent=lista[genero];
}
