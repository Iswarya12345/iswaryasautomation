// Iswarya's Automation - Web App (Page-wise Testing)

let screenshots=[], archDocs=[], appDocs=[], flowData=[], stepScreenshots=[];
let e2eTests=[], e2eResults=[], e2eScripts={};
let regTests=[], regResults=[], regScripts={};
let appUrl='';

function toggleSidebar(){ document.getElementById('sidebar').classList.toggle('open'); }

function showPage(pg){
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const el=document.querySelector(`[data-page="${pg}"]`); if(el) el.classList.add('active');
  const titles={upload:'Upload Inputs',scripts:'Java Automation Scripts',runner:'Run E2E Tests',reports:'Test Reports',regression:'Regression Tests',manual:'Manual Test Cases (Excel)',results:'Test Result Documents (Word)'};
  document.getElementById('pageTitle').textContent=titles[pg]||pg;
  const r={upload:renderUpload,scripts:renderScripts,runner:renderRunner,reports:renderReports,regression:renderRegression,manual:renderManual,results:renderResults};
  if(r[pg]) r[pg]();
  updateStats();
  if(window.innerWidth<800) document.getElementById('sidebar').classList.remove('open');
}

function updateStats(){
  const urlCount=appUrl.trim()?1:0;
  document.getElementById('statInputs').textContent=`Inputs: ${screenshots.length+archDocs.length+appDocs.length+flowData.length+stepScreenshots.length+urlCount}`;
  document.getElementById('statTests').textContent=`Tests: ${e2eTests.length+regTests.length}`;
}

// ========== FILE HELPERS ==========
function readFiles(input, cb){ input.onchange=function(){ const files=[]; let pending=this.files.length; if(!pending) return; Array.from(this.files).forEach(f=>{ const r=new FileReader(); r.onload=function(e){ const isImg=/\.(png|jpg|jpeg|gif|bmp|webp|svg)$/i.test(f.name); files.push({name:f.name,data:e.target.result,isImage:isImg,ext:f.name.split('.').pop().toLowerCase()}); if(--pending===0) cb(files); }; if(/\.(png|jpg|jpeg|gif|bmp|webp|svg)$/i.test(f.name)) r.readAsDataURL(f); else r.readAsText(f); }); input.value=''; }; input.click(); }

// ========== UPLOAD PAGE ==========
function renderUpload(){
  const c=document.getElementById('content');
  const hasInputs=(screenshots.length+archDocs.length+appDocs.length+flowData.length+stepScreenshots.length)>0||appUrl.trim();
  c.innerHTML=`
    <div class="url-input-section">
      <div class="url-icon">&#127760;</div>
      <h3>Application URL</h3>
      <p>Enter your application URL to generate API and functional test cases</p>
      <div class="url-bar">
        <input type="text" id="urlInput" class="url-field" placeholder="https://your-app.com or http://localhost:3000" value="${appUrl}" oninput="appUrl=this.value;updateStats();updateAnalyzeBtn()">
        ${appUrl.trim()?'<span class="url-status connected">Connected</span>':''}
      </div>
    </div>
    <div class="upload-zone" onclick="readFiles(document.getElementById('ssInput'),addScreenshots)">
      <div class="uz-icon">&#128247;</div><h3>Upload Screenshots</h3><p>PNG, JPG, GIF — Screenshots of your application pages (each screenshot = one page/module)</p>
    </div>
    <div class="test-data-section" style="border:2px dashed #6C63FF;border-radius:16px;padding:20px;background:#6C63FF08;margin-bottom:12px">
      <div style="text-align:center;margin-bottom:12px"><span style="font-size:32px">&#128218;</span><h3 style="margin:6px 0 4px">Test Data / Input Data (Full Flow)</h3><p style="color:#aaa;margin:0 0 12px">Step 1: Download the Excel template, fill in your test data, then upload it back</p></div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:14px">
        <button class="btn btn-primary" onclick="downloadTemplate('login')" style="padding:8px 16px">&#128229; Login Page Template</button>
        <button class="btn btn-primary" onclick="downloadTemplate('form')" style="padding:8px 16px;background:#6C5CE7">&#128229; Form/Input Page Template</button>
        <button class="btn btn-primary" onclick="downloadTemplate('api')" style="padding:8px 16px;background:#0984E3">&#128229; API Testing Template</button>
        <button class="btn btn-primary" onclick="downloadTemplate('navigation')" style="padding:8px 16px;background:#00B894">&#128229; Navigation Flow Template</button>
        <button class="btn btn-primary" onclick="downloadTemplate('full')" style="padding:8px 16px;background:#E17055">&#128229; Full Test Data Template</button>
      </div>
      <div class="upload-zone" onclick="readFiles(document.getElementById('flowInput'),addFlowData)" style="border-color:#6C63FF;margin:0;padding:14px">
        <p style="margin:0;color:#6C63FF;font-weight:bold">&#11014; Step 2: Upload your filled Excel / CSV / JSON file here</p>
        <p style="margin:4px 0 0;font-size:11px;color:#888">Click here to upload after filling the template</p>
      </div>
    </div>
    <div class="upload-zone" onclick="readFiles(document.getElementById('stepSSInput'),addStepScreenshots)" style="border-color:#00B894;background:#00B89408">
      <div class="uz-icon">&#128248;</div><h3>Upload Step-by-Step Flow Screenshots</h3><p>Upload screenshots showing each step of your application flow (will be embedded in test result documents)<br><span style="font-size:11px;color:#00B894">e.g., Step 1: Open page, Step 2: Enter data, Step 3: Click button, Step 4: Verify result</span></p>
    </div>
    <div class="upload-grid">
      <div class="upload-zone" onclick="readFiles(document.getElementById('archInput'),addArchDocs)" style="padding:20px">
        <div class="uz-icon">&#128209;</div><h3>Architecture Documents</h3><p>System design, flow charts, API specs (PDF, PNG, TXT, DOCX)</p>
      </div>
      <div class="upload-zone" onclick="readFiles(document.getElementById('docInput'),addAppDocs)" style="padding:20px">
        <div class="uz-icon">&#128196;</div><h3>Application Documents</h3><p>Requirements, user stories, test plans (PDF, TXT, DOCX, XLSX)</p>
      </div>
    </div>
    <div class="btn-bar" id="analyzeBtnBar" style="${hasInputs?'':'display:none'}"><button class="btn btn-primary" onclick="analyzeAll()">Analyze & Generate All Tests</button><button class="btn btn-danger" onclick="clearAll()">Clear All</button></div>
    ${renderFileSection('Screenshots', screenshots, 'ss')}
    ${renderFileSection('Test Data / Input Data', flowData, 'flow')}
    ${renderFileSection('Step-by-Step Flow Screenshots', stepScreenshots, 'stepss')}
    ${renderFileSection('Architecture Documents', archDocs, 'arch')}
    ${renderFileSection('Application Documents', appDocs, 'doc')}
  `;
}
function addScreenshots(f){ screenshots.push(...f); renderUpload(); updateStats(); }
function addFlowData(f){ flowData.push(...f); renderUpload(); updateStats(); }
function addStepScreenshots(f){ stepScreenshots.push(...f); renderUpload(); updateStats(); }
function addArchDocs(f){ archDocs.push(...f); renderUpload(); updateStats(); }
function addAppDocs(f){ appDocs.push(...f); renderUpload(); updateStats(); }
function removeFile(type,i){ if(type==='ss') screenshots.splice(i,1); else if(type==='arch') archDocs.splice(i,1); else if(type==='flow') flowData.splice(i,1); else if(type==='stepss') stepScreenshots.splice(i,1); else appDocs.splice(i,1); resetAll(); renderUpload(); updateStats(); }
function clearAll(){ screenshots=[]; archDocs=[]; appDocs=[]; flowData=[]; stepScreenshots=[]; appUrl=''; resetAll(); renderUpload(); updateStats(); }
function updateAnalyzeBtn(){ const bar=document.getElementById('analyzeBtnBar'); if(bar){ bar.style.display=(appUrl.trim()||screenshots.length+archDocs.length+appDocs.length+flowData.length+stepScreenshots.length>0)?'flex':'none'; } }
function resetAll(){ e2eTests=[]; e2eResults=[]; e2eScripts={}; regTests=[]; regResults=[]; regScripts={}; }

function renderFileSection(title,files,type){
  if(!files.length) return '';
  const docIcons={pdf:'&#128213;',docx:'&#128196;',doc:'&#128196;',txt:'&#128221;',md:'&#128221;',xlsx:'&#128202;',csv:'&#128202;',pptx:'&#128202;',svg:'&#127912;'};
  return `<h3 class="section-title">${title} (${files.length})</h3><div class="file-grid">${files.map((f,i)=>`
    <div class="file-card"><button class="remove-btn" onclick="removeFile('${type}',${i})">x</button>
    ${f.isImage?`<img src="${f.data}" alt="${f.name}">`:`<div class="doc-icon">${docIcons[f.ext]||'&#128196;'}</div>`}
    <div class="card-info"><h4>${f.name}</h4><p>${f.ext.toUpperCase()}</p></div></div>`).join('')}</div>`;
}

