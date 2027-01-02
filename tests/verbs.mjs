// Test the shipped matcher against explicit examples, not its own generated forms.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const code=readFileSync(new URL('../MigakuPopupExtended.user.js',import.meta.url),'utf8');
const start=code.indexOf('function verbForms()');
const end=code.indexOf('function renderVerbs(',start);
assert.ok(start>0 && end>start);
const {match,run,load}=new Function(code.slice(start,end)+';return {match:verbForms(),run:verbMatches,load:verbLexicon}')();

const cases=[
  ['稼ぐ','稼げる','Potential'],['稼ぐ','稼げない','Potential|Negative','v5g'],
  ['稼ぐ','稼げれば','Potential|Conditional ば'],['稼ぐ','稼げたら','Potential|たら-form'],
  ['稼ぐ','稼げ','Imperative'],['稼ぐ','稼げば','Conditional ば'],
  ['読む','読めた','Potential|Past'],['買う','買えます','Potential|Polite'],
  ['書く','書けませんでした','Potential|Polite|Negative|Past'],
  ['話す','話せなかった','Potential|Negative|Past'],['待つ','待てる','Potential'],
  ['死ぬ','死ねない','Potential|Negative'],['遊ぶ','遊べて','Potential|て-form'],
  ['帰る','帰れない','Potential|Negative'],['泳ぐ','泳げる','Potential'],
  ['読む','読めている','Potential|て-form|ている'],
  ['抑える','抑えておかない','て-form|ておく|Negative','v1'],
  ['書く','書いておかなかった','て-form|ておく|Negative|Past'],
  ['読む','読んでおかなくても','て-form|ておく|Negative|て-form|ても'],
  ['応援する','応援しなければいけない','Must|なければ + いけない'],
  ['行く','行かなければならない','Must|なければ + ならない'],
  ['帰る','帰らなくてはいけない','Must|なくては + いけない'],
  ['見る','見なくてはならなかった','Must|なくては + ならなかった|Past'],
  ['書く','書かないといけません','Must|ないと + いけません|Polite'],
  ['言う','言わなければなりませんでした','Must|なければ + なりませんでした|Polite|Past'],
  ['する','せねばならない','Must|ねば + ならない'],
  ['来る','来なきゃだめ','Must|なきゃ + だめ'],
  ['寝る','寝なくちゃいけない','Must|なくちゃ + いけない'],
  ['読む','読まなきゃ','Conditional (short)|なきゃ'],
  ['見せる','見せなくちゃ','Conditional (short)|なくちゃ'],
  ['準備する','準備しておかないといけない','て-form|ておく|Must|ないと + いけない'],
  ['する','してはならない','Must not|ては + ならない'],
  ['帰る','帰ってはいけない','Must not|ては + いけない'],
  ['食べる','食べちゃいけません','Must not|ちゃ + いけません|Polite'],
  ['飲む','飲んではいけなかった','Must not|では + いけなかった|Past'],
  ['泳ぐ','泳いじゃダメ','Must not|じゃ + ダメ'],
  ['遊ぶ','遊んじゃだめです','Must not|じゃ + だめです|Polite'],
  ['待つ','待たなくてもいい',"Don't have to|なくても + いい"],
  ['行く','行かなくていい',"Don't have to|なくて + いい"],
  ['する','しないでもいい',"Don't have to|ないでも + いい"],
  ['使う','使ってもいい','OK to|ても + いい'],
  ['読む','読んでもいいです','OK to|でも + いいです|Polite'],
  ['言う','言わないでください','Negative|Request'],
  ['出す','出せ','Imperative'],['待つ','待て','Imperative'],['食べる','食べろ','Imperative'],
  ['する','しろ','Imperative'],['来る','来い','Imperative'],['くる','こい','Imperative'],
  ['ケンカする','ケンカして','て-form'],['できる','できなければ','Negative|Conditional ば'],
  ['立つ','立ってる','て-form|ている (short)'],
  ['食べる','食べる','Plain'],['話す','話してて','て-form|ている (short)|て-form'],
  ['聞く','聞きもしない','Stem|も + する|Negative'],['見る','見もしなかった','Stem|も + する|Negative|Past'],
  ['飛ぶ','飛んじまう','て-form|てしまう (short)'],['行く','行っちまった','て-form|てしまう (short)|Past'],
  ['食べる','食べちゃった','て-form|てしまう (short)|Past'],['読む','読んじゃった','て-form|てしまう (short)|Past'],
  ['越す','越してきた','て-form|てくる|Past'],['切る','切らなくても','Negative|て-form|ても'],
  ['出来る','出来なかった','Negative|Past','v1'],
  ['見る','見たいです','Want to|Polite'],['読む','読みたくなかったです','Want to|Negative|Past|Polite'],
  ['聞く','聞いていないです','て-form|ている|Negative|Polite'],
  ['買う','買った','Past'],['買う','買わない','Negative'],['待つ','待って','て-form'],
  ['帰る','帰った','Past'],['切る','切った','Past'],['着る','着た','Past'],
  ['行く','行って','て-form'],['行く','行った','Past'],['聞く','聞いた','Past'],
  ['泳ぐ','泳いだ','Past'],['遊ぶ','遊んで','て-form'],['読む','読んだ','Past'],
  ['死ぬ','死んで','て-form'],['話す','話した','Past'],['読む','読まない','Negative'],
  ['食べる','食べませんでした','Polite|Negative|Past'],['する','しなかった','Negative|Past'],
  ['来る','来なければ','Negative|Conditional ば'],['くる','きました','Polite|Past'],
  ['来る','来よう','Volitional'],['勉強する','勉強しましょう','Polite|Volitional'],
  ['待つ','待とう','Volitional'],['待つ','待てば','Conditional ば'],['寝る','寝たら','たら-form'],
  ['食べる','食べていました','て-form|ている|Polite|Past'],
  ['落ちる','落ちていたり','て-form|ている|たり-form'],
  ['落ちる','落ちていたりして','て-form|ている|たり-form|する|て-form'],
  ['落ちる','落ちていたら','て-form|ている|たら-form'],
  ['帰る','帰ってきたら','て-form|てくる|たら-form'],
  ['待つ','待ってたら','て-form|ている (short)|たら-form'],
  ['飛ぶ','飛んじまったら','て-form|てしまう (short)|たら-form'],
  ['見る','見てなかったら','て-form|ている (short)|Negative|Conditional たら'],
  ['読む','読んだら','たら-form'],
  ['言う','言ってみたら','て-form|てみる|たら-form'],
  ['買う','買っておいたら','て-form|ておく|たら-form'],
  ['出る','出ても','て-form|ても'],
  ['読む','読んでも','て-form|ても'],
  ['待つ','待っていても','て-form|ている|て-form|ても'],
  ['教える','教えてくれた','て-form|てくれる|Past'],
  ['読む','読んでくれ','て-form|てくれる|Request'],
  ['待つ','待ってくれません','て-form|てくれる|Polite|Negative'],
  ['見る','見てもらう','て-form|てもらう'],
  ['聞く','聞いてもらいました','て-form|てもらう|Polite|Past'],
  ['読む','読んでもらったり','て-form|てもらう|たり-form'],
  ['する','してもらわない','て-form|てもらう|Negative'],
  ['見せる','見せてあげた','て-form|てあげる|Past'],
  ['言う','言ってくれなかったら','て-form|てくれる|Negative|Conditional たら'],
  ['読む','読んだりした','たり-form|する|Past'],
  ['読む','読んでたり','て-form|ている (short)|たり-form'],
  ['遊ぶ','遊んでいたりします','て-form|ている|たり-form|する|Polite'],
  ['見る','見ていなかったり','て-form|ている|Negative|たり-form'],
  ['食べる','食べておいたり','て-form|ておく|たり-form'],
  ['する','しなかったり','Negative|たり-form'],
  ['飲む','飲んじゃったり','て-form|てしまう (short)|たり-form'],
  ['稼ぐ','稼げたり','Potential|たり-form'],
  ['見る','見ていなかった','て-form|ている|Negative|Past'],
  ['読む','読んでる','て-form|ている (short)'],
  ['する','してた','て-form|ている (short)|Past'],
  ['話す','話したくなかった','Want to|Negative|Past'],['言う','言ってみた','て-form|てみる|Past'],
  ['書く','書いておきます','て-form|ておく|Polite'],['読む','読んでください','て-form|Request'],
  ['忘れる','忘れてしまった','て-form|てしまう|Past'],['買う','買わせた','Causative|Past'],
  ['泳ぐ','泳がせる','Causative'],['食べる','食べさせられなかった','Causative|られる|Negative|Past'],
  ['読む','読ませられました','Causative|られる|Polite|Past'],['する','させて','Causative|て-form'],
  ['来る','来させられた','Causative|られる|Past'],['起きる','起きながら','ながら'],
  ['食べる','食べられる','られる'],['分かる','分からなかった','Negative|Past'],
  ['帰る','帰られました','れる|Polite|Past'],['考える','考えられます','られる|Polite'],
  ['来る','来られた','られる|Past'],['する','された','れる|Past'],['書く','書かれた','れる|Past'],
  ['変える','変えた','Past','v1'],['入る','入っていた','て-form|ている|Past','v5r'],
  ['伝わる','伝わった','Past','動詞-一般-五段-ラ行'],['進める','進めた','Past','動詞-一般-下一段-マ行']
];
for (const [lemma,surface,tags,pos='verb'] of cases) {
  assert.deepEqual(match(lemma,pos,surface),tags.split('|'),surface);
}
for (const ending of 'する して した します しました しない しなかった している していた してる してた'.split(' ')) {
  assert.ok(match('落ちる','v1','落ちていたり'+ending),ending);
}
const reject=[
  ['読む','読んたら'],['読む','読んても'],['落ちる','落ちていだら'],
  ['読む','読んでもら'],['言う','言ってくれった'],['する','してもらいた'],
  ['聞く','聞いてもらない'],['見せる','見せてあげっ'],['読む','読んでてら'],
  ['落ちる','落ちているり'],['落ちる','落ちていだり'],['落ちる','落ちていたりし'],
  ['読む','読んたり'],['落ちる','落ちていたりしたり'],['落ちる','落ちていたり','noun'],
  ['飲む','飲んちゃだめ'],['食べる','食べじゃいけない'],['書く','書いてならない'],
  ['帰る','帰らなければならません'],['する','しねばならない'],['行く','行かないといけ'],
  ['読む','読んでよかった'],['行く','行かなくてよかった'],['言う','言ってはいけなく'],
  ['食べる','食べ'],['食べる','食べたく'],['食べる','食べじゃった'],
  ['食べる','食べれる'],['読む','読めたい'],['読む','読まされた'],['読む','読んちゃった'],
  ['稼ぐ','稼ける'],['稼ぐ','稼げる','v5k'],['稼ぐ','稼げる','noun'],
  ['稼ぐ','稼げように'],['稼ぐ','稼げれる'],['来る','来れる'],['する','すれる'],
  ['見る','見たそう'],['見る','見っちゃった'],['行く','行いた'],['書く','書った'],
  ['来る','来った'],['来る','来た','v5r'],['する','すった'],['切る','切た'],
  ['読む','詠んだ'],['売る','売った',''],['入る','入れた'],['食べる','食べた','noun'],
  ['食べる','食べた','verb,noun'],['読む','読んだ','v5k'],['見る','見た','v5r'],
  ['出来る','出来た','形容詞'],['食べる,食う','食べた'],['みる','みたい'],['ある','あった'],
  ['','でした'],['思う','思われていま'],['書く','書いてXYZ'],['問う','問った']
];
for (const [lemma,surface,pos='verb'] of reject) assert.equal(match(lemma,pos,surface),undefined,surface);
const line=(text,...entries)=>({text,tokens:entries.map(([form,lemma,pos='verb'])=>{
  const start=text.indexOf(form);
  return {start,end:start+form.length,lemma,pos};
})});
const fish=line('昨日は魚を食べていましたよ。',['魚','魚','noun'],['食べ','食べる'],['いま','いる']);
const got=run([fish,fish]);
assert.deepEqual(got,[{before:'昨日は魚を',after:'よ。',surface:'食べていました',lemma:'食べる',
  tags:['て-form','ている','Polite','Past']}]);
