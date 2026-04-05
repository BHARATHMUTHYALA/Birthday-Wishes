if (window.innerHeight < 800 || window.innerWidth < 1200) {
  alert("The window is too small for viewing use at your own risk");
}

setTimeout(() => {
  //   for (let i = 0; i <= 4; i++) {
  // let lyrics = document.getElementsByClassName("lyrics")[i];
  const lyrics = document.querySelector(".lyrics");
  lyrics.style.display = "block";
  lyrics.style.opacity = "1";
  //   }
}, 2000);

function greetings() {
  const result = document.getElementById("result");
  // result.style.display = "block";
  result.innerHTML = "<p>🎊 53 Years finished successfully 🎊</p>";
  result.style.opacity = "1";
}


const button = document.getElementById("button");

button.addEventListener("click", greetings);