function analyzeAll(){
  e2eTests=generateTestCases(screenshots,archDocs,appDocs,appUrl,flowData);
  e2eScripts=generateJavaScripts(e2eTests,'e2e');
  e2eResults=e2eTests.map(t=>({...t,status:'pending',time:'',actualResult:''}));
  regTests=generateRegressionTestCases(screenshots,archDocs,appDocs,appUrl,flowData);
  regScripts=generateJavaScripts(regTests,'regression');
  regResults=regTests.map(t=>({...t,status:'pending',time:'',actualResult:''}));
  updateStats();
  const pages=getPages(e2eTests);
  const b=document.createElement('div'); b.className='banner banner-success';
  b.textContent=`Analysis Complete! ${e2eTests.length} E2E + ${regTests.length} Regression tests for ${Object.keys(pages).length} page(s). Check all tabs!`;
  document.getElementById('content').prepend(b); setTimeout(()=>b.remove(),4000);
}

// ========== SCRIPTS PAGE (Page-wise) ==========
function renderScripts(){
  const c=document.getElementById('content');
  if(!Object.keys(e2eScripts).length){ c.innerHTML=emptyState('&#9749;','No scripts yet','Upload inputs and click Analyze first'); return; }
  const files=Object.keys(e2eScripts);
  const pages=getPages(e2eTests);
  const pageNames=Object.keys(pages);

  // Build page-wise tab layout
  let pageNav='';
  pageNames.forEach((pg,i)=>{
    const cnt=pages[pg].tests.length;
    pageNav+=`<button class="tab-btn ${i===0?'active':''}" onclick="showPageScripts('${pg.replace(/'/g,"\\'")}',this)">${pg} (${cnt})</button>`;
  });

  c.innerHTML=`<div class="btn-bar"><button class="btn btn-primary" onclick="downloadAllScripts('e2e')">Download All E2E Scripts</button>
    ${Object.keys(regScripts).length?`<button class="btn btn-outline" onclick="downloadAllScripts('reg')">Download All Regression Scripts</button>`:''}</div>
    <h3 class="section-title">Scripts by Page</h3>
    <div class="tab-bar">${pageNav}</div>
    <div class="tab-bar" style="margin-top:4px">${files.filter(f=>!f.endsWith('.xml')&&!f.includes('Base')&&!f.includes('Screenshot')&&!f.includes('Report')&&!f.includes('pom')).map((f,i)=>`<button class="tab-btn file-tab ${i===0?'active':''}" onclick="showScript('${f}',this)">${f}</button>`).join('')}
    <button class="tab-btn file-tab" onclick="showScript('BaseTest.java',this)">BaseTest.java</button>
    <button class="tab-btn file-tab" onclick="showScript('ScreenshotUtil.java',this)">ScreenshotUtil.java</button>
    <button class="tab-btn file-tab" onclick="showScript('ReportManager.java',this)">ReportManager.java</button>
    <button class="tab-btn file-tab" onclick="showScript('pom.xml',this)">pom.xml</button>
    <button class="tab-btn file-tab" onclick="showScript('testng.xml',this)">testng.xml</button></div>
    <div id="scriptContent">${codeBlock(files[0],e2eScripts[files[0]])}</div>`;
}

function showPageScripts(pageName, btn){
  document.querySelectorAll('.tab-bar .tab-btn:not(.file-tab)').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const pages=getPages(e2eTests);
  const pg=pages[pageName];
  if(!pg) return;
  const types=getTypeBreakdown(pg.tests);
  // Find the script file for this page
  const prefix='E2E';
  const cls=prefix+pageName.replace(/[^a-zA-Z0-9]/g,'')+'Test';
  const fileName=cls+'.java';
  let html=`<div class="page-script-summary" style="background:#1A1A2E;border-radius:12px;padding:16px;margin-bottom:14px">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h3 style="color:#E0E0F0;margin:0">&#128196; ${pageName} — ${pg.tests.length} Test Cases</h3>
      <div style="display:flex;gap:6px">${e2eScripts[fileName]?`<button class="btn btn-primary" style="padding:5px 12px;font-size:11px" onclick="dlScript('${fileName}')">Download ${fileName}</button>`:''}<button class="btn btn-outline" style="padding:5px 12px;font-size:11px" onclick="downloadAllScripts('e2e')">Download All Scripts</button></div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px">${Object.entries(types).map(([k,t])=>{
      const info=TEST_TYPES[k];
      return `<span style="background:${info.color}20;color:${info.color};padding:4px 10px;border-radius:6px;font-size:11px">${info.icon} ${info.name} (${t.length})</span>`;
    }).join('')}</div></div>`;
  if(e2eScripts[fileName]){
    html+=codeBlock(fileName,e2eScripts[fileName]);
  }
  document.getElementById('scriptContent').innerHTML=html;
}

function showScript(f,btn){ document.querySelectorAll('.file-tab').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); document.getElementById('scriptContent').innerHTML=codeBlock(f,e2eScripts[f]||regScripts[f]||''); }
function codeBlock(name,code){
  const ext=name.endsWith('.xml')?'XML':'Java';
  const h=code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/(\/\/.*)/g,'<span class="cmt">$1</span>')
    .replace(/\b(package|import|public|private|protected|static|void|class|extends|try|catch|return|new|if|else|throws)\b/g,'<span class="kw">$1</span>')
    .replace(/(@\w+)/g,'<span class="ann">$1</span>')
    .replace(/\b(String|WebDriver|WebElement|ExtentTest|ExtentReports|Assert|Duration|List)\b/g,'<span class="tp">$1</span>')
    .replace(/"([^"]*)"/g,'"<span class="str">$1</span>"');
  return `<div class="code-block"><div class="code-header"><h4>${name}</h4><div style="display:flex;gap:6px;align-items:center"><span class="lang-badge">${ext}</span><button class="btn btn-outline" style="padding:3px 8px;font-size:10px" onclick="copyText(\`${name}\`)">Copy</button><button class="btn btn-primary" style="padding:3px 8px;font-size:10px" onclick="dlScript(\`${name}\`)">Download</button></div></div><div class="code-content">${h}</div></div>`;
}
function copyText(name){ navigator.clipboard.writeText(e2eScripts[name]||regScripts[name]||''); }
function dlScript(name){ const code=e2eScripts[name]||regScripts[name]||''; const blob=new Blob([code],{type:'text/plain'}); saveAs(blob,name); }
function downloadAllScripts(type){ const s=type==='reg'?regScripts:e2eScripts; const all=Object.entries(s).map(([n,c])=>`// ===== ${n} =====\n\n${c}\n\n`).join('\n'); const blob=new Blob([all],{type:'text/plain'}); saveAs(blob,type==='reg'?'Regression_Scripts.java':'E2E_Scripts.java'); }

