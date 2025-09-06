# Self-check quiz

## What data type is the following variable?
```js
  const c = "5"; // string
```

## What data type is the following variable?
```js
  const c = 91; // number
```

## Which one is generally better, line 1 or line 2?
```js
  let empty1 = undefined;
  let empty2 = null; // line 2 is better
```

## What is the console output for the following?
```js
  let a = "Hello";
  a = "world";
  console.log(a); // "world"
```

## What will be logged to the console?
```js
  let a = "world";
  let b = `Hello ${a}!`;
  console.log(b); // "Hello world!"
```

## What is the value of a?
```js
  let a = "Hello";
  a = prompt("world");
  console.log(a); // user input
```

## What is the value of b output to the console?
```js
  let a = 5;
  let b = 70;
  let c = "5";
  b++;
  console.log(b); // 71
```

## What is the value of result?
```js
  let result = 3 + 4 * 2 / 8; // 4
```

## What is the value of total and total2?
```js
  let firstNum = 5;
  let secondNum = 10;
  firstNum++;
  secondNum--;
  let total = ++firstNum + secondNum;
  console.log(total); // 16
  let total2 = 500 + 100 / 5 + total--; // 536
  console.log(total2);
```

## What is logged to the console here?
```js
  const a = 5;
  const b = 10;
  console.log(a > 0 && b > 0); // true
  console.log(a == 5 && b == 4); // false
  console.log(true || false); // true
  console.log(a == 3 || b == 10); // true
  console.log(a == 3 || b == 7); // false
```
