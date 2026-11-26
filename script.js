// MENU HAMBURGUER

const menuHamburguer = document.querySelector('.menu-hamburguer');

if(menuHamburguer){

    menuHamburguer.addEventListener('click', () => {
        toggleMenu();
    });

    function toggleMenu(){

        const nav = document.querySelector('.nav-responsive');

        menuHamburguer.classList.toggle('change');

        if(nav){

            if(menuHamburguer.classList.contains('change')){
                nav.style.display = 'block';
            }else{
                nav.style.display = 'none';
            }

        }

    }

}

