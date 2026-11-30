#!/usr/bin/env node
/* Auditoría de circulación ferroviaria · regresión de importadores de dotación 0.8.0.
   Datos 100% SINTÉTICOS. Nunca incluir nóminas ni respaldos reales.
   Ejecutar: node tests/regresion-dotacion-0800.cjs
   Limitación: no sustituye ensayo manual en navegador con Excel/PDF reales.
*/
"use strict";
const fs=require("node:fs");
const path=require("node:path");
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,"../estable/auditoria-0800-base-operativa.html"),"utf8");
const script=html.indexOf('<script id="importadores0729">');
const first=html.indexOf(" function norm(s)",script);
const last=html.indexOf(" function parseSignals(src)",first);
if(script<0||first<0||last<0)throw Error("No se encontró el importador de dotación; no omitir prueba.");
const source=html.slice(first,last);
const wide=[
 ["CONDUCTORES","LEG","GUARDATREN","LEG","AYUDANTES","LEG"],
 ["EJEMPLO PEREZ","1022","EJEMPLO GOMEZ","3055","EJEMPLO LOPEZ","4002"],
 ["EJEMPLO FERNANDEZ","1033","","","",""]
];
const mixed=[
 ["Apellido y Nombre","Legajo","Función"],
 ["EJEMPLO PEREZ","1022","Conductor"],
 ["EJEMPLO LOPEZ","4002","Ayudante"],
 ["EJEMPLO GOMEZ","3055","Guardatren"]
];
const noRole=[
 ["Apellido y Nombre","Legajo"],
 ["EJEMPLO PEREZ","1022"],["EJEMPLO LOPEZ","4002"]
];
const xlsx={
 read:()=>({SheetNames:["Personal de conducción"],Sheets:{"Personal de conducción":wide}}),
 utils:{sheet_to_json:sheet=>sheet}
};
const {readFile,parsePersonal,matrixObjects}=new Function("XLSX","window",
 'const MAX_BYTES=12*1024*1024,extOK=["xlsx","xls","pdf","json"],roleNames=["conductor","ayudante","guarda"];'+source+';return {readFile,parsePersonal,matrixObjects};'
)(xlsx,{XLSX:xlsx});
let total=0,passed=0;
function assert(name,yes){
 total++;if(yes){passed++;process.stdout.write("OK  "+name+"\n");}
 else{process.stderr.write("FAIL "+name+"\n");process.exitCode=1;}
}
function excel(matrix){
 return parsePersonal({format:"excel",rows:matrixObjects(matrix,"personal","Personal de conducción").map(row=>({sheet:"Personal de conducción",row}))});
}
(async()=>{
 let p=excel(wide);
 assert("Planilla de 3 grupos preserva 2 conductores, 1 ayudante y 1 guarda",p.data.conductor.length===2&&p.data.ayudante.length===1&&p.data.guarda.length===1);
 p=excel(mixed);
 assert("Planilla mixta clasifica según función individual",p.data.conductor.length===1&&p.data.ayudante.length===1&&p.data.guarda.length===1);
 p=excel(noRole);
 assert("Planilla sin función mantiene todos pendientes",p.data.conductor.length===0&&p.unassigned["Personal de conducción"].length===2);
 p=parsePersonal({format:"json",data:{conductor:[{name:"EJEMPLO PEREZ",leg:"1022"}],ayudante:[],guarda:[]}});
 assert("JSON privado admite el esquema por función",p.data.conductor.length===1);
 p=parsePersonal({format:"pdf",rows:[
  {line:"Conductor EJEMPLO PEREZ legajo 1022"},
  {line:"Ayudante EJEMPLO LOPEZ legajo 4002"},
  {line:"Guardatren EJEMPLO GOMEZ legajo 3055"}
 ]});
 assert("PDF de texto reconoce función, nombre y legajo en la misma línea",p.total===3);
 p=parsePersonal(await readFile({name:"ejemplo.xlsx",size:128,arrayBuffer:async()=>new ArrayBuffer(8)},"personal"));
 assert("Flujo lector Excel sintético llega a cuatro personas",p.total===4);
 let caught=false;
 try{await readFile({name:"archivo_invalido.txt",size:10},"personal");}
 catch(e){caught=/Formato no admitido/.test(e.message);}
 assert("Se rechaza extensión no admitida",caught);
 caught=false;
 try{await readFile({name:"archivo_grande.xlsx",size:13*1024*1024},"personal");}
 catch(e){caught=/12 MB/.test(e.message);}
 assert("Se rechaza un archivo mayor a 12 MB",caught);
 process.stdout.write(JSON.stringify({total,aprobadas:passed,fallidas:total-passed})+"\n");
})().catch(err=>{console.error(err);process.exitCode=1;});
