#!/usr/bin/env node
/* 0.8.3 · Regression UI mobile en Chromium, datos 100% sinteticos. 
   Ejecutar: node tests/regresion-0830.cjs */
'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const {strict:assert}=require('node:assert');
const file=path.resolve(__dirname,'../pruebas/auditoria-0830-cierre-integral-experimental.html');
const source=fs.readFileSync(file,'utf8');
let passed=0,failed=0;
function check(name,result){if(result){passed++;console.log('OK  '+name)}else{failed++;console.error('FAIL  '+name)}}
async function main(){
 const scripts=[...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
 let compiles=0;for(const m of scripts)try{new Function(m[1]);compiles++}catch(e){console.error('Error sintaxis:',e.message)}
 check('JavaScript compila',scripts.length>=54&&compiles===scripts.length);
 check('Identificacion 0.8.3 experimental',source.includes('0.8.3 EXPERIMENTAL'));
 check('GPS tras corte requiere dos lecturas coherentes',source.includes('recoveryStation0830.count<2')&&source.includes('p.time-recoveryStation0830.first<700'));
 check('GPS reanclaje no fabrica estaciones omitidas',source.includes('active.lastStation=near.name;saveActive();recoveryNeeded0830=false')&&source.includes('No se inventaron movimientos.'));
 check('GPS reanclaje nunca acepta retroceso espurio',source.includes('if(i<prior||!recoveryNeeded0830||!reliable)'));
 check('Cartel faltante declarado separado de no observado',source.includes("else if(result==='faltante')cartCounts.faltante++")&&source.includes("else if(result==='no_observado')cartCounts.no_observado++"));
 check('Boletin de otro dia nunca se sustituye por ultimo importado',source.includes(".at(-1)||null;"));

 for(const term of ['audit_bn_bases_private_v075','audit_bn_bulletins_079','auditoria_bn_0728_records','auditoria_bn_0728_sesion','importadores0729'])
  check('Conserva '+term,source.includes(term));
 const fix=source.slice(source.indexOf('<script id="limpiezaModulosJs0820">'),source.indexOf('</script>',source.indexOf('<script id="limpiezaModulosJs0820">')));
 check('Reorganizacion no escribe localStorage',!fix.includes('localStorage.setItem('));
 check('Sexto color amarillo representa falta de H21, no demora',source.includes("metric.amarillo.textContent=String(unchecked)")&&source.includes('Amarillo: movimiento sin comparación H21'));
 check('Solo cotejo vigente habilita evaluar velocidad H21/provisoria',source.includes('const bulletinChecked=cotejoValido0830();')&&source.includes('const verify=cotejoValido0830();'));
 check('Modo 50 conserva referencias documentales inferiores verificadas',source.includes('function limiteMasRestrictivo50_0831(a,pos)')&&source.includes('speed<=effective')&&source.includes('return Math.min(...vals);'));
 check('Carteles automaticos exigen validacion por servicio',source.includes("if(window.AuditoriaCotejo0820?.verificado?.()!==true){"));
 check('Texto visual de cotejo nunca se basa solamente en checkbox',source.includes("(cotejoValido0830()?'cotejo confirmado':'cotejo pendiente')"));
 const server=http.createServer((req,res)=>{res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(source)});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 let browser;
 try{
  browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-gpu']});
  const page=await browser.newPage({viewport:{width:390,height:844},timezoneId:'America/Argentina/Buenos_Aires',locale:'es-AR'});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  const url='http://127.0.0.1:'+server.address().port+'/test';
  await page.goto(url,{waitUntil:'load',timeout:45000});
  await page.waitForSelector('#abrirBoletin0820',{state:'attached',timeout:15000});
  await page.waitForTimeout(600);
  const state=await page.evaluate(()=>{
   const q=id=>document.getElementById(id),inside=(a,b)=>!!q(b)?.contains(q(a));
   const net=q('connect');
   const verify=q('verifyBulletin0730'),label=verify?.closest('label');
   return {
    nav:[...document.querySelectorAll('#navMobile0732 [data-tab]')].map(x=>x.dataset.tab),
    sound:inside('toggleSound0730','herramientasPanel0742')&&inside('testSound0730','herramientasPanel0742'),
    violet:inside('alertasVioletas0763','dashboardStats0733'),
    trend:inside('tendenciaSection0732','dashboardStats0733'),
    netHidden:!!net&&getComputedStyle(net.closest('.panel')).display==='none',
    backupHidden:getComputedStyle(q('autoBackup0728')).display==='none',
    verifyHidden:!!label&&getComputedStyle(label).display==='none',
    verifyUnchecked:!!verify&&!verify.checked,
    buttonInSpeed:inside('abrirBoletin0820','integral0730'),
    health:!!q('gpsSalud0810'),
    report:!!q('printReport0720'),
    oldImport:!!q('importarH21'),
    gpsHelpGone:!q('gpsHelp0742')||inside('gpsHelp0742','herramientasPanel0742'),
    audioCard:!!q('audioHerramientas0820')
   }
  });
  for(const mod of ['servicio','dotacion','gps','bases','velocidades','estadisticas','informe','mas'])
   check('Navegación conserva '+mod,state.nav.includes(mod));
  for(const [name,key] of [['Sonido en Herramientas','sound'],['Violeta en Estadísticas','violet'],['Tendencia en Estadísticas','trend'],
    ['En línea oculto sin borrar el nodo','netHidden'],['GPS sin respaldo duplicado','backupHidden'],['Casilla antigua oculta','verifyHidden'],
    ['Cotejo nunca precargado','verifyUnchecked'],['Botón cotejo en Velocidades','buttonInSpeed'],['Panel GPS conservado','health'],
    ['Informe conservado','report'],['Importador itinerario conservado','oldImport'],['Ayuda GPS en Herramientas','gpsHelpGone'],
    ['Panel sonido real en Herramientas','audioCard']])
   check(name,state[key]);
  const pkSearch=await page.evaluate(()=>{
   const menu=document.getElementById('novedadPK0820');
   if(!menu)return {exists:false};
   menu.open=true;
   const q=document.getElementById('novedadFiltro0820');
   q.value='Villa Rosa';q.dispatchEvent(new Event('input',{bubbles:true}));
   const first=document.querySelector('#novedadResultados0820 button');
   const has=!!first&&/Villa Rosa/i.test(first.textContent);
   if(first)first.click();
   return {exists:true,has,selected:document.getElementById('novLugar').value};
  });
  check('Novedades con buscador vertical PK/estación',pkSearch.exists&&pkSearch.has&&/Villa Rosa/i.test(pkSearch.selected));
  await page.evaluate(()=>document.getElementById('abrirBoletin0820').click());
  const without=await page.evaluate(()=>({
   shown:!document.getElementById('boletinDialog0820').hidden,
   disabled:document.getElementById('boletinConfirmar0820').disabled,
   ok:window.AuditoriaCotejo0820.verificado()
  }));
  check('Ventana de cotejo abre sin boletín',without.shown);
  check('Sin boletín no puede confirmarse',without.disabled&&!without.ok);
  await page.evaluate(()=>document.getElementById('boletinCerrar0820').click());
  check('Ventana puede cerrarse sin confirmar',await page.evaluate(()=>document.getElementById('boletinDialog0820').hidden));
  await page.evaluate(()=>{
   localStorage.setItem('auditoria_bn_0728_sesion',JSON.stringify({
    id:'PRUEBA-0820',state:'en_curso',tren:'3101',fecha:'2026-12-01',direction:'asc',origen:'Retiro',destino:'Villa Rosa',marked:[]
   }));
   localStorage.setItem('audit_bn_bulletins_079',JSON.stringify([{
    id:'BOLETIN-SINTETICO-0820',fecha:'01/12/2026',archivo:'boletin-ficticio.pdf',importado:'2026-12-01T08:00:00.000Z',
    registros:[{tipo:'precaucion_velocidad',via:'ascendente',inicio:'11/000',fin:'12/000',velocidad:40}],observados:[]
   }]));
  });
  await page.reload({waitUntil:'load'});
  await page.waitForSelector('#abrirBoletin0820',{state:'attached'});
  await page.waitForTimeout(500);
  await page.evaluate(()=>document.getElementById('abrirBoletin0820').click());
  const good=await page.evaluate(()=>({
   pre:!document.getElementById('boletinConfirmar0820').disabled,
   rows:document.querySelectorAll('#boletinDialog0820 .rows0820 li').length,
   text:document.querySelector('#boletinDialog0820 .meta0820').textContent,
   disabledCheck:document.getElementById('boletinCheck0820').disabled,
   before:window.AuditoriaCotejo0820.verificado()
  }));
  check('Fecha y registros del PDF sintético visibles',good.text.includes('01/12/2026')&&good.rows===1);
  check('El cotejo todavía no fue confirmado',!good.before&&good.disabledCheck===false);
  await page.evaluate(()=>{
   document.getElementById('boletinCheck0820').click();
   document.getElementById('boletinConfirmar0820').click();
  });
  const confirmed=await page.evaluate(()=>({
   checked:document.getElementById('verifyBulletin0730').checked,
   verified:window.AuditoriaCotejo0820.verificado(),
   hidden:document.getElementById('boletinDialog0820').hidden
  }));
  check('Confirmación manual explícita habilita cotejo',confirmed.checked&&confirmed.verified&&confirmed.hidden);
  await page.evaluate(()=>window.AuditoriaGPS0728.getActive=()=>({
    id:'PRUEBA-0820-DISTINTA',tren:'3101',fecha:'2026-12-01',direction:'asc'
  }));
  await page.waitForTimeout(2600);
  const reset=await page.evaluate(()=>({
   verified:window.AuditoriaCotejo0820.verificado(),
   checked:document.getElementById('verifyBulletin0730').checked
  }));
  check('Cambio de auditoría invalida confirmación',!reset.verified&&!reset.checked);
  const bypass=await page.evaluate(()=>{
    const q=id=>document.getElementById(id);
    const old=window.AuditoriaGPS0728.getActive;
    window.AuditoriaGPS0728.getActive=()=>({
      id:'PRUEBA-0820-DISTINTA',state:'en_curso',tren:'3101',fecha:'2026-12-01',direction:'asc'
    });
    const checkbox=q('verifyBulletin0730');checkbox.checked=true;
    const unverified=window.AuditoriaCotejo0820.verificado();
    window.AuditoriaCarteles0776.tick();
    const text=q('estadoCarteles0778')?.textContent||'';
    checkbox.checked=false;
    window.AuditoriaGPS0728.getActive=old;
    return {unverified,blocked:text.includes('falta marcar')};
  });
  check('Checkbox tecnico forzado NO autoriza alerta de carteles',!bypass.unverified&&bypass.blocked);


  const check0830=await page.evaluate(()=>{
    const q=id=>document.getElementById(id);
    const api=window.AuditoriaCierre0830;
    const a={id:'A-1',tren:'3101',fecha:'2026-12-01'};
    const bulletins=[
      {id:'incorrecto',fecha:'02/12/2026',importado:'2026-12-03T10:00:00Z'},
      {id:'correcto',fecha:'01/12/2026',importado:'2026-12-01T12:00:00Z'}];
    const chosen=api.matchingBulletin(bulletins,a,bulletins[0]);
    const movements=[
      {auditId:'A-1',kind:'movimiento076',diff:-30},{auditId:'A-1',kind:'movimiento076',diff:180},
      {auditId:'A-1',kind:'movimiento076',diff:null},{auditId:'A-2',kind:'movimiento076',diff:100}
    ];
    const events=[{auditId:'A-1',kind:'detencion'},{auditId:'A-1',kind:'novedad'},{auditId:'A-2',kind:'novedad'}];
    const samples=[{t:1000},{t:3000},{t:41000}];
    const snap=api.snapshot(a,events,movements,samples,false);
    return {
      bulletin:chosen?.id,
      snap,
      dashboard:!!q('cobertura0830'),
      report:!!q('informeCobertura0830'),
      gpsRecover:!!q('recuperarGPS0830'),
      drawn:!!q('graph076'),
      sourceColorSplit:!!window.draw076
    }
  });
  check('0.8.3 selecciona boletín correspondiente a fecha de auditoría',check0830.bulletin==='correcto');
  check('0.8.3 filtra registros por auditoría',check0830.snap.movimientos===3&&check0830.snap.novedades===1&&check0830.snap.detenciones===1);
  check('0.8.3 no atribuye atraso a movimientos sin H21',check0830.snap.sinH21===1&&check0830.snap.adelantos===1&&check0830.snap.demoras===1);
  check('0.8.3 identifica interrupciones de muestras GPS',check0830.snap.cortes===1&&check0830.snap.maxCorteS===38);
  check('0.8.3 conserva cuadro en Estadísticas e Informe A4',check0830.dashboard&&check0830.report);
  check('0.8.3 botón GPS no destructivo disponible',check0830.gpsRecover);
  check('0.8.3 gráfico de marcha conserva trazado segmentado',check0830.drawn&&check0830.sourceColorSplit);


  // Prueba dinamica GPS con datos ficticios: Grand Bourg -> Manuel Alberti.
  // Requiere aceptar salto hacia adelante SOLO con dos lecturas y sin
  // reconstruir horas de estaciones intermedias.
  await page.evaluate(()=>{
    const a={id:'SIM-0830-GPS-SALTO',state:'en_curso',tren:'3101',fecha:'2026-12-01',
      direction:'asc',origen:'Retiro',destino:'Villa Rosa',regimen:'habil',
      marked:[],lastStation:'Grand Bourg'};
    localStorage.setItem('auditoria_bn_0728_sesion',JSON.stringify(a));
  });
  await page.reload({waitUntil:'load'});
  await page.waitForSelector('#abrirBoletin0820',{state:'attached'});
  const gpsDynamic=await page.evaluate(()=>{
    const api=window.AuditoriaGPS0728,st=api.stations.find(x=>x.name==='Manuel Alberti');
    const oldRecords=JSON.parse(localStorage.getItem('auditoria_bn_0728_records')||'[]');
    const oldCount=oldRecords.filter(x=>x.auditId==='SIM-0830-GPS-SALTO').length;
    const t=Date.now();
    const data={lat:st.lat,lon:st.lon,accuracy:8,speed:0.3};
    api.processSample({...data,time:t});
    const first=api.getActive().lastStation;
    api.processSample({...data,time:t+1200});
    const second=api.getActive().lastStation;
    const afterRecords=JSON.parse(localStorage.getItem('auditoria_bn_0728_records')||'[]');
    const afterCount=afterRecords.filter(x=>x.auditId==='SIM-0830-GPS-SALTO').length;
    const status=document.getElementById('autoStatus0728')?.textContent||'';
    const behind=api.stations.find(x=>x.name==='Grand Bourg');
    api.processSample({lat:behind.lat,lon:behind.lon,accuracy:8,speed:0.3,time:t+2500});
    const afterBackward=api.getActive().lastStation;
    return {first,second,oldCount,afterCount,status,afterBackward};
  });
  check('GPS salto: primera posicion no confirma reanclaje',gpsDynamic.first==='Grand Bourg');
  check('GPS salto: segunda posicion valida reanclaje hacia delante',gpsDynamic.second==='Manuel Alberti');
  check('GPS salto: no crea movimientos durante hueco GPS',gpsDynamic.afterCount===gpsDynamic.oldCount&&gpsDynamic.status.includes('No se inventaron movimientos'));
  check('GPS salto: no retrocede a estacion previamente superada',gpsDynamic.afterBackward==='Manuel Alberti');


  // MODO EXCEPCIONAL 50 KM/H: ejercitar activacion, GPS, H21 y retorno.
  await page.evaluate(()=>{
    const fixture={id:'SIM-0831-MODO-50',state:'en_curso',tren:'3101',fecha:'2026-12-01',
      direction:'asc',origen:'Retiro',destino:'Villa Rosa',regimen:'habil',
      marked:[],lastStation:'Grand Bourg'};
    localStorage.setItem('auditoria_bn_0728_sesion',JSON.stringify(fixture));
  });
  await page.reload({waitUntil:'load'});
  await page.waitForSelector('#modo50Activar0831',{state:'attached',timeout:15000});
  const modeTest=await page.evaluate(()=>{
    const api=window.AuditoriaModo50,gps=window.AuditoriaGPS0728;
    const start=gps.getActive(),station=gps.stations.find(s=>s.name==='Los Polvorines');
    const originalAlert=window.alert;window.alert=()=>{};
    const denied=api.habilitar('ab',true);
    const missingConfirmation=api.habilitar('ORDEN-TRANSPORTE-EXPERIMENTAL',false);
    const enabled=api.habilitar('ORDEN-TRANSPORTE-EXPERIMENTAL',true);
    const old=JSON.parse(localStorage.getItem('auditoria_bn_0728_records')||'[]')
      .filter(x=>x.auditId===start.id).length;
    const before=start.marked.length;
    gps.processSample({lat:station.lat,lon:station.lon,accuracy:8,speed:15.0,time:Date.now()});
    gps.processSample({lat:station.lat,lon:station.lon,accuracy:8,speed:15.0,time:Date.now()+1100});
    window.register076();
    const after=JSON.parse(localStorage.getItem('auditoria_bn_0728_records')||'[]')
      .filter(x=>x.auditId===start.id).length;
    const snapshot=window.AuditoriaCierre0830.current();
    const body=document.body.classList.contains('modo50Activo0831');
    const persisted=JSON.parse(localStorage.getItem('auditoria_bn_0728_sesion')||'{}');
    const history=api.leer().cambios.length;
    const disabledWithoutRef=api.deshabilitar('x',true);
    const disabled=api.deshabilitar('FIN-ORDEN-EXPERIMENTAL',true);
    const afterDisable=api.activo();
    window.alert=originalAlert;
    return {denied,missingConfirmation,enabled,old,after,before,marks:start.marked.length,
       mode:snapshot.modo50Activo,body,persisted:persisted.modo50_0831?.active===true,
       history,disabledWithoutRef,disabled,afterDisable,transitions:api.leer().cambios.length};
  });
  check('Modo 50: rechazo sin referencia y confirmacion',!modeTest.denied&&!modeTest.missingConfirmation);
  check('Modo 50: activacion solo en auditoria activa',modeTest.enabled&&modeTest.mode&&modeTest.body&&modeTest.persisted);
  check('Modo 50: sin movimientos automaticos ni manuales H21',modeTest.old===modeTest.after&&modeTest.before===modeTest.marks);
  check('Modo 50: salida exige referencia y deja historial',!modeTest.disabledWithoutRef&&modeTest.disabled&&!modeTest.afterDisable&&modeTest.history===1&&modeTest.transitions===2);


  // Informe A4 0.8.3: datos de portada desde la ficha, aislamiento de auditorias.
  const reportTest=await page.evaluate(()=>{
    const q=id=>document.getElementById(id);
    const a=window.AuditoriaGPS0728.getActive();
    const t=Date.now();
    const id=a.id,other='SIM-OTRA-AUDITORIA';
    const own=[{kind:'movimiento076',auditId:id,time:t,station:'Munro',move:'paso',actual:'12:01:05',planned:'12:00:00',diff:65},
      {kind:'cartel076',auditId:id,time:t,sign:'aviso',result:'correcto',current:'16/500',start:'17/000',end:'18/000',note:'Observado personalmente'}];
    const foreign=[{kind:'cartel076',auditId:other,time:t,sign:'fin',result:'faltante',current:'22/000'}];
    const events=[{kind:'novedad',auditId:id,time:t,source:'gps-modo50-0831',place:'PK estimado 16/500',reason:'Posible superacion simulada'},
      {kind:'novedad',auditId:other,time:t,source:'gps-modo50-0831',reason:'OTRA AUDITORÍA'}];
    const speeds=[{t,v:47,modo50:true},{t:t+4000,v:53,modo50:true}];
    const root=window.AuditoriaInforme0833.build(a,own.concat(foreign),events.filter(e=>e.auditId===id),speeds);
    const text=root.textContent;
    const oldRecords=records076.slice(),oldEvents=state.events.slice();
    records076.splice(0,records076.length,...own,...foreign);state.events.splice(0,state.events.length,...events);
    const oldLocal=localStorage.getItem('auditoria_bn_0732_speed_history_'+id);
    localStorage.setItem('auditoria_bn_0732_speed_history_'+id,JSON.stringify(speeds));
    window.AuditoriaInforme0833.render();
    const visible=q('informeDetalle0833')?.textContent||'';
    const before=q('coverGrid0720')?.textContent||'';
    let printed=false;const oldPrint=window.print;window.print=()=>{printed=true;};
    q('tren').value='OTRO-SERVICIO';
    window.preparePrint0720();
    const cover=q('coverGrid0720').textContent;
    window.print=oldPrint;
    records076.splice(0,records076.length,...oldRecords);state.events.splice(0,state.events.length,...oldEvents);
    if(oldLocal===null)localStorage.removeItem('auditoria_bn_0732_speed_history_'+id);else localStorage.setItem('auditoria_bn_0732_speed_history_'+id,oldLocal);
    return {id,cover,visible,generated:text,printed,before};
  });
  check('Informe A4 usa el servicio de la ficha y no el campo modificado',reportTest.printed&&reportTest.cover.includes('3101')&&!reportTest.cover.includes('OTRO-SERVICIO'));
  check('Informe A4 identifica auditoria y fecha en portada',reportTest.cover.includes(reportTest.id)&&reportTest.cover.includes('2026-12-01'));
  check('Informe registra cartel, velocidad y modo excepcional',reportTest.visible.includes('Observado personalmente')&&reportTest.visible.includes('53.0 km/h')&&reportTest.visible.includes('posibles superaciones'));
  check('Informe evita registros de otra auditoria',!reportTest.generated.includes('OTRA AUDITORÍA')&&!reportTest.generated.includes('22/000'));


  // 0.8.3 - reemplazo de boletín mismo día: identidad de PDF en carteles.
  // No supone que "PDF fecha + PK + velocidad" equivalga al mismo documento.
  const documentSign=await page.evaluate(()=>{
    const api=window.AuditoriaCarteles0776;
    const a={id:'SIM-0833-PDF',direction:'asc',tren:'3101',fecha:'2026-12-01',state:'en_curso'};
    const r1={_fuente:'PDF 01/12/2026',_documentoId:'ORIGINAL-01',inicio:'11/000',fin:'12/000',velocidad:40,via:'ascendente'};
    const r2={...r1,_documentoId:'CORREGIDO-02'};
    const avisos=api.key(a,r1,'aviso')!==api.key(a,r2,'aviso');
    const etapas=api.key(a,r1,'aviso')!==api.key(a,r1,'inicio')&&api.key(a,r1,'inicio')!==api.key(a,r1,'fin');
    return {avisos,etapas};
  });
  check('Carteles: boletines rectificados misma fecha tienen identidad independiente',documentSign.avisos);
  check('Carteles: aviso, inicio y fin mantienen identificadores distintos',documentSign.etapas);

  check('Sin excepciones JavaScript en navegador',errors.length===0);
  if(errors.length)console.error('PAGE ERRORS',errors.slice(0,5));
  await page.close();
 } finally{await browser?.close();await new Promise(r=>server.close(r))}
 console.log(JSON.stringify({total:passed+failed,aprobadas:passed,fallidas:failed}));
 if(failed)process.exitCode=1;
}
main().catch(e=>{console.error(e);process.exitCode=1});
