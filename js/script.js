const btn= document.getElementById('menu-btn')
btn.addEventListener('click',navtoggle)
function navtoggle(){
    btn.classList.toggle('open')
    menu.classList.toggle('flex')
    menu.classList.toggle("hidden")


}
const mobile_menu=document.getElementById('menu')
