#!/usr/bin/env node
const fs=require('fs'), rl=require('readline-sync'); const FILE='tasks.txt';

function initFile(){ if(!fs.existsSync(FILE)) fs.writeFileSync(FILE,''); }
function load(){ const data=fs.readFileSync(FILE,'utf-8'); return data.trim()?data.split('\\n'):[]; }
function save(tasks){ fs.writeFileSync(FILE,tasks.join('\\n')); }

function view(){ const t=load(); if(!t.length){ console.log('No tasks.'); return;} console.log('\\nTasks:'); t.forEach((tk,i)=>console.log(`${i+1}. ${tk}`)); }
function add(){ const d=rl.question('Task description: ').trim(); if(!d){ console.log('Cannot be empty.'); return;} const t=load(); t.push('[ ] '+d); save(t); console.log('Added.'); }
function complete(){ const t=load(); if(!t.length){ console.log('No tasks.'); return;} view(); const i=parseInt(rl.question('Number to complete: '))-1; if(isNaN(i)||i<0||i>=t.length){ console.log('Invalid.'); return;} if(t[i].startsWith('[ ]')){ t[i]=t[i].replace('[ ]','[x]'); save(t); console.log('Completed.'); } else console.log('Already completed.'); }
function del(){ const t=load(); if(!t.length){ console.log('No tasks.'); return;} view(); const i=parseInt(rl.question('Number to delete: '))-1; if(isNaN(i)||i<0||i>=t.length){ console.log('Invalid.'); return;} const rm=t.splice(i,1); save(t); console.log(`Deleted: ${rm}`); }

function main(){ initFile(); while(true){ console.log('\\nTo-Do List Menu'); console.log('1.View 2.Add 3.Complete 4.Delete 5.Exit'); const c=rl.question('Choice (1-5): ').trim(); switch(c){ case '1': view(); break; case '2': add(); break; case '3': complete(); break; case '4': del(); break; case '5': console.log('Bye!'); process.exit(0); default: console.log('Invalid.'); } } }
main();
