
const estudiantes=[
   {nombre:"juan",nota:3.5},
   {nombre:"luis",nota:2.8},
   {nombre:"ana",nota:4.2},
   {nombre:"kevin",nota:1.9},
   {nombre:"marta",nota:3.9}
]
function estudiantesaprobados(arr){
   let aprobaron=0;
   let reprobaron=0;
   let suma=0;
   for(let i=0; i<estudiantes.length;i++){
      if(estudiantes[i].nota>3){
         aprobaron++;
         suma+=estudiantes[i].nota
      } else {
         reprobaron++;
      }
      
   }
   const promedio =suma/aprobaron;
   return{
      aprobados:aprobaron,
      reprobados:reprobaron,
      sumaDeNotas:suma,
      promedio:promedio
   }
}
const estudiantes12345=estudiantesaprobados(estudiantes)
console.log(estudiantes12345);



