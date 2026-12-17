const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
let time=0, nodes={}, localStorage={}
const document={getElementById(id){
 return nodes[id]??={style:{setProperty(){}},children:Array.from({length:id==="grid"?9:0},()=>({style:{setProperty(){}}})),clientWidth:390,clientHeight:410,getContext:()=>new Proxy({},{get:()=>()=>{}}),
 focus(){},showModal(){this.open=true},close(){this.open=false;this.onclose()}}
}}
const context=vm.createContext({document,window:{},performance:{now:()=>time},localStorage,devicePixelRatio:1,requestAnimationFrame(){},setInterval(f){context.tick=f},clearInterval(){}})
const run=s=>vm.runInContext(s,context)
run(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0])
run('draw(0);tap()')
time=940;run('tap()')
assert.equal(run('points'),200)
assert.equal(run('dir'),-1)
time+=1388;run('tap()')
assert.equal(run('points'),410)
time+=240;run('tap()')
assert.equal(run('chain'),0)
for(;time<30100;time+=16)run('draw(performance.now())')
assert(nodes.result.open)
nodes.tag.value='Ace!'
nodes.entry.onsubmit({preventDefault(){}})
assert.equal(JSON.parse(localStorage.slipScores)[0].tag,'ACE')
assert.equal(run('points'),0)
run('tap()')
time+=500;run('draw(performance.now())')
assert.match(nodes.pace.textContent,/ACE/)
time+=30000;run('draw(performance.now())')
for(let i=0;i<20;i++)context.tick()
assert.equal(nodes.result.open,false)
console.log('Passed scoring, reversal, streak loss, expiry, storage, pace and idle reset')
for(let i=1;i<=5;i++){
 run('choose('+i+');tap();draw(performance.now())')
 assert.equal(run('scores.length'),0)
 if(i===1)run('press(goal)')
 if(i===2){time+=1700;run('press(seq[0])')}
 if(i===3)run('press(tiles.indexOf(0))')
 if(i===4){run('press(gap)');time+=1460;run('draw(performance.now())')}
 if(i===5)run('let solution=tiles.slice(0,2);solution.forEach(press)')
 assert(run('points')>=100)
 time+=30001;run('draw(performance.now())')
 assert(nodes.result.open)
 nodes.entry.onsubmit({preventDefault(){}})
 assert.equal(run('scores.length'),1)
 assert.equal(run('points'),0)
 console.log('Passed',run('games[mode][1]'))
}
run('choose(0)')
assert.equal(run('scores[0].tag'),'ACE')
