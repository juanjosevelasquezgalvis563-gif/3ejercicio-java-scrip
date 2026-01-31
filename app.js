//function sumar (a,b){
    //let resultado= a+b;
    //return resultado;
//}
//console.log(sumar(10,2))



//function paryimpar (numero){
    //if (numero % 2===0){
     //return "es par";
    //} else {
       // return"es inpar";
   // }
//}
//console.log(paryimpar(7));

//function sumararreglo(arr){
    //let suma=0;
    //for(let i=0; i< arr.length;i++){
       // suma+=arr[i];

    //}
   // return suma;
//}
//console.log(sumararreglo([2,6,3]));



//function buscar (arr,numero){
    //for(let i=0; i< arr.length;i++){
       // if(arr[i]===numero){
           // return"encontrado";
       // }
    //}
    //return"no encontrado";
//}
//console.log(buscar([2,6,7,9],9));



//function mayor (arr){
    //let max=arr[0];
    //for(let i=1; i< arr.length;i++){
        //if(arr[i]>max){
           // max=arr[i];
        //}
    //}
   //return max;
//}
//console.log(mayor([3,4,5,10]));


//for(let i=1; i<=20;i++){
    //console.log(i);
//}
   
  //for(let i=1; i<=20;i++){
    //if(i % 2===0){
       // console.log(i);
    //}
 // }

//function doble(n){
    //return n*2;
//}
//console.log(doble(5));

//function contar(arr){
   // return arr.length
//}
//console.log(contar([2,4,6]));


//function contarpares(arr){
    //let contador=0;
    //for(let i=0; i< arr.length;i++){
        //if(arr[i] % 2===0){
           // contador ++; 
        //}
    //}
    //return contador;
//}
//console.log(contarpares([1,2,3,4]));

//function promedio(arr){
   // let suma=0;
   // for(let i=0; i< arr.length;i++){
        //suma+=arr[i];
   // }
    //let resultado = suma/arr.length;
   // return resultado;
//}
//console.log(promedio([2,4,6]));

//function promedio (arr){
    //let suma=0;
    //for(let i=0; i< arr.length;i++){
       // suma+=arr[i];
   // }
    //let resultado = suma/arr.length;
    //return resultado;
//}
//console.log(promedio([5,10,15,20]));

//function promedio (arr){
    //let suma=0;
    //for(let i=0; i< arr.length;i++){
       //suma+=arr[i];
    //}
    //let resultado=suma/arr.length;
    //return resultado;
//}
//console.log(promedio([4,3,5,2]));

//function promedio(arr){
   // let suma=0;
   // for(let i=0; i< arr.length;i++){
    // if(arr[i]% 2===0){
       // suma+=arr[i];
     //}
    //}
    //let resultado=suma/arr.length;
    //return resultado;
//}
//console.log(promedio([2,4,6]));

//function promediodenumerosmayoresde5(arr){
    //let suma=0;
    //let contador=0;
    //for(let i=0; i< arr.length;i++){
       // if(arr[i]>5){
           // suma+=arr[i];
           // contador++;
        //}
        
   // }
   // if(contador===0){
       // return"no hay numeros mayores que 5"
    //}
   // return suma/contador;
//}
//console.log(promediodenumerosmayoresde5([3,6,8,2,10]));


//function tablademultiplcar (numero){
   // for(let i=0; i<=10;i++){
       // console.log(numero + "x"+i+"="+(numero*i));
   // }
//}

//tablademultiplcar(3);

//function summadearreglo (numeros){
   // let suma=0;
    //for(let i=0; i<numeros.length;i++){
      //  suma+=numeros[i];
    //}
   // return suma;
//}
//console.log(summadearreglo([1,2,3,4,5]));

//function calcularpromedio (numeros){
   // let suma=0;
   // for(let i=0; i<numeros.length;i++){
       // suma+=numeros[i];
    //}
   // let promedio = suma/numeros.length;
    //return promedio;
//}
//console.log(calcularpromedio([2,3,1,5]));


//function evaluarnotas (notas){
   // let suma=0;
   // for(let i=0; i<notas.length;i++){
        //suma+=notas[i];
    //}
    //let promedio =suma/notas.length;
    //if(promedio >=3){
      //  return "aprobo la materia"+promedio;
    //} else {
        //return "no aprobo la materia"+promedio;
    //}
//}
//console.log(evaluarnotas([1.0,3.0,3.5]));

