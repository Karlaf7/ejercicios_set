const tiendaA = new Set([
  "Carlos",
  "María",
  "Pedro",
  "Ana",
  "Luis"
]);

const tiendaB = new Set([
  "María",
  "Pedro",
  "Sofía",
  "Andrés",
  "Carlos"
]);

for (const cliente of tiendaA) {
    if (tiendaB.has(cliente)) {
        console.log("Cliente que compro en ambas tiendas: ", cliente);
    }
    
}

for (const cliente of tiendaA) {
    if (!tiendaB.has(cliente)) {
    console.log("\n clientes que compraron solo en tiendaA: ", cliente);
}
}

for (const cliente of tiendaB) {
    if (!tiendaA.has(cliente)) {
    console.log("clientes que compraron solo en tiendaB: ", cliente);
}
}

