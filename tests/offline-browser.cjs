// Optional integration test. Run from the repository root with Playwright and
// Chromium/WebKit installed. All routes, cards and saved history are synthetic.
const {webkit, chromium} = require('playwright');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {gzipSync, gunzipSync} = require('node:zlib');
const source = label => readFileSync(label + '.user.js','utf8');
const stats = source('Migaku-Custom-Stats');
async function snapshot() {
  const pos = stats.indexOf('const initSqlJs = (() =>');
  const sql = stats.slice(pos,stats.indexOf('\n\n;\n',pos));
  const init = new Function('require','__dirname',sql+'\nreturn initSqlJs')(require,'.');
  const binary = stats.match(/function portableWasm\(\) \{return `([^`]+)`/)[1];
  const SQL = await init({wasmBinary:gunzipSync(Buffer.from(binary,'base64'))});
  const db = new SQL.Database();
  const day = Math.floor((Date.now() - 4*3600000 - Date.UTC(2020,0,1))/86400000);
  db.run(`
    CREATE TABLE card(id INTEGER, deckId INTEGER, interval INTEGER, primaryField TEXT, secondaryField TEXT,
      created INTEGER, del INTEGER, seedDel INTEGER DEFAULT 0, suspended INTEGER DEFAULT 0, lessonId TEXT, balancedDue INTEGER);
    CREATE TABLE deck(id INTEGER, name TEXT, lang TEXT, del INTEGER, learningMaterialId INTEGER);
    CREATE TABLE review(id INTEGER, cardId INTEGER, day INTEGER, type INTEGER, del INTEGER, duration REAL, interval INTEGER);
    INSERT INTO deck VALUES (1,'Custom','ja',0,NULL), (2,'Academy','ja',0,1234);
    INSERT INTO card (id,deckId,interval,primaryField,secondaryField,created,del,balancedDue)
      VALUES (12,1,10,'猫','ねこ',1700000000000,0,${day+7}), (345,2,20,'稼','か',1700000000000,0,${day+7});
    INSERT INTO review VALUES (1,12,${day},2,0,3,7),(2,345,${day},1,0,2,3),(3,345,${day},2,0,5,1);
    CREATE TABLE CardWordRelation(cardId INTEGER, dictForm TEXT, secondary TEXT, partOfSpeech TEXT,
      isTargetWord INTEGER, language TEXT, del INTEGER, seedDel INTEGER);
    CREATE TABLE WordList(dictForm TEXT, secondary TEXT, language TEXT, del INTEGER, tracked INTEGER, partOfSpeech TEXT, knownStatus INTEGER);
    CREATE TABLE wordHistory(language TEXT, knownStatus INTEGER, prevKnownStatus INTEGER, day INTEGER,
      del INTEGER, dictForm TEXT, secondary TEXT, partOfSpeech TEXT);
  `);
  const raw = Buffer.from(db.export());
  const data = {compressed:gzipSync(raw).toString('base64'), raw:raw.toString('base64')};
  db.close();
  return data;
}

async function run(browser, mobile, data) {
  const context = await browser.newContext({timezoneId:'UTC',isMobile:mobile,hasTouch:mobile,
    viewport:mobile?{width:375,height:720}:{width:1280,height:800}});
  const page = await context.newPage();
  const errors = [], requests = [];
  page.on('pageerror', e => {errors.push(String(e));console.log('error', String(e).slice(0,200))});
  page.on('console', m=>{if(m.type()==='error') console.log('console',m.text().slice(0,190))});
  page.setDefaultTimeout(5000);
  await page.route('**/*',route=>{
    if (!route.request().isNavigationRequest()) {
      requests.push(route.request().url());
      return route.abort();
    }
    return route.fulfill({contentType:'text/html; charset=utf-8',body:`<!doctype html>
      <meta name="viewport" content="width=device-width,initial-scale=1">
      <div id="app"><main class="MIGAKU-SRS" data-mgk-lang-selected="ja"></main></div>`});
  });
  await page.goto('https://study.migaku.com/study/');
  await page.evaluate(data => new Promise((resolve,reject)=>{
    window.store = {currentCard:{id:12,interval:10},repHistory:[],cardSide:'back'};
    document.getElementById('app').__vue_app__ = {config:{globalProperties:{$pinia:{_s:new Map([['study',store]])}}}};
    window.lookups = 0;
    window.GM_xmlhttpRequest = () => window.lookups++;
    window.GM_getValue = (key,def) => key.includes(':academy:') ? {
      entries:{猫:{character:'猫',story:'Saved cat story',keyword:'cat'}},refs:{猫:{id:2,note:'Test note'}},noteIds:{猫:2}
    } : def;
    const open = indexedDB.open('srs',1);
    open.onupgradeneeded = () => open.result.createObjectStore('data');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const conn = open.result;
      const tx = conn.transaction('data','readwrite');
      const bytes = Uint8Array.from(atob(data), c=>c.charCodeAt(0));
      tx.objectStore('data').put({data:bytes},1);
      tx.oncomplete = () => {conn.close();resolve()};
    };
  }),data.compressed);
  await context.setOffline(true);
  assert.equal(await page.evaluate(()=>navigator.onLine),false);
  for (const content of [source('Migaku-Mobile'),source('Migaku-Card-Badge'),stats,source('MigakuPopupExtended')]) {
    await page.addScriptTag({content});
  }
  const main = page.locator('main');
  const tools=page.locator('#mpkt-study-tools');
  const press=async el=>mobile?el.tap():el.click();
  const done=tools.getByRole('button',{name:'Done'});
  for(const [route,academy] of [['/study/',false],['/study/',true],['/card/12?deckId=1',false],['/collection/',true]]){
    await page.evaluate(({route,academy})=>{
      history.pushState({},'',route);
      const id=academy?345:12;
      store.currentCard.id=id;
      const detail=route!=='/study/';
      const fields=academy?'CourseStudyCard__fields':detail?'CardDetailsContent__fields':'StudyCard__fields';
      document.querySelector('main').innerHTML=`<div id="${detail?'detail':'study-content'}" style="padding:140px 20px">
        <div class="${academy?(detail?'CourseCardPage':'StudyCardCourse'):'StudyCard'}">
          <div class="${fields}"><p>猫</p><p>稼げる。</p><p>屋根が落ちていたりして</p>
            <p>聞いても答えてくれない。</p><span hidden>秘密</span>
            <div id="other-side" style="opacity:0"><span>犬を見た。</span></div></div>
        </div></div>`;
      document.getElementById('app').__vue_app__.config.globalProperties.$pinia._s.set('list',
        {currentCardDetail:academy && detail ? {cardId:id,deckId:2}:null});
    },{route,academy});
    await page.locator('#mgk-review-badge #no').filter({hasText:academy?'1':'0'}).waitFor();
    assert.equal(await page.locator('#mgk-review-badge #no').textContent(),academy?'1':'0');
    if(route==='/study/'){
      const count=tools.locator('#actions .count').first();
      assert.equal(await count.textContent(),'7');
      if(academy){
        const side=page.locator('#other-side');
        await side.evaluate(el=>el.style.opacity='1');
        await tools.locator('.count').filter({hasText:/^9$/}).waitFor();
        await side.evaluate(el=>el.style.opacity='0');
        await tools.locator('.count').filter({hasText:/^7$/}).waitFor();
      }
    }
    await press(tools.getByRole('button',{name:/Kanji/}).first());
    const dialog=tools.locator('dialog');
    await dialog.getByText('Test note').waitFor();
    assert.match(await dialog.innerText(),/Saved cat story/);
    assert.equal(await dialog.locator('.MPKT__edit').count(),0);
    assert.doesNotMatch(await dialog.innerText(),/秘密|犬/);
    await press(dialog.getByRole('button',{name:/稼/}));
    await dialog.getByText(/earn money/).waitFor();
    assert.match(await dialog.innerText(),/かせ.ぐ/);
    assert(await dialog.evaluate(el=>el.clientWidth>=el.scrollWidth-1));
    await press(done);
    await press(tools.getByRole('button',{name:'Verbs'}));
    await dialog.locator('u').filter({hasText:'稼げる'}).waitFor();
    assert.deepEqual(await dialog.locator('u').allTextContents(),['稼げる','落ちていたりして','聞いても','答えてくれない']);
    const listing=dialog.locator('.verbText > div').filter({hasText:'屋根'});
    assert.equal((await listing.locator('[data-verb]').allTextContents()).join(''),'落ちていたりして');
    await press(listing.getByRole('button',{name:'落',exact:true}));
    await press(listing.getByRole('button',{name:'り',exact:true}));
    assert.deepEqual(await dialog.locator('u').allTextContents(),['落ちていたり']);
    assert.deepEqual(await dialog.locator('.forms > *').allTextContents(),['落ちる','て-form','ている','たり-form']);
    assert(await dialog.evaluate(el=>el.clientWidth>=el.scrollWidth-1));
    await press(done);
    console.log(mobile?'WebKit':'Chromium',route,academy?'Academy':'Custom','offline badge, notes, kanji and verbs passed');
  }
  await main.evaluate(el=>{
    document.getElementById('app').__vue_app__.config.globalProperties.$pinia._s.delete('list');
    el.innerHTML='<div>Collection</div>';
  });
  const finder=page.locator('#mgk-card-finder');
  await press(finder.locator('#launch'));
  await finder.locator('tbody tr').nth(1).waitFor();
  assert.equal(await finder.locator('tbody tr').count(),2);
  await press(finder.locator('#close'));
  await main.evaluate(el=>{
    history.pushState({},'','/study-summary');
    el.innerHTML='<div class="StudySummary__knownWord"></div>';
  });
  const summary=page.locator('#mcs-summary-accuracy');
  await summary.getByText(/Saved today/).waitFor();
  assert.deepEqual(await summary.locator('b').allTextContents(),['50%','50%']);
  await main.evaluate(el=>{
    history.pushState({},'','/statistic');
    el.innerHTML='<div class="StatisticV2 UiPageLayout"><div class="StatisticV2__activityCard">Activity</div></div>';
  });
  await page.locator('.MCS__accuracy .is-today').waitFor();
  assert.match(await page.locator('.MCS__accuracy .is-today').innerText(),/50%/);
  await page.locator('.MCS__forecast').waitFor();
  assert.match(await page.locator('.MCS__forecast').innerText(),/2 scheduled/);
  assert.equal(await page.evaluate(()=>window.lookups),0);
  // Filter the same review history, preserving the original day's result.
  const decks=page.locator('[data-decks]');
  for (const [name,correct] of [['Academy','0%'],['Custom','100%']]) {
    await press(decks);
    await press(page.getByRole('button',{name:'Only '+name}));
    await press(page.getByRole('button',{name:'Apply',exact:true}));
    await page.locator('.MCS__accuracy .is-today .is-correct').filter({hasText:new RegExp('^'+correct)}).waitFor();
    await page.locator('.MCS__forecast').filter({hasText:'1 scheduled'}).waitFor();
  }
  // A later sync can replace the compressed snapshot with a raw SQLite file.
  await page.evaluate(raw=>new Promise((resolve,reject)=>{
    const open=indexedDB.open('srs');
    open.onsuccess=()=>{
      const db=open.result,tx=db.transaction('data','readwrite');
      tx.objectStore('data').put({data:Uint8Array.from(atob(raw),c=>c.charCodeAt(0))},1);
      tx.oncomplete=()=>{db.close();resolve()};
      tx.onabort=()=>reject(tx.error);
    };
    open.onerror=()=>reject(open.error);
  }),data.raw);
  // Restore the Study API after a saved result. A live result must replace
  // that same summary without adding a second panel.
  await main.evaluate(el=>{
    history.pushState({},'','/study-summary');
    el.innerHTML='<div class="StudySummary__knownWord"></div>';
  });
  await summary.getByText(/Saved today/).waitFor();
  assert.deepEqual(await summary.locator('b').allTextContents(),['50%','50%']);
  await page.route('**/assets/ApiWeb-mock.js',route=>route.fulfill({contentType:'text/javascript',
    body:'export default {Scheduler_today:()=>1,StatisticsMgr_getTotalReviewsByDay:({reviewTypes})=>reviewTypes.length===2?4:1}'}));
  if(mobile) await main.evaluate(el=>el.style.display='none');
  await context.setOffline(false);
  if(mobile){
    await main.waitFor();
    assert.equal(await page.locator('html').getAttribute('data-mgk-mobile'),'dark');
    await main.evaluate(el=>el.hidden=true);
    assert.equal(await main.isVisible(),false);
    await main.evaluate(el=>{
      el.hidden=false;
      el.style.display='flex';
      window.dispatchEvent(new Event('pageshow'));
    });
    assert.equal(await main.evaluate(el=>getComputedStyle(el).display),'flex');
    await main.evaluate(el=>el.style.display='');
  }
  await page.evaluate(()=>{
    const link=document.createElement('link');
    link.rel='modulepreload';
    link.href='/assets/ApiWeb-mock.js';
    document.head.append(link);
    window.dispatchEvent(new Event('online'));
  });
  await summary.getByText('75%').waitFor();
  assert.equal(await summary.count(),1);
  assert.deepEqual(await summary.locator('b').allTextContents(),['75%','25%']);
  // A stalled rare-character request must leave the bundled row visible.
  await main.evaluate(el=>{
    history.pushState({},'','/');
    el.innerHTML='<div class="PopupDictContainer"><div class="UiPopupDict"><div class="UiDictEntry">'+
      '<div class="UiDictEntry__header"><span data-mgk-term="稼龘"></span></div>'+
      '<div class="UiDictMedia"><ul class="UiDictMedia__nav__list"></ul><div role="tabpanel"></div></div></div></div></div>';
  });
  await press(page.locator('.MPKT__tabButton'));
  await page.getByText(/Looking up…/).waitFor();
  await page.getByText(/earn money/).waitFor();
  assert.equal(await page.evaluate(()=>window.lookups),1);
  await page.getByText(/No result. Try again later/).waitFor();
  assert.deepEqual(requests,[]);
  assert.deepEqual(errors,[]);
  console.log(mobile?'WebKit':'Chromium','offline summary, stats and forecast passed');
  await context.close();
}
(async()=>{
  const data=await snapshot();
  for(const engine of [chromium,webkit]){
    const browser=await engine.launch({executablePath:process.env[engine.name().toUpperCase()+'_PATH']});
    try { await run(browser,engine===webkit,data); } finally { await browser.close(); }
  }
})().catch(err=>{console.error(err);process.exitCode=1;});
