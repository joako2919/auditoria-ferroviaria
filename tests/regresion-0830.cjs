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
 check('Boletín de cuadrillas antes de precauciones no corta la importación',source.includes("if(direction&&isSectionEnd(line))break;"));
 check('Toque de bocina clasificado como nota informativa',source.includes("hornThis?'aviso_bocina'")&&source.includes("tipo==='aviso_bocina'"));
 check('Boletín guarda velocidades separadas de indicaciones',source.includes('registros:active,informativos,transcripcionComplementaria:textComplementario'));
 check('Otras indicaciones no bloquean por numeración',!source.includes("if(!diag.lecturaIntegra)throw Error('La lectura es incompleta."));
 check('Ningún aviso informativo afecta restricciones GPS',source.includes(".filter(r=>r.tipo==='precaucion_velocidad'&&Number(r.velocidad)>0)"));
 check('Informe A4 con anexo informativo separado',source.includes("Anexo documental: PAN, bocina y otras indicaciones (sin efecto GPS)"));
 const integralH21=source.slice(source.indexOf("bars(groups,'Horarios H21 · clasificación"),source.indexOf("bars(groups,'Carteles · resultado"));
 check('Dashboard integral sin amarillo fuera de rango H21',!integralH21.includes('Amarillo')&&integralH21.includes('Sin H21 cotejable · pendiente'));
 check('Cobertura H21 sin cotejo es gris y mantiene su detalle',integralH21.includes("#64748b")&&integralH21.includes('data.sinH21'));


 for(const term of ['audit_bn_bases_private_v075','audit_bn_bulletins_079','auditoria_bn_0728_records','auditoria_bn_0728_sesion','importadores0729'])
  check('Conserva '+term,source.includes(term));
 const fix=source.slice(source.indexOf('<script id="limpiezaModulosJs0820">'),source.indexOf('</script>',source.indexOf('<script id="limpiezaModulosJs0820">')));
 check('Reorganizacion no escribe localStorage',!fix.includes('localStorage.setItem('));
 check('Amarillo no figura en estadísticas H21 ni en tablero integral',!source.includes('metric.amarillo')&&!source.includes("['amarillo','#c9a227']")&&!source.includes('Amarillo: movimiento sin comparación H21'));
 check('Solo cotejo vigente y GPS/PK confiables permiten comparar provisoria',source.includes('if(gpsOK&&pkOK&&dir&&cotejoValido0830())')&&source.includes('const verify=cotejoValido0830();'));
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
  const PDF1201=await page.evaluate(()=>{
    // Filas reconstruidas del boletín 01/12/26: primera página cuadrillas, segunda precauciones.
    const r=['BOLETÍN DIARIO DE SERVICIO','UBICACIÓN DE LAS CUADRILLAS DE VÍA, ARTESANOS Y OTROS',
    '1 00/000 00/600 PERSONAL DE CUADRILLAS',
    'BOLETÍN DIARIO DE PRECAUCIONES PROVISORIAS','PARA FECHA:','martes 1 de diciembre de 2026','VÍA ASCENDENTE',
    '1 06/863 06/914 40 Km/h. POR OBRA','2 21/300 29/000 60 Km/h. POR ESTADO DE VÍA',
    '3 31/480 32/200 30 Km/h. POR ESTADO DE VÍA','4 32/200 33/150 40 Km/h. POR ESTADO DE VÍA',
    'ANUNCIARSE CON TOQUE DE BOCINA EN P.A.N. FRANCISCO BEIRÓ','5 36/345 36/345',
    'P.A.N. EL CALLAO SE ENCUENTRA CLAUSURADO AL PASO VEHICULAR','6 36/814 36/814',
    'P.A.N. PAILLETE CLAUSURADO AL PASO VEHICULAR','7 42/228 42/228','VÍA DESCENDENTE',
    'P.A.N. PAILLETE CLAUSURADO AL PASO VEHICULAR','1 42/228 42/228',
    'P.A.N. EL CALLAO SE ENCUENTRA CLAUSURADO AL PASO VEHICULAR','2 36/814 36/814',
    'ANUNCIARSE CON TOQUE DE BOCINA EN P.A.N. FRANCISCO BEIRÓ','3 36/345 36/345',
    '4 29/000 21/340 60 Km/h. POR ESTADO DE VÍA','5 06/914 06/863 40 Km/h. POR OBRA',
    'CAMBIOS 60 A/B (PUNTA NORTE) DE ESTACIÓN RETIRO'];
    const x=parseBulletin079(r,'Boletin 1 de diciembre de 2026.pdf');
    return x.diagnostico;
  });
  check('Boletín 01/12: 12 filas, 7 ascendentes y 5 descendentes',PDF1201.filas===12&&PDF1201.porVia.ascendente===7&&PDF1201.porVia.descendente===5);
  check('Boletín 01/12: 6 velocidades, 4 clausuras PAN y 2 bocinas sin anomalías',PDF1201.velocidades===6&&PDF1201.clausuras===4&&PDF1201.avisosBocina===2&&PDF1201.observados===0);
  check('Boletín 01/12: fecha y lectura íntegra',PDF1201.fechaDocumental==='01/12/2026'&&PDF1201.lecturaIntegra);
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
    const own=[{kind:'movimiento076',train:a.tren,auditId:id,time:t,station:'Munro',move:'paso',actual:'12:01:05',planned:'12:00:00',diff:65},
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
    const graphLegend=q('graphLegend076')?.textContent||'';
    const graphStatus=q('auditStatus077')?.textContent||'';
    window.print=oldPrint;
    records076.splice(0,records076.length,...oldRecords);state.events.splice(0,state.events.length,...oldEvents);
    if(oldLocal===null)localStorage.removeItem('auditoria_bn_0732_speed_history_'+id);else localStorage.setItem('auditoria_bn_0732_speed_history_'+id,oldLocal);
    return {id,cover,visible,generated:text,printed,before,graphLegend,graphStatus};
  });
  check('Informe A4 usa el servicio de la ficha y no el campo modificado',reportTest.printed&&reportTest.cover.includes('3101')&&!reportTest.cover.includes('OTRO-SERVICIO'));
  check('Grafico impreso utiliza tren de auditoria y no selector independiente', source.includes("const train=String(audit?.tren||document.getElementById('tren').value.trim()).trim(),stations=ordered076();"));
  check('Informe A4 identifica auditoria y fecha en portada',reportTest.cover.includes(reportTest.id)&&reportTest.cover.includes('2026-12-01'));
  check('Gráfico A4 no usa el servicio residual del formulario',reportTest.graphStatus.includes('Servicio 3101')&&reportTest.graphStatus.includes(reportTest.id)&&!reportTest.graphStatus.includes('OTRO-SERVICIO'));
  check('Gráfico A4 presenta movimientos de la auditoría',reportTest.graphLegend.includes('1 movimientos de esta auditoría'));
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


  // Secuencia GPS/PK realista en UI: aviso -> inicio -> fin; ambos sentidos.
  // La prueba usa boletines ficticios, timestamp reciente y confirmación explícita.
  const cartelesDinamicos=await page.evaluate(()=>{
    const gps=window.AuditoriaGPS0728,api=window.AuditoriaCarteles0776;
    const oldGet=gps.getActive,oldList=window.restrictionList076,oldBulletin=window.vigente080,
      oldVerify=window.AuditoriaCotejo0820.verificado;
    const oldRecords=records076.slice();
    const output=[];
    const sample=(a,pk,quality={})=>{
      const entry={t:Date.now(),pk,gpsAccuracy:quality.gpsAccuracy??8,
        pkAccuracy:quality.pkAccuracy??15,v:37.2,modo50:false};
      localStorage.setItem('auditoria_bn_0732_speed_history_'+a.id,JSON.stringify([entry]));
      api.tick();
      return {
        label:document.getElementById('alertaTitulo0776')?.textContent||'',
        text:document.getElementById('estadoCarteles0778')?.textContent||'',
        visible:!document.getElementById('alertaCartel0776')?.hidden
      };
    };
    try{
      for(const test of [
        {name:'asc',id:'SIM-0834-ASC',train:'3101',range:['11/000','12/000'],
          via:'ascendente',
          steps:[{pk:'10/200',stage:'AVISO',choice:'visto'},
            {pk:'10/250'},{pk:'10/500'},{pk:'10/750'},
            {pk:'10/900',stage:'INICIO',choice:'no_visto'},
            {pk:'11/100'},{pk:'11/350'},{pk:'11/600'},
            {pk:'11/900',stage:'FIN',choice:'no_controlado'}]},
        {name:'desc',id:'SIM-0834-DESC',train:'3102',range:['12/000','11/000'],
          via:'descendente',
          steps:[{pk:'12/800',stage:'AVISO',choice:'visto'},
            {pk:'12/750'},{pk:'12/500'},{pk:'12/250'},
            {pk:'12/100',stage:'INICIO',choice:'no_visto'},
            {pk:'11/900'},{pk:'11/650'},{pk:'11/400'},
            {pk:'11/100',stage:'FIN',choice:'no_controlado'}]}
      ]){
        const a={id:test.id,state:'en_curso',tren:test.train,fecha:'2026-12-01',
          direction:test.name,marked:[]};
        gps.getActive=()=>a;
        window.AuditoriaCotejo0820.verificado=()=>true;
        window.vigente080=()=>({id:test.id,fecha:'01/12/2026',archivo:'boletin-ficticio.pdf',
          registros:[{tipo:'precaucion_velocidad',inicio:test.range[0],fin:test.range[1],
            velocidad:40,via:test.via}]});
        window.restrictionList076=()=>[{_fuente:'PDF 01/12/2026',_documentoId:test.id,
          inicio:test.range[0],fin:test.range[1],velocidad:40,via:test.via}];
        let reached=[],shown=[],texts=[];
        for(const step of test.steps){
          const view=sample(a,step.pk);texts.push(view.text);
          if(step.stage){
            reached.push(view.visible&&view.label.includes(step.stage));
            const button=document.querySelector('#alertaCartel0776 button[data-v="'+step.choice+'"]');
            if(view.visible&&button){
              button.click();
              document.getElementById('alertaGuardar0776').click();
              shown.push(records076.filter(r=>r.auditId===a.id&&r.kind==='cartel076').at(-1)?.sign);
            }
          }
        }
        const rows=records076.filter(r=>r.auditId===a.id&&r.kind==='cartel076');
        const auditKeys=new Set(rows.map(x=>x.controlKey0776));
        // Volver a leer la misma PK no debe duplicar un cartel registrado.
        sample(a,test.steps.at(-1).pk);
        const afterRepeat=records076.filter(r=>r.auditId===a.id&&r.kind==='cartel076').length;
        output.push({name:test.name,arrivals:reached,shown,keys:auditKeys.size,
          rows:rows.map(r=>({sign:r.sign,result:r.result})),afterRepeat,
          noLost:!texts.some(t=>t.includes('Error'))});
      }
      // Corte: salto de más de 300m entre posiciones nunca confirma cartel faltante.
      const a={id:'SIM-0834-CORTE',state:'en_curso',tren:'3101',fecha:'2026-12-01',
        direction:'asc',marked:[]};
      gps.getActive=()=>a;
      window.vigente080=()=>({fecha:'01/12/2026',archivo:'simulado.pdf'});
      window.restrictionList076=()=>[{_fuente:'PDF 01/12/2026',_documentoId:'CORTE',
        inicio:'11/000',fin:'12/000',velocidad:40,via:'ascendente'}];
      window.AuditoriaCotejo0820.verificado=()=>true;
      sample(a,'10/150');const jump=sample(a,'11/900');
      const jumpRows=records076.filter(r=>r.auditId===a.id&&r.kind==='cartel076').length;
      // No confiar en un GPS de hace más de 12 segundos ni en precisión deficiente.
      localStorage.setItem('auditoria_bn_0732_speed_history_'+a.id,
        JSON.stringify([{t:Date.now()-15000,pk:'11/900',gpsAccuracy:8,pkAccuracy:10,v:40}]));
      api.tick();
      const oldHidden=document.getElementById('alertaCartel0776').hidden;
      localStorage.setItem('auditoria_bn_0732_speed_history_'+a.id,
        JSON.stringify([{t:Date.now(),pk:'11/900',gpsAccuracy:50,pkAccuracy:10,v:40}]));
      api.tick();
      const badHidden=document.getElementById('alertaCartel0776').hidden;
      const afterLost=records076.filter(r=>r.auditId===a.id&&r.kind==='cartel076').length;
      return {output,jump:{text:jump.text,rows:jumpRows,afterLost,oldHidden,badHidden}};
    }finally{
      gps.getActive=oldGet;window.restrictionList076=oldList;
      window.vigente080=oldBulletin;window.AuditoriaCotejo0820.verificado=oldVerify;
      records076.splice(0,records076.length,...oldRecords);
      for(const id of ['SIM-0834-ASC','SIM-0834-DESC','SIM-0834-CORTE'])
        localStorage.removeItem('auditoria_bn_0732_speed_history_'+id);
      window.__cartelActual0776=null;
      document.getElementById('alertaCartel0776').hidden=true;
    }
  });
  const asc=cartelesDinamicos.output.find(x=>x.name==='asc');
  const desc=cartelesDinamicos.output.find(x=>x.name==='desc');
  for(const [name,r] of [['ascendente',asc],['descendente',desc]]){
    check('Carteles '+name+': las 3 etapas aparecen ante GPS sintético',r.arrivals.length===3&&r.arrivals.every(Boolean));
    check('Carteles '+name+': aviso, inicio y fin se registran en orden',r.shown.join('|')==='aviso|inicio|fin'&&r.keys===3);
    check('Carteles '+name+': visto, no observado y no controlado sin falsos faltantes',
      r.rows.map(x=>x.result).join('|')==='correcto|no_observado|no_controlado');
    check('Carteles '+name+': lectura repetida no duplica registro',r.afterRepeat===3);
  }
  check('Carteles tras salto GPS >300 m: alerta de salto sin atribuir ausencia',
    cartelesDinamicos.jump.text.includes('salto de PK estimado')&&cartelesDinamicos.jump.rows===0);
  check('Carteles GPS obsoleto o impreciso: no generar registros automáticos',
    cartelesDinamicos.jump.oldHidden&&cartelesDinamicos.jump.badHidden&&cartelesDinamicos.jump.afterLost===0);


  // Issue #14: no ocultar acciones con PK incierto; conservar la cola por auditoría.
  const pkImpreciso0837=await page.evaluate(()=>{
    const api=window.AuditoriaCarteles0776,gps=window.AuditoriaGPS0728;
    const original={getActive:gps.getActive,list:window.restrictionList076,
      bulletin:window.vigente080,verified:window.AuditoriaCotejo0820.verificado};
    const a={id:'SIM-0837-PK-230',state:'en_curso',tren:'3101',fecha:'2026-12-01',direction:'asc'};
    const key='auditoria_bn_0837_carteles_pendientes_'+a.id;
    const oldLocal=localStorage.getItem(key),oldRows=records076.slice();
    try{
      gps.getActive=()=>a;
      window.vigente080=()=>({fecha:'01/12/2026',archivo:'sintetico.pdf'});
      window.AuditoriaCotejo0820.verificado=()=>true;
      window.restrictionList076=()=>[{_fuente:'PDF 01/12/2026',
        _documentoId:'PDF-SINTETICO',inicio:'11/000',fin:'12/000',
        velocidad:40,via:'ascendente'}];
      localStorage.setItem('auditoria_bn_0732_speed_history_'+a.id,
        JSON.stringify([{t:Date.now(),pk:'10/200',v:35,gpsAccuracy:4,pkAccuracy:230}]));
      api.tick();
      const actions=document.getElementById('alertaAcciones0776');
      const available=!document.getElementById('alertaCartel0776').hidden&&!actions.hidden;
      const warning=document.getElementById('alertaTexto0776').textContent.includes('PK ±230 m');
      const queued=api.pruebas0837.pendientes();
      const persisted=JSON.parse(localStorage.getItem(key)||'[]');
      const same=queued.length===1&&persisted.length===1&&
        queued[0].audit.id===a.id&&persisted[0].type==='aviso';
      document.getElementById('alertaVolver0837').click();
      api.pruebas0837.abrir(queued[0].key);
      const reopened=!actions.hidden&&
        document.getElementById('alertaTitulo0776').textContent.includes('PENDIENTE');
      document.querySelector('#alertaCartel0776 button[data-v="no_controlado"]').click();
      document.getElementById('alertaGuardar0776').click();
      const records=records076.filter(x=>x.auditId===a.id&&x.kind==='cartel076');
      return {available,warning,same,reopened,saved:records.length===1&&
        records[0].resultadoVisual0776==='no_controlado'&&records[0].respuestaHumana0837===true,
        notDuplicated:api.pruebas0837.pendientes().length===0};
    } finally {
      gps.getActive=original.getActive;window.restrictionList076=original.list;
      window.vigente080=original.bulletin;window.AuditoriaCotejo0820.verificado=original.verified;
      records076.splice(0,records076.length,...oldRows);
      localStorage.removeItem('auditoria_bn_0732_speed_history_'+a.id);
      if(oldLocal===null)localStorage.removeItem(key);else localStorage.setItem(key,oldLocal);
      document.getElementById('alertaCartel0776').hidden=true;
    }
  });
  check('Carteles PK ±230 m: se habilitan los tres botones y advierte incertidumbre',
    pkImpreciso0837.available&&pkImpreciso0837.warning);
  check('Carteles PK incierto: pendiente persistido y recuperable para revisión',
    pkImpreciso0837.same&&pkImpreciso0837.reopened);
  check('Carteles PK incierto: no controlado requiere acción humana y se guarda una sola vez',
    pkImpreciso0837.saved&&pkImpreciso0837.notDuplicated);

  // Clasificación de velocidad y continuidad visual sin falsas inferencias.
  const speed0835=await page.evaluate(()=>{
    const api=window.AuditoriaVelocidades0835;
    const base=1700000000000;
    const items=[
      {t:base,v:42,le:50,estado:'dentro',modo50:true,pkMeters:11000,l:null,lc:50,lp:null},
      {t:base+5000,v:52,le:50,estado:'revisar',modo50:true,pkMeters:11050,l:null,lc:50,lp:null},
      {t:base+10000,v:58,le:50,estado:'superacion_posible',modo50:true,pkMeters:11100,l:null,lc:50,lp:null},
      {t:base+40000,v:65,le:null,estado:'sin_cotejo',modo50:false,pkMeters:null,l:null,lc:null,lp:null}
    ];
    const cls=[
      api.classify(42,50,true),api.classify(52,50,true),
      api.classify(58,50,true),api.classify(58,50,false),
      api.classify(58,null,true)
    ];
    const snapshot=api.snapshot(items);
    api.draw(items);
    const svg=document.querySelector('#speedChart0732');
    const lines=[...svg.querySelectorAll('line')].filter(el=>el.getAttribute('stroke-width')==='3.1');
    const colors=lines.map(l=>l.getAttribute('stroke'));
    const report=document.querySelector('#velResumen0835')?.textContent||'';
    const svgText=svg.textContent||'';
    return {cls,snapshot,colors,report,svgText,dots:svg.querySelectorAll('circle').length,
      width:svg.getAttribute('viewBox'),hasGap:lines.length===2};
  });
  check('Velocidad: clasifica dentro, revisar, posible superación y sin cotejo',
    speed0835.cls.join('|')==='dentro|revisar|superacion_posible|sin_cotejo|sin_cotejo');
  check('Velocidad: los indicadores contabilizan todas las categorías sin inferir cumplimiento',
    speed0835.snapshot.total===4&&speed0835.snapshot.dentro===1&&
    speed0835.snapshot.revisar===1&&speed0835.snapshot.superacion_posible===1&&
    speed0835.snapshot.sin_cotejo===1&&speed0835.snapshot.modo50===3);
  check('Velocidad: grafica verde y naranja según evidencia del segmento',
    speed0835.colors.join('|')==='#e68a12|#c72c35');
  check('Velocidad: corte GPS y cambio de modo no inventan unión de puntos',
    speed0835.snapshot.cortes===1&&speed0835.hasGap&&speed0835.dots===4);
  check('Velocidad: gráfico conserva leyenda de H21, boletín, 50 y límite efectivo',
    speed0835.svgText.includes('H21')&&speed0835.svgText.includes('Precaución provisoria de velocidad')&&
    speed0835.svgText.includes('50 km/h')&&speed0835.svgText.includes('Límite efectivo'));

  check('Velocidad GPS sin PK confiable se conserva sin cotejo',
    source.includes('speedGraph0732(a,p,null,null,speed);')&&
    source.includes('muestra conservada SIN cotejo documental.')&&
    !source.includes('(!pos&&!modo50)||!Number.isFinite(p.time)'));


  // Test adicional de integración del tablero y anexo documental 0.8.3.
  const addon=await page.evaluate(()=>{
    const gps=window.AuditoriaGPS0728,original=gps.getActive,api=window.AuditoriaAnexo0837;
    const oldB=localStorage.getItem('audit_bn_bulletins_079'),
          oldA=localStorage.getItem('audit_bn_0837_anexos_boletines'),
          a={id:'SIM-0837',fecha:'2026-12-01',tren:'3112',direction:'asc',state:'en_curso'};
    let out;
    try{
      gps.getActive=()=>a;
      localStorage.setItem('audit_bn_bulletins_079',JSON.stringify([
        {id:'OTRO-DIA',fecha:'30/11/2026',archivo:'viejo.pdf',registros:[]},
        {id:'DOC-ACTUAL',fecha:'01/12/2026',archivo:'simulado.pdf',
         registros:[{tipo:'precaucion_velocidad',via:'ascendente',inicio:'11/000',fin:'12/000',velocidad:40,motivo:'Obra simulada'}]}
      ]));
      api.updateEditor();
      document.getElementById('anexoTrabajo0837').value='Trabajo SIMULADO DE 24 HORAS';
      document.getElementById('anexoTransporte0837').value='Disposición SIMULADA DE TRANSPORTE';
      document.getElementById('anexoGuardar0837').click();
      api.renderReport(true);
      const report=document.getElementById('informeAnexo0837')?.textContent||'';
      const saved=JSON.parse(localStorage.getItem('audit_bn_0837_anexos_boletines')||'{}');
      const snap=window.AuditoriaDashboard0836.snapshot(a,[
       {kind:'movimiento076',auditId:a.id,diff:90,planned:'12:00'},
       {kind:'movimiento076',auditId:'OTRA',diff:200,planned:'12:00'}],[],[
       {t:10000,v:35,estado:'dentro'},{t:11000,v:40,estado:'sin_cotejo'}],[]);
      out={same:api.source(a)?.id==='DOC-ACTUAL',
       missing:api.source({...a,fecha:'2026-12-02'})===null,
       saved:!!saved['DOC-ACTUAL']?.guardado,
       report:report.includes('Trabajo SIMULADO DE 24 HORAS')&&report.includes('Disposición SIMULADA DE TRANSPORTE'),
       noOther:!report.includes('viejo.pdf'),
       coverage:snap.porcentajeH21===100&&snap.porcentajeVelocidad===50&&snap.movimientos===1};
    }finally{
      gps.getActive=original;
      for(const [key,value] of [['audit_bn_bulletins_079',oldB],['audit_bn_0837_anexos_boletines',oldA]])
        if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);
      api.updateEditor();api.renderReport(true);
    }
    return out;
  });
  check('Anexo 0.8.3: selecciona boletín de la misma fecha',addon.same&&addon.missing&&addon.noOther);
  check('Anexo 0.8.3: guarda transcripción local',addon.saved);
  check('Informe A4 0.8.3: trabajos y Transporte en anexo',addon.report);
  check('Dashboard 0.8.3: cobertura H21/GPS aislada por auditId',addon.coverage);


  // Cierre A4 / gráficos ampliados / violeta histórico con pruebas sin datos reales.
  const cierreVisual=await page.evaluate(()=>{
    const api=window.AuditoriaDashboard0836;
    const a={id:'SIM-A4-VIOLETA',fecha:'2026-12-01',tren:'3101',state:'cerrada'};
    const mov=[
      {kind:'movimiento076',auditId:a.id,diff:330,planned:'15:00',time:10000,station:'Florida'},
      {kind:'movimiento076',auditId:'OTRO-SERVICIO',diff:500,planned:'15:00',time:10000,station:'Munro'}
    ];
    const one=api.snapshot(a,mov,[],[],[]);
    const two=api.snapshot(a,mov,[],[],[{auditId:a.id,station:'Florida',delay:330}]);
    const button=document.getElementById('graphsOpen0756');
    if(button)button.click();
    const modal=document.getElementById('fullGraph0756');
    const open=!!modal&&!modal.hidden,headings=[...modal.querySelectorAll('h3')].map(x=>x.textContent);
    document.getElementById('close0756')?.click();
    const closed=!!modal&&modal.hidden;
    return {red:one.h21.rojo,violetWithout:one.h21.violeta,violetWith:two.h21.violeta,
      ignoreForeign:one.movimientos===1,
      open,closed,march:headings.some(x=>x.includes('Marcha')),
      speed:headings.some(x=>x.includes('Velocidad')),
      timetable:headings.some(x=>x.includes('Horas'))};
  });
  check('H21: rojo >+5 sin alerta persistida no duplica violeta',
    cierreVisual.red===1&&cierreVisual.violetWithout===0&&cierreVisual.violetWith===1&&cierreVisual.ignoreForeign);
  check('Gráficos ampliados: se abren y cierran en móvil',
    cierreVisual.open&&cierreVisual.closed);
  check('Gráficos ampliados: marcha, velocidad y horarios con secciones separadas',
    cierreVisual.march&&cierreVisual.speed&&cierreVisual.timetable);
  check('Informe A4: fuerza refresco de anexo documental antes de imprimir',
    source.includes("window.AuditoriaAnexo0837?.renderReport?.(true)"));


  // Regresión gráfico marcha 0.8.3: H21 con alias, números en estaciones y copia a ampliado.
  const marcha0839=await page.evaluate(()=>{
    const api=window.AuditoriaGPS0728,previousGet=api.getActive,previousRecords=records076.slice();
    const key='SIM-H21-MARCHA-0839',previousSchedule=schedules076[key];
    const a={id:'SIM-MARCHA0839',tren:key,fecha:'2026-12-01',state:'cerrada',direction:'desc',origen:'Villa Rosa',destino:'Grand Bourg'};
    const stops=[
      ['Villa Rosa','21:07:23','21:07:00',23],
      ['Cecilia Grierson','21:15:07','21:12:00',187],
      ['Del Viso','21:20:44','21:16:00',284],
      ['Manuel Alberti','21:24:43','21:20:00',283],
      ['Tortuguitas','21:28:00','21:23:00',300],
      ['Tierras Altas','21:31:45','21:27:00',285]
    ];
    try{
      api.getActive=()=>a;
      schedules076[key]=[
       {estacion:'VILLA ROSA',llegada:'21:07:00'},
       {estacion:'CECILIA GRIERSON',paso:'21:12:00'},
       {estacion:'DEL VISO',paso:'21:16:00'},
       {estacion:'M. ALBERTI',paso:'21:20:00'},
       {estacion:'CDAD. TORTUGUITAS',paso:'21:23:00'},
       {estacion:'TIERRAS ALTAS',paso:'21:27:00'}
      ];
      records076.splice(0,records076.length,
       ...stops.map(([station,actual,planned,diff],i)=>({
        kind:'movimiento076',auditId:a.id,train:key,station,actual,planned,diff,
        move:'partida',time:Date.now()+1000*i
       })));
      document.querySelector('#navMobile0732 a[data-tab="estadisticas"]')?.click();
      const graph=document.getElementById('dMarchSvg0733');
      const steps=[...graph.querySelectorAll('path[stroke-dasharray="8 6"]')];
      const dots=graph.querySelectorAll('circle');
      const labels=[...graph.querySelectorAll('.diffLabel0839')].map(e=>e.textContent);
      const note=document.getElementById('dMarchNote0733')?.textContent||'';
      document.getElementById('graphsOpen0756')?.click();
      const wide=document.getElementById('marchWide0756');
      const mirrored=wide.querySelectorAll('.diffLabel0839').length;
      document.getElementById('close0756')?.click();
      return {segments:steps.length,labels,dots:dots.length,note,mirrored,
       hasH21:note.includes('6 marcas, 5 tramos'),
       colored:graph.querySelectorAll('line[stroke="#e87922"]').length>0};
    }finally{
      api.getActive=previousGet;
      records076.splice(0,records076.length,...previousRecords);
      if(previousSchedule===undefined)delete schedules076[key];else schedules076[key]=previousSchedule;
      document.querySelector('#navMobile0732 a[data-tab="estadisticas"]')?.click();
    }
  });
  check('Marcha: H21 gris punteado con 5 tramos y alias de estaciones 0.8.3',
    marcha0839.segments===5&&marcha0839.hasH21);
  check('Marcha: muestra 6 diferencias m:ss coloreadas, no solo puntos',
    marcha0839.labels.length===6&&marcha0839.labels.includes('+0:23')&&
    marcha0839.labels.includes('+3:07')&&marcha0839.labels.includes('+4:44'));
  check('Marcha ampliada: copia ambas curvas y números sin pérdida',
    marcha0839.mirrored===6&&marcha0839.colored);


  // Orden excepcional de Transporte: referencia naranja punteada, no histórica ni inferida.
  const orden50=await page.evaluate(()=>{
    const gps=window.AuditoriaGPS0728,orig=gps.getActive,vel=window.AuditoriaVelocidades0835,
      a={id:'SIM-MODO-50-GRAF',fecha:'2026-12-01',tren:'3101',state:'en_curso',direction:'asc',modo50_0831:{active:true,referencia:'ORDEN SIMULADA-50'}};
    const k='auditoria_bn_0732_speed_history_'+a.id,prior=localStorage.getItem(k),base=1700000000000;
    const samples=[
      {t:base,v:32,lc:null,modo50:false,estado:'sin_cotejo',l:80,pkMeters:10100},
      {t:base+5000,v:47,lc:50,modo50:true,estado:'dentro',l:null,le:50,pkMeters:10200},
      {t:base+10000,v:51,lc:50,modo50:true,estado:'revisar',l:null,le:50,pkMeters:10300},
      {t:base+15000,v:43,lc:null,modo50:false,estado:'sin_cotejo',l:80,pkMeters:10400}
    ];
    let out;
    try{
      gps.getActive=()=>a;
      vel.draw(samples);
      const small=document.getElementById('speedChart0732');
      const orangeSmall=[...small.querySelectorAll('line[stroke="#d97706"]')].filter(x=>x.getAttribute('stroke-dasharray'));
      localStorage.setItem(k,JSON.stringify(samples));
      document.getElementById('graphsOpen0756').click();
      const wide=document.getElementById('speedWide0756');
      const orangeWide=[...wide.querySelectorAll('path[stroke="#d97706"]')].filter(x=>x.getAttribute('stroke-dasharray'));
      const info=document.getElementById('speedText0756').textContent||'';
      document.getElementById('close0756').click();
      vel.draw(samples.map(x=>({...x,lc:null,modo50:false})));
      const missingMode=small.querySelectorAll('line[stroke="#d97706"]').length===0;
      a.modo50_0831.active=true;
      vel.draw([]);
      const beforeFirst=small.textContent.includes('50 km/h')&&small.textContent.includes('Sin lecturas GPS');
      out={small:orangeSmall.length,wide:orangeWide.length,info,missingMode,beforeFirst,
           colors:[...orangeWide].map(x=>x.getAttribute('stroke'))};
    }finally{
      gps.getActive=orig;
      if(prior===null)localStorage.removeItem(k);else localStorage.setItem(k,prior);
      vel.restore();
    }
    return out;
  });
  check('Orden 50: línea naranja punteada visible en gráfico GPS pequeño y ampliado',
    orden50.small===1&&orden50.wide>=1&&orden50.colors.every(x=>x==='#d97706'));
  check('Orden 50: referencia limitada al intervalo de muestras en modo y sin extrapolar a histórico',
    orden50.info.includes('2 lecturas en modo')&&orden50.missingMode);
  check('Orden 50: activación manual antes de primeras muestras se indica sin inventar PK',
    orden50.beforeFirst);

  check('Gráfico grande: precaución provisoria de velocidad identificada', source.includes('Precaución provisoria de velocidad</text>')&&!source.includes('>PDF provisorio</text>'));
  check('Gráfico pequeño: precaución provisoria y 50 km/h diferenciados', source.includes('>- - Precaución provisoria de velocidad</text>')&&source.includes('x="46" y="220" font-size="10" fill="#d97706"')&&source.includes("svg.setAttribute('viewBox','0 0 680 255')"));
  check('Sin excepciones JavaScript en navegador',errors.length===0);
  if(errors.length)console.error('PAGE ERRORS',errors.slice(0,5));
  await page.close();
 } finally{await browser?.close();await new Promise(r=>server.close(r))}
 console.log(JSON.stringify({total:passed+failed,aprobadas:passed,fallidas:failed}));
 if(failed)process.exitCode=1;
}
main().catch(e=>{console.error(e);process.exitCode=1});