assert.deepEqual(run([line('歩いて、帰った。',['歩い','歩く'],['帰っ','帰る'])]).map(x=>x.surface),['歩いて','帰った']);
const quote=run([line('一度だけ言ってみたかったセリフ',['言っ','言う'],['み','みる'])]);
assert.deepEqual(quote,[{lemma:'言う',before:'一度だけ',surface:'言ってみたかった',after:'セリフ',
  tags:['て-form','てみる','Want to','Past']}]);
assert.equal(run([line('食べたかったのに',['食べ','食べる'])])[0].surface,'食べたかった');
assert.equal(run([line('帰っていたんだよ。',['帰っ','帰る'])])[0].surface,'帰っていた');
assert.deepEqual(run([line('食べておいたり',['食べ','食べる'])]).map(x=>x.surface),['食べておいたり']);
for(const text of ['食べたくなる','食べておいたりし','食べてんだ','食べたがってた','食べねえ','食べているXYZ']) {
  assert.deepEqual(run([line(text,['食べ','食べる'])]),[],text);
}
assert.deepEqual(run([line('食べ',['食べ','食べる']),line('ていた。'),line('食べた。')]),[]);
console.log('Verb tests passed:',cases.length,'forms,',reject.length,'rejections, plus split tokens and boundaries.');

