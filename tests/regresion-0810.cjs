#!/usr/bin/env node
/* Auditoria Ferroviaria 0.8.1, regresion funcional sintetica, SIN NOMINAS REALES.
   Ejecutar: node tests/regresion-0810.cjs [ruta_html] */
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../pruebas/auditoria-0810-gps-graficos-alertas-experimental.html'),'utf8');
const results=[];
function check(name,ok){results.push([name,!!ok]);if(!ok)console.error('FALLO:',name);}
const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
let compiled=0;
for(const m of scripts)try{new Function(m[1]);compiled++}catch(e){console.error('JS invalido:',e.message);}
check('Todo el JavaScript incrustado compila',compiled===scripts.length&&scripts.length>=50);
check('Version experimental identificada',html.includes('0.8.1 EXPERIMENTAL'));
check('Sentido de graficos usa auditoria',html.includes("const dir=['asc','desc'].includes(a?.direction)?a.direction:"));
check('H21 punteado conservado',html.includes('stroke-dasharray="8 5"'));
check('GPS y tiempo real distinguibles',html.includes('REAL GPS')&&html.includes('H21 teórico'));
check('Horas superiores muestreadas',html.includes('Math.ceil(all.length/8)'));
check('Alerta grande exige precisión PK',html.includes('chosen.dist<=cfg.grande&&!chosen.impreciso'));
check('Saltar PK no confirma carteles',html.includes('hide();pendientes.clear();lastPk=actual;'));
check('Estadisticas: no observados separados',html.includes('metric.signUnseen.textContent'));
check('Estadisticas: sin control separados',html.includes('metric.signNoControl.textContent'));
check('Estado GPS solamente lectura',html.includes("status.id='gpsSalud0810'"));
for(const [name,term] of [
 ['Importadores Excel/PDF/JSON','id="importadores0729"'],
 ['Historial GPS','auditoria_bn_0728_sesion'],
 ['Registros por auditoria','auditoria_bn_0728_records'],
 ['Boletin PDF','audit_bn_bulletins_079'],
 ['Vista de velocidades','id="integral0730"'],
 ['Dashboard','dashboardStats0733']
])check('Conserva '+name,html.includes(term));
const start=html.indexOf('/* 0.8.1: diagrama teórico');
const end=html.indexOf('</script><script>',start);
check('Grafico 0810 localizable',start>=0&&end>start);
if(start>=0&&end>start){
 try{
  const stations=['Retiro','Saldías','Ciudad Universitaria','Aristóbulo del Valle'];
  const sched=stations.map((st,i)=>({estacion:st,partida:'15:0'+i+':00'}));
  const rows=stations.map((st,i)=>({kind:'movimiento076',train:'3101',auditId:'PRUEBA-0810',station:st,move:'partida',actual:'15:0'+i+':20',planned:'15:0'+i+':00',diff:[-15,45,200,380][i],time:1000*i}));
  rows.push({kind:'movimiento076',train:'3101',auditId:'OTRO',station:'Retiro',move:'partida',actual:'15:59:59',diff:99999,time:8000});
  const g={innerHTML:'',setAttribute(){}},l={textContent:''};
  const document={getElementById:id=>({tren:{value:'3101'},graph076:g,graphLegend076:l}[id]||null)};
  const window={draw076:()=>{},AuditoriaGPS0728:{getActive:()=>({id:'PRUEBA-0810'})}};
  const secs=t=>{if(!t)return null;const a=t.split(':').map(Number);return a.length===3?a[0]*3600+a[1]*60+a[2]:null};
  new Function('document','window','ordered076','schedules076','records076','secs076','canonStation0714',
    html.slice(start,end))(document,window,()=>stations,{'3101':sched},rows,secs,s=>String(s).toLowerCase());
  check('El SVG H21 es punteado',g.innerHTML.includes('stroke-dasharray="8 5"'));
  check('El SVG real incluye los cuatro colores', ['#159ad1','#21864a','#e87922','#d32626'].every(c=>g.innerHTML.includes(c)));
  check('El gráfico descarta servicios ajenos',!g.innerHTML.includes('15:59'));
  check('El grafico cuenta cuatro movimientos',l.textContent.includes('4 movimientos'));
 }catch(e){console.error(e);check('Render sintetico de marcha sin excepciones',false);}
}
console.log(JSON.stringify({total:results.length,aprobadas:results.filter(x=>x[1]).length,fallidas:results.filter(x=>!x[1]).map(x=>x[0])},null,2));
if(results.some(x=>!x[1]))process.exitCode=1;