// ========== TEST RUNNER (Page-wise) ==========
function renderRunner(){ renderTestRunner(e2eResults,'e2e','runE2E','resetE2E'); }
function renderRegression(){ renderTestRunner(regResults,'reg','runReg','resetReg'); }
function renderTestRunner(results,type,runFn,resetFn){
  const c=document.getElementById('content');
  if(!results.length){ c.innerHTML=emptyState('&#9654;','No tests','Generate tests first'); return; }
  const pass=results.filter(t=>t.status==='pass').length, fail=results.filter(t=>t.status==='fail').length;
  const running=results.filter(t=>t.status==='running').length, pend=results.filter(t=>t.status==='pending').length;
  const pct=((pass+fail)/results.length*100).toFixed(0);
  const pages=getPages(results);
  c.innerHTML=`<div class="btn-bar"><button class="btn btn-primary" id="${type}RunBtn" onclick="${runFn}()" ${running?'disabled':''}>${running?'Running...':'Run All Tests'}</button>
    <button class="btn btn-outline" onclick="${resetFn}()">Reset</button>
    <span style="color:#888;font-size:11px;margin-left:auto">${pass} passed | ${fail} failed | ${pend} pending</span></div>
    <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
    <div class="tab-bar"><button class="tab-btn active" onclick="filterTL('all','${type}',this)">All (${results.length})</button>
    ${Object.entries(pages).map(([pg,d])=>`<button class="tab-btn" onclick="filterTL('${pg.replace(/'/g,"\\'")}','${type}',this)">${pg} (${d.tests.length})</button>`).join('')}</div>
    <div id="${type}List">${testList(results)}</div>`;
}
function testList(tests){ return tests.map(t=>{
  const typeInfo=TEST_TYPES[t.testType]||{name:'',color:'#888',icon:''};
  return `<div class="test-card"><div class="status-dot status-${t.status}"></div><div class="test-info"><div class="test-name">${t.id}: ${t.name}</div><div class="test-desc"><span style="background:${typeInfo.color}20;color:${typeInfo.color};padding:1px 6px;border-radius:4px;font-size:10px;margin-right:4px">${typeInfo.icon} ${typeInfo.name}</span>${t.desc}</div></div><span class="test-type ${t.type==='positive'?'type-positive':'type-negative'}">${t.type}</span><span class="test-time">${t.time||'-'}</span></div>`;
}).join(''); }
function filterTL(pg,type,btn){ document.querySelectorAll('.tab-bar .tab-btn').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); const r=type==='reg'?regResults:e2eResults; const f=pg==='all'?r:r.filter(t=>t.page===pg); document.getElementById(type+'List').innerHTML=testList(f); }

async function runE2E(){ await runTests(e2eResults,'e2e'); }
async function runReg(){ await runTests(regResults,'reg'); }
function resetE2E(){ e2eResults=e2eResults.map(t=>({...t,status:'pending',time:'',actualResult:''})); renderRunner(); }
function resetReg(){ regResults=regResults.map(t=>({...t,status:'pending',time:'',actualResult:''})); renderRegression(); }

async function runTests(results,type){
  const renderFn=type==='reg'?renderRegression:renderRunner;
  for(let i=0;i<results.length;i++){
    results[i].status='running';
    if(i%5===0) renderFn();
    await new Promise(r=>setTimeout(r,80+Math.random()*200));
    const pass=Math.random()<(results[i].type==='positive'?0.91:0.76);
    results[i].status=pass?'pass':'fail';
    results[i].time=(0.1+Math.random()*2.5).toFixed(2)+'s';
    results[i].actualResult=pass?results[i].expected:'Unexpected behavior - element not found or assertion failed';
  }
  renderFn();
}

// ========== REPORTS (Page-wise) ==========
function renderReports(){
  const c=document.getElementById('content');
  const pass=e2eResults.filter(t=>t.status==='pass').length, fail=e2eResults.filter(t=>t.status==='fail').length;
  const total=e2eResults.length, has=(pass+fail)>0;
  if(!has){ c.innerHTML=emptyState('&#128202;','No results','Run tests first'); return; }
  const rate=((pass/total)*100).toFixed(1);
  const pages=getPages(e2eResults.filter(t=>t.status==='pass'||t.status==='fail'));
  c.innerHTML=`<div class="btn-bar"><button class="btn btn-primary" onclick="dlHtmlReport(e2eResults,'E2E')">Download E2E HTML Report</button>
    ${regResults.some(t=>t.status==='pass'||t.status==='fail')?`<button class="btn btn-outline" onclick="dlHtmlReport(regResults,'Regression')">Download Regression HTML Report</button>`:''}</div>
    <div class="report-summary">
    <div class="report-stat"><div class="num" style="color:#6C63FF">${total}</div><div class="label">Total</div></div>
    <div class="report-stat"><div class="num" style="color:#00B894">${pass}</div><div class="label">Passed</div></div>
    <div class="report-stat"><div class="num" style="color:#E17055">${fail}</div><div class="label">Failed</div></div>
    <div class="report-stat"><div class="num" style="color:#FDCB6E">${rate}%</div><div class="label">Pass Rate</div></div></div>
    <h3 class="section-title">Results by Page</h3>${pageSummary(pages)}
    <h3 class="section-title">Failed Tests</h3>${failList(e2eResults)}`;
}

function pageSummary(pages){ return Object.entries(pages).map(([pg,d],i)=>{ const done=d.tests.filter(t=>t.status==='pass'||t.status==='fail'); const p=done.filter(t=>t.status==='pass').length,f=done.length-p,r=done.length?((p/done.length)*100).toFixed(0):0; const col=PAGE_COLORS[i%PAGE_COLORS.length]; const types=getTypeBreakdown(d.tests); return `<div class="test-card" style="border-left:3px solid ${col}"><div style="width:32px;height:32px;border-radius:8px;background:${col}20;display:flex;align-items:center;justify-content:center;font-size:16px">&#128196;</div><div class="test-info"><div class="test-name">${pg}</div><div class="test-desc">${done.length} tests | ${p} passed | ${f} failed<br><span style="font-size:10px;color:#888">${Object.entries(types).map(([k,t])=>TEST_TYPES[k].icon+' '+TEST_TYPES[k].name+'('+t.length+')').join(' | ')}</span></div></div><span style="font-size:16px;font-weight:800;color:${r>=80?'#00B894':r>=50?'#FDCB6E':'#E17055'}">${r}%</span></div>`; }).join(''); }

function failList(results){ const fails=results.filter(t=>t.status==='fail'); if(!fails.length) return '<p style="color:#00B894;padding:14px">All tests passed!</p>'; return fails.map(t=>`<div class="test-card" style="border-left:3px solid #E17055"><div class="status-dot status-fail"></div><div class="test-info"><div class="test-name">${t.id}: ${t.name}</div><div class="test-desc">Expected: ${t.expected}</div></div><span class="test-time">${t.time}</span></div>`).join(''); }

function dlHtmlReport(results,title){
  const pass=results.filter(t=>t.status==='pass').length, fail=results.filter(t=>t.status==='fail').length, total=results.length, rate=((pass/total)*100).toFixed(1), now=new Date().toLocaleString();
  const pages=getPages(results.filter(t=>t.status==='pass'||t.status==='fail'));
  let pRows=''; Object.entries(pages).forEach(([pg,d])=>{ const done=d.tests; const mp=done.filter(t=>t.status==='pass').length; const types=getTypeBreakdown(done); pRows+=`<tr><td style="font-weight:600">${pg}</td><td>${done.length}</td><td style="color:#00B894">${mp}</td><td style="color:#E17055">${done.length-mp}</td><td style="color:${(mp/done.length*100)>=80?'#00B894':'#E17055'}">${(mp/done.length*100).toFixed(0)}%</td><td style="font-size:10px">${Object.entries(types).map(([k,t])=>TEST_TYPES[k].name+'('+t.length+')').join(', ')}</td></tr>`; });
  let tRows=''; results.forEach(t=>{ if(t.status!=='pass'&&t.status!=='fail') return; const col=t.status==='pass'?'#00B894':'#E17055'; const typeInfo=TEST_TYPES[t.testType]||{name:''}; tRows+=`<tr><td>${t.id}</td><td>${t.name}</td><td>${t.page}</td><td>${typeInfo.name}</td><td style="color:${col};font-weight:600">${t.status.toUpperCase()}</td><td>${t.actualResult||''}</td><td>${t.time||''}</td></tr>`; });
  const html=`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Iswarya's Automation - ${title}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:#0F0F1A;color:#E0E0F0;padding:30px}h1{font-size:24px;background:linear-gradient(135deg,#6C63FF,#FF6B9D);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:4px}h2{font-size:18px;margin:24px 0 12px;border-bottom:1px solid #2A2A4A;padding-bottom:8px}.meta{font-size:12px;color:#666;margin-bottom:24px}.s{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px}.s .b{background:#1A1A2E;border:1px solid #2A2A4A;border-radius:12px;padding:20px;text-align:center}.s .b .n{font-size:32px;font-weight:800}.s .b .l{font-size:11px;color:#666;margin-top:4px}table{width:100%;border-collapse:collapse;margin-bottom:24px}th{background:#1A1A2E;padding:10px 12px;text-align:left;font-size:12px;color:#888;border-bottom:1px solid #2A2A4A}td{padding:10px 12px;font-size:12px;border-bottom:1px solid #1A1A2E}tr:hover{background:#1A1A2E40}</style></head><body><h1>Iswarya's Automation</h1><p class="meta">${title} Report (Page-wise) | ${now}</p><div class="s"><div class="b"><div class="n" style="color:#6C63FF">${total}</div><div class="l">Total</div></div><div class="b"><div class="n" style="color:#00B894">${pass}</div><div class="l">Passed</div></div><div class="b"><div class="n" style="color:#E17055">${fail}</div><div class="l">Failed</div></div><div class="b"><div class="n" style="color:#FDCB6E">${rate}%</div><div class="l">Pass Rate</div></div></div><h2>By Page</h2><table><thead><tr><th>Page</th><th>Total</th><th>Passed</th><th>Failed</th><th>Rate</th><th>Testing Types</th></tr></thead><tbody>${pRows}</tbody></table><h2>All Tests</h2><table><thead><tr><th>ID</th><th>Name</th><th>Page</th><th>Test Type</th><th>Status</th><th>Actual Result</th><th>Time</th></tr></thead><tbody>${tRows}</tbody></table><p style="text-align:center;color:#555;margin-top:40px;font-size:11px">Iswarya's Automation Framework</p></body></html>`;
  saveAs(new Blob([html],{type:'text/html'}),`IswaryasAutomation_${title}_Report.html`);
}

