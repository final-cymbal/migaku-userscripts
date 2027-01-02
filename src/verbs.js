// SPDX-License-Identifier: GPL-3.0-only
// Check a complete inflection against a known dictionary entry.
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
    ['ないで','Negative|ないで'],['なければ','Negative|Conditional ば']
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
    ['て','ている (short)|て-form'],['くる','てくる'],['きた','てくる|Past'],
    ['きて','てくる|て-form'],['いく','ていく'],['いった','ていく|Past'],
    ['る','ている (short)'],['た','ている (short)|Past'],['ください','Request'],
    ['しまう','てしまう'],['しまった','てしまう|Past'],['しまって','てしまう|て-form'],
    ['おく','ておく'],['おいた','ておく|Past'],['おいて','ておく|て-form'],
    ['みる','てみる'],['みた','てみる|Past'],['みて','てみる|て-form'],
    ['くれ','てくれる|Request']
  ];
  // Only accept complete endings, including voiced forms such as 読んでもらった.
  for (const [plain,past,te,stem,neg] of [
    ['くれる','くれた','くれて','くれ','くれ'],['あげる','あげた','あげて','あげ','あげ'],
    ['もらう','もらった','もらって','もらい','もらわ']
  ]) {
    const label='て'+plain;
    auxiliaries.push([plain,label],[past,label+'|Past'],[te,label+'|て-form']);
    for (const [end,tags] of polite) auxiliaries.push([stem+end,label+'|'+tags]);
    for (const [end,tags] of negative) auxiliaries.push([neg+end,label+'|'+tags]);
  }
  for (const [prefix,label] of [['い','ている'],['','ている (short)'],['き','てくる'],['いき','ていく'],['しまい','てしまう'],['おき','ておく'],['み','てみる']]) {
    for (const [end,tags] of polite) auxiliaries.push([prefix+end,label+'|'+tags]);
  }
  for (const [end,tags] of negative) {
    auxiliaries.push(['い'+end,'ている|'+tags],[end,'ている (short)|'+tags],
      ['こ'+end,'てくる|'+tags],['おか'+end,'ておく|'+tags]);
  }
  for (const [end,tags] of desire) auxiliaries.push(['み'+end,'てみる|'+tags]);

  // Match the whole construction before interpreting either negative.
  // なくてはいけない and てはいけない have opposite meanings.
  const restriction=/^(?:(?:いけ|なら)(?:(?:ない|なかった)(?:です)?|ぬ|ん)|(?:いけ|なり)ません(?:でした)?|いかん|(?:だめ|ダメ|駄目)(?:だ|です|だった|でした)?)$/u;
  const permission=/^(?:(?:いい|良い|よかった|良かった|かまわない|かまわなかった)(?:です)?|かまいません(?:でした)?|大丈夫(?:だ|です|だった|でした)?)$/u;
  function meaning(label,link,end) {
    const polite=/(?:です|でした|ません)$/u.test(end);
    const past=/(?:かった(?:です)?|だった|でした)$/u.test(end);
    return label+'|'+link+' + '+end+(polite?'|Polite':'')+(past?'|Past':'');
  }
  function obligation(end,suru=false) {
    const must=end.match(/^(なければ|なくては|ないと|なきゃ|なくちゃ|なけりゃ)(.+)$/u);
    if (must && restriction.test(must[2])) return meaning('Must',must[1],must[2]);
    if (!suru && /^ねばな(?:ら(?:ない|なかった|ぬ|ん)|りません(?:でした)?)$/u.test(end))
      return meaning('Must','ねば',end.slice(2));
    const optional=end.match(/^(なくても?|ないでも?|なくたって)(.+)$/u);
    if (optional && permission.test(optional[2]) &&
        (optional[1].endsWith('も') || !/^(?:よ|良)かった/u.test(optional[2])))
      return meaning("Don't have to",optional[1],optional[2]);
    if (/^ないで(?:ください|下さい)$/u.test(end)) return 'Negative|Request';
    // The short forms can also be literal conditions. Do not assume a duty.
    if (/^(?:なきゃ|なくちゃ|なけりゃ)$/u.test(end)) return 'Conditional (short)|'+end;
  }
  function modal(surface,neg,te,suru) {
    if (surface.startsWith(neg)) {
      const result=obligation(surface.slice(neg.length),suru);
      if (result) return result;
    }
    if (suru && surface.startsWith(neg.slice(0,-1)+'せねば'))
      return obligation(surface.slice(neg.length));
    if (!surface.startsWith(te.slice(0,-1))) return;
    const link=te.at(-1), short=link==='で'?'じゃ':'ちゃ';
    const tail=surface.slice(te.length-1);
    for (const join of [link+'は',short]) {
      if (tail.startsWith(join) && restriction.test(tail.slice(2)))
        return meaning('Must not',join,tail.slice(2));
    }
    if (!surface.startsWith(te)) return;
    const rest=surface.slice(te.length);
    const mo=rest.startsWith('も');
    const end=mo ? rest.slice(1) : rest;
    // てよかった often means “glad I did”, with no permission involved.
    if (permission.test(end) && (mo || !/^(?:よ|良)かった/u.test(end)))
      return meaning('OK to',link+(mo?'も':''),end);
    // Keep the auxiliary visible in longer forms such as ておかないといけない.
    for (const [prefix,tag] of [['おか','ておく'],['い','ている'],['しまわ','てしまう'],['こ','てくる'],['いか','ていく']]) {
      if (!rest.startsWith(prefix)) continue;
      const result=obligation(rest.slice(prefix.length));
      if (result) return 'て-form|'+tag+'|'+result;
    }
  }

  function base(lemma, pos) {
    if (!/^[\p{Unified_Ideograph}々ぁ-ゖァ-ヺー]{2,30}$/u.test(lemma)) return;
    const tag=pos.trim().toLowerCase();
    if (tag && !/^(?:動詞|verb|v|v1|v5[ukgstnbmr]?|vk|vs)(?:$|[-: ,・])/u.test(tag)) return;
    const root=lemma.slice(0,-1), last=lemma.at(-1);
    // Reject incompatible parts of speech and conjugation classes.
    if (/(?:^|,)\s*(?:noun|名詞|adjective|形容詞|助詞|助動詞)/.test(tag)) return;
    if ((/^vk/.test(tag) && !['くる','来る'].includes(lemma)) ||
        (/^vs/.test(tag) && !lemma.endsWith('する')) ||
        (/^v[15]|[一五]段/.test(tag) && /(?:する|^来る|^くる)$/.test(lemma))) return;
    const known=ichidan.has(lemma) || godanRu.has(lemma);
    if (!tag && !known && !/^(?:行く|来る|する|聞く|書く|歩く|泳ぐ|遊ぶ|読む|飲む|思う|言う|買う|会う|使う|話す|待つ|持つ|死ぬ)$/.test(lemma)) return;
    // stem, negative stem, te-form, volitional, conditional, causative, (ra)reru, godan potential
    if (lemma==='する' || /^(?:[\p{Unified_Ideograph}々]{2,}|[ァ-ヺ][ァ-ヺー]{1,9})する$/u.test(lemma)) {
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
    return [i,a,te,o+'う',e+'ば',a+'せ',a+'れ',e].map(s=>root+s);
  }

  return function match(lemma, pos, surface) {
    // Reuse a verified complete inflection, including a contracted auxiliary.
    // Leave negative なくても and permissions such as てもいい intact.
    if (/[ただ]ら$/u.test(surface)) {
      const tags=match(lemma,pos,surface.slice(0,-1));
      if (tags?.at(-1)!=='Past') return;
      tags[tags.length-1]=tags.includes('Negative') ? 'Conditional たら' : 'たら-form';
      return tags;
    }
    if (/[てで]も$/u.test(surface)) {
      const tags=match(lemma,pos,surface.slice(0,-1));
      if (tags?.at(-1)==='て-form') return [...tags,'ても'];
    }
    // たり / だり attaches to the complete た-form, including auxiliaries.
    // It does not itself put the sentence in the past. Only a following
    // する can supply tense here, e.g. 読んでいたりした.
    const listing=surface.match(/[ただ]り(する|して|した|します|しました|しない|しなかった|している|していた|してる|してた)?$/u);
    if (listing) {
      const tags=match(lemma,pos,surface.slice(0,listing.index+1));
      if (tags?.at(-1)!=='Past' || tags.includes('たり-form')) return;
      tags[tags.length-1]='たり-form';
      const ending=listing[1];
      if (ending) {
        tags.push('する');
        if (ending!=='する') tags.push(...match('する','vs',ending));
      }
      return tags;
    }
    const parts=base(lemma,pos);
    if (!parts) return;
    if (surface===lemma) return ['Plain'];
    const [stem,neg,te,volitional,conditional,cause,voice,potential]=parts;
    // Check the entire candidate. No longest-prefix fallback on an unfamiliar ending.
    function inflect(stem,neg,te) {
      const past=te.slice(0,-1)+(te.endsWith('で')?'だ':'た');
      if (surface===te) return 'て-form';
      if (surface.length>=neg.length+3) {
        const result=modal(surface,neg,te,lemma.endsWith('する') && neg===parts[1]);
        if (result) return result;
      }
      // ちゃう / ちまう follow て. Their voiced counterparts follow で.
      const contracted = te.endsWith('で') ? ['じゃ','じま'] : ['ちゃ','ちま'];
      for (const prefix of contracted) {
        const short=te.slice(0,-1)+prefix;
        if (!surface.startsWith(short)) continue;
        const suffix=surface.slice(short.length);
        if (suffix==='う') return 'て-form|てしまう (short)';
        if (suffix==='った') return 'て-form|てしまう (short)|Past';
        if (suffix==='って') return 'て-form|てしまう (short)|て-form';
      }
      if (surface===past) return 'Past';
      for (const [start,table] of [[stem,polite],[neg,negative],[stem,desire],[te,auxiliaries]]) {
        if (!surface.startsWith(start)) continue;
        const found=table.find(([end])=>surface===start+end);
        if (found) return (table===auxiliaries ? 'て-form|' : '')+found[1];
      }
    }
    if (!lemma.endsWith('する') && surface.startsWith(stem+'もし')) {
      const ending=surface.slice(stem.length+2);
      const emphatic=[...negative,...polite].find(([s,tags])=>s===ending && tags.includes('Negative'));
      if (emphatic) return ['Stem','も + する',...emphatic[1].split('|')];
    }
    const imperative=lemma.endsWith('する') ? stem+'ろ' :
      lemma==='来る' || lemma==='くる' ? neg+'い' : stem===neg ? stem+'ろ' : conditional.slice(0,-1);
    if (surface===imperative) return ['Imperative'];
    if (surface===volitional) return ['Volitional'];
    if (surface===conditional) return ['Conditional ば'];
    if (surface===stem+'ながら') return ['ながら'];
    const plain=inflect(stem,neg,te);
    if (plain) return plain.split('|');
    // Only godan verbs have this distinct potential. 稼ぐ → 稼げる then
    // inflects like an ichidan verb. The bare e-stem is still a command.
    if (potential && surface.startsWith(potential) && !ichidan.has(potential+'る') &&
        /\p{Unified_Ideograph}/u.test(lemma)) {
      if (surface===potential+'る') return ['Potential'];
      if (surface===potential+'れば') return ['Potential','Conditional ば'];
      const more=inflect(potential,potential,potential+'て');
      if (more && !more.startsWith('Want to')) return ['Potential',...more.split('|')];
    }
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
function visibleVerbLines(root, includeKanji = false) {
  const lines=[];
  let line;
  function walk(node,owner) {
    if (lines.length>24) return;
    if (node.nodeType===3) {
      const value=node.nodeValue.replace(/[\u200b\u2060\ufeff]/g,'');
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
    if (node.matches('br,button,input,textarea,select')) { line=null; return; }
    // Hidden pitch/reading ornaments inside a token are not field breaks.
    if (node.matches('[hidden],[aria-hidden=true]')) { if (!owner) line=null; return; }
    const style=getComputedStyle(node);
    if (style.display==='none' || style.visibility!=='visible' || style.opacity==='0') { if (!owner) line=null; return; }
    const token=node.hasAttribute('data-mgk-term') ? node : owner;
    const block=!token && /^(block|flex|grid|list-item|table-cell)$/.test(style.display);
    if (block) line=null;
    for (const child of node.childNodes) walk(child,token);
    if (block) line=null;
  }
  walk(root);
  return lines.slice(0,24).filter(l=>l.text.length<=500 && (includeKanji || /[ぁ-ゖ]/.test(l.text))).map(line=>{
    // Plain-text cards can also contain Migaku's inline kanji[reading].
    const ruby=/(?<=\p{Unified_Ideograph})\[[ぁ-ゖァ-ヺー]+\]/gu;
    if (line.text.includes('[')) {
      for (const token of line.tokens) {
        token.start=line.text.slice(0,token.start).replace(ruby,'').length;
        token.end=line.text.slice(0,token.end).replace(ruby,'').length;
      }
      line.text=line.text.replace(ruby,'');
    }
    return line;
  });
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

// Keep the index as a single string. No stream APIs are needed in the
// userscript sandbox. Split only the rows needed by this card.
function verbLexicon() {
  return /* verb lexicon */;
}

function verbMatches(lines,table='',exact=false,onMatch) {
  const match=verbForms(), results=[], seen=new Set(), cache=new Map();
  function entries(ch) {
    if (cache.has(ch)) return cache.get(ch);
    const start=table.indexOf('\n'+ch+' ');
    if (start<0) return [];
    const row=table.slice(start+3,table.indexOf('\n',start+3));
    const pos={s:'vs',g:'v5',i:'v1',k:'vk'};
    const items=row.split(' ').map(item=>{
      const kind=item[0], root=ch+item.slice(1);
      const lemma=kind==='s' ? root+'する' : kind==='i' ? root+'る' : root;
      return {lemma,pos:pos[kind],stem:kind==='g' || kind==='k' ? root.slice(0,-1) : root};
    });
    cache.set(ch,items);
    return items;
  }
  // Accept a complete form before a known sentence tail. Do not retry
  // arbitrary shorter prefixes (e.g. 食べた inside 食べたくなる).
  const final=/^(?:のなら|まで(?:だ|です)?|(?:ん|の)(?:だ|です|だろう?|でしょう?|だった|じゃない)(?:よね|よ|ね|か|けど|けれども?|な)?|のに|ので|けど|けれども?|から|ばかり(?:で|だ|です)?|よね|かな|よ|ね|か|な|ぞ|さ|し|の|と)$/u;
  function candidate(text,start,lemma,pos,stem) {
    const offset=start+stem.length;
    const tail=text.slice(offset).match(/^[ぁ-ゖー]+(?:(?:ダメ|駄目|良い|良かった|大丈夫|下さい)[ぁ-ゖー]*)?/u)?.[0];
    if (!tail || tail.length>40) return;
    const next=text.slice(offset+tail.length);
    if (next && !/^[\s、。！？!?…ァ-ヺ.,「」『』（）()〜～\p{Unified_Ideograph}]/u.test(next)) return;
    const full=stem+tail;
    for (let n=full.length; n>stem.length; n--) {
      const ending=full.slice(n);
      if (exact && ending && ending!=='と') break;
      // Subtitles can join the end of one clause and the next adverb.
      const adverb=/^\p{Unified_Ideograph}/u.test(next) && ending.match(/(?:よく|もう|また|すぐ|まだ|あまり|どう)$/u);
      const rest=adverb ? ending.slice(0,adverb.index) : ending;
      const purpose=!exact && /^ように(?:な[らりるれろっ][ぁ-ゖ]*|し[ぁ-ゖ]*|する)?$/u.test(ending);
      if (rest && !purpose && !final.test(rest)) continue;
      const surface=full.slice(0,n);
      const tags=match(lemma,pos,surface);
      if (!tags) continue;
      if (tags.at(-1)==='たり-form' && rest==='し') continue;
      if (purpose && tags[0]!=='Plain' && !/(?:る|ない)$/u.test(surface)) continue;
      if (tags.at(-1)==='て-form' && rest && !/^(?:よ|ね|よね|さ)$/.test(rest)) continue;
      if (!exact && tags[0]==='Plain' && text.trim()===surface) continue;
      if (!exact && tags[0]==='Imperative' && (ending || !/^[！!]/u.test(next))) continue;
      // A selected と after a complete construction can introduce a quote.
      // Keep it outside the verb and never trim other unrecognized endings.
      if (exact && surface!==text && !(text===surface+'と' &&
          tags.some(t=>['Must','Must not',"Don't have to",'OK to','Negative'].includes(t)))) continue;
      return {lemma,surface,tags};
    }
  }

  for (const line of lines) {
    const {text,tokens}=line;
    const anchors=new Map(tokens.map(t=>[t.start,t]));
    let clauseEnd=-1;
    for (let start=0; start<text.length && (!exact || start===0); start++) {
      const ch=text[start], token=anchors.get(start), options=new Map();
      const add=({lemma,pos,stem})=>{
        if (!text.startsWith(stem,start)) return;
        const item=candidate(text,start,lemma,pos,stem);
        // Keep independently listed verbs such as 開ける and 抜ける.
        // Their spelling alone cannot establish ability.
        if (item?.tags[0]==='Potential' && entries(ch).some(e=>e.lemma===potentialForm(item))) return;
        if (item) options.set(lemma,item);
      };
      // Inside an apparent compound, require an explicit word boundary
      // rather than reporting its final verb as an independent word.
      const left=text[start-1] || '';
      const boundary=start===clauseEnd || !left || !/[ぁ-ゖ]/u.test(left) || /[をはがにもへとのでてくどず]/u.test(left) ||
        /(?:どう|こう|もう|そう|あまり|やはり|やっぱり|から|なら|まで|まだ|また|より|ずつ|すぐ|かなり|[くぐ]らい|しっかり|ゆっくり|っきり)$/.test(text.slice(0,start));
      if ((boundary || token) && /[\p{Unified_Ideograph}ァ-ヺ]/u.test(ch) &&
          !(!token && /[ァ-ヺー]/u.test(ch) && /[ァ-ヺー]/u.test(left))) {
        for (const entry of entries(ch)) add(entry);
      } else if (exact || (ch==='す' && left==='を' && text.startsWith('する',start)) ||
          (boundary && (ch==='し' || ch==='せ') &&
           /^(?:し(?:なければ|ないと|なくて|なきゃ|なくちゃ|ては|ても|ちゃ|ておか)|せねば)/u.test(text.slice(start)))) {
        add({lemma:'する',pos:'vs',stem:''});
      }
      if (boundary && ch==='や' && /^やらな(?:ければ|いと|くて|きゃ|くちゃ)/u.test(text.slice(start)))
        add({lemma:'やる',pos:'v5r',stem:'や'});
      if (text.startsWith('でき',start) && (exact || (boundary && text.startsWith('できな',start)))) {
        add({lemma:'できる',pos:'v1',stem:'でき'});
      }
      // Rendered entries can resolve homographs or supply a kana-only verb.
      // Consider them alongside local candidates even on partially tagged lines.
      const lemma=token?.lemma, pos=token?.pos;
      let anchored;
      if (typeof lemma==='string' && typeof pos==='string' && lemma.length>=2) {
        const stem=lemma.endsWith('する') ? lemma.slice(0,-2) : lemma==='くる' ? '' : lemma.slice(0,-1);
        if (text.startsWith(stem,start)) {
          anchored=candidate(text,start,lemma,pos,stem);
          // Migaku can supply the derived form itself as a v1 lemma.
          // A unique local derivation takes precedence over that alias.
          for (const option of options.values()) {
            if (option.tags[0]==='Potential' && lemma===potentialForm(option)) {
              anchored=options.size===1 ? option : null;
              break;
            }
          }
          if (anchored) options.set(anchored.lemma,anchored);
        }
      }
      if (!options.size) continue;
      // A noun tag can cover only a fragment of a conjugated verb. Require
      // corroborating morphology beyond that fragment, or an explicit selection.
      if (!exact && token && /^(?:noun|名詞|adjective|形容詞|助詞|助動詞)/i.test(pos)) {
        const [only]=options.values();
        const extended=only.lemma.endsWith('する') || only.tags.includes('も + する') ||
          (only.tags[0]==='Potential' && token.end<=start+only.lemma.length-1) ||
          (only.tags.includes('たり-form') && token.end<=start+only.lemma.length-1) ||
          (only.tags.includes('ている (short)') && token.end<=start+only.surface.length-2);
        if (!extended || start+only.surface.length<=token.end) continue;
      }
      const item=anchored || (options.size===1 ? options.values().next().value : null);
      if (!item) continue;
      // Do not salvage the last kanji of an unknown or ambiguous compound.
      // A noun can directly precede a verb in casual speech (particle dropped).
      const before=text.slice(0,start), after=text.slice(start+item.surface.length);
      const amount=left==='円' && /[0-9０-９〇一二三四五六七八九十百千万億兆]円$/u.test(before);
      if (!anchored && /\p{Unified_Ideograph}/u.test(left) &&
          !amount && !(item.tags[0]==='Plain' && /^と(?:$|[\s、。])/u.test(after) &&
            /\p{Unified_Ideograph}{2,}$/u.test(before))) continue;
      // These can be independent adverbs or fixed expressions.
      if (!exact && !anchored && /^(?:初めて|極めて|改めて|果たして|決して|敢えて|従って|至って|去る|思い切って|次いで|戦いで|於ける)$/.test(item.surface)) continue;
      if (!exact && !anchored && /^(?:振る舞|至る所|反し|反す)/.test(item.surface+after)) continue;
      if (!anchored && /なで$/.test(before) && /^(?:下ろ|上げ)/.test(item.surface)) continue;
      // Mark every occurrence, even when the list shows its breakdown only once.
      onMatch?.(line,start,start+item.surface.length);
      // Another verb can immediately follow a verified listing or condition.
      if (['たり-form','たら-form','Conditional たら','Conditional ば'].includes(item.tags.at(-1)))
        clauseEnd=start+item.surface.length;
      start+=item.surface.length-1;
      const key=item.lemma+'|'+item.surface;
      if (results.length>=12 || seen.has(key)) continue;
      seen.add(key);
      results.push({...item,before,after});
    }
  }
  return results;
}

// A godan e-stem replaces the last kana without changing the length.
function potentialForm({lemma,surface}) {
  return surface.slice(0,lemma.length)+'る';
}

function renderVerbs(body,results) {
  for (const {lemma,surface,tags,before,after} of results) {
    const row=createElement('section','verb');
    const forms=createElement('div','forms');
    forms.append(createElement('b','',lemma));
    // A た-form before a noun can describe a state, e.g. 困った子供.
    const modifies=tags.at(-1)==='Past' && /^[\p{Unified_Ideograph}ァ-ヺ]/u.test(after);
    const labels=tags.map(tag=>tag==='Plain' ? 'Dictionary form' : tag==='Past' && modifies ? 'た-form' : tag);
    if (tags[0]==='Potential' && tags.every(t=>['Potential','Polite','Past','Negative'].includes(t))) {
      const past=tags.includes('Past') && !modifies;
      const ability=tags.includes('Negative') ? (past?'couldn’t':'can’t') : (past?'could':'can');
      labels[0]='Potential ('+ability+')';
    }
    if (tags.at(-2)==='する' && tags.at(-1)==='て-form') labels.splice(-2,2,'する → して');
    if (labels.length>1 && labels[0]==='て-form' && labels.at(-1)==='て-form') labels.shift();
    for (const label of labels) forms.append(createElement('span','',label));
    const sentence=createElement('div','example');
    sentence.lang='ja';
    const left=before.split(/[。！？\n]/u).at(-1).trimStart();
    const right=after.match(/^[^。！？\n]*[。！？]?/u)[0].trimEnd();
    sentence.append(left.length>17 ? '…'+left.slice(-15) : left,createElement('u','',surface),
      right.length>17 ? right.slice(0,15)+'…' : right);
    row.append(forms,sentence);
    if (tags[0]==='Potential') {
      row.append(createElement('small','',lemma+' → '+potentialForm({lemma,surface})));
    }
    if (tags.includes('られる') || tags.includes('れる')) {
      row.append(createElement('small','',tags.includes('Causative')
        ? 'Causative + られる often means “be made to …” (causative-passive). Check the context.'
        : tags.includes('られる')
        ? 'られる can express ability, passive voice, respect or a spontaneous response. Context decides.'
        : 'れる can mark passive voice, respect or a spontaneous response. Context decides.'));
    }
    if (tags.includes('ている (short)')) {
      const full=surface.replace(/([てで])(?=る$|た(?:[らり]|$)|ても?$|ま[すしせ]|な[いかくけ])/u,'$1い');
      if (full!==surface) row.append(createElement('small','','Full form · '+full));
    }
    if (tags.some(t=>t.startsWith('ている'))) {
      row.append(createElement('small','','ている can describe an ongoing action, a resulting state or a habit.'));
    }
    if (tags.includes('たり-form')) {
      row.append(createElement('small','','〜たり / 〜だり can list examples (“…among other things”). It uses the た-form without making the sentence past tense.'));
    }
    if (tags.includes('たら-form') || tags.includes('Conditional たら'))
      row.append(createElement('small','','〜たら / 〜だら can mean “if”, “when” or “once”.'));
    if (tags.includes('てくれる')) row.append(createElement('small','','てくれる · someone does something for me or someone on my side.'));
    if (tags.includes('てもらう')) row.append(createElement('small','','てもらう · have someone do something for you.'));
    if (tags.includes('てあげる')) row.append(createElement('small','','てあげる · do something for someone else.'));
    if (tags.includes('てみる')) row.append(createElement('small','','てみる means trying an action to see what happens.'));
    if (tags.includes('ておく')) row.append(createElement('small','','ておく can mean doing something in advance or keeping it that way.'));
    if (tags.includes('Conditional (short)')) {
      row.append(createElement('small','','Short for “if … doesn’t”. At the end of a sentence this often means “have to …”.'));
    }
    if (surface.endsWith('ない') && tags.includes('Negative') && after.startsWith('と')) {
      row.append(createElement('small','','ないと can mean “if … doesn’t” or imply “have to …” when the rest is left out. と can also mark a quote.'));
    }
    if (tags.includes('も + する')) row.append(createElement('small','','Stem + もしない · “doesn’t even …”'));
    if (tags.includes('ても')) row.append(createElement('small','',surface.endsWith('なくても')
      ? 'なくても means “even if … doesn’t” or “without …”.' : '〜ても / 〜でも can mean “even if” or “even though”.'));
    if (tags.includes('てくる')) row.append(createElement('small','','てくる can indicate movement toward the speaker or a change up to a point in time.'));
    if (tags.includes('てしまう (short)')) {
      const ending=surface.match(/(?:じゃ|じま|ちゃ|ちま)(?:う|った|って)(?=[らりも]|$)/u);
      if (ending) {
        const full=surface.slice(0,ending.index)+(/^[じ]/.test(ending[0])?'で':'て')+'しま'+surface.slice(ending.index+2);
        row.append(createElement('small','','Full form · '+full));
      }
    }
    if (tags.some(t=>t.startsWith('てしまう'))) row.append(createElement('small','','てしまう can express completion or regret.'));
    body.append(row);
  }
}

// Capture a native selection before the toolbar takes focus. The visible
// text check below also rules out selections from another side or field.
function selectedCardVerb(card) {
  const selection=window.getSelection();
  if (!card || !selection || selection.rangeCount!==1 || selection.isCollapsed) return '';
  const range=selection.getRangeAt(0);
  if (!card.contains(range.commonAncestorContainer)) return '';
  const copy=range.cloneContents();
  copy.querySelectorAll('rt,rp,button,script,style,[hidden],[aria-hidden=true]').forEach(n=>n.remove());
  return copy.textContent.replace(/[\u200b\u2060\ufeff]/g,'').replace(/\[[ぁ-ゖァ-ヺー]+\]/gu,'').trim();
}

function verbPicker({dialog,body,status,choices,button,lines,table,selected,valid}) {
  const textBox=createElement('div','verbText');
  textBox.lang='ja';
  choices.append(textBox);
  const reset=button(choices,'All verbs',showAll);
  reset.className='verbReset';
  const prompt='Tap the first and last characters of a verb.';
  let first, pending, marked=[];
  const cells=new Map();

  // Two taps also work where Safari or Migaku prevents native selection.
  for (const line of lines) {
    const row=createElement('div');
    line.buttons=[];
    let index=0;
    for (const char of line.text) {
      if (/^[\p{Unified_Ideograph}々ぁ-ゖァ-ヺー]$/u.test(char)) {
        const cell=createElement('button','',char);
        cell.type='button';
        line.buttons[index]=cell;
        cells.set(cell,{line,index});
        row.append(cell);
      } else row.append(char);
      index+=char.length;
    }
    textBox.append(row);
  }
  textBox.hidden=!cells.size;
  function underline(line,start,end) {
    for (let i=start;i<end;i++) {
      line.buttons[i]?.setAttribute('data-verb',i===start ? 'start' : i===end-1 ? 'end' : '');
    }
  }
  const automatic=verbMatches(lines,table,false,underline);
  function highlight(line,start,end) {
    for (const cell of marked) cell.removeAttribute('data-mark');
    marked=[];
    if (!line) return;
    for (let i=start;i<end;i++) {
      const cell=line.buttons[i];
      if (!cell) continue;
      cell.setAttribute('data-mark','');
      marked.push(cell);
    }
  }
  function cancel() {
    pending?.abort();
    pending=null;
  }
  dialog.addEventListener('close',cancel,{once:true});
  async function parse(texts) {
    cancel();
    const controller=pending=new AbortController();
    const result=await wordRequest(parseVerbLines,{texts},controller.signal,navigator.onLine === false ? 450 : 1800);
    if (!valid() || pending!==controller || controller.signal.aborted) return;
    pending=null;
    return result.lines || [];
  }
  async function showAll() {
    cancel();
    first=null;
    highlight();
    reset.hidden=true;
    status.textContent=prompt;
    body.replaceChildren();
    const plain=lines.filter(line=>!line.tokens.length);
    if (!automatic.length && plain.length) {
      const parsed=await parse(plain.map(l=>l.text));
      if (!parsed) return;
      plain.forEach((line,i)=>{ line.tokens=parsed[i] || []; });
      automatic.push(...verbMatches(lines,table,false,underline));
    }
    if (!automatic.length) status.textContent=cells.size ? 'No clear verbs. Tap the first and last characters.' : 'No visible Japanese text on this side.';
    renderVerbs(body,automatic);
  }
  async function lookup(line,start,end) {
    cancel();
    first=null;
    highlight(line,start,end);
    reset.hidden=false;
    body.replaceChildren();
    const text=line.text.slice(start,end);
    if (!/^[\p{Unified_Ideograph}々ぁ-ゖァ-ヺー]{2,40}$/u.test(text)) {
      status.textContent='Select one verb including its endings.';
      return;
    }
    const tokens=line.tokens.filter(t=>t.start===start && t.end<=end)
      .map(t=>({...t,start:0,end:t.end-start}));
    const check=words=>verbMatches([{text,tokens:words}],table,true);
    let matches=check(tokens);
    if (!matches.length) {
      status.textContent='Checking the selected verb…';
      const parsed=await parse([text]);
      if (!parsed) return;
      matches=check(parsed[0] || []);
    }
    if (!matches.length) {
      status.textContent='No unique match. Try selecting just the verb and its endings.';
      return;
    }
    status.textContent='Tap two characters to check another verb.';
    renderVerbs(body,[{...matches[0],before:line.text.slice(0,start),after:line.text.slice(start+matches[0].surface.length)}]);
  }
  textBox.onclick=event=>{
    const point=cells.get(event.target);
    if (!event.isTrusted || !valid() || !point) return;
    const {line,index}=point;
    if (!first || line!==first.line) {
      cancel();
      first=point;
      highlight(line,index,index+1);
      status.textContent='Now tap the last character.';
    } else {
      const lo=Math.min(first.index,index), hi=Math.max(first.index,index);
      lookup(line,lo,hi+(line.text.codePointAt(hi)>0xffff ? 2 : 1));
    }
  };
  const line=selected && lines.find(l=>l.text.includes(selected));
  if (line) {
    const start=line.text.indexOf(selected);
    lookup(line,start,start+selected.length);
    marked[0]?.scrollIntoView({block:'nearest'});
  } else showAll();
}
