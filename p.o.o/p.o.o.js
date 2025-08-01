let persona1 = {
    nombre: "Francesca",
    apellido: "De Michelis",
    DNI: 47555555,
    casado: false,
    fecha_de_nac: new Date("02/07/2007"),
    caminar: () => {
        alert("Estoy caminando");
    },
    hablar: () => {
        alert("bla bla bla");
    }
}

persona1.hablar();

class libro{
   titulo; genero; cantidad_de_paginas; editorial; autor; isbn; disponible; cant_de_libros

   constructor(titulo, genero, cantidad_de_paginas, editorial, autor, isbn, cant_de_libros){
       this.titulo = titulo;
       this.genero = genero;
       this.cantidad_de_paginas = cantidad_de_paginas;
       this.editorial = editorial; 
       this. autor = autor;
       this.isbn = isbn;
       this.disponible = true;

       if(cant_de_libros > 0){
         this.cant_de_libros = cant_de_libros
       }
       else{
         this.cant_de_libros = 1;
       }
     }
     prestar (){
      alert("Prestando");
      this.disponible = false
   
   }
   devolver (){
      alert("Devolviendo");
      this.disponible = true
   }
   getData (){
      alert ("titulo: "+this.titulo+"\n");
   }
}
let libro1 = new libro("the outsiders", "drama", 219, "viking press", "susan hilton", 9780141368887, 3)
let libro2 = new libro("anne of green gables", "ficcion", 286, "L. C. Page & Company", "Lucy Maud Montgomery",9780553609417, 21)

libro1.prestar();