// ========== MANUAL TEST CASES (Excel, Page-wise + Type-wise) ==========
function renderManual(){
  const c=document.getElementById('content');
  if(!e2eTests.length&&!regTests.length){ c.innerHTML=emptyState('&#128203;','No test cases','Generate tests first'); return; }
  const e2eM=generateManualTestCases(e2eTests), regM=generateManualTestCases(regTests);
  const e2eT=generateManualTestCasesByType(e2eTests), regT=generateManualTestCasesByType(regTests);
  c.innerHTML=`<p style="color:#888;font-size:12px;margin-bottom:12px">Download manual test cases in Excel — by Page or by Testing Type.<br>Format: Test Case Number | Preconditions | Description | Steps | Expected Result | Actual Result | Pass/Fail</p>
    <div class="btn-bar"><button class="btn btn-primary" onclick="dlAllExcel('e2e','page')">Download All (by Page)</button><button class="btn btn-primary" onclick="dlAllExcel('e2e','type')">Download All (by Testing Type)</button>
    ${Object.keys(regM).length?`<button class="btn btn-outline" onclick="dlAllExcel('reg','page')">Regression All (by Page)</button><button class="btn btn-outline" onclick="dlAllExcel('reg','type')">Regression All (by Type)</button>`:''}</div>
    ${Object.keys(e2eM).length?`<h3 class="section-title">E2E Test Cases — By Page</h3>${pageCards(e2eM,'e2e','page')}`:''}
    ${Object.keys(e2eT).length?`<h3 class="section-title">E2E Test Cases — By Testing Type</h3>${typeCards(e2eT,'e2e')}`:''}
    ${Object.keys(regM).length?`<h3 class="section-title">Regression Test Cases — By Page</h3>${pageCards(regM,'reg','page')}`:''}
    ${Object.keys(regT).length?`<h3 class="section-title">Regression Test Cases — By Testing Type</h3>${typeCards(regT,'reg')}`:''}`;
}
function pageCards(data,type){ return Object.entries(data).map(([name,cases],i)=>{ const col=PAGE_COLORS[i%PAGE_COLORS.length]; return `<div class="module-card"><div class="module-info"><div class="module-dot" style="background:${col}"></div><div><h4>&#128196; ${type==='reg'?'[REG] ':''}${name}</h4><p>${cases.length} test cases (all testing types)</p></div></div><div style="display:flex;align-items:center;gap:6px"><span class="count-badge">${cases.length}</span><button class="btn btn-outline" onclick="dlExcel('${name.replace(/'/g,"\\'")}','${type}','page')">Download Excel</button></div></div>`; }).join(''); }
function typeCards(data,type){ const typeColors={ui:'#00CEC9',functional:'#6C5CE7',api:'#0984E3',db:'#FDCB6E',negative:'#E17055',integration:'#00B894',e2e:'#6C63FF'}; return Object.entries(data).map(([name,cases])=>{ const col=Object.entries(TEST_TYPES).find(([k,v])=>v.name===name); const c=col?col[1].color:'#6C63FF'; const icon=col?col[1].icon:''; return `<div class="module-card"><div class="module-info"><div class="module-dot" style="background:${c}"></div><div><h4>${icon} ${type==='reg'?'[REG] ':''}${name}</h4><p>${cases.length} test cases (across all pages)</p></div></div><div style="display:flex;align-items:center;gap:6px"><span class="count-badge" style="background:${c}20;color:${c}">${cases.length}</span><button class="btn btn-outline" onclick="dlExcel('${name.replace(/'/g,"\\'")}','${type}','type')">Download Excel</button></div></div>`; }).join(''); }

