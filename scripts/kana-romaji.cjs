// Hepburn-style kana transliteration. Long vowels retain their written vowels (ou, ei, aa...).
const rows=[['あいうえお','a i u e o'],['かきくけこ','ka ki ku ke ko'],['さしすせそ','sa shi su se so'],['たちつてと','ta chi tsu te to'],['なにぬねの','na ni nu ne no'],['はひふへほ','ha hi fu he ho'],['まみむめも','ma mi mu me mo'],['やゆよ','ya yu yo'],['らりるれろ','ra ri ru re ro'],['わをん','wa wo n'],['がぎぐげご','ga gi gu ge go'],['ざじずぜぞ','za ji zu ze zo'],['だぢづでど','da ji zu de do'],['ばびぶべぼ','ba bi bu be bo'],['ぱぴぷぺぽ','pa pi pu pe po'],['ぁぃぅぇぉ','a i u e o'],['ゃゅょゎゔ','ya yu yo wa vu']];
const table={};for(const [kana,values] of rows)[...kana].forEach((c,i)=>table[c]=values.split(' ')[i]);
for(const [c,p] of [['き','ky'],['ぎ','gy'],['し','sh'],['じ','j'],['ち','ch'],['ぢ','j'],['に','ny'],['ひ','hy'],['び','by'],['ぴ','py'],['み','my'],['り','ry']])for(const [s,v] of [['ゃ','a'],['ゅ','u'],['ょ','o']])table[c+s]=p+v;
Object.assign(table,{'いぇ':'ye','うぃ':'wi','うぇ':'we','うぉ':'wo','しぇ':'she','じぇ':'je','ちぇ':'che','てぃ':'ti','でぃ':'di','とぅ':'tu','どぅ':'du','てゅ':'tyu','でゅ':'dyu','ふぁ':'fa','ふぃ':'fi','ふぇ':'fe','ふぉ':'fo','ふゅ':'fyu','ゔぁ':'va','ゔぃ':'vi','ゔぇ':'ve','ゔぉ':'vo'});
const phraseOverrides={
 'えっ':'e!', 'あっ':'a!', 'こんにちは':'konnichiwa','こんばんは':'konbanwa','では、また':'dewa, mata','ではまた':'dewa mata','おなまえは？':'onamae wa?',
 'こちらは～さんです':'kochira wa ~san desu','［～は］いかがですか':'[~wa] ikaga desu ka','［～は］ちょっと……':'[~wa] chotto...',
 '［～を］みせてください':'[~wo] misete kudasai','［～を］ください':'[~wo] kudasai','CD':'shii dii','ATM':'ee tii emu'
};
function kanaRomaji(text){if(phraseOverrides[text])return phraseOverrides[text];let s=[...text].map(c=>{let n=c.charCodeAt(0);return n>=0x30a1&&n<=0x30f6?String.fromCharCode(n-0x60):c}).join(''),out='';
 for(let i=0;i<s.length;i++){let c=s[i];if(c==='っ'){let next=table[s.slice(i+1,i+3)]||table[s[i+1]];if(!next)throw Error('Small tsu has no following sound in '+text);out+=next.startsWith('ch')?'t':next[0];continue}if(c==='ー'){let vowel=out.match(/[aeiou](?!.*[aeiou])/);if(!vowel)throw Error('Long mark without vowel in '+text);out+=vowel[0];continue}let pair=s.slice(i,i+2),value=table[pair]||table[c];if(value){if(c==='ん'){let next=table[s.slice(i+1,i+3)]||table[s[i+1]]||'';out+=/^[aeiouy]/.test(next)?"n'":'n'}else{out+=value;if(table[pair])i++}continue}if(/[ぁ-ゖァ-ヶ]/.test(c))throw Error('Unsupported kana '+c+' in '+text);out+=({'［':'[','］':']','（':' (','）':')','／':' / ','、':', ','？':'?','～':'~','―':'~','…':'.'}[c]??c)}return out.replace(/\.{3,}/g,'...').trim()}
module.exports={kanaRomaji};
