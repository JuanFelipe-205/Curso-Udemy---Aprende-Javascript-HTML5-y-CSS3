/*************************** 
 *Variables tipo parametro
***************************/ 
var nCuadros = 4;
var nLineas = 0;
var nTiposFigura = 7;

var tableroAltura = 16;
var tableroAncho = 10;

var nivel = 1;
var velocidad0 = 700;
var velocidadK = 60;
var velocidad = velocidad0 - velocidadK * nivel;

/*************************** 
 *     Variables gobales
***************************/ 
var cordenadaX = 1;
var cordenadaY = 1;

var lineaLimite = tableroAltura - 1;

var serialN = 0;

var tableroCargado = 0;
var pausaJuego = 0;
var inicioJuego = 0;
var finJuego = 0;

var timerId = null;

/*************************** 
 *        Imagenes
***************************/ 
if(document.images) {
    var Img0 = new Image(); Img0.src = "Imagenes/s0.gif";
    var Img1 = new Image(); Img1.src = 'Imagenes/s1.gif';
    var Img2 = new Image(); Img2.src = 'Imagenes/s2.gif';
    var Img3 = new Image(); Img3.src = 'Imagenes/s3.gif';
    var Img4 = new Image(); Img4.src = 'Imagenes/s4.gif';
    var Img5 = new Image(); Img5.src = 'Imagenes/s5.gif';
    var Img6 = new Image(); Img6.src = 'Imagenes/s6.gif';
    var Img7 = new Image(); Img7.src = 'Imagenes/s7.gif';
}

/*************************** 
 *        Arreglos
***************************/ 
var f = new Array();

for (i=0; i < 20; i++) {
    f[i] = new Array();
    
    for (j=0; j < 20; j++) {
        f[i][j]=0;
    }
}

var xBorrar =new Array(0,0,0,0);     
var yBorrar =new Array(0,0,0,0);

var dx=new Array(0,0,0,0); 
var dy=new Array(0,0,0,0);
var dx_=new Array(0,0,0,0); 
var dy_=new Array(0,0,0,0);

var dxBank=new Array(); 
var dyBank=new Array();

dxBank[1]=new Array(0, 1,-1, 0);  dyBank[1]=new Array(0, 0, 0, 1);
dxBank[2]=new Array(0, 1,-1,-1);  dyBank[2]=new Array(0, 0, 0, 1);
dxBank[3]=new Array(0, 1,-1, 1);  dyBank[3]=new Array(0, 0, 0, 1);
dxBank[4]=new Array(0,-1, 1, 0);  dyBank[4]=new Array(0, 0, 1, 1);
dxBank[5]=new Array(0, 1,-1, 0);  dyBank[5]=new Array(0, 0, 1, 1);
dxBank[6]=new Array(0, 1,-1,-2);  dyBank[6]=new Array(0, 0, 0, 0);
dxBank[7]=new Array(0, 1, 1, 0);  dyBank[7]=new Array(0, 0, 1, 1);

/*************************** 
 *    Inicio de metodos
***************************/ 
function inicio() {

  document.onkeydown = pulsarTecla;
  document.onkeyup = levantarTecla;

  reiniciaJuego();

  top.focus();
}


function reiniciaJuego() {

    for (var i=0;i<tableroAltura;i++) {
        for (var j=0;j<tableroAncho;j++) {
            f[i][j]=0;

            if (tableroCargado){ 
                eval('top.document.s'+i+'_'+j+'.src="Imagenes/s0.gif"');
            }
        }
    }

    inicioJuego=0;
    pausaJuego=0;
    nLineas=0;
    serialN=0;

    lineaLimite=tableroAltura-1;

    if (tableroCargado) self.document.form1.lineas.value=nLineas;
}

// keystroke processing

retrasoInicial_=200;
retrasoRepite_=20;

//Left, Right, Up, Down
activeL_=0; timerL_ = null;
activeR_=0; timerR_ = null;
activeU_=0; timerU_ = null;
activeD_=0; timerD_ = null;
activeSp=0; timerSp = null;

//Valores ASCII de las teclas
LeftNN_ =' 52 ';
RightNN_=' 54 ';
UpNN_   =' 56 53 ';
DownNN_ =' 50 ';
SpaceNN_=' 32 ';

