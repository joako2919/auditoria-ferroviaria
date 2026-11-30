#!/usr/bin/env node
/* Regresion 0.8.2 - Codigo y logica sintetica, sin nominas ni boletines reales.
   Ejecucion: node tests/regresion-0820.cjs [ruta-del-html-0820]
   Alcance: NO reemplaza prueba navegador Android/GPS a bordo.
*/
'use strict';
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'../pruebas/auditoria-0820-cotejo-modulos-experimental.html'),'utf8');
const checks=[];
function check(n,ok){checks.push([n,!!ok]);if(!ok)console.error('FALLO '+n)}
const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
check('Todos los scripts compilan (53 o mas)',scripts.length>=53&&scripts.every(m=>{try{new Function(m[1]);return true}catch(e){console.error(e.message);return false}}));
check('0.8.2 identificada',html.includes('0.8.2 EXPERIMENTAL'));
check('Seis modulos visibles',["servicio","dotacion","gps","bases","velocidades","estadisticas"].every(x=>html.includes('data-tab="'+x+'"')));
check('Informe y Herramientas disponibles',html.includes('data-tab="informe"')&&html.includes('data-tab="mas"'));
check('Selector original conserva su ID',html.includes('id="verifyBulletin0730"'));
check('Casilla de cotejo se oculta',html.includes('label:has(#verifyBulletin0730){display:none!important}'));
check('Modal y botones disponibles',['cotejoModal0820','cotejoAbrir0820','cotejoConfirmar0820','cotejoAcepto0820'].every(x=>html.includes(x)));
check('Aceptar requiere confirmar datos',html.includes("confirmBtn.disabled=!(ack.checked&&state().eligible)"));
check('Cotejo activa compuerta existente',html.includes("approval.dispatchEvent(new Event('change',{bubbles:true}))"));
check('Cotejo invalidado al cambiar auditoria/boletin',html.includes('approvedKey!==s.key'));
check('Violeta se monta en Estadisticas',html.includes("const panel=document.getElementById('dashboardStats0733');"));
check('Violeta no se monta en Velocidades',!html.includes("const panel=document.getElementById('integral0730');if(!panel)return;\n   let banner=document.getElementById('alertasVioletas0763')"));
check('Audio se mueve a Herramientas',html.includes('avisosHerramientas0820')&&html.includes('group.appendChild(audio)'));
check('Modalidad Android/iPhone se mueve a Herramientas',html.includes('group.appendChild(device)'));
check('Estado de red se mueve a Herramientas',html.includes('conexionHerramientas0820')&&html.includes('group.appendChild(net)'));
check('Techo PK queda consultable plegable',html.includes('techoAccordion0820'));
check('Indicador GPS 0810 conservado',html.includes('gpsSalud0810'));
check('Reglas H21 conservadas',html.includes('permanentJSON0730'));
check('Importadores intactos',html.includes('importadores0729')&&html.includes('importUniversal0729'));
check('Historial/boletines conservados',html.includes('audit_bn_bulletins_079')&&html.includes('auditoria_bn_0728_sesion'));
check('Hilo H21 y real conservados',html.includes('stroke-dasharray="8 5"')&&html.includes('REAL GPS'));
check('No se incorpora nomina real',!html.includes('ARCE RUBEN')&&!html.includes('ECHAZU OSCAR'));
const start=html.indexOf('<script id="organizacion0820">');
const end=html.indexOf('</script>',start);
check('Bloque 0820 presente',start>=0&&end>start);
if(start>=0&&end>start){
 const code=html.slice(start,end),ini=code.indexOf('function isoToDoc('),fin=code.indexOf('function sync(){');
 check('Validadores documentales localizables',ini>=0&&fin>ini);
 if(ini>=0&&fin>ini){
  const impl=new Function('window','vigente080',
    "function active(){return window.AuditoriaGPS0728?.getActive?.()||null};"+
    "function bulletin(){return vigente080()};"+
    code.slice(ini,fin)+';return {state,isoToDoc,fingerprint}');
  const fakeBulletin={fecha:'01/12/2026',archivo:'BOLETIN-SINTETICO.pdf',importado:'2026-12-01T08:00:00',
    registros:[{tipo:'precaucion_velocidad',via:'ascendente',inicio:'10/000',fin:'10/500',velocidad:40},{tipo:'clausura_pan'}]};
  const audit=(state,fecha='2026-12-01',id='ID1')=>({id,state,fecha,tren:'3101'});
  const st=(a,b)=>impl({AuditoriaGPS0728:{getActive:()=>a}},()=>b).state();
  check('Fecha de boletin coincide',st(audit('en_curso'),fakeBulletin).eligible);
  check('Fecha diferente no habilita',!st(audit('en_curso','2026-12-02'),fakeBulletin).eligible);
  check('Auditoria cerrada no habilita',!st(audit('cerrada'),fakeBulletin).eligible);
  check('Sin auditoria no habilita',!st(null,fakeBulletin).eligible);
  check('Sin boletin no habilita',!st(audit('en_curso'),null).eligible);
  check('Solo clausuras PAN no habilitan',!st(audit('en_curso'),{...fakeBulletin,registros:[{tipo:'clausura_pan'}]}).eligible);
  check('PAN separado de velocidades',st(audit('en_curso'),fakeBulletin).speeds.length===1&&st(audit('en_curso'),fakeBulletin).pans.length===1);
  check('Cambiar auditoria cambia clave',st(audit('en_curso','2026-12-01','ID1'),fakeBulletin).key!==st(audit('en_curso','2026-12-01','ID2'),fakeBulletin).key);
  check('Cambiar velocidad cambia clave',st(audit('en_curso'),fakeBulletin).key!==st(audit('en_curso'),{...fakeBulletin,registros:[{tipo:'precaucion_velocidad',via:'ascendente',inicio:'10/000',fin:'10/500',velocidad:30}]}).key);
  check('Observados documentales contabilizados',st(audit('en_curso'),{...fakeBulletin,observados:[{motivo:'simulado'}]}).issues.length===1);
 }
}
console.log(JSON.stringify({total:checks.length,aprobadas:checks.filter(x=>x[1]).length,fallidas:checks.filter(x=>!x[1]).map(x=>x[0])},null,2));
if(checks.some(x=>!x[1]))process.exitCode=1;
