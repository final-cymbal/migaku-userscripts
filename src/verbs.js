// SPDX-License-Identifier: GPL-3.0-only
// Start from a Migaku dictionary entry. Never infer a lemma from an ending.
// The small lists cover common verbs when a token has no detailed class tag.
function verbForms() {
  const ichidan = new Set(('食べる 見る 見せる 見つける 見える 聞こえる 教える 覚える 忘れる 考える 感じる 信じる ' +
    '起きる 寝る 着る 似る 降りる 借りる できる 出来る 過ぎる 生きる 受ける 変える ' +
    '出る 出かける 入れる 開ける 閉める 始める 続ける 止める 決める やめる 捨てる あげる くれる 助ける ' +
    '答える 調べる 比べる 集める 付ける つける 疲れる 遅れる 逃げる 慣れる 別れる 落ちる 足りる ' +
    '伝える 迎える 触れる 知らせる 避ける 晴れる 消える 生まれる 負ける 見つめる 間違える 連れる').split(' '));
  const godanRu = new Set(('帰る 入る 走る 知る 切る 要る 取る 通る 乗る 作る 踊る 終わる 分かる わかる なる ' +
    'やる 頑張る 変わる 困る 触る 始まる 怒る 謝る 戻る 送る 泊まる 座る 残る 守る 降る 掛かる かかる ' +
    '被る 眠る 太る 断る 貼る 移る 止まる 上がる 下がる').split(' '));
  // Godan shifts in a / i / te / o / e order.
  const godanEnding={u:'う',k:'く',g:'ぐ',s:'す',t:'つ',n:'ぬ',b:'ぶ',m:'む',r:'る'};
  const rows = {
    う:['わ','い','って','お','え'], く:['か','き','いて','こ','け'], ぐ:['が','ぎ','いで','ご','げ'],
    す:['さ','し','して','そ','せ'], つ:['た','ち','って','と','て'], ぬ:['な','に','んで','の','ね'],
    ぶ:['ば','び','んで','ぼ','べ'], む:['ま','み','んで','も','め'], る:['ら','り','って','ろ','れ']
  };
  // Each pair maps a complete surface ending to its grammatical form.
  const polite = [
    ['ます','Polite'],['ました','Polite|Past'],['ません','Polite|Negative'],
    ['ませんでした','Polite|Negative|Past'],['ましょう','Polite|Volitional']
  ];
  const negative = [
    ['ない','Negative'],['なかった','Negative|Past'],['なくて','Negative|て-form'],
    ['ないで','Negative|ないで'],['なければ','Negative|Conditional ば'],
    ['なかったら','Negative|Conditional たら']
  ];
  const desire = [['たい','Want to'],['たかった','Want to|Past'],['たくない','Want to|Negative'],
    ['たくなかった','Want to|Negative|Past'],['たくて','Want to|て-form']];
  // です adds politeness to ない and たい endings, including their past forms.
  for (const table of [negative,desire]) {
    for (const [end,tags] of table.slice()) {
      if (end.endsWith('い') || end.endsWith('かった')) table.push([end+'です',tags+'|Polite']);
    }
  }
  const auxiliaries = [
    ['いる','ている'],['いた','ている|Past'],['いて','ている|て-form'],['いれば','ている|Conditional ば'],
    ['る','ている (short)'],['た','ている (short)|Past'],['ください','Request'],
    ['しまう','てしまう'],['しまった','てしまう|Past'],['しまって','てしまう|て-form'],
    ['おく','ておく'],['おいた','ておく|Past'],['おいて','ておく|て-form'],
    ['みる','てみる'],['みた','てみる|Past'],['みて','てみる|て-form']
  ];
  for (const [prefix,label] of [['い','ている'],['しまい','てしまう'],['おき','ておく'],['み','てみる']]) {
    for (const [end,tags] of polite) auxiliaries.push([prefix+end,label+'|'+tags]);
  }
  for (const [end,tags] of negative) auxiliaries.push(['い'+end,'ている|'+tags]);
  for (const [end,tags] of desire) auxiliaries.push(['み'+end,'てみる|'+tags]);

  function base(lemma, pos) {
    if (!/^[\p{Unified_Ideograph}々ぁ-ゖァ-ヺー]{2,30}$/u.test(lemma)) return;
    const tag=pos.trim().toLowerCase();
    if (tag && !/^(?:動詞|verb|v|v1|v5[ukgstnbmr]?|vk|vs)(?:$|[-: ,・])/u.test(tag)) return;
    const root=lemma.slice(0,-1), last=lemma.at(-1);
    // Reject incompatible parts of speech and conjugation classes.
    if (/(?:^|,)\s*(?:noun|名詞|adjective|形容詞|助詞|助動詞)/.test(tag)) return;
    if ((/^vk/.test(tag) && !['くる','来る'].includes(lemma)) ||
        (/^vs/.test(tag) && !lemma.endsWith('する')) ||
        (/^v[15]|[一五]段/.test(tag) && /(?:する|来る|^くる)$/.test(lemma))) return;
    const known=ichidan.has(lemma) || godanRu.has(lemma);
    if (!tag && !known && !/^(?:行く|来る|する|聞く|書く|歩く|泳ぐ|遊ぶ|読む|飲む|思う|言う|買う|会う|使う|話す|待つ|持つ|死ぬ)$/.test(lemma)) return;
    // stem, negative stem, te-form, volitional, conditional, causative, (ra)reru
    if (lemma==='する' || /^[\p{Unified_Ideograph}々]{2,}する$/u.test(lemma)) {
      const n=lemma.slice(0,-2);
      return ['し','し','して','しよう','すれば','させ','され'].map(s=>n+s);
    }
    if (lemma==='来る' || lemma==='くる') return lemma==='来る'
      ? ['来','来','来て','来よう','来れば','来させ','来られ']
      : ['き','こ','きて','こよう','くれば','こさせ','こられ'];
    // Avoid homophonous kana-only stems and exceptional conjugations.
    if (!/\p{Unified_Ideograph}/u.test(lemma) && !known && !['いく','いう'].includes(lemma)) return;
    if (/(?:する|ずる|問う|請う|乞う|有る|在る|下さる|仰る|為さる|御座る|いらっしゃる)$/.test(lemma)) return;
    const one=ichidan.has(lemma) || /^v1\b|一段/.test(tag);
    const five=godanRu.has(lemma) || /^v5|五段/.test(tag);
    if (one && five) return;
    if (tag.startsWith('v5') && godanEnding[tag[2]] && godanEnding[tag[2]]!==last) return;
    if (one) {
      if (last!=='る') return;
      return [root,root,root+'て',root+'よう',root+'れば',root+'させ',root+'られ'];
    }
    if (last==='る' && !five) return;
    const row=rows[last];
    if (!row) return;
    const [a,i,regular,o,e]=row;
    const te=/(?:行く|いく)$/.test(lemma) ? 'って' : regular;
    return [i,a,te,o+'う',e+'ば',a+'せ',a+'れ'].map(s=>root+s);
  }

  return function match(lemma, pos, surface) {
    const parts=base(lemma,pos);
    if (!parts || surface===lemma) return;
    const [stem,neg,te,volitional,conditional,cause,voice]=parts;
    // Check the entire candidate. No longest-prefix fallback on an unfamiliar ending.
    function inflect(stem,neg,te) {
      const past=te.slice(0,-1)+(te.endsWith('で')?'だ':'た');
      if (surface===te) return 'て-form';
      if (surface===past) return 'Past';
      if (surface===past+'ら') return 'たら-form';
      if (surface===past+'り') return 'たり-form';
      for (const [start,table] of [[stem,polite],[neg,negative],[stem,desire],[te,auxiliaries]]) {
        if (!surface.startsWith(start)) continue;
        const found=table.find(([end])=>surface===start+end);
        if (found) return (table===auxiliaries ? 'て-form|' : '')+found[1];
      }
    }
    if (surface===volitional) return ['Volitional'];
    if (surface===conditional) return ['Conditional ば'];
    if (surface===stem+'ながら') return ['ながら'];
    const plain=inflect(stem,neg,te);
    if (plain) return plain.split('|');
    // Mark the *ending*, never infer passive, potential or honorific meaning.
    const voiceForm=(voice===stem+'られ' || lemma==='くる') ? 'られる' : 'れる';
    for (const [derived,label] of [[cause,'Causative'],[cause+'られ','Causative|られる'],
        [voice,voiceForm]]) {
      if (!surface.startsWith(derived)) continue;
      if (surface===derived+'る') return label.split('|');
      const more=inflect(derived,derived,derived+'て');
      if (more) return [...label.split('|'),...more.split('|')];
    }
  };
}

