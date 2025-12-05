const NMBBiscuit = document.getElementById("biscuit-number")
const bps = document.getElementById("bps-number")
const bpc = document.getElementById("bpc-number")
const grosBiscuit = document.getElementById("main-biscuit")

const coutPower = document.getElementsByClassName("cost-power")
const PowerBouton = document.getElementById("upgrade-power")

const coutCursor = document.getElementsByClassName("cost-cursor")
const CursorBouton = document.getElementById("upgrade-cursor")
const SaveBouton = document.getElementById("save-button")
const CursorCount = document.getElementById("cursor-count")
const PowerCount = document.getElementById("power-count")

let biscuitParClick = 1;  
let totalBiscuits = 0;

NMBBiscuit.textContent = totalBiscuits;
bpc.textContent = biscuitParClick;
bps.textContent = 0;

grosBiscuit.addEventListener('click', ajouterBiscuit);
PowerBouton.addEventListener('click', acheterAmelioration)
CursorBouton.addEventListener('click', acheterCurseur)
SaveBouton.addEventListener('click', sauvegarderJeu)


CursorCount.textContent = 0;
PowerCount.textContent = biscuitParClick;


window.addEventListener('load', function() {
    chargerJeu();
});

function ajouterBiscuit(){
    totalBiscuits += biscuitParClick;
    NMBBiscuit.textContent = totalBiscuits;
    
  
    let coutAmelioration = parseInt(coutPower[0].textContent);
    
    if (totalBiscuits >= coutAmelioration ){
        PowerBouton.style.opacity = "1"; 
        PowerBouton.style.filter = "none";
    } else {
        PowerBouton.style.opacity = "0.5"; 
        PowerBouton.style.filter = "brightness(0.6)";
    }

    let coutInitialCursor = parseInt(coutCursor[0].textContent);
    if (totalBiscuits >= coutInitialCursor ){
    CursorBouton.style.opacity = "1";
        CursorBouton.style.filter = "none";
    } else {
        CursorBouton.style.opacity = "0.5";
        CursorBouton.style.filter = "brightness(0.6)";
    } 
}


let coutInitial = parseInt(coutPower[0].textContent);
if (totalBiscuits >= coutInitial ){
    PowerBouton.style.opacity = "1";
    PowerBouton.style.filter = "none";
} else {
    PowerBouton.style.opacity = "0.5";
    PowerBouton.style.filter = "brightness(0.6)";
} 
let NMBAmelioration = 0
let NMBAmeliorationPrecis = 0
function acheterAmelioration(){
    let coutAmelioration = calculerPrixAmelioration(NMBAmelioration);
    
    if (totalBiscuits >= coutAmelioration){
        totalBiscuits -= coutAmelioration;
        NMBAmelioration += 1;
        biscuitParClick += 1;
        bpc.textContent = biscuitParClick;
        PowerCount.textContent = biscuitParClick;
        
        let nouveauCout = calculerPrixAmelioration(NMBAmelioration);
        coutPower[0].textContent = nouveauCout;
        NMBBiscuit.textContent = totalBiscuits;
        
        if (totalBiscuits >= nouveauCout ){
            PowerBouton.style.opacity = "1"; 
            PowerBouton.style.filter = "none";
        } else {
            PowerBouton.style.opacity = "0.5"; 
            PowerBouton.style.filter = "brightness(0.6)";
        }

        let coutCurseur = calculerPrixCurseur(curseurCount);
        if (totalBiscuits >= coutCurseur ){
            CursorBouton.style.opacity = "1";
            CursorBouton.style.filter = "none";
        } else {
            CursorBouton.style.opacity = "0.5";
            CursorBouton.style.filter = "brightness(0.6)";
        } 
    }
}
let coutInitialCursor = parseInt(coutCursor[0].textContent);
if (totalBiscuits >= coutInitialCursor ){
   CursorBouton.style.opacity = "1";
    CursorBouton.style.filter = "none";
} else {
    CursorBouton.style.opacity = "0.5";
    CursorBouton.style.filter = "brightness(0.6)";
} 




let biscuitParSeconde = 0;
let curseurCount = 0;