//Valores ASCII de las teclas para IE
LeftIE_ =' 37 52 100 ';
RightIE_=' 39 54 102 ';
UpIE_   =' 38 56 53 104 101 ';
DownIE_ =' 40 50 98 ';
SpaceIE_=' 32 ';

function pulsarTecla(e) {

    var KeyNN_=0;
    var KeyIE_=0;
    var evt = e;
    
    console.log("Evento recibido:", e);

    if (!e) {
        console.error("No llegó el evento");
        return;
    }

    KeyNN_=evt.keyCode;
    KeyIE_=evt.keyCode;

    if (!inicioJuego || !tableroCargado || pausaJuego) return;
  
    if (!activeL_ && ( LeftNN_.indexOf(' '+KeyNN_+' ')!=-1 || LeftIE_.indexOf(' '+KeyIE_+' ')!=-1)){
        activeL_ = 1;
        activeR_ = 0;
        moverIzquierda();
        timerL_=setTimeout("slideL_()",retrasoInicial_);
    }

    if (!activeR_ && (RightNN_.indexOf(' '+KeyNN_+' ')!=-1 || RightIE_.indexOf(' '+KeyIE_+' ')!=-1)) {
        activeR_ = 1;
        activeL_ = 0;
        moverDerecha();
        timerR_=setTimeout("slideR_()",retrasoInicial_);
    }

    if (!activeU_ && (UpNN_.indexOf(' '+KeyNN_+' ')!=-1 || UpIE_.indexOf(' '+KeyIE_+' ')!=-1)) {
        activeU_ = 1;
        activeD_ = 0;
        rotar();
    }

    if (!activeSp && (SpaceNN_.indexOf(' '+KeyNN_+' ')!=-1 || SpaceIE_.indexOf(' '+KeyIE_+' ')!=-1)){
        activeSp = 1;
        activeD_ = 0;
        bajar();
    }

    if (!activeD_ && (DownNN_.indexOf(' '+KeyNN_+' ')!=-1 || DownIE_.indexOf(' '+KeyIE_+' ')!=-1)) {
        activeD_ = 1
        activeU_ = 0
        moverAbajo();
        timerD_=setTimeout("slideD_()",retrasoInicial_);
    }
}

function levantarTecla(e) {

    var KeyNN_=0;
    var KeyIE_=0;
    var evt = e ;
    

    KeyNN_=evt.keyCode;
    KeyIE_=evt.keyCode;

    if (LeftNN_.indexOf(' '+KeyNN_+' ')!=-1  || LeftIE_.indexOf(' '+KeyIE_+' ')!=-1)  {
        activeL_=0; clearTimeout(timerL_);
    }
    if (RightNN_.indexOf(' '+KeyNN_+' ')!=-1 || RightIE_.indexOf(' '+KeyIE_+' ')!=-1) {
        activeR_=0; clearTimeout(timerR_);
    }

    if (UpNN_.indexOf(' '+KeyNN_+' ')!=-1    || UpIE_.indexOf(' '+KeyIE_+' ')!=-1){
        activeU_=0; clearTimeout(timerU_);
    }

    if (DownNN_.indexOf(' '+KeyNN_+' ')!=-1  || DownIE_.indexOf(' '+KeyIE_+' ')!=-1)  {
        activeD_=0; clearTimeout(timerD_);
    }

    if (SpaceNN_.indexOf(' '+KeyNN_+' ')!=-1 || SpaceIE_.indexOf(' '+KeyIE_+' ')!=-1) {
        activeSp=0; clearTimeout(timerSp);
    }

  top.focus();
}

function slideL_() {
    if (activeL_) {
        moverIzquierda();
        timerL_=setTimeout("slideL_()",retrasoRepite_);
    }
}

function slideR_() {
    if (activeR_) {
        moverDerecha();
        timerR_=setTimeout("slideR_()",retrasoRepite_);
    }
}

function slideD_() {
    if (activeD_) {
        moverAbajo();
        timerD_=setTimeout("slideD_()",retrasoRepite_);
    }
}

