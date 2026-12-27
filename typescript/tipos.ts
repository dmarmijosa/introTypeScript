(function(){
   
    let nombre:string = 'Danny';
    let edad: number=28;
    let soltero:boolean = false;

    let mensaje:string= 'Hola';
    let numero: number = 123;
    let booleano: boolean=true;
    let hoy: Date= new Date();

    let cualquierCosa: string | number | boolean | Date;
    cualquierCosa=mensaje;
    cualquierCosa=numero;
    cualquierCosa=booleano;
    cualquierCosa = hoy;
    console.log(cualquierCosa instanceof Date);

    let persona={
        nombre:'Danny',
        mensaje:'Hola mundo'
        
    }
    persona={
        nombre: 'Tyler',
        mensaje: 'Hola papá'

    }
    console.log(persona);

    
    
    

    
    
    
    console.log(JSON.stringify({
        nombre,
        edad,
        soltero

    }));

    

})();


