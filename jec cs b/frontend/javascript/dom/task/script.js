
const element = document.body.style;
const btn = document.getElementById('btn').style;
const tgl = document.getElementById('toggle');

function app(){

   if(element.background == ""){
     element.background = "black";
    element.color = "white"
    btn.border = "2px solid white"
    tgl.innerHTML = '<i onclick="app()" class="fa-solid fa-sun"></i>'

   }
//    else if(element.background == "black"){
//      element.background = "gray";
//     element.color = "cyan"
//     btn.border = "2px solid cyan"
//    }
   else{
     element.background = "";
    element.color = ""
    btn.border = "2px solid transparent"
     tgl.innerHTML = '<i onclick="app()" class="fa-solid fa-cloud-moon"></i>'
   }

}