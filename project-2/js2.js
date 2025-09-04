
const changeColor = () => {
   const randomNumber = Math.floor(Math.random()*16777215);
   const randomCode = "#" + randomNumber.toString(16); // convert in hexadecimal beacause color is in hexadecimal
   document.body.style.backgroundColor = randomCode;
   document.getElementById("color-code").innerText = randomCode;
   navigator.clipboard.writeText(randomCode);
}

  let interval;
  const d = document.getElementById("btn").addEventListener( "click", () => {
      interval = setInterval(() => {
         changeColor();
      }, 1000) 

 });

 const stop_changecolor = function() {
   clearInterval(interval);
 }

 const c = document.getElementById("btn1").addEventListener( "click", stop_changecolor);



changeColor();