//function mayorymenor (numeros){
    //let mayor=[0];
    //let menor=[0];
    //for(let i=1; i<numeros.length;i++){
       // if(numeros[i]>mayor){
           // mayor=numeros[i];
        //}
        //if(numeros[i]<menor){
           // menor=numeros[i];
       //}
    //}
    //return{
        //mayor:mayor,
       // menor:menor
   // };
//}
//console.log(mayorymenor([1,3,5,8]));

//function promedioedades (edades){
   // if(edades.length===0){
       // return "no hay edades";
    //}
    //let suma=0;
    //let mayoredad=0;
   // for(let i=0; i<edades.length;i++){
       // suma+=edades[i];
       // if(edades[i]>18){
           // mayoredad++;
        //}
        
   // }
     //let promedio = suma/edades.length;
     //return{
       // promedio:promedio,
       // mayores:mayoredad
    // };
//}
//console.log(promedioedades([20,22,16,14]));


//let i=1;
//do{
    //console.log(i);
    //i++;

//} while(i<=10);

//let i=1;
//let suma=0;
//do{
 //suma+=i;
 // i++;
//} while (i<=50);
//console.log("la suma del 1 al 50 es :",suma);

//let numeros=[2,4,6,8,10];
//let i=0;
//do{
  //if(numeros[i]%2===0){
   // console.log("es par:",numeros[i]);
    
 //}
 // i++;
//} while (numeros.length);

//let notas=[3.5,4.0,2.8,5.0,1.9];
//let contador=0;
//for(let i=0; i<notas.length;i++){
    //if(notas[i]>=3){
       //contador++;
    //}
//}
//console.log("notas aprobadas:"+contador);


//let numeros =[2,5,8,11,14,17,20];
//let contador=0;
//let acumulador=0;
//for(let i=0; i<numeros.length;i++){
    //if(numeros[i]%2===0){
       // contador++;
        //acumulador=acumulador+numeros[i];
    //}
   
//}
//console.log("cantidad de pares:"+contador);
//console.log("suma de pares:"+acumulador);

//let numeros =[3,6,9,12,15,18,21];
//let contador=0;
//let acumulador=0;
//for(let i=0; i<numeros.length;i++){
    //if(numeros[i]%3===0){
        //contador++;
        //acumulador=acumulador+numeros[i];

    //}
//}
//console.log("cantidad de multiplos de 3:"+contador);
//console.log("suma total :"+acumulador);


//for(let i=1; i<=20;i++){
    //if(i >10){
       // console.log(i);
   // }
//}


//for(let i=1; i<=50;i++){
   // if(i %4===0 && i %6===0){
      // console.log("cuatroseis");
    //}
    //else if(i %4===0){
       // console.log("cuatro");
    //}
    //else if(i %6===0){
       // console.log("seis");
    //} else {
        //console.log(i);
   // }
//}


//let edades=[12,18,25,7,30,15];
//let mayoredad=0;
//let menoredad=0;
//for(let i=0; i<edades.length;i++){
   // if(edades[i]>=18){
      //  mayoredad++;
    //} else {
       // menoredad++;
    //}
//} 
 //console.log("son mayores de edad:"+mayoredad);
  //console.log("son menores de edad:"+menoredad);

  //let precios=[1000,2500,3000,1500];
 // let suma=0;
 // let promedio=0;
 // for(let i=0; i<precios.length;i++){
   // suma=suma+precios[i];
   // promedio=suma/precios.length;
  //}
//console.log("todos los precios:"+suma);
//console.log("promedio:"+promedio);

//let ventas =[12,5,20,8,15,3,10];
//let buenas=0;
//let bajas=0;
//let suma=0;

//for(let i=0; i<ventas.length;i++){
   // suma+=ventas[i];
   // if(ventas[i]>=10){
      //  buenas++;
    //} else{
       // bajas++;
   // }
   // let promedio=suma/ventas.length;
   // console.log("buenas:",buenas);
    //console.log("bajas:",bajas);
    //console.log("promedio:",promedio);
    //if(promedio >=10){
        //console.log("buen dia de ventas");
    //} else{
       // console.log("mal dia de ventas");
    //}
 //}

//let numeros=[2,5,8,3,10];
//let suma=0;
//let par=0;
//for(let i=0; i<numeros.length;i++){
   //suma+=numeros[i];
   //if(numeros[i]%2===0){
     // par++;
   //}
//}
//let promedio=suma/numeros.length;
//console.log("suma total:",suma);
//console.log("promedio",promedio);
//console.log("cuantos son pares:",par);

