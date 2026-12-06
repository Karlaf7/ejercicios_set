//declaracion, creacion del Set
const mySet = new Set();

// num
mySet.add(21)

// num
mySet.add(8)

//string
mySet.add("Karla")

//string
mySet.add("hola")

//string
mySet.add("amor")

//float
mySet.add("7.5")

//booleano
mySet.add(true)

//objeto
mySet.add({
    dato: 20, nombre: "Fernanda"
})

//eliminar un elemento, solo recibe un dato a la vez
mySet.delete("Karla")

//convertir a array
const myArray = Array.from(mySet)

//mostrar set
console.log(mySet);
console.log("tamaño del set: " + mySet.size);


myArray.push(100) // agregar al array

//mostrar array
console.log(myArray);
console.log("tamaño del array: " + myArray.length);


//recorrer el Set con forof
/*for (const m of mySet) {
    console.log(m);
    console.log(mySet.size);
}

//delete con forof
/*for (const m of mySet) {
    console.log("dato: " + m);
    if (m === (8)) {
        console.log("se elimino: " + m);
        mySet.delete(m)
    }

    if (m === "hola") {
        console.log("se elimino: " + m);
        mySet.delete(m)
    }
    
    console.log("tamaño: " + mySet.size);
    console.log("\n siguiente dato: ");
}
console.log(mySet);





//print
console.log(mySet); // mostrar todo el Set
console.log("tamaño: " + mySet.size); // mostrar el tamaño del Set
console.log("Tienes el 25: " + mySet.has(25)); //mostrar si tiene algun elemento con has, devuelve true o false*/