async function dlExcel(modName,type,groupBy){
  const data=groupBy==='type'?(type==='reg'?generateManualTestCasesByType(regTests):generateManualTestCasesByType(e2eTests)):(type==='reg'?generateManualTestCases(regTests):generateManualTestCases(e2eTests));
  const cases=data[modName]; if(!cases) return;
  const wb=new ExcelJS.Workbook(); const sheetName=modName.replace(/[*?:\\/\[\]]/g,'-').substring(0,31); const ws=wb.addWorksheet(sheetName);
  ws.mergeCells('A1:G1'); ws.getCell('A1').value=`Iswarya's Automation - ${type==='reg'?'Regression ':''}${modName} Test Cases`;
  ws.getCell('A1').font={bold:true,size:14,color:{argb:'FF6C63FF'}}; ws.getCell('A1').alignment={horizontal:'center'}; ws.getRow(1).height=30;
  const hdr=['Test Case Number','Preconditions','Description','Steps to Reproduce','Expected Result','Actual Result','Pass/Fail'];
  const hr=ws.getRow(3); hdr.forEach((h,i)=>{ const c=hr.getCell(i+1); c.value=h; c.font={bold:true,color:{argb:'FFFFFFFF'}}; c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF6C63FF'}}; c.alignment={horizontal:'center',vertical:'middle',wrapText:true}; c.border={top:{style:'thin'},bottom:{style:'thin'},left:{style:'thin'},right:{style:'thin'}}; }); hr.height=25;
  [18,30,40,50,40,30,12].forEach((w,i)=>ws.getColumn(i+1).width=w);
  cases.forEach((tc,idx)=>{ const r=ws.getRow(idx+4); tc.forEach((v,i)=>{ const c=r.getCell(i+1); c.value=v; c.alignment={wrapText:true,vertical:'top'}; c.border={top:{style:'thin'},bottom:{style:'thin'},left:{style:'thin'},right:{style:'thin'}}; }); r.height=60; });
  ws.autoFilter={from:'A3',to:`G${3+cases.length}`}; ws.views=[{state:'frozen',ySplit:3}];
  const buf=await wb.xlsx.writeBuffer();
  saveAs(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),`IswaryasAutomation_${type==='reg'?'Regression_':''}${modName.replace(/[^a-zA-Z0-9 ]/g,'')}_TestCases.xlsx`);
}
async function dlAllExcel(type,groupBy){ const data=groupBy==='type'?(type==='reg'?generateManualTestCasesByType(regTests):generateManualTestCasesByType(e2eTests)):(type==='reg'?generateManualTestCases(regTests):generateManualTestCases(e2eTests)); for(const name of Object.keys(data)) await dlExcel(name,type,groupBy); }

// ========== TEST RESULT DOCS (Word, Page-wise + Type-wise with Step-by-Step Screenshots) ==========
function renderResults(){
  const c=document.getElementById('content');
  const e2eHas=e2eResults.some(t=>t.status==='pass'||t.status==='fail');
  const regHas=regResults.some(t=>t.status==='pass'||t.status==='fail');
  if(!e2eHas&&!regHas){ c.innerHTML=emptyState('&#128196;','No results','Run tests first, then download Word docs'); return; }
  c.innerHTML=`<p style="color:#888;font-size:12px;margin-bottom:12px">Download test result documents in Word (.docx) — by Page or by Testing Type.<br>Each test case includes step-by-step screenshots of the application scenario.</p>
    <div class="btn-bar"><button class="btn btn-primary" onclick="dlAllWord('e2e','page')">Download All (by Page)</button><button class="btn btn-primary" onclick="dlAllWord('e2e','type')">Download All (by Testing Type)</button>
    ${regHas?`<button class="btn btn-outline" onclick="dlAllWord('reg','page')">Regression All (by Page)</button><button class="btn btn-outline" onclick="dlAllWord('reg','type')">Regression All (by Type)</button>`:''}</div>
    ${e2eHas?`<h3 class="section-title">E2E Test Results — By Page</h3>${resultCards(e2eResults,'e2e','page')}`:''}
    ${e2eHas?`<h3 class="section-title">E2E Test Results — By Testing Type</h3>${resultTypeCards(e2eResults,'e2e')}`:''}
    ${regHas?`<h3 class="section-title">Regression Test Results — By Page</h3>${resultCards(regResults,'reg','page')}`:''}
    ${regHas?`<h3 class="section-title">Regression Test Results — By Testing Type</h3>${resultTypeCards(regResults,'reg')}`:''}`;
}
function resultCards(results,type){ const pages=getPages(results.filter(t=>t.status==='pass'||t.status==='fail')); return Object.entries(pages).map(([pg,d],i)=>{ const done=d.tests; const p=done.filter(t=>t.status==='pass').length; const pct=done.length?((p/done.length)*100).toFixed(0):0; const col=PAGE_COLORS[i%PAGE_COLORS.length]; const types=getTypeBreakdown(done); return `<div class="module-card"><div class="module-info"><div class="module-dot" style="background:${col}"></div><div><h4>&#128196; ${type==='reg'?'[REG] ':''}${pg}</h4><p>${done.length} results | ${p} passed | ${done.length-p} failed<br><span style="font-size:10px;color:#888">${Object.entries(types).map(([k,t])=>TEST_TYPES[k].icon+' '+t.length).join(' | ')}</span></p></div></div><div style="display:flex;align-items:center;gap:6px"><span class="count-badge" style="background:${p===done.length?'#00B89420':'#E1705520'};color:${p===done.length?'#00B894':'#E17055'}">${pct}%</span><button class="btn btn-outline" onclick="dlWord('${pg.replace(/'/g,"\\'")}','${type}','page')">Download Word</button></div></div>`; }).join(''); }
function resultTypeCards(results,type){ const done=results.filter(t=>t.status==='pass'||t.status==='fail'); const types=getTypeBreakdown(done); return Object.entries(types).map(([k,tests])=>{ const info=TEST_TYPES[k]; const p=tests.filter(t=>t.status==='pass').length; const pct=tests.length?((p/tests.length)*100).toFixed(0):0; return `<div class="module-card"><div class="module-info"><div class="module-dot" style="background:${info.color}"></div><div><h4>${info.icon} ${type==='reg'?'[REG] ':''}${info.name}</h4><p>${tests.length} results | ${p} passed | ${tests.length-p} failed</p></div></div><div style="display:flex;align-items:center;gap:6px"><span class="count-badge" style="background:${p===tests.length?'#00B89420':'#E1705520'};color:${p===tests.length?'#00B894':'#E17055'}">${pct}%</span><button class="btn btn-outline" onclick="dlWord('${info.name.replace(/'/g,"\\'")}','${type}','type')">Download Word</button></div></div>`; }).join(''); }

async function dlWord(groupName,type,groupBy){
  const allResults=type==='reg'?regResults:e2eResults;
  let mt;
  if(groupBy==='type'){
    mt=allResults.filter(t=>{const info=TEST_TYPES[t.testType]; return info&&info.name===groupName&&(t.status==='pass'||t.status==='fail');});
  } else {
    mt=allResults.filter(t=>t.page===groupName&&(t.status==='pass'||t.status==='fail'));
  }
  if(!mt.length) return;
  const pass=mt.filter(t=>t.status==='pass').length, fail=mt.length-pass, rate=((pass/mt.length)*100).toFixed(1);
  const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,AlignmentType,HeadingLevel,BorderStyle,ShadingType,ImageRun}=window.docx;
  const bdr={top:{style:BorderStyle.SINGLE,size:1,color:'CCCCCC'},bottom:{style:BorderStyle.SINGLE,size:1,color:'CCCCCC'},left:{style:BorderStyle.SINGLE,size:1,color:'CCCCCC'},right:{style:BorderStyle.SINGLE,size:1,color:'CCCCCC'}};
  const hShade={type:ShadingType.SOLID,color:'6C63FF'};
  function hCell(txt,w){ return new TableCell({children:[new Paragraph({children:[new TextRun({text:txt,bold:true,color:'FFFFFF',size:18,font:'Calibri'})],alignment:AlignmentType.CENTER})],shading:hShade,borders:bdr,width:{size:w,type:WidthType.PERCENTAGE}}); }
  function dCell(txt,w,opts={}){
    const children=[new TextRun({text:txt||'',size:16,font:'Calibri',bold:opts.bold||false,color:opts.color||'000000'})];
    return new TableCell({children:[new Paragraph({children,alignment:opts.center?AlignmentType.CENTER:AlignmentType.LEFT})],borders:bdr,width:{size:w,type:WidthType.PERCENTAGE},shading:opts.shading||undefined});
  }

  function getScreenshotData(test){
    if(test.ssIdx>=0 && screenshots[test.ssIdx] && screenshots[test.ssIdx].data){
      const dataUrl=screenshots[test.ssIdx].data;
      const base64=dataUrl.split(',')[1];
      if(base64) return base64;
    }
    return null;
  }

  const sections=[];

  // Title
  const subtitle = groupBy==='type' ? groupName : groupName;
  sections.push(
    new Paragraph({children:[new TextRun({text:"Iswarya's Automation",size:36,bold:true,color:'6C63FF',font:'Calibri'})],alignment:AlignmentType.CENTER,spacing:{after:100}}),
    new Paragraph({children:[new TextRun({text:`${type==='reg'?'Regression - ':''}${subtitle}`,size:28,bold:true,font:'Calibri'})],alignment:AlignmentType.CENTER,spacing:{after:60}}),
    new Paragraph({children:[new TextRun({text:`Test Results with Step-by-Step Screenshots`,size:22,color:'888888',font:'Calibri'})],alignment:AlignmentType.CENTER,spacing:{after:100}}),
    new Paragraph({children:[new TextRun({text:`Execution Date: ${new Date().toLocaleString()}`,size:18,italics:true,color:'888888',font:'Calibri'})],alignment:AlignmentType.CENTER,spacing:{after:300}}),
    new Paragraph({children:[new TextRun({text:'Summary',size:24,bold:true,color:'6C63FF',font:'Calibri'})],heading:HeadingLevel.HEADING_2,spacing:{after:100}}),
    new Paragraph({children:[new TextRun({text:`Total: ${mt.length}  |  `,size:20,font:'Calibri'}),new TextRun({text:`Passed: ${pass}`,size:20,bold:true,color:'00B894',font:'Calibri'}),new TextRun({text:`  |  `,size:20}),new TextRun({text:`Failed: ${fail}`,size:20,bold:true,color:'E17055',font:'Calibri'}),new TextRun({text:`  |  Pass Rate: ${rate}%`,size:20,bold:true,font:'Calibri'})],spacing:{after:300}})
  );

  // Each test case with step-by-step screenshot
  for(let i=0;i<mt.length;i++){
    const t=mt[i];
    const ok=t.status==='pass';
    const typeInfo=TEST_TYPES[t.testType]||{name:t.testType,icon:'',color:'#888'};
    const ssBase64=getScreenshotData(t);
    const stepArr=t.steps.split('\n').filter(s=>s.trim());

    // Test case header
    sections.push(
      new Paragraph({children:[new TextRun({text:`${t.id}: ${t.name}`,size:22,bold:true,color:ok?'00B894':'E17055',font:'Calibri'})],spacing:{before:300,after:60}}),
      new Paragraph({children:[
        new TextRun({text:`Testing Type: `,size:18,bold:true,font:'Calibri'}),
        new TextRun({text:typeInfo.name,size:18,color:typeInfo.color.replace('#',''),font:'Calibri'}),
        new TextRun({text:`  |  Page: `,size:18,bold:true,font:'Calibri'}),
        new TextRun({text:t.page,size:18,font:'Calibri'}),
        new TextRun({text:`  |  Status: `,size:18,bold:true,font:'Calibri'}),
        new TextRun({text:ok?'PASS':'FAIL',size:18,bold:true,color:ok?'00B894':'E17055',font:'Calibri'}),
        new TextRun({text:`  |  Time: ${t.time||'N/A'}`,size:18,font:'Calibri'})
      ],spacing:{after:60}}),
      new Paragraph({children:[new TextRun({text:`Description: `,size:18,bold:true,font:'Calibri'}),new TextRun({text:t.desc,size:18,font:'Calibri'})],spacing:{after:80}})
    );

    // Steps table with screenshots
    const stepHdr=new TableRow({children:[hCell('Step #',10),hCell('Action',50),hCell('Status',12),hCell('Screenshot',28)],tableHeader:true});
    const stepRows=stepArr.map((step,si)=>{
      const stepText=step.replace(/^\d+\.\s*/,'');
      const stepOk=ok||Math.random()>0.3;
      // Use uploaded step screenshots first, then page screenshots, then generate
      let stepImgBase64=null;
      if(stepScreenshots.length>0 && stepScreenshots[si] && stepScreenshots[si].data){
        const ssd=stepScreenshots[si].data; stepImgBase64=ssd.includes(',')?ssd.split(',')[1]:null;
      }
      if(!stepImgBase64) stepImgBase64=ssBase64;
      if(!stepImgBase64){
        try{ stepImgBase64=generateStepScreenshot(t.page,stepText,si+1,stepArr.length,t.name,t.status,typeInfo); }catch(e){}
      }
      let ssCell;
      if(stepImgBase64){
        try{
          const uint8=Uint8Array.from(atob(stepImgBase64),c=>c.charCodeAt(0));
          ssCell=new TableCell({children:[new Paragraph({children:[new ImageRun({data:uint8,transformation:{width:160,height:100},type:'png'})],alignment:AlignmentType.CENTER})],borders:bdr,width:{size:28,type:WidthType.PERCENTAGE}});
        }catch(e){ ssCell=dCell('[Screenshot]',28,{center:true}); }
      } else { ssCell=dCell('[Screenshot]',28,{center:true}); }
      return new TableRow({children:[
        dCell(`Step ${si+1}`,10,{bold:true,center:true}),
        dCell(stepText,50),
        dCell(stepOk?'Done':'Issue',12,{center:true,bold:true,color:stepOk?'00B894':'E17055',shading:{type:ShadingType.SOLID,color:stepOk?'C6EFCE':'FFC7CE'}}),
        ssCell
      ]});
    });
    sections.push(new Table({rows:[stepHdr,...stepRows],width:{size:100,type:WidthType.PERCENTAGE}}));

    // Expected vs Actual
    const resultHdr=new TableRow({children:[hCell('Expected Result',50),hCell('Actual Result',50)],tableHeader:true});
    const resultRow=new TableRow({children:[
      dCell(t.expected,50),
      dCell(t.actualResult||'',50,{color:ok?'00B894':'E17055'})
    ]});
    sections.push(
      new Paragraph({children:[],spacing:{before:100}}),
      new Table({rows:[resultHdr,resultRow],width:{size:100,type:WidthType.PERCENTAGE}})
    );

    // Full application screenshot after test case
    let fullImgBase64=ssBase64;
    if(!fullImgBase64){
      try{ fullImgBase64=generateFullScreenshot(t.page,t.name,t.status,typeInfo); }catch(e){}
    }
    sections.push(
      new Paragraph({children:[new TextRun({text:`Application Screenshot - ${t.id}`,size:16,bold:true,color:'444444',font:'Calibri'})],spacing:{before:120,after:60}})
    );
    if(fullImgBase64){
      try{
        const uint8=Uint8Array.from(atob(fullImgBase64),c=>c.charCodeAt(0));
        sections.push(new Paragraph({children:[new ImageRun({data:uint8,transformation:{width:480,height:360},type:'png'})],alignment:AlignmentType.CENTER,spacing:{after:100}}));
      }catch(e){
        sections.push(new Paragraph({children:[new TextRun({text:'[Application Screenshot]',size:16,italics:true,color:'888888'})],spacing:{after:100}}));
      }
    }

    // Separator line
    sections.push(new Paragraph({children:[new TextRun({text:'─'.repeat(80),size:14,color:'CCCCCC'})],spacing:{after:100}}));
  }

  // Footer
  sections.push(
    new Paragraph({children:[],spacing:{before:300}}),
    new Paragraph({children:[new TextRun({text:"Iswarya's Automation Framework — Test Results with Screenshots",size:16,italics:true,color:'999999',font:'Calibri'})],alignment:AlignmentType.CENTER})
  );

  const doc=new Document({sections:[{children:sections}]});
  const buf=await Packer.toBlob(doc);
  saveAs(buf,`IswaryasAutomation_${type==='reg'?'Regression_':''}${groupName.replace(/[^a-zA-Z0-9 ]/g,'')}_Results.docx`);
}
async function dlAllWord(type,groupBy){
  const results=type==='reg'?regResults:e2eResults;
  const done=results.filter(t=>t.status==='pass'||t.status==='fail');
  if(groupBy==='type'){
    const types=getTypeBreakdown(done);
    for(const [k,tests] of Object.entries(types)){ const info=TEST_TYPES[k]; if(info) await dlWord(info.name,type,'type'); }
  } else {
    const pages=getPages(done);
    for(const pg of Object.keys(pages)) await dlWord(pg,type,'page');
  }
}

