const television =
    {volumen:0,
     canal:1,
    estado:false
};

//Referencias al doom

const numCanal = document.getElementById("num-canal");
const numVolumen = document.getElementById("num-volumen");
const estadoTele = document.getElementById("indicador");

const btnPrender = document.getElementById("btn-encender");
const btnArriba = document.getElementById("btn-arriba");
const btnAbajo = document.getElementById("btn-abajo");
const btnMas = document.getElementById("btn-mas");
const btnMenos = document.getElementById("btn-menos");

//Funciones
const cambio = () =>{
    numVolumen.innerHTML="Volumen: "+television.volumen;
    numCanal.innerHTML="Canal: "+television.canal;
    if(television.estado){
        estadoTele.innerHTML="Encendido";
    }else{
        estadoTele.innerHTML="Apagado";
    }
    
}   

//Eventos
btnPrender.addEventListener('click',
    () =>{ 
        if (television.estado) {
            television.estado = false;
        }else{
            television.estado = true;
        }
        cambio();
    }
    
);

btnArriba.addEventListener('click',
    () =>{
        if(television.canal > 19){
            television.canal= 1;
        }else{
        television.canal = television.canal + 1;}
        cambio();
    }    
);

btnAbajo.addEventListener('click',
    () =>{
        if(television.canal < 1){
            television.canal= 20;
        }else{
        television.canal = television.canal - 1;}
        cambio();
        
    }
);
btnMas.addEventListener('click',
    () =>{
        if(television.volumen < 99){
        television.volumen = television.volumen + 5;
        }
        cambio();
    }
);
btnMenos.addEventListener('click',
    () =>{
        if(television.volumen > 1){
        television.volumen = television.volumen - 5;
        }
        cambio();
    }
);