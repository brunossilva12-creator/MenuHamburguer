const menu = document.querySelector('.cabecalho__menu')

function aparecerMenu(){
    if (menu.style.display == 'block'){
        menu.style.display = 'none';
    }
    else{
        menu.style.display = 'block';
    }
}