function moverAbajo() {
    var k;
    
    for (k=0; k < nCuadros; k++) {
        dx_[k] = dx[k]; 
        dy_[k] = dy[k];
    }

    if (validarPieza(cordenadaX, cordenadaY + 1)) {
        borrarPieza(); 

        cordenadaY++;

        dibujarPieza(); 

        return 1; 
    }
    console.log("Mover abajo");
    return 0
}

function moverIzquierda() {

    for (var k=0; k < nCuadros; k++) {
        dx_[k] = dx[k]; 
        dy_[k] = dy[k];

    }
    if (validarPieza(cordenadaX - 1, cordenadaY)) {
        borrarPieza(); 

        cordenadaX--;

        dibujarPieza();

    }
}

function moverDerecha() {

    for (var k=0; k < nCuadros; k++) {
        dx_[k] = dx[k]; 
        dy_[k] = dy[k];

    }
    if (validarPieza(cordenadaX + 1, cordenadaY)) {
        borrarPieza(); 

        cordenadaX++;

        dibujarPieza();

    }
}

function rotar() {

    for (var k=0; k < nCuadros; k++) {
        dx_[k] = dy[k]; 
        dy_[k] = -dx[k];
    }

    if (validarPieza(cordenadaX, cordenadaY)) {
        borrarPieza(); 

        for (var k=0; k < nCuadros; k++) {
            dx[k]=dx_[k]; 
            dy[k]=dy_[k];
        }
        dibujarPieza();
    }
}

function bajar (){
    var k;

    for (k = 0; k < nCuadros; k++) {
        dx_[k] = dx[k]; 
        dy_[k] = dy[k];
    }

    if (!validarPieza(cordenadaX,cordenadaY+1)) return;

    clearTimeout(timerID);
    borrarPieza();
    
    while (validarPieza(cordenadaX,cordenadaY+1)) cordenadaY++;
    
    dibujarPieza();
    timerID = setTimeout("jugar()", velocidad);
}

function iniciarJuego() {

    if(finJuego) {
        top.history.back();
        finJuego = 0;
    }

    top.focus();

    if(inicioJuego) {
        if(!tableroCargado){
            return;
        }
        if(pausaJuego){
            reanudarJuego();
        }
    }

    obtenerPieza();
    dibujarPieza();

    inicioJuego = 1;
    pausaJuego = 0;

    self.document.form1.lineas.value = nLineas;

    timerId = setTimeout("jugar()", velocidad);

    console.log("Iniciar juego");
}

function reanudarJuego(){

}

function obtenerPieza(N){
    
    piezaActual=(obtenerPieza.arguments.length==0) ? 1+Math.floor(nTiposFigura*Math.random()):N;
    console.log("Obetner pieza: " + piezaActual);

    cordenadaX = 5;
    cordenadaY = 0;

    for (var k=0;k<nCuadros;k++) {
        dx[k] = dxBank[piezaActual][k]; 
        dy[k] = dyBank[piezaActual][k];
    }

    for (var k=0;k<nCuadros;k++) {
        dx_[k] = dx[k]; 
        dy_[k] = dy[k];
    }
    
    if (validarPieza(cordenadaX, cordenadaY)) {
        dibujarPieza(); 
        return 1; 
    }
    
    console.log("Obtener pieza");
    return 0;
}

function validarPieza(X, Y){
    for (var k=0;k<nCuadros;k++) {
        
        miX = X + dx_[k];
        miY = Y + dy_[k];
    
        if (miX<0 || miX>=tableroAncho || miY>=tableroAltura) return 0;
       
        if (miY>-1 && f[miY][miX]>0) return 0;
    }

    console.log("Validar pieza");
    return 1;
}

function dibujarPieza(){
  
    var k, X, Y;
    
    if (document.images && tableroCargado) {
   
        for (var k=0;k<nCuadros;k++) {
       
            X = cordenadaX + dx[k];
            Y = cordenadaY + dy[k];
            
            if (0<=Y && Y<tableroAltura && 0<=X && X<tableroAncho && f[Y][X]!=-piezaActual) {
                eval('self.document.s'+Y+'_'+X+'.src=Img'+piezaActual+'.src');
                f[Y][X]=-piezaActual;
            }
    
            X = xBorrar[k];
            Y = yBorrar[k];
            
            if (f[Y][X]==0){
                eval('self.document.s'+Y+'_'+X+'.src=Img0.src');
            } 
        }
    }

    console.log("Dibujar pieza");
}

