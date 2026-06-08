const express = require('express');
const app = express();

const cases = [
  {
    id: 1,
    name: 'Starter Case',
    items: [
      { name: 'Common Item', chance: 70 },
      { name: 'Rare Item', chance: 20 },
      { name: 'Epic Item', chance: 8 },
      { name: 'Legendary Item', chance: 2 }
    ]
  }
];

function roll(items) {
  const r = Math.random() * 100;
  let sum = 0;
  for (const item of items) {
    sum += item.chance;
    if (r <= sum) return item;
  }
  return items[0];
}

app.get('/cases', (req,res)=>res.json(cases));

app.post('/open/:id', (req,res)=>{
  const c = cases.find(x => x.id === Number(req.params.id));
  if(!c) return res.status(404).json({error:'Not found'});
  res.json({won: roll(c.items)});
});

app.listen(3001, ()=>console.log('API on 3001'));
