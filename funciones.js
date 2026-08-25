const fechaFiesta = new Date("2026-09-14T17:30:00-05:00");
const numeroWhatsApp = "573042417555";

// Canción seleccionada para la invitación.
const spotifyUrl = "https://open.spotify.com/track/70ygVDJv1Wou8WGD34K5An";

document.getElementById("abrirBtn").addEventListener("click",()=>{
  document.getElementById("contenido").classList.remove("hidden");
  document.getElementById("contenido").scrollIntoView({behavior:"smooth"});
});

function actualizarCuentaRegresiva(){
  const diferencia=fechaFiesta-new Date();
  if(diferencia<=0){
    ["dias","horas","minutos","segundos"].forEach(id=>document.getElementById(id).textContent="0");
    return;
  }
  const dias=Math.floor(diferencia/86400000);
  const horas=Math.floor(diferencia/3600000)%24;
  const minutos=Math.floor(diferencia/60000)%60;
  const segundos=Math.floor(diferencia/1000)%60;
  document.getElementById("dias").textContent=dias;
  document.getElementById("horas").textContent=String(horas).padStart(2,"0");
  document.getElementById("minutos").textContent=String(minutos).padStart(2,"0");
  document.getElementById("segundos").textContent=String(segundos).padStart(2,"0");
}
actualizarCuentaRegresiva();
setInterval(actualizarCuentaRegresiva,1000);

document.getElementById("mapBtn").addEventListener("click",()=>{
  window.open("https://www.google.com/maps/search/?api=1&query=Calle+22+%231C+Bis-22,+Maicao,+La+Guajira","_blank");
});

// Galería
const fotos=["img/foto1.jpg","img/foto2.jpg","img/foto3.jpg","img/foto4.jpg"];
let fotoActual=0;
const galleryImage=document.getElementById("galleryImage");
const galleryFallback=document.getElementById("galleryFallback");
const dots=document.getElementById("dots");

fotos.forEach((_,i)=>{
  const dot=document.createElement("span");
  dot.className="dot"+(i===0?" active":"");
  dots.appendChild(dot);
});

function mostrarFoto(){
  galleryFallback.style.display="none";
  galleryImage.style.display="block";
  galleryImage.src=fotos[fotoActual];
  galleryImage.onerror=()=>{
    galleryImage.style.display="none";
    galleryFallback.style.display="flex";
  };
  document.querySelectorAll(".dot").forEach((d,i)=>d.classList.toggle("active",i===fotoActual));
}
document.getElementById("nextBtn").addEventListener("click",()=>{
  fotoActual=(fotoActual+1)%fotos.length;mostrarFoto();
});
document.getElementById("prevBtn").addEventListener("click",()=>{
  fotoActual=(fotoActual-1+fotos.length)%fotos.length;mostrarFoto();
});
dots.addEventListener("click",()=>{});

// RSVP
const nameBox=document.getElementById("nameBox");
const confirmation=document.getElementById("confirmacion");

document.getElementById("siBtn").addEventListener("click",()=>{
  nameBox.classList.remove("hidden");
  nameBox.scrollIntoView({behavior:"smooth",block:"center"});
});
document.getElementById("noBtn").addEventListener("click",()=>{
  confirmation.textContent="Gracias por avisarnos. 💛 Te tendremos presente.";
  confirmation.classList.remove("hidden");
});

document.getElementById("confirmBtn").addEventListener("click",()=>{
  const nombre=document.getElementById("nombreInvitado").value.trim() || "Invitado/a";
  const mensaje=`¡Hola! Confirmo mi asistencia al primer añito de Jireh.%0ANombre(s): ${encodeURIComponent(nombre)}%0AFecha: 14 de septiembre de 2026 - 5:30 p. m.%0ADirección: Calle 22 #1C Bis-22, barrio San Antonio, Maicao.`;
  window.open(`https://wa.me/${numeroWhatsApp}?text=${mensaje}`,"_blank");
  confirmation.textContent="¡Perfecto! 💕 Se abrirá WhatsApp con tu confirmación.";
  confirmation.classList.remove("hidden");
});
