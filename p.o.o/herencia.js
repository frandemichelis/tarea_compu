class persona {
    #nombre; #apellido; #fecha_nac; #altura; #peso;

    constructor(nom, ape, fech, alt, peso){
        this.#nombre = nom;
        this.#apellido = ape;
        this.#fecha_nac = fech;
        this.#altura = alt;
        this.#peso = peso;
    }
    caminar(){
        alert(this.#nombre+"esta caminando")
    }
    hablar(){
        alert("blablabla")
    }
    get nombre(){
        return this.#nombre;
    }
    set nombre (nuevoNombre){
        if(typeof nuevoNombre === "string"){
            this.#nombre = this.nombre;
        }
        else{
            alert("El nombre debe ser un texto");
        }
    }
}


class estudiante extends persona{
    #matricula; #curso; #agno;

    constructor(nom, ape, fech, alt, peso, mat, curso, agnop){
        super(nom, ape, fech, alt, peso);
        this.#matricula = mat;
        this.#curso = curso;
        this.#agno = agno;
    }
    
 

}
let miestudiante = new estudiante("hector", "silvia", "15/05/1987", 1.75,83,12345, "1ro",2025)