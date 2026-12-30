// Checks the merge. Run: node check.js [folder with model/ and MAP.md] [folder that holds the sources' folders; default: the parent of this one]   Exit 0 = every check passed.
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const D=path.resolve(process.argv[2]||__dirname),I=path.resolve(process.argv[3]||path.join(__dirname,'..')),M=D+'/model/';
const read=f=>fs.readFileSync(f,'utf8'),sha=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
let failed=0;const report=(name,bad,info)=>{console.log(`${bad.length?'FAIL':'ok  '} ${name}: ${info}`);bad.slice(0,20).forEach(b=>console.log('       '+b));failed+=bad.length?1:0};
const CMD=I+'/1005-ios-interaction-parity/astra-1005-canonical/',GVD=I+'/0-fable-localica-glass-variants-d-1224/',FSD=I+'/0-fable-localica-fluid-spec-f-1223/';
const SRC={GV:[GVD+'GLASS-VARIANTS-MODEL.md','e3f11b7a989aaa4990515450c94dae34bf8d63e645b89266fea30d81fde72776'],CM:[CMD+'CANONICAL-MODEL.md','ad0ae49b01603c9994e3a97373fe317addfa31ad9b7caffa8c82a7f2f42c4f28'],FS:[FSD+'FLUID-SPEC.md','87191e56ad550a60fa90696e4c0db6af04fed323bc5039149f99fab838486f3c']};
const OTHER=[[CMD+'BRANCHES.tsv','42450339d8c7b2eec42c5f99b8c9e1ba0f63b6f96c8bf4f5d7c226629d38618c'],[FSD+'reference-twin.js','58553ae1b9dd43a2defe6c21effd1fd2d6c8ed8a1f48cc17005e40d4e4b478ac'],[FSD+'reference-twin.out','a19344f2be641c7ef579a5e8ca310dacee6856f836c4817cb7cb709a08ecbf5f'],[M+'twin/reference-twin.js','22f9de420427444dde72b0336f053057a982cff4c3b59ae464e199e09116f06c'],[M+'twin/reference-twin.out','2283e61b6b5050a2fb5c73b65e0be2ae419913bf5d3b2728a0918588df0d3a08']];
report('1 sources and twin are the approved files',[...Object.values(SRC),...OTHER].filter(([f,h])=>sha(f)!==h).map(x=>x[0]),`${3+OTHER.length} sha256 values`);
const S=Object.fromEntries(Object.entries(SRC).map(([k,v])=>[k,read(v[0]).split('\n')]));
const T={},row={};for(const f of fs.readdirSync(M))if(f.endsWith('.md'))T[f.slice(0,-3)]=read(M+f);
for(const f in T)for(const l of T[f].split('\n')){const m=/^\| (\S+) \|/.exec(l);if(m&&!(f==='10-popup'&&/^G/.test(m[1])))row[m[1]]??=l}
const map=read(D+'/MAP.md');

// MAP rows: which row covers each source line, and the files it names
const cover={GV:[],CM:[],FS:[]};let cur=null,inNum=false;const listed={},badPlace=[],noReason=[];
for(const l of map.split('\n')){const h=/^## .*\((GV|CM|FS)\)$/.exec(l);if(/^## /.test(l)){cur=h&&h[1];inNum=/^## Numbers/.test(l)}
 const c=l.split('|').map(x=>x.trim());
 if(cur&&/^\d+(-\d+)?$/.test(c[2]||'')){const [a,b=a]=c[2].split('-').map(Number),drop=/^\*\*dropped:\*\*/.test(c[4]),files=drop?[]:[...c[4].matchAll(/(?<![\w-])(\d\d-[a-z-]+|README|tables)(?![\w-])/g)].map(m=>m[1]);
  if(drop?c[4].length<25:!files.length&&!/^same value at \d/.test(c[4]))noReason.push(l);for(const f of files)if(!T[f])badPlace.push(f+' in '+l);
  for(let n=a;n<=b;n++)(cover[cur][n]??=[]).push({drop,files})}
 if(inNum&&/^(GV|CM|FS):\d+$/.test(c[1]||'')){listed[c[1]]=new Set(c[2].split(', ').map(x=>String(Number(x))));if(!c[3]||c[3]==='null')noReason.push(l)}}