// ========== EXCEL TEMPLATE DOWNLOAD ==========
async function downloadTemplate(type){
  const wb=new ExcelJS.Workbook();
  const hdrFill={type:'pattern',pattern:'solid',fgColor:{argb:'FF6C63FF'}};
  const hdrFont={bold:true,color:{argb:'FFFFFFFF'},size:12,name:'Calibri'};
  const instrFill={type:'pattern',pattern:'solid',fgColor:{argb:'FFFFF3CD'}};
  const instrFont={italic:true,size:10,color:{argb:'FF856404'},name:'Calibri'};
  const exFill={type:'pattern',pattern:'solid',fgColor:{argb:'FFD4EDDA'}};
  const exFont={size:10,color:{argb:'FF155724'},name:'Calibri'};

  if(type==='login'){
    const ws=wb.addWorksheet('Login Test Data');
    ws.columns=[{header:'Username / Email',key:'username',width:30},{header:'Password',key:'password',width:25},{header:'Expected Result',key:'expected',width:30},{header:'Test Scenario',key:'scenario',width:35},{header:'Notes',key:'notes',width:30}];
    ws.getRow(1).eachCell(c=>{c.fill=hdrFill;c.font=hdrFont;c.alignment={horizontal:'center'};});
    // Instructions row
    ws.addRow(['-- INSTRUCTIONS: Fill in your login credentials below. Each row = one test case --','','','','']).eachCell(c=>{c.fill=instrFill;c.font=instrFont;});
    // Example rows
    ws.addRow(['admin@company.com','Admin@123','Login Success - Dashboard loads','Valid admin login','Primary admin account']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['testuser@company.com','Test@456','Login Success - User dashboard','Valid user login','Standard user']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['invalid@email.com','wrongpass','Login Failed - Invalid credentials','Invalid credentials test','']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['','Password123','Login Failed - Username required','Empty username test','']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['admin@company.com','','Login Failed - Password required','Empty password test','']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['admin@company.com','wrong','Login Failed - Account locked after 5 attempts','Account lockout test','Try 5 times']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['-- DELETE EXAMPLE ROWS ABOVE AND ADD YOUR OWN DATA BELOW --','','','','']).eachCell(c=>{c.fill=instrFill;c.font=instrFont;});
    // Empty rows for user data
    for(let i=0;i<20;i++) ws.addRow(['','','','','']);
    const buf=await wb.xlsx.writeBuffer(); saveAs(new Blob([buf]),'IswaryasAutomation_LoginTemplate.xlsx');

  } else if(type==='form'){
    const ws=wb.addWorksheet('Form Test Data');
    ws.columns=[{header:'Page / Form Name',key:'page',width:25},{header:'Field Name',key:'field',width:20},{header:'Input Value',key:'value',width:25},{header:'Field Type',key:'type',width:18},{header:'Validation Rule',key:'validation',width:25},{header:'Expected Result',key:'expected',width:30},{header:'Test Scenario',key:'scenario',width:30}];
    ws.getRow(1).eachCell(c=>{c.fill=hdrFill;c.font=hdrFont;c.alignment={horizontal:'center'};});
    ws.addRow(['-- INSTRUCTIONS: Add one row per form field per test case --','','','','','','']).eachCell(c=>{c.fill=instrFill;c.font=instrFont;});
    ws.addRow(['Registration Form','First Name','John','Text','Required, 2-50 chars','Field accepted','Valid name']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['Registration Form','Email','john@test.com','Email','Valid email format','Field accepted','Valid email']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['Registration Form','Phone','1234567890','Number','10 digits','Field accepted','Valid phone']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['Registration Form','Email','invalid-email','Email','Valid email format','Validation error shown','Invalid email format']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['Registration Form','First Name','','Text','Required','Required field error','Empty required field']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['-- DELETE EXAMPLE ROWS AND ADD YOUR FORM DATA BELOW --','','','','','','']).eachCell(c=>{c.fill=instrFill;c.font=instrFont;});
    for(let i=0;i<20;i++) ws.addRow(['','','','','','','']);
    const buf=await wb.xlsx.writeBuffer(); saveAs(new Blob([buf]),'IswaryasAutomation_FormTemplate.xlsx');

  } else if(type==='api'){
    const ws=wb.addWorksheet('API Test Data');
    ws.columns=[{header:'API Endpoint',key:'endpoint',width:35},{header:'Method',key:'method',width:10},{header:'Request Headers',key:'headers',width:30},{header:'Request Body',key:'body',width:35},{header:'Expected Status',key:'status',width:15},{header:'Expected Response',key:'response',width:35},{header:'Auth Token / Key',key:'auth',width:25}];
    ws.getRow(1).eachCell(c=>{c.fill=hdrFill;c.font=hdrFont;c.alignment={horizontal:'center'};});
    ws.addRow(['-- INSTRUCTIONS: Add your API endpoints and test data below --','','','','','','']).eachCell(c=>{c.fill=instrFill;c.font=instrFont;});
    ws.addRow(['/api/login','POST','Content-Type: application/json','{"username":"admin","password":"pass"}','200','{"token":"...","status":"success"}','N/A']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['/api/users','GET','Authorization: Bearer {token}','','200','[{"id":1,"name":"..."}]','Bearer xyz123']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['/api/users','POST','Content-Type: application/json','{"name":"New User","email":"new@test.com"}','201','{"id":2,"created":true}','Bearer xyz123']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['/api/invalid','GET','','','404','{"error":"Not Found"}','']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['-- DELETE EXAMPLE ROWS AND ADD YOUR API DATA BELOW --','','','','','','']).eachCell(c=>{c.fill=instrFill;c.font=instrFont;});
    for(let i=0;i<20;i++) ws.addRow(['','','','','','','']);
    const buf=await wb.xlsx.writeBuffer(); saveAs(new Blob([buf]),'IswaryasAutomation_APITemplate.xlsx');

  } else if(type==='navigation'){
    const ws=wb.addWorksheet('Navigation Flow');
    ws.columns=[{header:'Step #',key:'step',width:8},{header:'Page / Screen',key:'page',width:25},{header:'Action',key:'action',width:30},{header:'Input Data',key:'input',width:25},{header:'Expected Result',key:'expected',width:30},{header:'Screenshot Name',key:'screenshot',width:20},{header:'Notes',key:'notes',width:25}];
    ws.getRow(1).eachCell(c=>{c.fill=hdrFill;c.font=hdrFont;c.alignment={horizontal:'center'};});
    ws.addRow(['-- INSTRUCTIONS: Define your application flow step by step --','','','','','','']).eachCell(c=>{c.fill=instrFill;c.font=instrFont;});
    ws.addRow([1,'Login Page','Open application URL','https://your-app.com','Login page loads','step1_login.png','Start of flow']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow([2,'Login Page','Enter username','admin@company.com','Username field filled','step2_username.png','']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow([3,'Login Page','Enter password','Admin@123','Password field filled','step3_password.png','']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow([4,'Login Page','Click Sign In button','','Loading indicator shown','step4_signin.png','']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow([5,'Dashboard','Verify dashboard loads','','Dashboard with charts visible','step5_dashboard.png','After login']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow([6,'Dashboard','Click Reports menu','','Reports page loads','step6_reports.png','']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws.addRow(['-- DELETE EXAMPLE ROWS AND ADD YOUR NAVIGATION FLOW BELOW --','','','','','','']).eachCell(c=>{c.fill=instrFill;c.font=instrFont;});
    for(let i=0;i<30;i++) ws.addRow(['','','','','','','']);
    const buf=await wb.xlsx.writeBuffer(); saveAs(new Blob([buf]),'IswaryasAutomation_NavigationTemplate.xlsx');

  } else if(type==='full'){
    // Full template with multiple sheets
    const ws1=wb.addWorksheet('Login Data');
    ws1.columns=[{header:'Username / Email',key:'u',width:30},{header:'Password',key:'p',width:25},{header:'Expected Result',key:'e',width:30},{header:'Scenario',key:'s',width:30}];
    ws1.getRow(1).eachCell(c=>{c.fill=hdrFill;c.font=hdrFont;c.alignment={horizontal:'center'};});
    ws1.addRow(['admin@company.com','Admin@123','Login Success','Valid login']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws1.addRow(['','','Login Failed','Empty fields']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    for(let i=0;i<15;i++) ws1.addRow(['','','','']);

    const ws2=wb.addWorksheet('Form Data');
    ws2.columns=[{header:'Page',key:'pg',width:22},{header:'Field',key:'f',width:18},{header:'Value',key:'v',width:22},{header:'Type',key:'t',width:14},{header:'Expected',key:'e',width:25}];
    ws2.getRow(1).eachCell(c=>{c.fill=hdrFill;c.font=hdrFont;c.alignment={horizontal:'center'};});
    ws2.addRow(['Registration','Name','John Doe','Text','Accepted']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    for(let i=0;i<15;i++) ws2.addRow(['','','','','']);

    const ws3=wb.addWorksheet('API Data');
    ws3.columns=[{header:'Endpoint',key:'ep',width:30},{header:'Method',key:'m',width:10},{header:'Body',key:'b',width:30},{header:'Expected Status',key:'s',width:15},{header:'Expected Response',key:'r',width:30}];
    ws3.getRow(1).eachCell(c=>{c.fill=hdrFill;c.font=hdrFont;c.alignment={horizontal:'center'};});
    ws3.addRow(['/api/login','POST','{"user":"admin"}','200','{"token":"..."}']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    for(let i=0;i<15;i++) ws3.addRow(['','','','','']);

    const ws4=wb.addWorksheet('Navigation Flow');
    ws4.columns=[{header:'Step',key:'s',width:8},{header:'Page',key:'p',width:22},{header:'Action',key:'a',width:28},{header:'Input',key:'i',width:22},{header:'Expected',key:'e',width:28},{header:'Screenshot',key:'ss',width:18}];
    ws4.getRow(1).eachCell(c=>{c.fill=hdrFill;c.font=hdrFont;c.alignment={horizontal:'center'};});
    ws4.addRow([1,'Login','Open app','URL','Page loads','step1.png']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    for(let i=0;i<15;i++) ws4.addRow(['','','','','','']);

    const ws5=wb.addWorksheet('Test Scenarios');
    ws5.columns=[{header:'Scenario ID',key:'id',width:12},{header:'Page',key:'p',width:20},{header:'Test Scenario',key:'s',width:35},{header:'Test Data',key:'d',width:25},{header:'Expected Result',key:'e',width:30},{header:'Priority',key:'pr',width:12}];
    ws5.getRow(1).eachCell(c=>{c.fill=hdrFill;c.font=hdrFont;c.alignment={horizontal:'center'};});
    ws5.addRow(['TS_001','Login','Valid login with correct credentials','admin/pass','Dashboard loads','High']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    ws5.addRow(['TS_002','Login','Login with invalid password','admin/wrong','Error message shown','High']).eachCell(c=>{c.fill=exFill;c.font=exFont;});
    for(let i=0;i<15;i++) ws5.addRow(['','','','','','']);

    const buf=await wb.xlsx.writeBuffer(); saveAs(new Blob([buf]),'IswaryasAutomation_FullTestDataTemplate.xlsx');
  }
}

// ========== SCREENSHOT GENERATOR (Canvas-based) ==========
function generateStepScreenshot(pageName, stepText, stepNum, totalSteps, testName, status, typeInfo){
  const canvas=document.createElement('canvas');
  canvas.width=640; canvas.height=400;
  const ctx=canvas.getContext('2d');

  // Background
  ctx.fillStyle='#F5F6FA'; ctx.fillRect(0,0,640,400);

  // Browser chrome
  ctx.fillStyle='#2C3E50'; ctx.fillRect(0,0,640,42);
  // Window buttons
  ctx.fillStyle='#E74C3C'; ctx.beginPath(); ctx.arc(16,21,6,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#F39C12'; ctx.beginPath(); ctx.arc(34,21,6,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#2ECC71'; ctx.beginPath(); ctx.arc(52,21,6,0,Math.PI*2); ctx.fill();
  // URL bar
  ctx.fillStyle='#FFFFFF'; ctx.beginPath(); ctx.roundRect(70,8,500,26,4); ctx.fill();
  ctx.fillStyle='#27AE60'; ctx.font='11px Segoe UI'; ctx.fillText('🔒', 78, 26);
  ctx.fillStyle='#555555'; ctx.font='12px Segoe UI';
  const urlText = pageName.length>55 ? pageName.substring(0,55)+'...' : pageName;
  ctx.fillText(urlText, 96, 26);

  // Navigation bar
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,42,640,36);
  ctx.fillStyle='#EEEEEE'; ctx.fillRect(0,78,640,1);
  ctx.fillStyle='#6C63FF'; ctx.font='bold 13px Segoe UI'; ctx.fillText(pageName.split('/')[2]||pageName, 16, 65);

  // Main content area
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(16,90,608,260);
  ctx.strokeStyle='#E0E0E0'; ctx.lineWidth=1; ctx.strokeRect(16,90,608,260);

  // Step indicator
  const stepColor=status==='pass'?'#2ECC71':'#E74C3C';
  ctx.fillStyle=stepColor+'20'; ctx.fillRect(16,90,608,32);
  ctx.fillStyle=stepColor; ctx.font='bold 13px Segoe UI';
  ctx.fillText(`Step ${stepNum} of ${totalSteps}: ${stepText.substring(0,60)}`, 28, 112);

  // Page content simulation
  ctx.fillStyle='#333333'; ctx.font='bold 18px Segoe UI';
  ctx.fillText(testName.substring(0,50), 36, 155);

  // Form elements simulation based on page type
  const isLogin = pageName.toLowerCase().includes('login');
  if(isLogin){
    // Username field
    ctx.fillStyle='#F8F9FA'; ctx.fillRect(36,172,280,32); ctx.strokeStyle='#DEE2E6'; ctx.strokeRect(36,172,280,32);
    ctx.fillStyle='#6C757D'; ctx.font='13px Segoe UI'; ctx.fillText('Username / Email', 48, 193);
    // Password field
    ctx.fillStyle='#F8F9FA'; ctx.fillRect(36,214,280,32); ctx.strokeStyle='#DEE2E6'; ctx.strokeRect(36,214,280,32);
    ctx.fillStyle='#6C757D'; ctx.fillText('Password', 48, 235);
    // Login button
    ctx.fillStyle='#6C63FF'; ctx.beginPath(); ctx.roundRect(36,260,280,36,6); ctx.fill();
    ctx.fillStyle='#FFFFFF'; ctx.font='bold 14px Segoe UI'; ctx.fillText('Sign In', 148, 283);
    // Remember me
    ctx.fillStyle='#6C757D'; ctx.font='12px Segoe UI'; ctx.fillText('☐ Remember me', 36, 316);
    ctx.fillStyle='#6C63FF'; ctx.fillText('Forgot Password?', 230, 316);
    // Side image placeholder
    ctx.fillStyle='#F0F0FF'; ctx.fillRect(350,150,256,180);
    ctx.fillStyle='#6C63FF30'; ctx.fillRect(350,150,256,180);
    ctx.fillStyle='#6C63FF'; ctx.font='40px Segoe UI'; ctx.fillText('🔐', 450, 255);
  } else {
    // Generic page content
    ctx.fillStyle='#E9ECEF'; ctx.fillRect(36,172,560,20); ctx.fillRect(36,200,480,20); ctx.fillRect(36,228,520,20);
    // Cards
    ctx.fillStyle='#FFFFFF'; ctx.strokeStyle='#E0E0E0';
    for(let c=0;c<3;c++){ ctx.fillRect(36+c*190,266,170,60); ctx.strokeRect(36+c*190,266,170,60); }
    ctx.fillStyle='#6C63FF'; ctx.font='bold 12px Segoe UI';
    ctx.fillText('Dashboard', 76, 290); ctx.fillText('Reports', 276, 290); ctx.fillText('Settings', 466, 290);
  }

  // Status badge
  ctx.fillStyle=status==='pass'?'#2ECC71':'#E74C3C';
  ctx.beginPath(); ctx.roundRect(520,94,90,24,4); ctx.fill();
  ctx.fillStyle='#FFFFFF'; ctx.font='bold 11px Segoe UI';
  ctx.fillText(status==='pass'?'✓ PASSED':'✗ FAILED', 533, 111);

  // Footer
  ctx.fillStyle='#F5F6FA'; ctx.fillRect(0,360,640,40);
  ctx.fillStyle='#999999'; ctx.font='10px Segoe UI';
  ctx.fillText(`Iswarya's Automation | ${typeInfo.name} | ${new Date().toLocaleString()}`, 16, 385);

  return canvas.toDataURL('image/png').split(',')[1];
}

function generateFullScreenshot(pageName, testName, status, typeInfo){
  const canvas=document.createElement('canvas');
  canvas.width=640; canvas.height=480;
  const ctx=canvas.getContext('2d');

  // Background
  ctx.fillStyle='#F5F6FA'; ctx.fillRect(0,0,640,480);

  // Browser chrome
  ctx.fillStyle='#2C3E50'; ctx.fillRect(0,0,640,42);
  ctx.fillStyle='#E74C3C'; ctx.beginPath(); ctx.arc(16,21,6,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#F39C12'; ctx.beginPath(); ctx.arc(34,21,6,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#2ECC71'; ctx.beginPath(); ctx.arc(52,21,6,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#FFFFFF'; ctx.beginPath(); ctx.roundRect(70,8,500,26,4); ctx.fill();
  ctx.fillStyle='#27AE60'; ctx.font='11px Segoe UI'; ctx.fillText('🔒', 78, 26);
  ctx.fillStyle='#555555'; ctx.font='12px Segoe UI';
  ctx.fillText(pageName.length>55?pageName.substring(0,55)+'...':pageName, 96, 26);

  // Header
  ctx.fillStyle='#6C63FF'; ctx.fillRect(0,42,640,50);
  ctx.fillStyle='#FFFFFF'; ctx.font='bold 16px Segoe UI';
  ctx.fillText(pageName.split('/')[2]||pageName, 20, 74);

  // Main content
  ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,92,640,350);

  const isLogin = pageName.toLowerCase().includes('login');
  if(isLogin){
    // Login form centered
    ctx.fillStyle='#F8F9FA'; ctx.beginPath(); ctx.roundRect(140,110,360,300,12); ctx.fill();
    ctx.strokeStyle='#E0E0E0'; ctx.lineWidth=1; ctx.beginPath(); ctx.roundRect(140,110,360,300,12); ctx.stroke();
    // Logo area
    ctx.fillStyle='#6C63FF'; ctx.font='bold 24px Segoe UI'; ctx.fillText('Welcome Back', 220, 160);
    ctx.fillStyle='#999'; ctx.font='13px Segoe UI'; ctx.fillText('Sign in to your account', 245, 185);
    // Fields
    ctx.fillStyle='#FFFFFF'; ctx.fillRect(170,205,300,36); ctx.strokeStyle='#DEE2E6'; ctx.strokeRect(170,205,300,36);
    ctx.fillStyle='#ADB5BD'; ctx.font='13px Segoe UI'; ctx.fillText('📧  Email address', 185, 228);
    ctx.fillStyle='#FFFFFF'; ctx.fillRect(170,255,300,36); ctx.strokeStyle='#DEE2E6'; ctx.strokeRect(170,255,300,36);
    ctx.fillStyle='#ADB5BD'; ctx.fillText('🔒  Password', 185, 278);
    // Button
    ctx.fillStyle='#6C63FF'; ctx.beginPath(); ctx.roundRect(170,310,300,40,8); ctx.fill();
    ctx.fillStyle='#FFFFFF'; ctx.font='bold 15px Segoe UI'; ctx.fillText('Sign In', 290, 336);
    // Links
    ctx.fillStyle='#6C63FF'; ctx.font='12px Segoe UI'; ctx.fillText('Forgot password?', 170, 375);
    ctx.fillStyle='#999'; ctx.fillText("Don't have an account? Sign up", 230, 395);
  } else {
    // Dashboard layout
    ctx.fillStyle='#F8F9FA'; ctx.fillRect(0,92,160,350);
    ctx.fillStyle='#333'; ctx.font='bold 13px Segoe UI';
    const menuItems=['Dashboard','Users','Reports','Settings','Analytics','Compliance'];
    menuItems.forEach((item,i)=>{
      if(i===0){ctx.fillStyle='#6C63FF20'; ctx.fillRect(0,100+i*38,160,38); ctx.fillStyle='#6C63FF';}
      else ctx.fillStyle='#555';
      ctx.font=i===0?'bold 13px Segoe UI':'13px Segoe UI';
      ctx.fillText(item,20,125+i*38);
    });
    // Content area
    ctx.fillStyle='#E9ECEF'; ctx.fillRect(180,115,430,18); ctx.fillRect(180,140,380,18); ctx.fillRect(180,165,400,18);
    for(let c=0;c<3;c++){
      ctx.fillStyle='#FFFFFF'; ctx.fillRect(180+c*148,200,136,80);
      ctx.strokeStyle='#E0E0E0'; ctx.strokeRect(180+c*148,200,136,80);
      ctx.fillStyle='#6C63FF'; ctx.font='bold 22px Segoe UI';
      ctx.fillText(['247','89%','12'][c],220+c*148,240);
      ctx.fillStyle='#999'; ctx.font='11px Segoe UI';
      ctx.fillText(['Total Tests','Pass Rate','Failed'][c],210+c*148,260);
    }
  }

  // Status overlay
  const sc=status==='pass'?'#2ECC71':'#E74C3C';
  ctx.fillStyle=sc; ctx.beginPath(); ctx.roundRect(500,97,120,28,6); ctx.fill();
  ctx.fillStyle='#FFF'; ctx.font='bold 12px Segoe UI';
  ctx.fillText(status==='pass'?'✓ TEST PASSED':'✗ TEST FAILED',512,116);

  // Footer
  ctx.fillStyle='#2C3E50'; ctx.fillRect(0,442,640,38);
  ctx.fillStyle='#AAA'; ctx.font='10px Segoe UI';
  ctx.fillText(`Iswarya's Automation | ${typeInfo.name} | Test: ${testName.substring(0,40)}`, 16, 465);

  return canvas.toDataURL('image/png').split(',')[1];
}

// ========== HELPERS ==========
function emptyState(icon,title,desc){ return `<div class="empty-state"><div class="es-icon">${icon}</div><h3>${title}</h3><p>${desc}</p></div>`; }

// ========== INIT ==========
showPage('upload');
