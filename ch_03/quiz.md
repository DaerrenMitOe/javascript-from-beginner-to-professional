# Self-check quiz

## Can you use const and update values within an array?
Yes

## Which property in an array gives the number of items contained in the array?
```js
  arr.length
```

## What is the output in the console?
```js
  const myArr1 = [1,3,5,6,8,9,15];
  console.log(myArr1.indexOf(0)); // -1
  console.log(myArr1.indexOf(3)); // 1
``` 

## How do you replace the second element in an array myArr = [1,3,5,6,8,9,15] with the value 4?
```js
  myArr[1] = 4;
```

## What is the output in the console?
```js
  const myArr2 = [];
  myArr2[10] = 'test';
  console.log(myArr2); // [empty, empty, empty, empty, empty, empty, empty, empty, empty, empty, 'test']
  console.log(myArr2[2]); // undefined
```

## What is the output in the console?
```js
  const myArr3 = [3,6,8,9,3,55,553,434];
  myArr3.sort();
  myArr3.length = 0;
  console.log(myArr3[0]); // undefined
```
