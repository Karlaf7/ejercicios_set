const estudiantes = [
  "Carlos",
  "María",
  "Pedro",
  "Carlos",
  "Ana",
  "María",
  "Luis",
  "Pedro"
];


const asistieron = new Set();
for (const estudiante of estudiantes) {
    asistieron.add(estudiante)
}

for (const estudiante of asistieron) {
  console.log(estudiante);
}

console.log("Total que asistieron: " + asistieron.size);
