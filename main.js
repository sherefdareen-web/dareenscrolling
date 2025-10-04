let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountain3 = document.getElementById('mountain3');
let mountain4 = document.getElementById('mountain4');
let river = document.getElementById('river');
let boat = document.getElementById('boat');
let mountain7 = document.getElementById('mountain7');
let Moon = document.querySelector('.Moon');
window.onscroll = function(){
    let value = scrollY;
    stars.style.left = value + 'px';
    moon.style.top = value * 3 + 'px';
    mountain3.style.top = value * 2 + 'px';
    mountain4.style.top = value * 1.5 + 'px';
    river.style.top = value + 'px';
    boat.style.top = value + 'px';
    boat.style.left = value * 3 + 'px';
    Moon.style.fontSize = value + 'px';
    if(scrollY >= 67){
    Moon.style.fontSize = 67 + 'px';
    Moon.style.position= 'fixed';
    if(scrollY >= 478){
    Moon.style.display = "none";
     }else{
          Moon.style.display = "block";
     }
    if(scrollY >= 255){
        document.querySelector(".main").style.background = "linear-gradient(#2d8c98, #3b81a0)";
    }else{
          document.querySelector(".main").style.background = "linear-gradient(#200016, #10001f)";
    }
}
};