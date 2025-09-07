const list1 = []
list1.push('Milk', 'Bread', 'Apples');
list1.splice(1,1, 'Bananas', 'Eggs');
const item1 = list1.pop();
console.log(item1);
list1.sort()
console.log(list1.indexOf('Milk'));
list1.splice(1, 0, 'Carrots', 'Lettuce');
const list2 = ['Juice', 'Pop'];
const list3 = list1.concat(list2, list2);
console.log(list3.lastIndexOf('Pop'));
console.log(list3);
