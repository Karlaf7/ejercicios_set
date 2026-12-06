const usuarios = new Set([
  "admin",
  "carlos123",
  "maria22",
  "pedro99"
]);


function registrarUsuario(nombre) {
    if (usuarios.has(nombre)) {
        console.log("\n el ususario ya esta registrado");
    }
    else {
        usuarios.add(nombre);
        console.log("\n usuario registrado");
    }
    }
    


registrarUsuario("carlos123");
registrarUsuario("ana45");
registrarUsuario("luis10");
registrarUsuario("ana45");
console.log("total de usuarios: " + usuarios.size);
console.log(usuarios);