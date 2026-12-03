# 📚 Programming Notes

> My personal programming notes and revision guide.

---

# 1. 📝 Headings

Markdown supports 6 heading levels.

```md
# Heading 1
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6
```

---

# 2. ✨ Text Formatting

## Bold

```md
**This is bold**
```

**This is bold**

## Italic

```md
*This is italic*
```

*This is italic*

## Bold + Italic

```md
***This is bold and italic***
```

***This is bold and italic***

---

# 3. 💻 Inline Code

Use single backticks for small pieces of code.

```md
Use the `let` keyword to declare variables.
```

Example:

Use the `let` keyword to declare variables.

---

# 4. 👨‍💻 Code Blocks

Use three backticks.

```md
```javascript
console.log("Hello World");
```
```

Example:

```javascript
console.log("Hello World");
```

You can specify different languages:

```text
```javascript
```python
```html
```css
```sql
```bash
```

---

# 5. 📋 Bullet Lists

```md
- JavaScript
- Python
- C++
- Java
```

Result:

- JavaScript
- Python
- C++
- Java

## Nested Lists

```md
- JavaScript
  - Variables
  - Functions
  - Arrays
  - Objects
```

---

# 6. 🔢 Numbered Lists

```md
1. Learn variables
2. Learn data types
3. Learn operators
4. Learn conditions
5. Learn loops
6. Learn functions
```

Result:

1. Learn variables
2. Learn data types
3. Learn operators
4. Learn conditions
5. Learn loops
6. Learn functions

---

# 7. ✅ Checklists

Useful for tracking learning progress.

```md
- [x] Variables
- [x] Data Types
- [x] Operators
- [x] Conditions
- [ ] Loops
- [ ] Functions
- [ ] Arrays
- [ ] Objects
```

Result:

- [x] Variables
- [x] Data Types
- [x] Operators
- [x] Conditions
- [ ] Loops
- [ ] Functions
- [ ] Arrays
- [ ] Objects

---

# 8. 📊 Tables

Tables are useful for comparisons.

```md
| Keyword | Scope | Reassign | Redeclare |
|---|---|---|---|
| `var` | Function | Yes | Yes |
| `let` | Block | Yes | No |
| `const` | Block | No | No |
```

Result:

| Keyword | Scope | Reassign | Redeclare |
|---|---|---|---|
| `var` | Function | Yes | Yes |
| `let` | Block | Yes | No |
| `const` | Block | No | No |

---

# 9. 💡 Notes / Important Information

Use `>` for notes.

```md
> **Important:** `sort()` modifies the original array.
```

Result:

> **Important:** `sort()` modifies the original array.

You can also write:

```md
> **Note**
>
> Always use `const` when the variable does not need reassignment.
```

---

# 10. ➖ Horizontal Line

Use three hyphens:

```md
---
```

Example:

## Variables

Some notes...

---

## Functions

Some notes...

---

# 11. 🔗 Links

Syntax:

```md
[Website Name](https://example.com)
```

Example:

```md
[MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
```

---

# 12. 🖼️ Images

Syntax:

```md
![Image description](image.png)
```

Example:

```md
![JavaScript Logo](javascript.png)
```

---

# 13. 📖 Collapsible Sections

Some Markdown editors support HTML.

```md
<details>
<summary>Click to see the answer</summary>

```javascript
const square = x => x * x;
```

</details>
```

Useful for practice questions.

---

# 14. ➗ Mathematical Expressions

Simple:

```md
Speed = Distance / Time

Average = Sum / Number of values
```

Some Markdown editors also support LaTeX:

```md
$$
x = \frac{-b \pm \sqrt{b^2-4ac}}{2a}
$$
```

---

# 15. ⚠️ Special Characters

Some characters have special meanings in Markdown.

```text
#     Heading
*     Bold / Italic
-     List
>     Quote
`     Code
[]    Checkbox / Link
()    Link destination
|     Table
---   Horizontal line
```

To display a special character normally, use `\`.

Example:

```md
\*hello\*
```

---

# 16. 😀 Emojis

You can use emojis directly.

```md
# 🚀 JavaScript

## 📚 Topics

