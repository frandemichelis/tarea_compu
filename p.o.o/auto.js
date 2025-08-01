class Auto{
#cant_ruedas; modelo; marca; motor; color; origen; encendido;

constructor(modelo,marca, motor, origen){
    this.#cant_ruedas = 4;
    this.modelo = modelo;
    this.marca = marca;
    this.motor = motor;
    this.color = color;
    this.origen = origen;
    this.encendido = false;
}
get cant_ruedas (){
    return this.#cant_ruedas;
}

set cant_ruedas(nueva_cant_ruedas){
    if(this.cant_ruedas !=4 || this.cant_ruedas!=5){
        alert("No se puede modificar el valor de las ruedas, con el valor ingresado")
    }
    this.#cant_ruedas = nueva_cant_ruedas;
}

arrancar(){
    console.log("El auto ha arrancado");
    this.encendido = true;
}

acelerar(){
    alert("Estoy acelerando");
}
}

let auto1 = new auto (2015, "Mercedes Benz", 5.4, "gris", "aleman");
let auto2 = new auto (2016, "Volkswagen", 1.6, "rojo", "aleman");

console.log(auto1);