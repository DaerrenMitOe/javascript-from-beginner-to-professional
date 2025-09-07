const people = {
  friends: []
};

const friend1 = {
  first_name: 'a',
  last_name: 'a',
  ID: 1
};

const friend2 = {
  first_name: 'b',
  last_name: 'b',
  ID: 2
};

const friend3 = {
  first_name: 'c',
  last_name: 'c',
  ID: 3
};

people.friends.concat(friend1, friend2, friend3);
console.log(people);
