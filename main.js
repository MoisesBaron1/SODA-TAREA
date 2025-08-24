// ...existing code...

document.addEventListener('keydown', function(event) {
    if (event.key === "ArrowLeft") {
        document.getElementById('atras').click();
    }
    if (event.key === "ArrowRight") {
        document.getElementById('adelante').click();
    }
});

// ...existing code...let atras = document.getElementById('atras');
let adelantar = document.getElementById('adelante');
let position = 0;
let headings = document.querySelectorAll("h2")
let headings2 = document.querySelectorAll(".frutas")


function actualizar() {
  document.body.style.setProperty('--position', position);
  animation()
  animation2()
}
document.getElementById('adelante').addEventListener('click', function () {
  if (position < 2) {
    // Assuming you have 3 sections (0, 1, 2)
    position += 1;
    actualizar();
  }
});

document.getElementById('atras').addEventListener('click', function () {
  if (position > 0) {
    position -= 1;
    actualizar();
  }
});

function animation(){
  headings.forEach((heading) =>{

    heading.style.animation= "none"
    void heading.offsetWidth
     heading.style.animation= "begin 1.4s"

  }
  )


}
function animation2(){
  headings2.forEach((heading2) =>{

    heading2.style.animation= "none"
    void heading2.offsetWidth
     heading2.style.animation= "begin 2.4s"

  }
  )


}

// ...existing code...

document.addEventListener('keydown', function(event) {
    if (event.key === "ArrowLeft") {
        document.getElementById('atras').click();
    }
    if (event.key === "ArrowRight") {
        document.getElementById('adelante').click();
    }
});

// ...existing code...