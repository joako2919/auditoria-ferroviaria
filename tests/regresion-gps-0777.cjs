#!/usr/bin/env node
/* Regresión real de navegación GPS y funciones sintéticas (sin datos empresariales).
   Ejecutar con Playwright en Chromium: npm install --no-save playwright; npx playwright install chromium */
'use strict';
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const routes={
 '/74':path.join(root,'pruebas/gps-0774-marcha-multicolor-experimental.html'),
 '/76':path.join(root,'pruebas/gps-0776-carteles-doble-ventana-experimental.html'),
 '/77':path.join(root,'pruebas/gps-0777-rescate-gps-regresion.html')
};
const checks=[];function check(name,value){checks.push([name,!!value]);if(!value)console.error('FALLO: '+name);else console.log('OK '+name)}
async function run(){
 const server=http.createServer((req,res)=>{const file=routes[new URL(req.url,'http://localhost').pathname];if(!file){res.writeHead(404);res.end('No existe');return;}res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(fs.readFileSync(file));});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 let browser;
 try{
 browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-gpu']});
 const page=await browser.newPage({viewport:{width:400,height:850},locale:'es-AR',timezoneId:'America/Argentina/Buenos_Aires'});
 const jsErrors=[];
 page.on('pageerror',e=>{jsErrors.push(String(e));});
 for(const v of ['/74','/76']){
   await page.goto(origin+v,{waitUntil:'load',timeout:45000});
   await page.waitForTimeout(250);
   await page.locator('#navMobile0732 a[data-tab="gps"]').click();
   await page.waitForTimeout(80);
   console.log('Comparativa '+v+' '+JSON.stringify(await page.evaluate(()=>{
    const p=document.getElementById('autoPanel0728'),b=document.getElementById('autoStart0728'),manual=document.getElementById('cartelesManual0733'),tools=document.getElementById('herramientasPanel0742');
    return {gpParent:p?.parentElement?.id, gpAncestors:(()=>{let n=p,a=[];while(n&&a.length<7){a.push(n.tagName+'#'+n.id);n=n.parentElement}return a})(),visible:!!p&&!!p.getClientRects().length&&getComputedStyle(p).display!=='none',startVisible:!!b&&!!b.getClientRects().length,tools:!!tools,manual:!!manual,manualParent:manual?.parentElement?.id};
   })));
  }
  await page.goto(origin+'/77',{waitUntil:'load',timeout:45000});
 await page.waitForTimeout(650);
 for(const tab of ['servicio','dotacion','gps','bases','velocidades','estadisticas','informe','mas','gps']){
  const nav=page.locator('#navMobile0732 a[data-tab="'+tab+'"]');
  await nav.click({timeout:15000});
  await page.waitForTimeout(100);
  const current=await page.evaluate(()=>document.body.dataset.view);
  check('Navegación muestra '+tab,current===tab);
  if(tab==='gps'){
   const data=await page.evaluate(()=>{
    const panel=document.getElementById('autoPanel0728');
    const b=document.getElementById('autoStart0728');
    const rect=panel?.getBoundingClientRect();
    return {parent:panel?.parentElement?.id,visible:!!panel && getComputedStyle(panel).display!=='none'&&getComputedStyle(panel).visibility!=='hidden'&&(rect?.height||0)>0,
      startVisible:!!b && getComputedStyle(b).display!=='none'&&!!b.getClientRects().length,
      close:!!document.getElementById('autoClose0728'),backup:!!document.getElementById('autoBackup0728'),
      recovery:!!window.AuditoriaRescateGPS0777,cartel:!!window.AuditoriaCarteles0776,
      manualInTools:!!document.getElementById('herramientasPanel0742')?.contains(document.getElementById('cartelesManual0733')), manualParent:document.getElementById('cartelesManual0733')?.parentElement?.id, toolsExists:!!document.getElementById('herramientasPanel0742')
    };
   });
   console.log('Estado GPS '+JSON.stringify(data));
   check('Panel GPS hijo directo del main',data.parent==='inicioAuditoria');
   check('Panel GPS visible con altura',data.visible);
   check('Iniciar GPS visible',data.startVisible);
   check('Botones cerrar y respaldo conservados',data.close&&data.backup);
   check('Recuperación GPS activa',data.recovery);
   check('Alertas 0776 disponibles',data.cartel);
   check('Control manual se trasladó a Herramientas',data.manualInTools);
  }
 }
 check('No hay excepciones JS no controladas al navegar',jsErrors.length===0);
 if(jsErrors.length)console.error('Errores '+JSON.stringify(jsErrors.slice(0,8)));
 // Validación sintética del importador: misma lógica de parseBulletin079, pero sin compartir PDF real.
 const html=fs.readFileSync(routes['/77'],'utf8'),begin=html.indexOf('function clean079('),end=html.indexOf('async function importPrecautions079(',begin);
 assert.ok(begin>0&&end>begin,'No se encontró parser PDF');
 const parse=new Function(html.slice(begin,end)+';return parseBulletin079;')();
 const rows=[
  'VÍA ASCENDENTE',
  '1 06/863 06/914 40 Km/h. POR OBRA DE VÍA',
  '2 21/300 29/000 60 Km/h. POR ESTADO DE VÍA',
  '3 31/480 32/200 30 Km/h. POR ESTADO DE VÍA',
  '4 32/200 33/150 40 Km/h. POR ESTADO DE VÍA',
  '5 42/228 42/228 P.A.N. PAILLETE CLAUSURADO AL PASO VEHICULAR',
  'VÍA DESCENDENTE',
  '1 42/228 42/228 P.A.N. PAILLETE CLAUSURADO AL PASO VEHICULAR',
  '2 29/000 21/340 60 Km/h. POR ESTADO DE VÍA',
  '3 06/914 06/863 40 Km/h. POR OBRA DE VÍA',
  'UBICACIÓN DE LAS CUADRILLAS DE VÍA, ARTESANOS Y OTROS',
  '1 00/000 00/600 PERSONAL EN LUBRICACIÓN DE CAMBIOS',
  '2 20/959 21/559 PERSONAL EN LUBRICACIÓN DE CAMBIOS',
  '3 51/444 52/244 PERSONAL EN LUBRICACIÓN DE CAMBIOS'
 ];
 let d=parse(rows,'boletin de 28 de noviembre de 2026.pdf').diagnostico;
 check('PDF: ocho registros íntegros',d.lecturaIntegra&&d.filas===8);
 check('PDF: seis velocidades y dos PAN',d.velocidades===6&&d.clausuras===2);
 check('PDF: trabajos no se toman como precauciones',d.observados===0);
 d=parse(rows.filter(x=>!x.startsWith('UBICACIÓN DE LAS CUADRILLAS')),'x.pdf').diagnostico;
 check('PDF: sin separador sigue bloqueando numeraciones repetidas',!d.lecturaIntegra&&d.faltantes.some(x=>/repetidas/i.test(x)));
 const conDuplicado=[...rows];conDuplicado.splice(3,0,'2 21/300 29/000 60 Km/h. POR ESTADO DE VÍA');
 d=parse(conDuplicado,'x.pdf').diagnostico;check('PDF: verdadero duplicado sigue bloqueado',!d.lecturaIntegra);
 // Verifica que la candidate conserva código original multicolor y etiquetas.
 for(const key of ['function renderFocus0755(){','audit_bn_bulletins_079','alertasCarteles0776Js','ensayo0775Js','gpsRescate0777','audit_bn_violet_alerts_0763_'])
  check('Conserva '+key,html.includes(key));
 const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
 let syntax=0;for(const m of scripts){try{new Function(m[1])}catch(_){syntax++}}
 check('Todos los bloques JS compilan',syntax===0);
 console.log('RESULTADOS '+checks.filter(x=>x[1]).length+'/'+checks.length);
 if(checks.some(x=>!x[1]))process.exitCode=1;
 await page.close();
 } finally {await browser?.close();await new Promise(r=>server.close(r));}
}
run().catch(e=>{console.error(e);process.exitCode=1});
