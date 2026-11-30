import promptSync from "prompt-sync";

const prompt = promptSync();

interface tareas{
  titulo: [String],
  estados: [String],
  dificultad: [Number],
}

const tarea: tareas={
 titulo: [""],
 estados: [""],
 dificultad: [3],
}

let menu = 0;
let id = 0;

do {
  console.log("\n\n[1]ver tareas \n[2]buscar tareas \n[3]crear tareas");
  menu = Number(prompt("> "));

  switch (menu) {
    //ver tarea
    case 1:
      let ver_tarea = 0;
      while(ver_tarea != 4){
        console.log("\nVer Tareas\n  [1]Mis tareas \n  [2]pendientes \n  [3]encurso \n  [4]terminado \n  [0]salir ");
        ver_tarea = Number(prompt("> "));

        switch (ver_tarea) {
          //
          case 1:
            id = Number(prompt("Ingrese ID de la tarea: "));
            for (let i = 1; i < 5; i++) {
              //VER TITULO
              if (id == i) {
                console.log("/ Titulo: " + tarea.titulo[i]);
              //VER ESTADO
              if (tarea.estados[i] == "pendiente") {
                console.log("/ Estado: pendiente");
              }
              else if (tarea.estados[i] == "encurso") {
                console.log("/ Estado: en curso");
              }
              else if (tarea.estados[i] == "terminado") {
                console.log("/ Estado: terminado");
              }
              else console.log("/ no hay estado");
              
              //VER DIFICULTAD
              if (tarea.dificultad[i] == 1) {
                console.log("/ Dificultad: facil");
              }
              else if (tarea.dificultad[i] == 2) {
                console.log("/ Dificultad: medio");
              }
              else if (tarea.dificultad[i] == 3) {
                console.log("/ Dificultad: dificil");
              }
              else console.log("/ no hay dificultad");
              
              console.log("[E]ditar o [V]olver");

              let opt = String(prompt("> "));
              if (opt == "e") {
                tarea.titulo[i] = String(prompt("Ingrese Titulo:"));
                tarea.estados[i] = String(prompt("Ingrese Estados(pendiente, encurso, terminado):"));
                tarea.dificultad[i] = Number(prompt("Ingrese Dificultad([1]facil, [2]medio, [3]dificil):"));
              }
              else if (opt == "v") {
                console.log("\n volviendo...");
               }
              }
            }
            break;
          
          //TAREAS PENDIENTE  
          case 2:
            for (let i = 1; i < 5; i++) {
              console.log("\nTareas Pendientes:");
              if (tarea.estados[i] == "pendiente") {
                console.log(i + ") " + tarea.titulo[i] + ": " + tarea.estados[i]);
              }
              else console.log(i + ") " + tarea.titulo[i] + ": --------");
            }
          break;
          
          //TAREAS ENCURSO
          case 3:
            for (let i = 1; i < 5; i++) {
              console.log("\nTareas Encurso:");
              if (tarea.estados[i] == "encurso") {
                console.log(i + ") " + tarea.titulo[i] + ": " + tarea.estados[i]);
              }
              else console.log(i + ") " + tarea.titulo[i] + ": --------");
            }
          break;
          
          //TAREAS TERMINADAS
          case 4:
            for (let i = 1; i < 5; i++) {
              console.log("\nTareas Terminados:");
              if (tarea.estados[i] == "terminado") {
                console.log(i + ") " + tarea.titulo[i] + ": " + tarea.estados[i]);
              }
              else console.log(i + ") " + tarea.titulo[i] + ": --------");
            }
          break;

          default:
            console.log("\n opcion invalida");
            break;
        }

      }
      break;
      
      //BUSCADOR
      case 2:
        
        break;

    //crear tareas
      case 3:
         id = Number(prompt("Ingrese una Id del 1 al 5: "));
        for (let i = 1; i < 5; i++) {
         if (id == i) {
          tarea.titulo[i] = String(prompt("Ingrese Titulo:"));
          tarea.estados[i] = String(prompt("Ingrese Estados(pendiente, encurso, terminado):"));
          tarea.dificultad[i] = Number(prompt("Ingrese Dificultad([1]facil, [2]medio, [3]dificil):"));
         }
        }
        break;  
    default:
      console.log("\n opcion invalida");
      break;
  }
} while (menu != 4);