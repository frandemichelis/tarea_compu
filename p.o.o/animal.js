class animal {
    #nombre; #color; #cant_de_patas; #peso;

    constructor(nom, cant_de_patas, peso){
        this.#nombre = nom;
        this.#cant_de_patas = cant_de_patas;
        this.#peso = peso;
    }
}

class animal extends tiburon{
    #especie; #color; #habitat; #edad

    constructor(especie, color, habitat, edad){
        super("tiburon", 0, "500kg");
        this.#especie = especie;
        this.#color = color
        this.#habitat = habitat;
        this.#edad = edad;
    }
    
 

}
let animal = new animal("blanco", "gris", "oceano", 17)