function borrarPieza(){
    if (document.images && tableroCargado) {
        for (var k=0;k<nCuadros;k++) {
            X = cordenadaX + dx[k];
            Y = cordenadaY + dy[k];

            if (0<=Y && Y<tableroAltura && 0<=X && X<tableroAncho) {
                xBorrar[k] = X;
                yBorrar[k] = Y;
                f[Y][X] = 0;
            }
        }
    }
    console.log("Borrar pieza");
}

function jugar(){
    if (moverAbajo()) {
        timerID = setTimeout("jugar()", velocidad); 
        return; 

    } else {
        redibujarMatrix();
        removerLineas();
        
        if (lineaLimite>0 && obtenerPieza()) { 
            timerID=setTimeout("jugar()",velocidad); 
            return; 

        } else {
            activeL_=0;  
            activeU_=0;
            activeR_=0;  
            activeD_=0;

            if (confirm('¡Fin del juego!\n\n¿Volver a intentarlo?')) { 
                inicio(); 

            } else {
                if (self.sayGoodBye) { 
                    inicio(); 
                    terminarJuego(); 

                } else {
                    self.close();

                }
            }
        }
    }
    console.log("Jugar")
}

function redibujarMatrix(){
    for (var k=0; k < nCuadros; k++) {
    
        X = cordenadaX + dx[k];
        Y = cordenadaY + dy[k];

        if (0<=Y && Y < tableroAltura && 0<=X && X < tableroAncho) {
            f[Y][X] = piezaActual;
        
            if (Y < lineaLimite) lineaLimite = Y;
        }
    }
    top.focus();
    console.log("Dibujar matriz");
}

function removerLineas() {
    for (var i=0;i<tableroAltura;i++) {
        bandera=0;

        for (var j = 0; j < tableroAncho; j++) {
            if (f[i][j]==0) {
                bandera=1;
                break;

            }
        }

        if (bandera) continue;
        
        for (var k=i;k>=lineaLimite;k--) {
            for (var j=0;j<tableroAncho;j++) {
                f[k][j]=f[k-1][j];
                eval('self.document.s'+k+'_'+j+'.src=Img'+f[k][j]+'.src');
            }
        }

        for (var j=0;j<tableroAncho;j++) {
            f[0][j]=0;
            eval('self.document.s'+0+'_'+j+'.src=Img0.src');
        }

        nLineas++;
        lineaLimite++;
        self.document.form1.lineas.value=nLineas;

        if (nLineas%5==0) {
            nivel++; 
            if(nivel>10) nivel=10;
        }
        velocidad=velocidad0-velocidadK*nivel;
        self.document.form1.s1.selectedIndex=nivel-1;
    }
}

function recuperarNivel() {
    nivel = parseInt(self.document.form1.s1.options[self.document.form1.s1.selectedIndex].value);

    velocidad = velocidad0-velocidadK*nivel;

    top.focus();
}

function pausarJuego() {

    if (tableroCargado && inicioJuego) {
        if (pausaJuego) {
            reanudarJuego(); 
            return;
        }

        clearTimeout(timerID);

        pausaJuego=1;
    
        top.focus();
    }
}

function seleccionar(yClk,xClk) {

    if (!inicioJuego || !tableroCargado) return;

    if (pausaJuego) reanudarJuego();

    top.focus();

    obtenerMinMax();

    if (yClk>yMax) {moverAbajo(); return;}
    if (xClk<xMin) {moverIzquierda(); return;}
    if (xClk>xMax) {moverDerecha(); return;}
    rotar(); return;
}

function obtenerMinMax() {

    xMax=cordenadaX; 
    xMin=cordenadaX; 
    yMax=cordenadaY;
    
    for (var k=1;k<nCuadros;k++) {
        if (cordenadaX + dx[k] > xMax) xMax = cordenadaX + dx[k];
        if (cordenadaX + dx[k] < xMin) xMin = cordenadaX + dx[k];
        if (cordenadaY + dy[k] > yMax) yMax = cordenadaY + dy[k];
    }
}
