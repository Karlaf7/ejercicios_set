const productos = [ "Arroz", "Leche", "Pan", "Arroz", "Huevos", "Leche", "Café","Pan" ];

const productosNoDuplicados = [... new Set(productos)];
console.log(productosNoDuplicados);
console.log("total de productos" + productosNoDuplicados.length);