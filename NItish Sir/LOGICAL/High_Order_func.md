
# JavaScript Array Methods

## 1. map()

### Definition
The `map()` method creates a new array by applying a function to every element of the original array.

It does not modify the original array.

### Example

```javascript
const numbers = [1, 2, 3, 4, 5];

const result = numbers.map(num => num * 2);

console.log(result);
// [2, 4, 6, 8, 10]
```

### Real-world Use
Extracting product names from an array of products or rendering lists of elements in React.

---

## 2. filter()

### Definition
The `filter()` method creates a new array containing only those elements that satisfy a given condition.

It does not modify the original array.

### Example

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

const result = numbers.filter(num => num % 2 === 0);

console.log(result);
// [2, 4, 6]
```

### Real-world Use
Filtering products by price, displaying only active users, or selecting items that match a search.

---

## 3. reduce()

### Definition
The `reduce()` method processes every element of an array and combines them into a single accumulated value.

The result can be a number, string, object, array, or another value.

### Example

```javascript
const numbers = [1, 2, 3, 4, 5];

const result = numbers.reduce((sum, num) => sum + num, 0);

console.log(result);
// 15
```

### How It Works

- `sum` is the accumulator that stores the running result.
- `num` is the current array element.
- `0` is the initial value of the accumulator.

### Real-world Use
Calculating the total price of items in a shopping cart, finding totals, or grouping data.

---

## 4. forEach()

### Definition
The `forEach()` method executes a given function once for each element of an array.

It does not return a new array. Its return value is `undefined`.

### Example

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.forEach(num => {
    console.log(num);
});

// Output:
// 1
// 2
// 3
// 4
// 5
```

### Real-world Use
Logging data, performing actions on each element, or displaying information through side effects.

---

## 5. Comparison

| Method | Purpose | Return Value |
|--------|---------|-------------|
| map() | Transform every element | New array |
| filter() | Select matching elements | New array |
| reduce() | Combine elements into one result | Accumulated value |
| forEach() | Execute an action for each element | undefined |

## 6. Quick Examples

```javascript
const numbers = [1, 2, 3, 4, 5];

// Transform
numbers.map(n => n * 2);
// [2, 4, 6, 8, 10]

// Filter
numbers.filter(n => n > 3);
// [4, 5]

// Sum
numbers.reduce((sum, n) => sum + n, 0);
// 15

// Print each element
numbers.forEach(n => console.log(n));
// 1, 2, 3, 4, 5
```