// Exercise the released dictionary without any parser output.
// These are full lines, not pre-segmented dictionary lookups.
const table=await load();
assert.equal(table,'\n'+readFileSync(new URL('../src/verb-lexicon.txt',import.meta.url),'utf8'));
const examples=[
  ['屋根が落ちていたら危ない。','落ちていたら'],
  ['本を読んだら分かる。','読んだら 分かる'],
  ['聞いても答えてくれない。','聞いても 答えてくれない'],
  ['今すぐ止まれ！','止まれ'],
  ['弟に見せてあげました。日本語を教えてもらった。','見せてあげました 教えてもらった'],
  ['行ったら。読んでもら。食べてくれった。聞いてもらえな。',''],
  ['屋根が落ちていたりして','落ちていたりして'],
  ['本を読んだり書いたりする。','読んだり 書いたりする'],
  ['人は住んでいないんですけどもう屋根が落ちていたりして心配なくらい壊れていますね','住んでいない 落ちていたりして 壊れています'],
  ['落ちていたりし。落ちていたりしそう。当たり前。行ったりして。',''],
  ['力を抑えておかないと暴走するし','抑えておかない 暴走する'],
  ['勉強しなければいけないと思っていたんだけれど','勉強しなければいけない 思っていた'],
  ['早く帰らなくてはいけない。まだ帰ってはいけない。','帰らなくてはいけない 帰ってはいけない'],
  ['ここで泳いじゃダメだよ。書かなくても良い。','泳いじゃダメだ 書かなくても良い'],
  ['友達とケンカして腹が立ってる。大声で叫びたい。','ケンカして 立ってる 叫びたい'],
  ['本当だと言うのなら、証拠を出せ！それができなければ、原因を排除するまでだ！','言う 出せ できなければ 排除する'],
  ['出せ。出せるかな。','出せる'],
  ['一億円稼げるように。','稼げる'],
  ['あと１０００円稼げた。','稼げた'],
  ['日本語が話せるようになった。','話せる'],
  ['本が読めた。外で遊べない。','読めた 遊べない'],
  ['稼げるみたい。聞けそう。来れる。',''],
  ['彼は反抗するばかりで、私の言う事も聞きもしない。困った人だ。','反抗する 言う 聞きもしない 困った'],
  ['表情が変わらなくてよく分からない人だ。','変わらなくて 分からない'],
  ['風で家が飛んじまうよ～。','飛んじまう'],
  ['波乗ると、気分が下がって聞こえるんだよ。','下がって 聞こえる'],
  ['電車乗ると、音が聞こえるんだよ。','乗る 聞こえる'],
  ['川を研究しててさ、それで隣に越してきた感じ','研究してて 越してきた'],
  ['集中して漢字の勉強をする','集中して する'],
  ['先輩はどう思ってるんだろ…','思ってる'],
  ['紙を切らなくても、空気が抜けるの','切らなくても 抜ける'],
  ['野菜が食べられる。','食べられる'],
  ['店が出来た。','出来た'],
  ['初めての店。嫌いじゃないけど好きでもない。',''],
  ['行った。',''], // also 行う. Without a trusted lemma, abstain.
  ['聞き取れない。食べたくなる。読んだXYZ。','聞き取れない'],
  ['食べる','']
];
for (const [text,expected] of examples) {
  const values=expected ? expected.split(' ') : [];
  assert.deepEqual(run([line(text)],table).map(v=>v.surface),values,text);
  assert.deepEqual(run([line('人は'+text,['人','人','noun'])],table).map(v=>v.surface),
    text==='食べる'?['食べる']:values,text);
}
assert.equal(run([line('行った。',['行っ','行く'])],table)[0].lemma,'行く');
assert.deepEqual(run([line('食べた。',['食べた','食べる','noun'])],table),[]);
assert.equal(run([line('研究しててさ',['研究','研究','noun'],['し','する'])],table)[0].lemma,'研究する');
assert.equal(run([line('聞きもしない',['聞き','聞き','noun'],['し','する'])],table)[0].lemma,'聞く');
assert.equal(run([line('駅に立ってる。',['立','立','noun'])],table)[0].lemma,'立つ');
console.log('Full-line tests passed with missing and partial Migaku tags.');

