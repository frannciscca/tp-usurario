class persona{
    nombre;edad;genero;
constructor(nombre,edad,genero,){
    this.nombre=nombre
    this.edad=edad
    this.genero=genero
}  
}
class usuario extends persona{
    #Id;#contraseña;usuario; cuentas
    constructor(Id,contraseña,usuario,cuentas,nombre,edad,genero){
        super(nombre,edad,genero)
        this.#Id=Id
        this.#contraseña=contraseña
        this.usuario=usuario
        this.cuentas=[];
}
get id(){
    return this.#Id
}
get contraseña(){
    return this.#contraseña
}
get cuentas(){
    return this.cuentas
}

}
export {usuario,persona};