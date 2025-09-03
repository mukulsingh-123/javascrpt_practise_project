const endDate = "29 january 2025 10:00 PM";
document.getElementById("end-date").innerText = endDate;
const input = document.querySelectorAll("input");

function changeTime(){
    const end = new Date(endDate);
    const now = new Date();
    let diff = (end - now) / 1000;
    input[0].value = Math.floor(diff/3600/24);
    input[1].value = Math.floor(diff/3600)%24;
    input[2].value = Math.floor(diff/60)%60;
    input[3].value = Math.floor(diff)%60;

}
changeTime();

setInterval(function() {
  changeTime();
},1000)

