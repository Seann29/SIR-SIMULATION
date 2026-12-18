navigation.addEventListener("mouseover",navAffiche);
navigation.addEventListener("mouseout", navDisp);
const userContenair=document.querySelector(".userContenair");
const navp=document.querySelectorAll(".navInfo");
const play=document.querySelectorAll(".play");
var Simulations=[];

 async function load(){
    // chargement des donnes depuis le local storage 
    try{
        const stored = localStorage.getItem('SIR');
        console.log(stored);
        if(stored){
            let  storage = JSON.parse(stored);
            PaysListe = storage.PaysListe || [];
            Simulations = storage.Simulations || [];
            utilisateurs = storage.utilisateurs || [];
        }
        else if (stored== null){
                // si rien dans le local storage , chargemetn des donnes depuis le fichier json
    try{
        var pays=await fetch("data.json");
        var  res = await pays.json();
        var SIR = res;
        console.log(SIR);
        PaysListe = SIR.PaysListe || [];
        Simulations = SIR.Simulations || [];
        utilisateurs = SIR.utilisateurs || [];
    } catch(e){
        console.log('Erreur fetch data.json:', e);
    }
}
    } catch(e){
        console.log('Erreur lecture localStorage:', e);
    }


}


 function navAffiche(){
    navp.forEach((e)=>{
        e.style.fontSize="small";
    })
 }
 function navDisp(){
        navp.forEach((e)=>{
        e.style.fontSize="0";
    })
 }
 
function afficherSimulations() {
    userContenair.innerHTML = Simulations.map(e=>{
        return `
            <div class="users">
                    <img src="./image/methode.png" alt="">
                <div class="userInfo">
                    <h2>${e.simulationName}</h2>
                    <p>${e.paysName}</p>
                 </div>
                <button class="play">
                    <img src="./image/cercle-de-jeu.png" alt="">
                    <p>lancer</p>
                 </button>
            </div> `
    }).join("");
}





 function changePage(element){
        localStorage.setItem("temporSIR",JSON.stringify(
        {
            simu:element
        }
    ))
    window.open("index.html");
 }
 
async function init() {
    await load();
    afficherSimulations();
    const boutonsPlay = userContenair.querySelectorAll(".play");
    boutonsPlay.forEach((bouton, i) => {
        bouton.addEventListener("click", () => {
            changePage(Simulations[i].parametre);
        });
    });
}

init();