// Preserve token offsets in the original line. Never combine separate fields,
// hidden answers, furigana or the headword and its example sentence.
function visibleVerbLines(root) {
  const lines=[];
  let line;
  function walk(node,owner) {
    if (lines.length>24) return;
    if (node.nodeType===3) {
      const value=node.nodeValue;
      if (!value || (!line && !value.trim())) return;
      if (!line) { line={text:'',tokens:[]}; lines.push(line); }
      if (line.text.length>500) return;
      if (owner) {
        const last=line.tokens.at(-1);
        if (last?.owner===owner) last.end+=value.length;
        else {
          const d=owner.dataset;
          line.tokens.push({owner,start:line.text.length,end:line.text.length+value.length,
            lemma:d.mgkTerm.trim(),pos:d.mgkPartOfSpeech || ''});
        }
      }
      line.text+=value;
      return;
    }
    if (node.nodeType!==1 || node.matches('rt,rp,style,script,svg')) return;
    if (node.matches('br,button,[hidden],[aria-hidden=true],input,textarea,select')) { line=null; return; }
    const style=getComputedStyle(node);
    if (style.display==='none' || style.visibility!=='visible' || style.opacity==='0') { line=null; return; }
    const block=/^(block|flex|grid|list-item|table-cell)$/.test(style.display);
    if (block) line=null;
    const token=node.hasAttribute('data-mgk-term') ? node : owner;
    for (const child of node.childNodes) walk(child,token);
    if (block) line=null;
  }
  walk(root);
  return lines.slice(0,24).filter(l=>l.text.length<=500 && /[ぁ-ゖ]/.test(l.text));
}

