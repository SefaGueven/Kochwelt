function toggleRespMenu() {
    document.getElementById("resp-menu").classList.toggle("menu-mobile-closed");


}
 
            let LensValue= 150.0;
            let VegetableBrothValue= 75.0;
            let BeetrootValue= 200.0;
            let AppleCiderVinegarValue= 10.0;
            let OliveOilValue= 12.5;
            let HoneyValue=10.0;

            
            function updateIngredients(){
                let portionen= document.querySelector(".input-container input").value;
                if (portionen>0 && portionen<10){
                linsen= LensValue*portionen;
                gemüsebrühe= VegetableBrothValue*portionen;
                roteBete= BeetrootValue*portionen;
                apfelessig= AppleCiderVinegarValue*portionen;
                olivenöl= OliveOilValue*portionen;
                honig= HoneyValue*portionen;
                document.getElementById("linsen").innerText= linsen+" g Linsen";
                document.getElementById("gemüsebrühe").innerText= gemüsebrühe+" g Gemüsebrühe ";
                document.getElementById("roteBete").innerText=roteBete+"g Rotebete";
                document.getElementById("apfelessig").innerText=apfelessig+"ml Apfelessig ";
                document.getElementById("olivenöl").innerText=olivenöl+"ml Olivenöl ";    
                document.getElementById("honig").innerText=honig+"ml Honig ";
                
            } 
                else{
                    alert("Bitte eine Zahl größer als 0 und kleiner als 10 eingeben!");
                }
            }
            
                let NoodleValue= 0.25;
                let PumpkinValue= 150;
                let MushroomValue= 75;
                let CremeValue= 12.5;

                function updateZutaten(){
                    let portionen= document.querySelector(".input-div input").value;
                    if (portionen>0 && portionen<10){
                    nudeln= NoodleValue*portionen;
                    kürbis= PumpkinValue*portionen;
                    champignons= MushroomValue*portionen;
                    creme= CremeValue*portionen;
                    document.getElementById("nudel").innerText= nudeln+" Pck. HENGLEIN Feine Schupfnudeln";
                    document.getElementById("kürbis").innerText= kürbis+" g Hokkaidokürbis(se)";
                    document.getElementById("champignons").innerText= champignons+" g Champignons";
                    document.getElementById("creme").innerText= creme+" g Crème fraîche";
                }
                    else{
                        alert("Bitte eine Zahl größer als 0 und kleiner als 10 eingeben!");
                    }
                }