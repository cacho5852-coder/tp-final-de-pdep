import promptSync from "prompt-sync";

const prompt = promptSync();


class tarea{
  public titulo = [""];
  public estado = [""];
  public dificultad = [3];
  public fechaCreacion: (Date | null)[] = [];
  public fechaVencimiento: (Date | null)[] = [];
}
const tareas = new tarea;
function parsearFecha(texto: string): Date | null {
  const [d, m, a] = texto.split("/").map(Number);
  const f = new Date(a, m -1, d);
  if (isNaN(f.getTime()) || f.getDate() !== d) return null;
  return f;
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
      while(ver_tarea != 5){
        console.log("\nVer Tareas\n  [1]Mis tareas \n  [2]pendientes \n  [3]encurso \n  [4]terminado \n  [5]salir ");
        ver_tarea = Number(prompt("> "));

        switch (ver_tarea) {
          //TODAS LAS TAREAS CREADAS
          case 1:
            while (id != 6) {
              console.log("\nMis tareas: ");
              for (let i = 1; i <= 5; i++) {
                console.log(i + ") " + tareas.titulo[i]);
                }
                //MIS TAREAS
                id = Number(prompt("Eliga una tarea: "));
                for (let i =1; i <= 5; i++) {
                  if (id == i) {
                    console.log("\nTarea elegida: " + tareas.titulo[i]);

                    if (tareas.estado[i] == "pendiente") {
                      console.log(" / Estado: " + tareas.estado[i]);
                    }
                    else if (tareas.estado[i] == "encurso") {
                      console.log(" / Estado: " + tareas.estado[i]);
                    }
                    else if (tareas.estado[i] == "terminado") {
                      console.log(" / Estado: " + tareas.estado[i]);
                    }else console.log(" / no hay estado");

                    if (tareas.dificultad[i] == 1) {
                      console.log(" / Dificultad: facil");
                    }
                    else if (tareas.dificultad[i] == 2) {
                      console.log(" / Dificultad: medio");
                    }
                    else if (tareas.dificultad[i] == 3) {
                      console.log(" / Dificultad: dificil");
                    }else console.log(" / no hay dificultad");
                    console.log(" / Fecha de creacion: " + tareas.fechaCreacion[i]);
                    console.log(" / Fecha de vencimiento: " + tareas.fechaVencimiento[i]);
                    
                    
                    let opt = String(prompt("[E]ditar, [B]orrar o [V]olver: ")).toLowerCase();
                    if (opt == "e") {
                      console.log("\nModificando tarea " + tareas.titulo[i]);
                      tareas.titulo[i] = String(prompt("Ingrese titulo: "));
                      tareas.estado[i] = String(prompt("Ingrese estado: "));
                      tareas.dificultad[i] = Number(prompt("Ingrese dificultad: "));
                      tareas.fechaVencimiento[i] = parsearFecha(String(prompt("Ingrese vencimiento (dd/mm/aaaa): ")));                    
                    }
                    //BORRAR TAREA
                    else if (opt == "b"){
                    tareas.titulo[i]="";
                    tareas.estado[i]="";
                    tareas.dificultad[i]=0;
                    tareas.fechaCreacion[i] = null;
                    tareas.fechaVencimiento[i] = null;
                    console.log("tarea eliminada");
                    }
                    else console.log("Volviendo...");
                   } 
                }
            }  
          break;
          
          //TAREAS PENDIENTE  
          case 2:
            console.log("\nTareas Pendientes:");
            for (let i = 1; i <= 5; i++) {
              if (tareas.estado[i] == "pendiente") {
                console.log(i + ") " + tareas.titulo[i] + ": " + tareas.estado[i]);
              }
              else console.log(i + ") " + tareas.titulo[i] + ": --------");
            }
          break;
          
          //TAREAS ENCURSO
          case 3:
            console.log("\nTareas Encurso:");
            for (let i = 1; i <= 5; i++) {
              if (tareas.estado[i] == "encurso") {
                console.log(i + ") " + tareas.titulo[i] + ": " + tareas.estado[i]);
              }
              else console.log(i + ") " + tareas.titulo[i] + ": --------");
            }
          break;
          
          //TAREAS TERMINADAS
          case 4:
            console.log("\nTareas Terminados:");
            for (let i = 1; i <= 5; i++) {
              if (tareas.estado[i] == "terminado") {
                console.log(i + ") " + tareas.titulo[i] + ": " + tareas.estado[i]);
              }
              else console.log(i + ") " + tareas.titulo[i] + ": --------");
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
        for (let i = 1; i <= 5; i++) {
         if (id == i) {
          tareas.titulo[i] = String(prompt("Ingrese Titulo:"));
          tareas.estado[i] = String(prompt("Ingrese Estados(pendiente, encurso, terminado):"));
          tareas.dificultad[i] = Number(prompt("Ingrese Dificultad([1]facil, [2]medio, [3]dificil):"));
          tareas.fechaCreacion[i] = new Date();
          tareas.fechaVencimiento[i] = parsearFecha(String(prompt("Ingrese fecha de vencimiento (dd/mm/aaaa):")));
        }
        }
        break;  
    default:
      console.log("\n opcion invalida");
      break;
  }
} while (menu != 4);