// Explicit selections establish both boundaries, even with no useful tag.
const exact=(text,...tokens)=>run([line(text,...tokens)],table,true);
for (const tokens of [[],[['落ち','落ちる','v1'],['て','て','助詞'],['い','いる','verb']],
    [['落ち','落ち','noun']]]) {
  const marks=[];
  run([line('屋根が落ちていたりして',...tokens)],table,false,(l,a,b)=>marks.push(l.text.slice(a,b)));
  assert.deepEqual(marks,['落ちていたりして']);
  assert.deepEqual(exact('落ちていたり',...tokens),[{lemma:'落ちる',surface:'落ちていたり',
    tags:['て-form','ている','たり-form'],before:'',after:''}]);
}
assert.deepEqual(exact('行ったりして'),[]);
assert.deepEqual(exact('行ったら'),[]);
assert.deepEqual(exact('行ったら',['行っ','行く'])[0].tags,['たら-form']);
assert.deepEqual(exact('落ちていたら')[0].tags,['て-form','ている','たら-form']);
assert.deepEqual(exact('教えてもらったら')[0].tags,['て-form','てもらう','たら-form']);
assert.deepEqual(exact('落ちていたりし'),[]);
// Some cards use the inflected spelling as their dictionary headword.
for (const tokens of [[], [['稼げる','稼ぐ','v5g']], [['稼げる','稼げる','v1']], [['稼げ','稼げる']], [['稼','稼','noun']]]) {
  const [hit]=run([line('一億円稼げるように願う。',...tokens)],table);
  assert.deepEqual(hit,{lemma:'稼ぐ',surface:'稼げる',tags:['Potential'],before:'一億円',after:'ように願う。'});
  assert.deepEqual(exact('稼げる',...tokens),[{...hit,before:'',after:''}]);
}
assert.deepEqual(exact('読めない',['読め','読める','v1'])[0].tags,['Potential','Negative']);
for (const word of ['開ける','抜ける','入れる','見える','分かれる','聞こえる']) {
  assert.deepEqual(exact(word),[{lemma:word,surface:word,tags:['Plain'],before:'',after:''}]);
}
assert.deepEqual(run([line('架空稼げる。')],table),[]);
assert.deepEqual(run([line('稼げる。',['稼げる','稼げる','noun'])],table),[]);
const underlined=[];
run([line('十万円稼げるように願う。')],table,false,(l,a,b)=>underlined.push(l.text.slice(a,b)));
assert.deepEqual(underlined,['稼げる','願う']);
for (const [text,lemma] of [['しなければいけないと','する'],['応援しなければいけないと','応援する']]) {
  assert.deepEqual(exact(text),[{lemma,surface:text.slice(0,-1),tags:['Must','なければ + いけない'],before:'',after:'と'}]);
}
assert.deepEqual(exact('抑えておかないと')[0].tags,['て-form','ておく','Negative']);
assert.deepEqual(exact('行っちゃいけない'),[]); // 行く or 行う, no trusted reading
assert.deepEqual(exact('行っちゃいけない',['行っ','行く'])[0].tags,['Must not','ちゃ + いけない']);
for (const [surface,lemma,tags] of [
  ['抑えて','抑える',['て-form']],['抑えておかない','抑える',['て-form','ておく','Negative']],
  ['しなければいけない','する',['Must','なければ + いけない']],
  ['やらなきゃいけない','やる',['Must','なきゃ + いけない']],
  ['立ってる','立つ',['て-form','ている (short)']],['言う','言う',['Plain']],
  ['出せ','出す',['Imperative']],['できなければ','できる',['Negative','Conditional ば']],
  ['排除する','排除する',['Plain']],['してた','する',['て-form','ている (short)','Past']]
]) {
  assert.deepEqual(exact(surface),[{surface,lemma,tags,before:'',after:''}]);
}
assert.equal(exact('立ってる',['立ってる','立','noun'])[0].lemma,'立つ');
for (const text of ['立っ','腹が立ってる','立ってるんだろ','言うのなら','出せ！','行った','できなけれ','食べたくなる']) {
  assert.deepEqual(exact(text),[],text);
}
console.log('Selected verb checks passed for complete forms, partial selections and ambiguity.');

