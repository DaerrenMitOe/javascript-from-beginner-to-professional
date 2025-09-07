const myCar = {
  color: 'white',
  make: 'BMW',
  model: '1er',
  forSale: false
};

const color = 'color';
myCar[color] = 'blue'
color = 'forSale';
myCar[color] = true;

console.log(`Make: ${myCar.make}, Model: ${myCar.model}`);
console.log(`For Sale: ${myCar.forSale}`);
