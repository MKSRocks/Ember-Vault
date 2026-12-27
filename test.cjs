const maze=require('./maze'),assert=require('node:assert/strict');
for(let seed=1;seed<=200;seed++){
 const g=maze(seed);
 assert.equal(g.open.size,199);
 assert.deepEqual([...g.open],[...maze(seed).open]);
 g.move(-1);assert.equal(g.steps,0);
 for(let i=0;i<4;i++)for(let next of g.path())g.move(next-g.pos);
 assert.ok(g.won);assert.equal(g.keys.size,0);
}
console.log('200 vaults passed');