//let numeros=[-3,0,7,12,-1,4];
//let positivo=0;
//let negativo=0;
//let cero=0;
//for(let i=0; i<numeros.length;i++){
   //if(numeros[i]>0){
     // positivo++;
   //}
   //if(numeros[i]<0){
     // negativo++;;
   //}
   //if(i<1){
      //cero++;
  // }
//}
//console.log("positivos:",positivo);
//console.log("negativo:",negativo);
//console.log("cero:",cero);

//let numeros=[2,5,8,3,10];
//let mayor=numeros[0];
//let menor=numeros[0];
//let suma=0;
//for(let i=0; i<numeros.length;i++){
   //if(numeros[i]>mayor){
    //  mayor=numeros[i];
   //}
   //if(numeros[i]<menor){
      //menor=numeros[i];
   //}
   // suma+=numeros[i];
//}
//let promedio = suma/numeros.length;
//console.log("mayor:",mayor);
//console.log("menor:",menor);
//console.log("suma:",suma);
//console.log("promedio:",promedio);



//objectos

//const usuario={
  // nombre:"juan",
   //edad:22,
   //ciudad:"medellin",
//};
//console.log(usuario.nombre);

//const usuario={
   //nombre:"juan",
   //saludar:function () {
     // return "hola, soy" + this.nombre;
   //}
//};
//console.log(usuario.saludar());

//function crearpersona(nombre,edad){
   //return {
      //nombre:nombre,
      //edad:edad
   //}
//};
//const p1 = crearpersona("juan",22);
//console.log(p1);

//const user={
   //email:"juan@juju",
   //password:"1234",
   //login:function(email,password){
     // if(this.email===email && this.password===password){
        // return ("login exitoso");
      //}
      //return("credenciales incorrectas");
   //}
//};
//console.log(user.login("juan@juju","1234"));

//const producto={
  // nombre:"gorra",
   //precio:30000,
   //cantidad:10,
   //total: function(){
     //return this.precio * this.cantidad;

  // }
//};
//console.log(producto.total());


//function crearusuario(nombre,edad){
  // return {
   //nombre:"mario",
   //edad:40,
   //saludar:function(){
     // return `hola,soy${this.nombre}y tengo ${this.edad} anos`;

     // }
   //};
//}
  // const saludo1 =crearusuario("mario",40);
   //console.log(saludo1.saludar());




   //function crearestudiante(nombre,edad,profesion){
     // return {
        // nombre:"jesus",
        // edad:19,
        // profesion:"programador",
        // presentarse:function(){
            //return `hola,soy ${this.nombre},tengo ${this.edad} anos y estudio ${this.profesion}`;
         //}
      //};
   //}
   //const estudiante1= crearestudiante("jesus",19,"programador");
   //console.log(estudiante1.presentarse());
   

   //objectos con arrays
   //const productos=[
     // {nombre:"gorra",precio:30000},
     // {nombre:"cadena",precio:50000},
     // {nombre:"aretes",precio:120000}
   //];
//const nombres = productos.map(producto=>producto.nombre);
//console.log(nombres);


//const productos=[
     // {nombre:"gorra",precio:30000},
     // {nombre:"cadena",precio:50000},
      //{nombre:"camisa",precio:120000}
   //];

//const mayores = productos.filter(producto=>producto.precio > 40000);
//console.log(mayores);


   //const productos=[
      //{nombre:"gorra",precio:30000},
      //{nombre:"cadena",precio:50000},
     //{nombre:"camisa",precio:120000}
  // ];

  // const product= productos.find(producto=>producto.nombre==="camisa");
  // console.log(product);

  //const usuarios=[
  // {nombre:"ana",activo:true},
   //{nombre:"luis",activo:false},
   //{nombre:"mario",activo:true}
  //]

 // const activos =usuarios.filter(usuario=>usuario.activo===true);
  //console.log(activos);


   //const usuarios=[
   //{nombre:"ana",activo:true},
   //{nombre:"luis",activo:false},
   //{nombre:"mario",activo:true}
  //]
  
  // const nombres=usuarios.map(usuario=>usuario.nombre);
   //console.log(nombres);


//function resumennumeros(numeros){
  // let suma=0;
   //let cantidad=0;
   //let promedio=0;
//for(let i=0; i<numeros.length;i++){
      //suma+=numeros[i];
      //cantidad++;
      //promedio=suma/cantidad;
  // }
   //return{
      //suma:suma,
      //promedio,
      //cantidad

   //}
