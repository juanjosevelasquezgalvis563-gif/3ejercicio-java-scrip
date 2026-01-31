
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