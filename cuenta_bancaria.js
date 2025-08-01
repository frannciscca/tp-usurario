export default class cuenta_bancaria{
    static #numInstancia = 0;
    #id_cuenta; #dueño; #dinero;
    constructor(usuario, dinero){
        cuenta_bancaria.#numInstancia++;
        this.#id_cuenta= cuenta_bancaria.#numInstancia
        this.#dueño= persona.apellido + " " + persona.nombre;
        this.#dinero=dinero;
    }
    get dinero(){
        return this.#dinero
    }
    get dueño(){
        return this.#dueño
    }
    get id_cuenta(){
        return this.#id_cuenta
    }
    set dinero(nuevo_saldo){
        this.#dinero=nuevo_saldo
    }


}
export {cuenta_bancaria}