// Plain-text fields sometimes have no rendered tokens. Ask the same local
// Japanese parser as Track, only on demand. Accept a tokenization only when
// the surfaces reproduce the visible line character for character.
async function parseVerbLines(channel) {
  const reply=lines=>channel.dispatchEvent(new CustomEvent('mpkt-words',{detail:JSON.stringify({lines})}));
  try {
    const {texts}=JSON.parse(channel.dataset.selection);
    const url=await studyModule();
    if (!url || channel.dataset.cancel) return reply([]);
    const {default:api}=await import(url);
    if (channel.dataset.cancel) return;
    const groups=await api.EnhancedTokenProcessor_getEnhancedTokenMany({lang:'ja',texts,config:{cnCharPref:null}});
    const lines=texts.map((text,i)=>{
      const tokens=groups[i];
      if (!Array.isArray(tokens)) return [];
      for (const get of [t=>t.text,t=>t.surface,t=>t.tokenData?.text,t=>t.tokenData?.surface,t=>t.token]) {
        const parts=tokens.map(get);
        if (!parts.every(s=>typeof s==='string' && s.length) || parts.join('')!==text) continue;
        let end=0;
        return tokens.map((t,j)=>{
          const start=end;
          end+=parts[j].length;
          const wi=t.wordInfo, terms=t.tokenData?.terms;
          const term=terms?.length===1 ? terms[0] : null;
          return {start,end,lemma:wi?.dictForm || term?.term || '',pos:wi?.partOfSpeech || term?.pos || ''};
        });
      }
      return [];
    });
    reply(lines);
  } catch { reply([]); }
}

function verbMatches(lines) {
  const match=verbForms(), results=[], seen=new Set();
  for (const {text,tokens} of lines) {
    let used=0;
    for (const {start,end,lemma,pos} of tokens) {
      if (start<used || typeof lemma!=='string' || typeof pos!=='string' || !lemma) continue;
      // Endings may be separate tokens. Absorb the whole kana run, even
      // beyond the last tagged word, so an unknown tail blocks partial hits.
      const tail=text.slice(end).match(/^[ぁ-ゖー]*/u)[0];
      const stop=end+tail.length;
      const next=text.slice(stop);
      if (next && !/^[\s、。！？!?…ァ-ヺ.,「」『』（）()〜～\p{Unified_Ideograph}]/u.test(next)) continue;
      const full=text.slice(start,stop);
      if (full.length>50) continue;
      let surface=full, tags=match(lemma,pos,full);
      // Only peel a closed set of sentence endings outside the anchor.
      // In particular, never strip a free-form suffix after a て-form.
      if (!tags && !/^\p{Unified_Ideograph}/u.test(next)) {
        const final=tail.match(/(?:(?:んだ|んです|のだ|のです)(?:よね|よ|ね|か|けど)?|のに|ので|けど|けれど|から|よね|かな|よ|ね|か|な|ぞ)$/u);
        if (final) {
          surface=full.slice(0,-final[0].length);
          tags=match(lemma,pos,surface);
          if (tags?.at(-1)==='て-form' && !/^(?:よ|ね|よね)$/.test(final[0])) continue;
        }
      }
      if (!tags) continue;
      used=start+surface.length;
      const key=JSON.stringify([lemma,surface]);
      if (seen.has(key)) continue;
      seen.add(key);
      results.push({lemma,surface,tags,before:text.slice(0,start),after:text.slice(used)});
      if (results.length===12) return results;
    }
  }
  return results;
}

function renderVerbs(body, status, results) {
  status.textContent=results.length ? 'Uncertain matches are skipped.' :
    'No clear verb forms on this side. Uncertain matches are skipped.';
  for (const {lemma,surface,tags,before,after} of results) {
    const row=createElement('section','verb');
    const forms=createElement('div','forms');
    forms.append(createElement('b','',lemma));
    for (const tag of tags) forms.append(createElement('span','',tag));
    const sentence=createElement('div','example');
    sentence.lang='ja';
    sentence.append(before,createElement('u','',surface),after);
    row.append(forms,sentence);
    if (tags.includes('られる') || tags.includes('れる')) {
      row.append(createElement('small','',tags.includes('Causative')
        ? 'Causative + られる often means “be made to …” (causative-passive). Check the context.'
        : tags.includes('られる')
        ? 'られる can express ability, passive voice, respect or a spontaneous response. Context decides.'
        : 'れる can mark passive voice, respect or a spontaneous response. Context decides.'));
    }
    if (tags.some(t=>t.startsWith('ている'))) {
      row.append(createElement('small','','ている can describe an ongoing action, a resulting state or a habit.'));
    }
    if (tags.includes('てみる')) row.append(createElement('small','','てみる means trying an action to see what happens.'));
    if (tags.includes('ておく')) row.append(createElement('small','','ておく can mean doing something in advance or leaving it that way.'));
    if (tags.includes('てしまう')) row.append(createElement('small','','てしまう can express completion or regret.'));
    body.append(row);
  }
}
