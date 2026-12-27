(function(){

//parametros obligatorios
function activar(quien:string){

}
//parametros opcional
function activar2(quien:string, objeto: string ="Batiseñal"){
    console.log(`${quien} activo ${objeto}`);
}
//parametros por defecto y opcion
function activar3(  quien:string, 
                    momento?: string,
                    objeto: string ="Batiseñal"){
    if(momento){
        console.log(`${quien} activo la ${objeto} ${momento}`);
    }else{
        console.log(`${quien} activo la ${objeto}`);
    }

}

activar3("Danny", "por la tarde");

})();