const lost=[],twice=[];let nl=0;for(const s in S)S[s].forEach((l,i)=>{if(!l.trim()||/^\| ?:?-{2}/.test(l)||/^```/.test(l))return;nl++;const c=cover[s][i+1];if(!c)lost.push(`${s}:${i+1} ${l.slice(0,80)}`);else if(c.length>1)twice.push(s+':'+(i+1))});
report('2 every source line has one MAP row',[...lost,...twice],`${nl} lines`);
report('3 every MAP row names an existing part or gives a reason',[...badPlace,...noReason],'places and reasons');

// ids
const lines=map.split('\n'),br=read(OTHER[0][0]).trim().split('\n').slice(1).map(l=>l.split('\t')[0]);
report('4 every branch row has a place or reason',br.filter(b=>!lines.some(l=>l.startsWith(`| ${b} |`)&&/\| (\d\d-|\*\*dropped:)[^|]{4,} \|$/.test(l))),`${br.length} rows`);
const gv=S.GV.map((l,i)=>[/^\| (\d\.\d+\.\d+[a-z]?|G\d+) \|/.exec(l)?.[1],i+1]).filter(([id,n])=>id&&!cover.GV[n]?.[0].drop);
const once=gv.filter(([id])=>Object.entries(T).filter(([k])=>!(k==='10-popup'&&/^G/.test(id))).flatMap(([,x])=>x.split('\n')).filter(l=>l.startsWith(`| ${id} |`)).length>1).map(x=>x[0]);
report('6 no GV row is stated twice',once,'one row per id (10-popup has its own G ids, those of its §16)');
const fsh=S.FS.map(l=>/^#+ (\d+(?:\.\d+)?)\.? /.exec(l)?.[1]).filter(x=>x&&+x.split('.')[0]>=1&&+x.split('.')[0]<=14||x==='16');
report('7 FS section numbers 1 to 14 and 16 are headings of 10-popup',fsh.filter(n=>!new RegExp(`^#+ §?${n.replace('.','\\.')}\\.? `,'m').test(T['10-popup'])),`${fsh.length} headings`);

// numbers
const nums=t=>{t=t.replace(/`[^`\n]*`/g,m=>/[\/_]/.test(m)?' ':m).replace(/\b[\w./-]+\.(kt|md|tsv|json|txt|js)\b[:\d,\-– ]*/gi,' ').replace(/\]\([^)]*\)/g,'] ').replace(/\b0x[0-9a-f]+/gi,' ').replace(/\b(GV|CM|FS|SPEC|E5|E2)\s?:\s?[\d–\-, ]+/g,' ').replace(/\b20\d\d-\d\d-\d\d\b/g,' ').replace(/\b[0-9a-f]{7,64}\b/g,m=>/[a-f]/.test(m)?' ':m)
 .replace(/§+\s?\d+(\.\d+)*[a-z]?/g,' ').replace(/\b(twin|contract|section|rows?|question|item|decision|condition|part|table)\s+[\d.]+[a-z]?(( ?, | and | to | or )[\d.]+[a-z]?)*/gi,' ').replace(/−/g,'-').replace(/·10\^/g,'e').replace(/(\d)\s?[×x]\s?10\^/g,'$1e');
 return new Set([...t.matchAll(/(?<![A-Za-z_\d.#])(\d*\.?\d+(?:e-?\d+)?)(?![\d]|\.\d)/g)].map(m=>String(Number(m[1]))))};
const N=Object.fromEntries(Object.entries(T).map(([k,t])=>[k,nums(t)])),tree=new Set(Object.values(N).flatMap(s=>[...s]));
const value=(s,l)=>{if(!/^\|/.test(l))return l;const k=l.split(/(?<!\\)\|/).slice(1,-1);k.shift();if(s!=='CM'&&k.length>1)k.pop();return k.join(' | ')};
const settled=(s,l)=>/^\|/.test(l)&&(s==='GV'?/\|\s*[XPD]\b[^|]*\|[^|]*\|\s*$/:s==='CM'?/\|\s*[FV]\b/:/\((?:X|D)\b|\|\s*(?:X|D)\b/).test(l);
const cell=l=>l.split(/(?<!\\)\|/).slice(1,-1).map(x=>x.trim()),rowBad=[],tagBad=[];let tags=0;
for(const [id,n] of gv){const l=S.GV[n-1],r=row[id];if(!r){rowBad.push(`${id} is not stated`);continue}if(id[0]==='G')continue;
 const h=nums(r),x=[...nums(value('GV',l))].filter(v=>!h.has(v));if(x.length)rowBad.push(`${id} lacks ${x}`);
 const from=cell(l).at(-2),to=cell(r).at(-2);if(!/^([XPD]\b|open)/.test(from))continue;tags++;const o=/fixture|open/i.test(from);if(o!==/open/.test(to)||!/^(settled|open)/.test(to))tagBad.push(`${id}: ${from} => ${to}`)}
report('5 every kept GV row is stated, with all its numbers in that row',rowBad,`${gv.length} ids; the rows G1 to G21 were reworded and are checked for presence only`);
report('5b GV tags: X, P, D became settled; fixture or open stays marked open',tagBad,`${tags} tagged rows`);
const miss=[],stale=[];let st=0,sIn=0,sList=0,n=0,here=0,dropped=0,li=0;const far=[];
for(const s in S)S[s].forEach((l,i)=>{if(!l.trim()||/^#/.test(l))return;const k=s+':'+(i+1),f=(cover[s][i+1]?.[0].files||[]),z=settled(s,l),v=nums(value(s,l));
 for(const x of v){n++;if(z)st++;if(tree.has(x)){if(z)sIn++;f.some(g=>N[g]?.has(x))?here++:cover[s][i+1]?.[0].drop?dropped++:far.push([k,x,z])}else if(listed[k]?.has(x)){li++;if(z)sList++}else miss.push(`${k} ${x}`)}
 for(const x of listed[k]||[])if(!v.has(x)||tree.has(x))stale.push(`${k} ${x}`)});
report('8 every number of the sources is in the tree or listed in MAP',miss,`${n} numbers in value cells and sentences: ${here} in the named part, ${far.length} in another part, ${dropped} of dropped lines that the tree has anyway, ${li} listed. Rows tagged settled: ${st} numbers, ${sIn} in the tree, ${sList} listed`);
{const g={};for(const [k,x,z] of far)(g[k+(z?' (settled)':'')]??=[]).push(x);console.log('     in another part than MAP names (to read by eye): '+Object.entries(g).map(([k,v])=>k+' '+v.join(' ')).join('; '))}
report('9 the list of numbers in MAP is exact',stale,`${Object.values(listed).reduce((a,s)=>a+s.size,0)} entries`);

// tree itself
const links=[];for(const f in T)for(const m of T[f].matchAll(/\]\(([^)#]+)(#[^)]*)?\)/g))if(!/^https?:/.test(m[1])&&!fs.existsSync(M+m[1]))links.push(f+' -> '+m[1]);
report('10 links inside the tree resolve',links,'relative links');
// not against FS: its figures changed on 2026-12-30 (CONFLICTS.md, items 11 and 13)
const v94=s=>(s.split('\n').find(l=>/^\| 9\.4 \|/.test(l))||'').split(/(?<!\\)\|/)[3]?.trim();
const p94=v94(T['10-popup']);
report('11 row 9.4 is equal in 10-popup and twin/FLUID-SPEC.md',p94&&p94===v94(read(M+'twin/FLUID-SPEC.md'))?[]:['twin/FLUID-SPEC.md'],'one row');
console.log(failed?`RESULT: ${failed} checks failed`:'RESULT: all checks passed');process.exit(failed?1:0);