//}
//console.log(resumennumeros([5,10,15,20]));


//function contarcategorias(numeros){
   //let suma=0;
   //let menor10=0;
   //let entre10y20=0;
  // for(let i=0; i<numeros.length;i++){
      //suma+=numeros[i];
     // if(numeros[i]<10){
       //  menor10++;
     // } else {
         //entre10y20++;
     // }
   //}
  // return{
  // menor10:menor10,
  // entre10y20:entre10y20
  // }
//}
//console.log(contarcategorias([3,7,12,20,1,18]));


//function promediomayores(edades){
   //let suma=0;
   //let contador=0;
   //for(let i=0; i<edades.length;i++){
     // if(edades[i]>=18){
         //suma+=edades[i];
         //contador++;
//}
   //}
  // return suma/contador;
//}
//console.log(promediomayores([10,18,25,30,15,40]));


//function sumaredades(personas){
   //let suma=0;
   //for(let i=0; i<personas.length;i++){
     // suma+=personas[i].edad;
   //}
   //return suma;
//}



//const personas=[
 // {nombre:"juan",edad:20},
  // {nombre:"maria",edad:25},
  // {nombre:"lisa",edad:30},
//];
//console.log(sumaredades(personas));
   


//function contarmayores(personas){
  // let suma=0;
   //let mayores=0;
   //for(let i=0; i<personas.length;i++){
     // if(personas[i].edad>=18){
        // mayores++;
//}
  // }
   //return mayores;
//}

//const personas=[
  // {nombre:"juan",edad:17},
  // {nombre:"maria",edad:22},
  // {nombre:"luis",edad:18},
  // {nombre:"sara",edad:15}
//];
//console.log(contarmayores(personas));

//const numeros=[1,2,2,3,4,4,5];
//function eliminarduplicados(arr){
   //return [...new Set(arr)]
//}
//const resultado=eliminarduplicados(numeros)
//console.log(resultado);


//const empleados=[
  // {nombre:"juan",salario:900},
   //{nombre:"luis",salario:1200},
   //{nombre:"ana",salario:1000},
  // {nombre:"kevin",salario:1500}
   
//]
//function crearempleados(arr){
   //let suma=0;
   //let contador=0;
   //for(let i=0;i<empleados.length;i++){

      //if(empleados[i].salario>=1000){
        // contador++;
         // suma+=empleados[i].salario
     // }
       
  // }
   //const promedio=suma/contador;
  
   //return{
      
     // cantidad:contador,
     // sumasalarios:suma,
     // promedio:promedio
   //}
//}
//const empleados1234=crearempleados(empleados)
//console.log(empleados1234);



//const estudiantes=[
   //{nombre:"juan",nota:3.5},
   //{nombre:"luis",nota:2.8},
   //{nombre:"ana",nota:4.2},
   //{nombre:"kevin",nota:1.9},
   //{nombre:"marta",nota:3.9}
//]
//function estudiantesaprobados(arr){
   //let aprobaron=0;
   //let reprobaron=0;
   //let suma=0;
   //for(let i=0; i<estudiantes.length;i++){
     // if(estudiantes[i].nota>3){
        // aprobaron++;
        // suma+=estudiantes[i].nota
      //} else {
//         reprobaron++;
      //}
      
   //}
   //const promedio =suma/aprobaron;
   //return{
     // aprobados:aprobaron,
     // reprobados:reprobaron,
     // sumaDeNotas:suma,
     // promedio:promedio
   //}
//}
//const estudiantes12345=estudiantesaprobados(estudiantes)
//console.log(estudiantes12345);


const empleados=[
   {nombre:"juan",salario:1200,activo:true},
   {nombre:"ana",salario:900,activo:false},
   {nombre:"luis",salario:1500,activo:true},
   {nombre:"maria",salario:1100,activo:true},
   {nombre:"kevin",salario:800,activo:false}
]
function resumenempleados(empleados){
   let activo=0;
   let inactivo=0;
   let suma=0;
   for(let i=0; i<empleados.length;i++){
      if(empleados[i].activo===true){
         activo++;
          suma+=empleados[i].salario
         
      } else{
         inactivo++;
      }
   }
    let promedio=suma/activo;
   return{
      activos:activo,
      inactivos:inactivo,
      sumaSalariosActivos:suma,
      promedio:promedio
   }
}
const empleados12345=resumenempleados(empleados)
console.log(empleados12345);