// Check the labels the user actually sees, including the single-tag case.
const renderEnd=code.indexOf('function selectedCardVerb(',end);
assert.ok(renderEnd>end);
const element=(tag,cls,text)=>({tag,text,children:[],append(...items){this.children.push(...items);}});
const render=new Function('createElement',code.slice(code.indexOf('function potentialForm(',start),renderEnd)+';return renderVerbs;')(element);
function displayed(result) {
  const body=element();
  render(body,[result]);
  return body.children[0].children[0].children.map(node=>node.text);
}
assert.deepEqual(displayed(exact('持って')[0]),['持つ','て-form']);
assert.deepEqual(displayed(exact('落ちていたり')[0]),['落ちる','て-form','ている','たり-form']);
assert.deepEqual(displayed(exact('落ちていたりして')[0]),['落ちる','て-form','ている','たり-form','する → して']);
assert.deepEqual(displayed(exact('読んでもいい')[0]),['読む','OK to','でも + いい']);
assert.deepEqual(displayed(exact('稼げたりした')[0]),['稼ぐ','Potential','たり-form','する','Past']);
const notes = element();
render(notes,['飛んじまったら','待ってたら','待っていても'].map(s=>exact(s)[0]));
const messages=notes.children.flatMap(row=>row.children.filter(n=>n.tag==='small').map(n=>n.text));
assert.ok(messages.includes('Full form · 飛んでしまったら'));
assert.ok(messages.includes('Full form · 待っていたら'));
assert.ok(messages.some(text=>text.includes('even if')));
assert.ok(!messages.some(text=>text.includes('なくても')));
assert.deepEqual(displayed(exact('稼げる')[0]),['稼ぐ','Potential (can)']);
assert.deepEqual(displayed(exact('聞き取れない')[0]),['聞き取る','Potential (can’t)','Negative']);
assert.deepEqual(displayed(exact('読めなかった')[0]),['読む','Potential (couldn’t)','Negative','Past']);
assert.deepEqual(displayed(run([line('兄に持って行った。')],table)[0]),['持つ','て-form']);
assert.deepEqual(displayed(exact('読んで')[0]),['読む','て-form']);
assert.deepEqual(displayed(exact('話してて')[0]),['話す','ている (short)','て-form']);
console.log('Verb display checks passed for simple and chained て-forms.');

// Underline exact occurrences before grouping the results. Leave an
// ambiguous spelling alone even if another line has a matching verb tag.
const lines=[line('２個ずつ分けて'),line('本を読んで、また読んで。'),line('行った。'),line('行った。',['行っ','行く'])];
const ranges=[];
const grouped=run(lines,table,false,(line,start,end)=>ranges.push([lines.indexOf(line),start,end]));
assert.deepEqual(ranges,[[0,4,7],[1,2,5],[1,8,11],[3,0,3]]);
assert.deepEqual(grouped.map(item=>item.surface),['分けて','読んで','行った']);
console.log('Verb underline checks passed for repeated forms and identical lines with different tags.');