function acheterCurseur() {
    let coutCurseur = parseInt(coutCursor[0].textContent);
    
    if (totalBiscuits >= coutCurseur) {
        totalBiscuits -= coutCurseur;
        curseurCount += 1;
        biscuitParSeconde += 1;
        
        NMBBiscuit.textContent = totalBiscuits;
        bps.textContent = biscuitParSeconde;
        CursorCount.textContent = curseurCount;
        CursorCount.textContent = curseurCount;
        
        let nouveauCout = Math.floor(coutCurseur * 1.15);
        coutCursor[0].textContent = nouveauCout;
        
        
        if (totalBiscuits >= nouveauCout) {
            CursorBouton.style.opacity = "1";
            CursorBouton.style.filter = "none";
        } else {
            CursorBouton.style.opacity = "0.5";
            CursorBouton.style.filter = "brightness(0.6)";
        }
        
        let coutAmelioration = parseInt(coutPower[0].textContent);
        if (totalBiscuits >= coutAmelioration) {
            PowerBouton.style.opacity = "1";
            PowerBouton.style.filter = "none";
        } else {
            PowerBouton.style.opacity = "0.5";
            PowerBouton.style.filter = "brightness(0.6)";
        }
    }
    sauvegarderJeu();
}
setInterval(function() {
    if (biscuitParSeconde > 0) {
        totalBiscuits += biscuitParSeconde;
        NMBBiscuit.textContent = totalBiscuits;
        
        
        let coutAmelioration = parseInt(coutPower[0].textContent);
        if (totalBiscuits >= coutAmelioration ){
            PowerBouton.style.opacity = "1"; 
            PowerBouton.style.filter = "none";
        } else {
            PowerBouton.style.opacity = "0.5"; 
            PowerBouton.style.filter = "brightness(0.6)";
        }
    }
}, 1000); 
//sauvegarder jeu et charger jeu aider par ai
function sauvegarderJeu() {
    const saveData = {
        totalBiscuits: totalBiscuits,
        biscuitParClick: biscuitParClick,
        biscuitParSeconde: biscuitParSeconde,
        curseurCount: curseurCount,
        NMBAmelioration: NMBAmelioration,
        NMBAmeliorationPrecis: NMBAmeliorationPrecis,
        coutPowerActuel: parseInt(coutPower[0].textContent),
        coutCursorActuel: parseInt(coutCursor[0].textContent)
    };
    localStorage.setItem('cookieClickerSave', JSON.stringify(saveData));
}

function chargerJeu() {
    const savedGame = localStorage.getItem('cookieClickerSave');
    if (savedGame) {
        const gameData = JSON.parse(savedGame);
        totalBiscuits = gameData.totalBiscuits || 0;
        biscuitParClick = gameData.biscuitParClick || 1;
        biscuitParSeconde = gameData.biscuitParSeconde || 0;
        curseurCount = gameData.curseurCount || 0;
        NMBAmelioration = gameData.NMBAmelioration || 0;
        NMBAmeliorationPrecis = gameData.NMBAmeliorationPrecis || 0;
        
        NMBBiscuit.textContent = totalBiscuits;
        bpc.textContent = biscuitParClick;
        bps.textContent = biscuitParSeconde;
        CursorCount.textContent = curseurCount;
        PowerCount.textContent = biscuitParClick;
        
        
        coutPower[0].textContent = calculerPrixAmelioration(NMBAmelioration);
        coutCursor[0].textContent = calculerPrixCurseur(curseurCount);
    } else {
      
        coutPower[0].textContent = calculerPrixAmelioration(0);
        coutCursor[0].textContent = calculerPrixCurseur(0);
    }
}


function calculerPrixCurseur(totalCurseur) {
    const base = 50;
    const alpha = 0.25;
    const beta = 1.1;
    const prix = base * Math.pow(1 + alpha, Math.pow(totalCurseur, beta));
    return Math.floor(prix);
}

function calculerPrixAmelioration(totalAmeliorations) {
    const base = 10;
    const alpha = 0.15;
    const beta = 1.05;
    const prix = base * Math.pow(1 + alpha, Math.pow(totalAmeliorations, beta));
    return Math.floor(prix);
}














