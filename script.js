function verify() {
  var date = new Date();
  var year = date.getFullYear();
  var fyear = document.getElementById("textyear");
  var res = document.querySelector("div#res");

  if (fyear.value.length === 0 || Number(fyear.value) > year) {
    window.alert("[ERRO] Verify input data and try again!");
  } else {
    var fsex = document.getElementsByName("radsex");
    var age = year - Number(fyear.value);
    var gender = "";
    var img = document.createElement("img");
    img.setAttribute("id", "picture");

    if (fsex[0].checked) {
      gender = "Man";
      if (age >= 0 && age < 10) {
        //children
        img.setAttribute("src", "babyboy.png");
      } else if (age < 21) {
        //youngster
        img.setAttribute("src", "teenBoy.png");
      } else if (age < 50) {
        //adult
        img.setAttribute("src", "YoungMan.png");
      } else {
        //old
        img.setAttribute("src", "oldMan.png");
      }
    } else if (fsex[1].checked) {
      gender = "Woman";
      if (age >= 0 && age < 10) {
        //children
        img.setAttribute("src", "babygirl.png");
      } else if (age < 21) {
        //youngster
        img.setAttribute("src", "teenGirl.png");
      } else if (age < 50) {
        //adult
        img.setAttribute("src", "YoungWoman.png");
      } else {
        //old
        img.setAttribute("src", "OldLady.png");
      }
    }
    res.innerHTML = ""; // clear previous result
    res.style.textAlign = "center"; // center both
    res.appendChild(img); // add image first
    res.innerHTML += `<p>Detected ${gender} with ${age} years.</p>`; // text below
  }
}
