const catalog = [];
const item1 = {
  name: 'a',
  model: 'a',
  cost: 1,
  quantity: 1
};

const item2 = {
  name: 'b',
  model: 'b',
  cost: 2,
  quantity: 2
};
const item3 = {
  name: 'c',
  model: 'c',
  cost: 3,
  quantity: 3
};
catalog.push(item1, item2, item3);
console.log(catalog);
console.log(catalog[2].quantity);
