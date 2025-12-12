



const paragraf1 = document.getElementById("paragraf1");
paragraf1.textContent = "Përshendetje, studentë!";

const buton1 = document.getElementById("buton1");
buton1.addEventListener("click", function() {
  buton1.style.backgroundColor = "red";
});

function ndrysho() {
  const box =document.getElementById("kuti");
  box.style.border="5px dashed blue";
}
function ndrysho2(){
  document.getElementById("t1").textContent ="Titulli i ri!"; 
}
function ngjyros() {
  const paragrafet = document.querySelectorAll(".teksti");
  paragrafet.forEach(p => p.style.color = "green");

}
function llogarit() {
  const nr = document.querySelectorAll(".para").length;
  document.getElementById("rezultati").textContent = "Numri total: " + nr;
}
function ngjyra() {
  const items = document.querySelectorAll(".item");
  const colors = ["red", "green", "blue", "orange", "purple"];

  items.forEach((el, i) => {
    el.style.color = colors[i % colors.length];
  });
}


