#!/usr/bin/env node
/* 0.7.80 RC: regresión real de navegación GPS y funciones sintéticas (sin datos empresariales).
   Ejecutar con Playwright en Chromium: npm install --no-save playwright; npx playwright install chromium */
'use strict';
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const routes={
 '/74':path.join(root,'pruebas/gps-0774-marcha-multicolor-experimental.html'),
 '/76':path.join(root,'pruebas/gps-0776-carteles-doble-ventana-experimental.html'),
 '/77':path.join(root,'pruebas/gps-0780-candidata-regresion.html')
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
  // Regresión sintética 3112: auditoría descendente pero selector cambiado a ascendente.
 await page.goto(origin+'/77',{waitUntil:'load',timeout:45000});
 await page.evaluate(()=>{
  localStorage.setItem('auditoria_bn_0728_sesion',JSON.stringify({
    id:'BN-PRUEBA-3112',state:'en_curso',tren:'3112',fecha:'2026-11-28',direction:'desc',
    origen:'Villa Rosa',destino:'Retiro',marked:['Tierras Altas|partida'],lastStation:'Tierras Altas'
  }));
  localStorage.setItem('auditoria_bn_0728_records',JSON.stringify([
    {kind:'movimiento076',train:'3112',auditId:'BN-PRUEBA-3112',station:'Villa Rosa',move:'partida',actual:'21:07:23',planned:'21:07:00',diff:23},
    {kind:'movimiento076',train:'3112',auditId:'BN-PRUEBA-3112',station:'Tierras Altas',move:'partida',actual:'21:31:45',planned:'21:27:00',diff:285}
  ]));
 });
 await page.reload({waitUntil:'load'});
 await page.evaluate(()=>{document.getElementById('direction076').value='asc';});
 const scenario=await page.evaluate(()=>{
   const a=window.AuditoriaGPS0728.getActive();
   window.restrictionList076=()=>[
    {inicio:'31/480',fin:'32/200',velocidad:30,via:'ascendente',_fuente:'PDF 28/11/2026'},
    {inicio:'29/000',fin:'21/340',velocidad:60,via:'descendente',_fuente:'PDF 28/11/2026'}
   ];
   const candidate=window.AuditoriaCarteles0776.nextCandidate(a,{pk:'29/900',pkAccuracy:170,gpsAccuracy:4,t:Date.now()},29900);
   const first=window.AuditoriaGPS0728.stations.find(x=>/grand bourg/i.test(x.name));
   const second=window.AuditoriaGPS0728.stations.find(x=>/pablo nogu/i.test(x.name));
   window.AuditoriaGPS0728.processSample({lat:first.lat,lon:first.lon,accuracy:4,speed:0,time:Date.now()+1000});
   const gpsStatus=document.getElementById('autoStatus0728')?.textContent||'';
   return {sense:window.AuditoriaCarteles0776.resolveSentido0779(a).dir,
           candidateVia:candidate?.r?.via||'',gpsStatus,existsStations:!!first&&!!second};
 });
 console.log('3112 scenario '+JSON.stringify(scenario));
 check('3112: sentido guardado descendente prevalece frente a selector ascendente',scenario.sense==='desc');
 check('3112: aviso de via contraria ascendente queda descartado',scenario.candidateVia==='descendente');
 check('3112: GPS no rechaza Grand Bourg por fuera de secuencia',scenario.existsStations&&!/fuera de secuencia|fuera del tramo/i.test(scenario.gpsStatus));
 await page.locator('#navMobile0732 a[data-tab="estadisticas"]').click();
 await page.waitForTimeout(100);
 const chart=await page.locator('#dMarchNote0733').textContent(); console.log('3112 chart note: '+chart);
 check('3112: gráfica de marcha toma dirección descendente',/Villa Rosa/.test(chart||'')&&!/Pablo Nogués → Villa Rosa/.test(chart||''));
 // Paridad contraria debe suspender controles automáticos sin falsear datos.
 const invalid=await page.evaluate(()=>window.AuditoriaCarteles0776.resolveSentido0779({id:'x',tren:'3111',direction:'desc'}).dir);
 check('Paridad incompatible 3111 descendente se rechaza',invalid===null);
 await page.evaluate(()=>{localStorage.removeItem('auditoria_bn_0728_sesion');localStorage.removeItem('auditoria_bn_0728_speed_history_BN-PRUEBA-3112');});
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

// Comprobaciones de consolidación 0.7.80: DOM visible, sin cambiar datos privados.
 const mobile0780=await page.evaluate(()=>{
   const roof=document.getElementById('techoPkSmall0778');
   const title=document.title;
   const alert=document.getElementById('alertaCartel0776');
   const actions=document.getElementById('alertaAcciones0776');
   if(!alert||!actions)return {exists:false,roofFit:false,miniHidden:false,bigShown:false,title};
   const oldA=alert.hidden,oldB=actions.hidden;
   alert.hidden=false;actions.hidden=true;
   const miniHidden=getComputedStyle(actions).display==='none';
   actions.hidden=false;
   const bigShown=getComputedStyle(actions).display!=='none';
   actions.hidden=oldB;alert.hidden=oldA;
   return {exists:!!roof,roofFit:!!roof&&roof.style.minWidth==='0px'&&roof.style.maxWidth==='100%',miniHidden,bigShown,title};
 });
 check('0780: identificador de version candidata visible',String(mobile0780.title).includes('0.7.80 RC'));
 check('0780: techo PK montado y adaptado al ancho celular',mobile0780.exists&&mobile0780.roofFit);
 check('0780: aviso pequeno oculta botones en CSS computado',mobile0780.miniHidden);
 check('0780: ventana grande puede mostrar botones',mobile0780.bigShown);
 // Las pruebas no convierten el control GPS en confirmación física de cartelería.
 // La vista documental debe existir tanto en Velocidades como en ampliación.
  check('Diagrama techo PK montado',await page.locator('#techoPkSmall0778').count()===1);
  await page.evaluate(()=>{
    const dummy={id:'PRUEBA-SINTETICA',state:'en_curso',tren:'9999',fecha:'2026-11-28',direction:'asc'};
    window.AuditoriaGPS0728.getActive=()=>dummy;
    document.getElementById('direction076').value='asc';
    window.restrictionList076=()=>[{inicio:'31/480',fin:'32/200',velocidad:30,via:'ascendente',_fuente:'PDF 28/11/2026'}];
    const b={fecha:'28/11/2026',registros:[{tipo:'precaucion_velocidad',via:'ascendente',inicio:'31/480',fin:'32/200',velocidad:30}]};
    localStorage.setItem('audit_bn_bulletins_079',JSON.stringify([b]));
    localStorage.setItem('auditoria_bn_0732_speed_history_PRUEBA-SINTETICA',JSON.stringify([
      {pk:'30/800',t:Date.now()-5000,v:40,gpsAccuracy:7,pkAccuracy:390},
      {pk:'31/000',t:Date.now(),v:40,gpsAccuracy:7,pkAccuracy:390}
    ]));
    window.AuditoriaTechoPK0778.draw();
  });
  const chartCheck=await page.evaluate(()=>{
    const x=window.AuditoriaTechoPK0778.getData();
    const m=window.AuditoriaTechoPK0778.model(x);
    const f={pk:'31/000',pkAccuracy:390,gpsAccuracy:7,t:Date.now()};
    const c=window.AuditoriaCarteles0776.nextCandidate({id:'PRUEBA-SINTETICA',tren:'9999',direction:'asc'},f,31000);
    return {ranges:x.restrictions.length, visible:m.visible.length,
      diagram:document.getElementById('techoPkSmall0778')?.innerHTML||'',
      candidate:c?{type:c.type,dist:c.dist,impreciso:c.impreciso}:null};
  });
  check('Rango documental se dibuja completo independiente de GPS',chartCheck.ranges===1&&chartCheck.visible===1&&chartCheck.diagram.includes('stroke-dasharray="10 5"')&&chartCheck.diagram.includes('31/480'));
  check('Aviso temprano a 1.2 km de aviso 800m antes del inicio',chartCheck.candidate?.type==='inicio'||chartCheck.candidate?.type==='aviso');
  check('Aviso admite banda de incertidumbre PK sin registrar cartel ausente',chartCheck.candidate?.impreciso===true);
  const t=await page.evaluate(()=>{
    const a={id:'PRUEBA-SINTETICA',tren:'9999',direction:'asc'},f={pk:'31/000',pkAccuracy:390,gpsAccuracy:7,t:Date.now()};
    const calc=(p,unc)=>window.AuditoriaCarteles0776.nextCandidate(a,{...f,pkAccuracy:unc},p);
    return {early:calc(29300,100)?.type||'',approach:calc(30620,100)?.type||'', beyond:calc(33900,100)?.type||''};
  });
  check('Aviso pequeño se programa antes del cartel de aviso',t.early===''||t.early==='aviso');
  check('Aviso grande a proximidad del cartel',t.approach==='aviso');
  check('No queda candidato después de tramo rebasado',t.beyond==='');
  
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
