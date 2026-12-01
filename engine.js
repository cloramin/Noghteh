const staticSudokuEngine = (() => {
const levels = {easy:'آسان', medium:'متوسط', hard:'سخت', expert:'حرفه‌ای', master:'استاد', extreme:'نهایی'};
const killerLevels=Object.fromEntries(Object.entries(levels).slice(0,4));
const row = i => Math.floor(i / 9);
const col = i => i % 9;
const block = i => Math.floor(row(i)/3)*3 + Math.floor(col(i)/3);
const groups = [row,col,block].map(fn => Array.from({length:9},(_,n)=>Array.from({length:81},(_,i)=>i).filter(i=>fn(i)===n)));
const peers = Array.from({length:81},(_,i)=>new Set([row,col,block].flatMap((fn,j)=>groups[j][fn(i)]).filter(j=>j!==i)));
const options = (board,i) => [1,2,3,4,5,6,7,8,9].filter(n=>![...peers[i]].some(j=>board[j]===n));
function shuffle(list,random=Math.random) {
  for(let i=list.length-1;i>0;i--) {
    const j=Math.floor(random()*(i+1));
    [list[i],list[j]]=[list[j],list[i]];
  }
  return list;
}
function solve(board, limit=2, random=false, cages=[]) {
  const values=board.slice(), results=[];
  if(values.some((n,i)=>n && [...peers[i]].some(j=>values[j]===n))) return results;
  const cageAt=Array(81);
  for(const cage of cages){
    for(const i of cage.cells) cageAt[i]=cage;
    if(!cageFits(values,cage)) return results;
  }
  function search(){
    let cell=-1, candidates;
    for(let i=0;i<81;i++) if(!values[i]){
      const next=cellOptions(values,i,cageAt[i]);
      if(!next.length) return;
      if(cell<0 || next.length<candidates.length){cell=i;candidates=next;}
      if(next.length===1) break;
    }
    if(cell<0){results.push(values.slice());return;}
    for(const n of random?shuffle(candidates,random):candidates){
      values[cell]=n; search(); values[cell]=0;
      if(results.length>=limit) return;
    }
  }
  search(); return results;
}
function cageFits(board,cage,cell=-1,digit=0){
  const used=new Set();
  let sum=0, empty=0;
  for(const i of cage.cells){
    const value=i===cell?digit:board[i];
    if(!value){empty++;continue;}
    if(used.has(value)) return false;
    used.add(value);sum+=value;
  }
  if(!empty) return sum===cage.sum;
  const left=[1,2,3,4,5,6,7,8,9].filter(n=>!used.has(n));
  const min=left.slice(0,empty).reduce((a,b)=>a+b,0);
  const max=left.slice(-empty).reduce((a,b)=>a+b,0);
  return min<=cage.sum-sum&&cage.sum-sum<=max;
}
function cellOptions(board,i,cage){
  const possible=options(board,i);
  return cage?possible.filter(n=>cageFits(board,cage,i,n)):possible;
}
function makeCages(solution,random){
  const remaining=new Set(solution.keys()), cages=[];
  while(remaining.size){
    const cells=[remaining.values().next().value], digits=new Set([solution[cells[0]]]);
    remaining.delete(cells[0]);
    const size=2+Math.floor(random()*3);
    while(cells.length<size){
      const neighbors=[...new Set(cells.flatMap(i=>[i-9,i+9,...(col(i)?[i-1]:[]),...(col(i)<8?[i+1]:[])]))];
      const choices=neighbors.filter(i=>remaining.has(i)&&!digits.has(solution[i]));
      if(!choices.length) break;
      const i=choices[Math.floor(random()*choices.length)];
      cells.push(i);remaining.delete(i);digits.add(solution[i]);
    }
    cells.sort((a,b)=>a-b);
    cages.push({cells,sum:cells.reduce((sum,i)=>sum+solution[i],0)});
  }
  return cages;
}
function dailyPuzzle(date){
  let state=Number(date.replaceAll('-',''))>>>0;
  return puzzle('medium','classic',()=>{
    state=(Math.imul(state,1664525)+1013904223)>>>0;
    return state/4294967296;
  });
}
function hint(board,givens,i,cages=[]){
  if(!Number.isInteger(i)||i<0||i>80) return {n:0,reason:'اول یک خانهٔ خالی انتخاب کن.'};
  if(givens[i]) return {n:0,reason:'این عدد ثابت است. یک خانهٔ خالی انتخاب کن.'};
  if(board[i]) {
    const duplicate=[...peers[i]].some(j=>board[j]===board[i]);
    return {n:0,reason:duplicate?'عدد این خانه در سطر، ستون یا بلوک تکرار شده. اول آن را اصلاح کن.':'برای گرفتن راهنما، یک خانهٔ خالی انتخاب کن.'};
  }
  const cage=cages.find(cage=>cage.cells.includes(i));
  const candidates=cellOptions(board,i,cage);
  if(cage){
    const answers=solve(board,1,false,cages);
    if(!answers.length) return {n:0,reason:'جمع و اعداد ناحیه‌ها را دوباره بررسی کن.'};
    const digits=candidates.map(n=>'۰۱۲۳۴۵۶۷۸۹'[n]).join('، ');
    return {n:answers[0][i],reason:'با توجه به جمع ناحیه، گزینه‌های این خانه: '+digits+'.'};
  }
  if(!candidates.length) return {n:0,reason:'عددهای اطراف هیچ گزینه‌ای برای این خانه باقی نگذاشته‌اند. سطر، ستون و بلوک را بررسی کن.'};
  const answers=solve(board,1);
  if(!answers.length) return {n:0,reason:'با عددهای فعلی، جدول راه‌حل ندارد. عددهای واردشده را مرور کن.'};
  if(candidates.length===1) return {n:candidates[0],reason:'عددهای سطر، ستون و بلوک این خانه را خط بزن. فقط یک گزینه باقی می‌ماند.'};
  for(const [type,units] of groups.entries()){
    const unit=units.find(cells=>cells.includes(i));
    const unique=candidates.find(n=>unit.every(j=>j===i||board[j]||!options(board,j).includes(n)));
    if(unique) return {n:unique,reason:'گزینه‌های خانه‌های خالی این '+['سطر','ستون','بلوک'][type]+' را کنار هم بگذار. یکی از عددها فقط در خانهٔ انتخاب‌شده جا می‌شود.'};
  }
  const digits=candidates.map(n=>'۰۱۲۳۴۵۶۷۸۹'[n]).join('، ');
  return {n:answers[0][i],reason:'گزینه‌های این خانه با توجه به سطر، ستون و بلوک: '+digits+'.'};
}
function logicTier(givens){
  const board=givens.slice(), candidates=board.map((n,i)=>new Set(n?[]:options(board,i)));
  const units=groups.flat();
  let tier=0;
  function place(i,n){
    board[i]=n;
    candidates[i].clear();
    for(const peer of peers[i]) candidates[peer].delete(n);
  }
  while(board.includes(0)){
    const single=candidates.findIndex(set=>set.size===1);
    if(single>=0){place(single,candidates[single].values().next().value);continue;}
    let placed=false;
    for(const unit of units){
      for(let n=1;n<=9;n++){
        const cells=unit.filter(i=>candidates[i].has(n));
        if(cells.length===1){place(cells[0],n);placed=true;break;}
      }
      if(placed)break;
    }
    if(placed)continue;

    let eliminated=false;
    for(const unit of units){
      for(let n=1;n<=9;n++){
        const cells=unit.filter(i=>candidates[i].has(n));
        if(cells.length<2)continue;
        for(const target of peers[cells[0]]){
          if(!unit.includes(target)&&cells.every(i=>peers[i].has(target))&&candidates[target].delete(n)) eliminated=true;
        }
      }
    }
    if(eliminated){tier=Math.max(tier,1);continue;}
    for(const unit of units){
      const pairs=unit.filter(i=>candidates[i].size===2);
      for(const i of pairs){
        const digits=[...candidates[i]];
        const matching=pairs.filter(j=>digits.every(n=>candidates[j].has(n)));
        if(matching.length!==2)continue;
        for(const target of unit){
          if(!matching.includes(target)) for(const n of digits) if(candidates[target].delete(n))eliminated=true;
        }
      }
    }
    if(eliminated){tier=Math.max(tier,2);continue;}
    for(let n=1;n<=9;n++){
      for(const [lines,cross] of [[groups[0],col],[groups[1],row]]){
        const matches=lines.map(line=>line.filter(i=>candidates[i].has(n)).map(cross));
        for(let a=0;a<8;a++) for(let b=a+1;b<9;b++){
          if(matches[a].length!==2||matches[b].join()!==matches[a].join())continue;
          for(let j=0;j<9;j++) if(j!==a&&j!==b){
            for(const i of lines[j]) if(matches[a].includes(cross(i))&&candidates[i].delete(n))eliminated=true;
          }
        }
      }
    }
    if(eliminated){tier=Math.max(tier,3);continue;}
    return 4;
  }
  return tier;
}
function puzzle(level,mode='classic',random=Math.random){
  const target=(mode==='killer'?{easy:38,medium:29,hard:20,expert:12}:{easy:43,medium:35,hard:30,expert:27,master:25,extreme:23})[level]??35;
  const preferred=mode==='classic'?{expert:1,master:2,extreme:3}[level]:undefined;
  let best, bestDistance=Infinity;
  for(let attempt=0;attempt<(mode==='killer'?2:5);attempt++){
    const solution=solve(Array(81).fill(0),1,random)[0], givens=solution.slice();
    const cages=mode==='killer'?makeCages(solution,random):[];
    let clues=81;
    for(const i of shuffle(Array.from({length:81},(_,j)=>j),random)){
      givens[i]=0;
      if(solve(givens,2,false,cages).length!==1) givens[i]=solution[i];
      else if(--clues===target) break;
    }
    const distance=preferred===undefined?0:Math.abs(logicTier(givens)-preferred);
    if(!best||distance<bestDistance||distance===bestDistance&&clues<best.clues){
      best={givens,solution,clues,cages,mode};
      bestDistance=distance;
    }
    if(clues===target&&distance===0) break;
  }
  return best;
}
const newBoard = givens => ({values:givens.slice(),notes:Array.from({length:81},()=>[])});
function change(board,i,n,note){
  if(note&&n&&!board.values[i]){
    const notes=board.notes[i];
    board.notes[i]=notes.includes(n)?notes.filter(x=>x!==n):[...notes,n].sort();
  } else if(!note || !n) {
    board.values[i]=n;
    board.notes[i]=[];
  }
}
const completed = (board,solution) => board.values.every((n,i)=>n===solution[i]);

function encodeKillerChallenge(game,record){
  const payload=[game.level,record,game.givens,game.cages];
  return 'SD2-'+btoa(JSON.stringify(payload)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
}
function decodeKillerChallenge(code){
  try{
    if(!/^SD2-[A-Za-z0-9_-]{1,2048}$/.test(code))return null;
    const [level,record,givens,cages]=JSON.parse(atob(code.slice(4).replaceAll('-','+').replaceAll('_','/')));
    if(!Object.hasOwn(killerLevels,level)||!(record===null||Number.isSafeInteger(record)&&record>=0))return null;
    if(!Array.isArray(givens)||givens.length!==81||!givens.includes(0)||givens.some(n=>!Number.isInteger(n)||n<0||n>9))return null;
    if(!Array.isArray(cages)||cages.length>81)return null;
    const seen=new Set();
    for(const cage of cages){
      if(!Array.isArray(cage?.cells)||!cage.cells.length||cage.cells.length>4||!Number.isInteger(cage.sum)||cage.sum<1||cage.sum>30)return null;
      for(const i of cage.cells){
        if(!Number.isInteger(i)||i<0||i>80||seen.has(i))return null;
        seen.add(i);
      }
    }
    if(seen.size!==81)return null;
    const answers=solve(givens,2,false,cages);
    if(answers.length!==1)return null;
    return {level,record,givens,cages,mode:'killer',solution:answers[0]};
  }catch{return null;}
}

return { levels,puzzle,newBoard,change,completed,hint,solve,peers,killerLevels,dailyPuzzle,encodeKillerChallenge,decodeKillerChallenge };
})();