- 💻 Variables
- 🔄 Loops
- ⚡ Functions
- 📦 Arrays
- 🧩 Objects
```

---

# 17. 📚 Recommended Notes Structure

For every programming topic, use this structure:

```md
# Topic Name

## 📌 Definition

What is it?

## 🧠 Why do we use it?

Why is it useful?

## 📖 Syntax

```javascript
// syntax
```

## 💻 Example

```javascript
// example
```

## 🔍 How it works

Explain the code step-by-step.

## ⚠️ Common Mistakes

- Mistake 1
- Mistake 2

## ⭐ Important Points

- Point 1
- Point 2

## 📝 Practice Problems

### Problem 1

Question...

### Problem 2

Question...

## 🔗 Related Topics

- Variables
- Functions
- Arrays
```

---

# 18. 🚀 Example: Complete JavaScript Note

# Arrow Functions

## 📌 Definition

An arrow function is a shorter way of writing a function in JavaScript.

## 📖 Syntax

```javascript
const functionName = (parameters) => {
    // code
};
```

## 💻 Normal Function

```javascript
function add(a, b) {
    return a + b;
}
```

## ⚡ Arrow Function

```javascript
const add = (a, b) => {
    return a + b;
};
```

## 🚀 Short Version

```javascript
const add = (a, b) => a + b;
```

## 📋 Different Forms

### No Parameters

```javascript
const greet = () => {
    console.log("Hello");
};
```

### One Parameter

```javascript
const square = x => x * x;
```

### Multiple Parameters

```javascript
const add = (a, b) => a + b;
```

## ⭐ Important Points

- Arrow functions use `=>`.
- They provide shorter function syntax.
- They are commonly used as callbacks.
- They can have parameters.
- They can return a value.
- A single expression can use implicit return.

## 💻 With `map()`

```javascript
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(x => x * 2);

console.log(doubled);
```

Output:

```text
[2, 4, 6, 8, 10]
```

## 💻 With `filter()`

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

const even = numbers.filter(x => x % 2 === 0);

console.log(even);
```

Output:

```text
[2, 4, 6]
```

## 💻 With `sort()`

```javascript
const numbers = [50, 10, 40, 20, 30];

numbers.sort((a, b) => a - b);

console.log(numbers);
```

Output:

```text
[10, 20, 30, 40, 50]
```

---

# 📝 Practice

## Problem 1

Create an arrow function that prints:

```text
Hello World
```

## Problem 2

Create a function that returns the square of a number.

```javascript
square(7);
```

Expected:

```text
49
```

## Problem 3

Create a function that multiplies two numbers.

```javascript
multiply(5, 8);
```

Expected:

```text
40
```

## Problem 4

Create an arrow function that checks whether a number is even.

```javascript
isEven(10);
```

Expected:

```text
true
```

## Problem 5

Double every number:

```javascript
const numbers = [1, 2, 3, 4, 5];
```

Expected:

```text
[2, 4, 6, 8, 10]
```

---

# ⭐ Quick Reference

| Markdown | Purpose |
|---|---|
| `#` | Heading |
| `**text**` | Bold |
| `*text*` | Italic |
| `` `code` `` | Inline code |
| ` ``` ` | Code block |
| `- item` | Bullet |
| `1. item` | Numbered list |
| `- [ ]` | Unchecked box |
| `- [x]` | Checked box |
| `>` | Note/quote |
| `---` | Divider |
| `[text](url)` | Link |
| `![text](image)` | Image |
| `\` | Escape character |

---

# 🎯 VS Code Markdown Shortcuts

### Open Preview

```text
Ctrl + Shift + V
```

### Preview beside editor

```text
Ctrl + K
Ctrl + V
```

### File extension

```text
.md
```

Example:

```text
JavaScript-Notes.md
```

---

# 📁 Recommended Programming Notes

```text
Programming-Notes/
│
├── Python.md
├── JavaScript.md
├── HTML.md
├── CSS.md
├── Git.md
├── CMD.md
├── SQL.md
├── Pandas.md
├── NumPy.md
└── DSA.md
```

> 💡 **Tip:** Keep explanations, syntax, examples, mistakes, important points, and practice questions together in the same topic section. This makes the `.md` file useful for both learning and revision.