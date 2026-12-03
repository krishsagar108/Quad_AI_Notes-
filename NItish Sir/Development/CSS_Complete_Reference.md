# CSS Complete Reference & Cheat Sheet

> A practical CSS reference for styling websites without needing to search the internet.
>
> **CSS = Cascading Style Sheets**

---

## Table of Contents

1. [What is CSS?](#1-what-is-css)
2. [CSS Syntax](#2-css-syntax)
3. [Adding CSS to HTML](#3-adding-css-to-html)
4. [Comments](#4-comments)
5. [Selectors](#5-selectors)
6. [Combinators](#6-combinators)
7. [Attribute Selectors](#7-attribute-selectors)
8. [Pseudo-classes](#8-pseudo-classes)
9. [Pseudo-elements](#9-pseudo-elements)
10. [Specificity, Cascade & Inheritance](#10-specificity-cascade--inheritance)
11. [Units](#11-units)
12. [Colors](#12-colors)
13. [CSS Variables](#13-css-variables)
14. [Text & Fonts](#14-text--fonts)
15. [Backgrounds](#15-backgrounds)
16. [Borders & Radius](#16-borders--radius)
17. [Width & Height](#17-width--height)
18. [Box Model](#18-box-model)
19. [Margin](#19-margin)
20. [Padding](#20-padding)
21. [Box Sizing](#21-box-sizing)
22. [Display](#22-display)
23. [Visibility & Opacity](#23-visibility--opacity)
24. [Overflow](#24-overflow)
25. [Positioning](#25-positioning)
26. [Z-index](#26-z-index)
27. [Flexbox](#27-flexbox)
28. [Grid](#28-grid)
29. [Gap & Alignment](#29-gap--alignment)
30. [Images & Object Fit](#30-images--object-fit)
31. [Lists](#31-lists)
32. [Tables](#32-tables)
33. [Forms](#33-forms)
34. [Buttons & Links](#34-buttons--links)
35. [Transitions](#35-transitions)
36. [Transforms](#36-transforms)
37. [Animations](#37-animations)
38. [Shadows](#38-shadows)
39. [Gradients](#39-gradients)
40. [Filters](#40-filters)
41. [CSS Functions](#41-css-functions)
42. [calc(), min(), max(), clamp()](#42-calc-min-max-clamp)
43. [Media Queries](#43-media-queries)
44. [Responsive Design](#44-responsive-design)
45. [Container Queries](#45-container-queries)
46. [Dark Mode](#46-dark-mode)
47. [CSS Nesting](#47-css-nesting)
48. [Logical Properties](#48-logical-properties)
49. [Aspect Ratio](#49-aspect-ratio)
50. [Cursor & User Selection](#50-cursor--user-selection)
51. [CSS Counters](#51-css-counters)
52. [Custom Fonts](#52-custom-fonts)
53. [Accessibility](#53-accessibility)
54. [Common CSS Patterns](#54-common-css-patterns)
55. [Complete Starter Stylesheet](#55-complete-starter-stylesheet)
56. [Best Practices](#56-best-practices)
57. [Quick Property Reference](#57-quick-property-reference)
58. [HTML + CSS + JavaScript](#58-html--css--javascript)

---

# 1. What is CSS?

CSS controls:

```text
Colors
Fonts
Spacing
Sizing
Borders
Layout
Flexbox
Grid
Responsive design
Animations
Transitions
Visual effects
```

Relationship:

```text
HTML       → Structure and meaning
CSS        → Appearance and layout
JavaScript → Behavior and logic
```

---

# 2. CSS Syntax

Basic syntax:

```css
selector {
    property: value;
}
```

Example:

```css
p {
    color: red;
    font-size: 18px;
}
```

Multiple properties:

```css
.card {
    width: 300px;
    padding: 20px;
    background-color: white;
    border: 1px solid black;
}
```

---

# 3. Adding CSS to HTML

## Inline

```html
<p style="color: red;">Hello</p>
```

## Internal

```html
<style>
    p {
        color: red;
    }
</style>
```

## External

```html
<link rel="stylesheet" href="style.css">
```

External CSS is normally preferred for real projects.

---

# 4. Comments

```css
/* This is a comment */
```

Multiline:

```css
/*
    This is a
    multiline comment.
*/
```

---

# 5. Selectors

## Universal

```css
* {
    margin: 0;
}
```

## Element

```css
p {
    color: blue;
}
```

## Class

HTML:

```html
<p class="text">Hello</p>
```

CSS:

```css
.text {
    color: red;
}
```

## ID

```css
#main-title {
    color: blue;
}
```

## Multiple selectors

```css
h1,
h2,
h3 {
    font-family: Arial, sans-serif;
}
```

## Multiple classes

```css
.card.active {
    border-color: green;
}
```

---

# 6. Combinators

## Descendant

```css
.card p {
    color: gray;
}
```

Selects any `p` inside `.card`.

## Direct child

```css
.card > p {
    color: blue;
}
```

## Adjacent sibling

```css
h2 + p {
    margin-top: 0;
}
```

## General sibling

```css
h2 ~ p {
    color: gray;
}
```

---

# 7. Attribute Selectors

Has attribute:

```css
input[required] {
    border-color: red;
}
```

Exact value:

```css
input[type="email"] {
    background: #f5f5f5;
}
```

Starts with:

```css
a[href^="https"] {
    color: green;
}
```

Ends with:

```css
a[href$=".pdf"] {
    color: red;
}
```

Contains:

```css
a[href*="github"] {
    color: black;
}
```

---

# 8. Pseudo-classes

Hover:

```css
button:hover {
    background: black;
    color: white;
}
```

Active:

```css
button:active {
    transform: scale(0.98);
}
```

Focus:

```css
input:focus {
    border-color: blue;
}
```

Keyboard-visible focus:

```css
button:focus-visible {
    outline: 3px solid blue;
}
```

Visited:

```css
a:visited {
    color: purple;
}
```

First child:

```css
li:first-child {
    font-weight: bold;
}
```

Last child:

```css
li:last-child {
    font-weight: bold;
}
```

Nth child:

```css
li:nth-child(2) {
    color: red;
}
```

Even:

```css
li:nth-child(even) {
    background: #eee;
}
```

Odd:

```css
li:nth-child(odd) {
    background: white;
}
```

Every third:

```css
li:nth-child(3n) {
    color: blue;
}
```

Not:

```css
p:not(.special) {
    color: gray;
}
```

Empty:

```css
div:empty {
    display: none;
}
```

Checked:

```css
input:checked {
    accent-color: blue;
}
```

Disabled:

```css
button:disabled {
    opacity: 0.5;
}
```

Required:

```css
input:required {
    border-left: 3px solid red;
}
```

Valid / invalid:

```css
input:valid {
    border-color: green;
}

input:invalid {
    border-color: red;
}
```

---

# 9. Pseudo-elements

Before:

```css
.title::before {
    content: "★ ";
}
```

After:

```css
.title::after {
    content: " →";
}
```

First letter:

```css
p::first-letter {
    font-size: 40px;
}
```

First line:

```css
p::first-line {
    font-weight: bold;
}
```

Selection:

```css
::selection {
    background: black;
    color: white;
}
```

Placeholder:

```css
input::placeholder {
    color: #888;
}
```

Marker:

```css
li::marker {
    color: red;
}
```

---

# 10. Specificity, Cascade & Inheritance

General specificity order:

```text
!important
↓
Inline styles
↓
ID
↓
Class / attribute / pseudo-class
↓
Element / pseudo-element
↓
Universal
```

Example:

```css
p {
    color: black;
}

.text {
    color: blue;
}

#message {
    color: red;
}
```

The ID rule wins among these normal declarations.

## Cascade

If specificity is equal, later rules generally win:

```css
p {
    color: red;
}

p {
    color: blue;
}
```

Result: blue.

## Inheritance

Some properties are inherited:

```css
body {
    color: #222;
    font-family: Arial, sans-serif;
}
```

## Explicit inheritance

```css
.child {
    color: inherit;
}
```

## Initial

```css
.element {
    color: initial;
}
```

## Unset

```css
.element {
    color: unset;
}
```

## Revert

```css
.element {
    all: revert;
}
```

Avoid unnecessary `!important`.

---

# 11. Units

## Absolute

```css
width: 300px;
```

Common:

```text
px
```

## Relative

```css
font-size: 2rem;
width: 50%;
height: 50vh;
width: 50vw;
```

Common:

```text
%
em
rem
vw
vh
dvw
dvh
svw
svh
lvw
lvh
ch
ex
fr
```

## rem vs em

```text
rem → relative to root html font size
em  → relative to current/parent font sizing context depending on the property
```

## Viewport units

```css
width: 100vw;
height: 100vh;
```

Modern dynamic viewport:

```css
min-height: 100dvh;
```

## Grid fraction

```css
grid-template-columns: 1fr 2fr;
```

---

# 12. Colors

Named:

```css
color: red;
```

Hex:

```css
color: #ff0000;
```

Short hex:

```css
color: #f00;
```

RGB:

```css
color: rgb(255 0 0);
```

Alpha:

```css
color: rgb(255 0 0 / 50%);
```

HSL:

```css
color: hsl(0 100% 50%);
```

HSL with alpha:

```css
color: hsl(0 100% 50% / 50%);
```

Transparent:

```css
background: transparent;
```

Current text color:

```css
border-color: currentColor;
```

---

# 13. CSS Variables

Define:

```css
:root {
    --primary: #2563eb;
    --text: #222;
    --spacing: 16px;
}
```

Use:

```css
button {
    background: var(--primary);
    color: white;
    padding: var(--spacing);
}
```

Fallback:

```css
color: var(--text, black);
```

Override:

```css
.dark {
    --text: white;
}
```

---

# 14. Text & Fonts

## Font family

```css
body {
    font-family: Arial, sans-serif;
}
```

## Font size

```css
h1 {
    font-size: 40px;
}
```

## Weight

```css
font-weight: 400;
font-weight: 700;
```

Common:

```text
100 200 300 400 500 600 700 800 900
```

## Style

```css
font-style: italic;
```

## Alignment

```css
text-align: left;
text-align: center;
text-align: right;
text-align: justify;
```

## Decoration

```css
text-decoration: underline;
```

Remove:

```css
text-decoration: none;
```

## Transform

```css
text-transform: uppercase;
```

Values:

```text
none
uppercase
lowercase
capitalize
```

## Line height

```css
line-height: 1.5;
```

## Letter spacing

```css
letter-spacing: 1px;
```

## Word spacing

```css
word-spacing: 5px;
```

## Indent

```css
text-indent: 30px;
```

## Text shadow

```css
text-shadow: 2px 2px 4px gray;
```

## White space

```css
white-space: nowrap;
```

Common:

```text
normal
nowrap
pre
pre-wrap
pre-line
```

## Ellipsis

```css
.title {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}
```

---

# 15. Backgrounds

Color:

```css
body {
    background-color: #f5f5f5;
}
```

Image:

```css
.hero {
    background-image: url("hero.jpg");
}
```

Repeat:

```css
background-repeat: no-repeat;
```

Values:

```text
repeat
repeat-x
repeat-y
no-repeat
```

Size:

```css
background-size: cover;
```

```css
background-size: contain;
```

Position:

```css
background-position: center;
```

Attachment:

```css
background-attachment: fixed;
```

Shorthand:

```css
.hero {
    background:
        url("hero.jpg")
        center / cover
        no-repeat;
}
```

---

# 16. Borders & Radius

Basic:

```css
.box {
    border: 1px solid black;
}
```

Sides:

```css
border-top: 1px solid black;
border-right: 1px solid black;
border-bottom: 1px solid black;
border-left: 1px solid black;
```

Width:

```css
border-width: 2px;
```

Style:

```css
border-style: solid;
```

Common styles:

```text
solid
dashed
dotted
double
groove
ridge
inset
outset
none
hidden
```

Color:

```css
border-color: red;
```

Radius:

```css
border-radius: 10px;
```

Circle:

```css
border-radius: 50%;
```

Individual corners:

```css
border-top-left-radius: 10px;
border-top-right-radius: 10px;
border-bottom-right-radius: 10px;
border-bottom-left-radius: 10px;
```

---

# 17. Width & Height

```css
.box {
    width: 300px;
    height: 200px;
}
```

Maximum:

```css
max-width: 1200px;
max-height: 500px;
```

Minimum:

```css
min-width: 200px;
min-height: 200px;
```

Responsive container:

```css
.container {
    width: min(92%, 1200px);
}
```

---

# 18. Box Model

Every element can be understood as:

```text
Margin
  ↓
Border
  ↓
Padding
  ↓
Content
```

Visual:

```text
┌──────────────────────────────┐
│            Margin            │
│  ┌────────────────────────┐  │
│  │         Border         │  │
│  │  ┌──────────────────┐  │  │
│  │  │      Padding     │  │  │
│  │  │  ┌────────────┐  │  │  │
│  │  │  │  Content   │  │  │  │
│  │  │  └────────────┘  │  │  │
│  │  └──────────────────┘  │  │
│  └────────────────────────┘  │
└──────────────────────────────┘
```

---

# 19. Margin

All sides:

```css
margin: 20px;
```

Vertical / horizontal:

```css
margin: 20px 40px;
```

Top / horizontal / bottom:

```css
margin: 10px 20px 30px;
```

Top / right / bottom / left:

```css
margin: 10px 20px 30px 40px;
```

Individual:

```css
margin-top: 10px;
margin-right: 20px;
margin-bottom: 30px;
margin-left: 40px;
```

Center a block:

```css
.container {
    max-width: 1200px;
    margin-inline: auto;
}
```

---

# 20. Padding

All:

```css
padding: 20px;
```

Vertical / horizontal:

```css
padding: 20px 40px;
```

Four values:

```css
padding: 10px 20px 30px 40px;
```

Individual:

```css
padding-top: 10px;
padding-right: 20px;
padding-bottom: 30px;
padding-left: 40px;
```

---

# 21. Box Sizing

Default:

```css
box-sizing: content-box;
```

Recommended:

```css
*,
*::before,
*::after {
    box-sizing: border-box;
}
```

`border-box` makes declared width/height include padding and border.

---

# 22. Display

Block:

```css
display: block;
```

Inline:

```css
display: inline;
```

Inline-block:

```css
display: inline-block;
```

Flex:

```css
display: flex;
```

Inline flex:

```css
display: inline-flex;
```

Grid:

```css
display: grid;
```

Inline grid:

```css
display: inline-grid;
```

None:

```css
display: none;
```

---

# 23. Visibility & Opacity

Visibility:

```css
visibility: hidden;
```

The element remains in the layout.

Opacity:

```css
opacity: 0.5;
```

Invisible:

```css
opacity: 0;
```

`opacity: 0` does not automatically remove the element from layout or disable interaction.

---

# 24. Overflow

```css
overflow: hidden;
```

Values:

```text
visible
hidden
scroll
auto
clip
```

Horizontal:

```css
overflow-x: auto;
```

Vertical:

```css
overflow-y: auto;
```

---

# 25. Positioning

Static:

```css
position: static;
```

Relative:

```css
position: relative;
```

Absolute:

```css
position: absolute;
top: 10px;
right: 10px;
```

Fixed:

```css
position: fixed;
bottom: 20px;
right: 20px;
```

Sticky:

```css
position: sticky;
top: 0;
```

Offsets:

```css
top: 10px;
right: 10px;
bottom: 10px;
left: 10px;
```

Shorthand:

```css
inset: 10px;
```

Fill a positioned container:

```css
.overlay {
    position: absolute;
    inset: 0;
}
```

---

# 26. Z-index

```css
.modal {
    position: fixed;
    z-index: 1000;
}
```

Higher values generally appear above lower values within the relevant stacking contexts.

---

# 27. Flexbox

Flexbox is primarily a one-dimensional layout system.

Basic:

```css
.container {
    display: flex;
}
```

Direction:

```css
flex-direction: row;
```

```css
flex-direction: column;
```

Values:

```text
row
row-reverse
column
column-reverse
```

Main-axis alignment:

```css
justify-content: center;
```

Common:

```text
flex-start
flex-end
center
space-between
space-around
space-evenly
```

Cross-axis:

```css
align-items: center;
```

Common:

```text
stretch
flex-start
flex-end
center
baseline
```

Wrap:

```css
flex-wrap: wrap;
```

Gap:

```css
gap: 20px;
```

Complete:

```css
.container {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
}
```

Flex item:

```css
.item {
    flex: 1;
}
```

Components:

```css
.item {
    flex-grow: 1;
    flex-shrink: 1;
    flex-basis: 0;
}
```

Individual alignment:

```css
.item {
    align-self: flex-end;
}
```

Order:

```css
.item {
    order: 2;
}
```

---

# 28. Grid

Grid is useful for two-dimensional layouts.

Basic:

```css
.container {
    display: grid;
}
```

Columns:

```css
grid-template-columns: 200px 200px 200px;
```

Equal columns:

```css
grid-template-columns: 1fr 1fr 1fr;
```

Repeat:

```css
grid-template-columns: repeat(3, 1fr);
```

Rows:

```css
grid-template-rows: 100px 200px;
```

Gap:

```css
gap: 20px;
```

Responsive grid:

```css
.grid {
    display: grid;

    grid-template-columns:
        repeat(
            auto-fit,
            minmax(250px, 1fr)
        );

    gap: 20px;
}
```

Column span:

```css
.item {
    grid-column: span 2;
}
```

Row span:

```css
.item {
    grid-row: span 2;
}
```

Specific placement:

```css
.item {
    grid-column: 1 / 3;
    grid-row: 1 / 2;
}
```

Named areas:

```css
.layout {
    display: grid;

    grid-template-areas:
        "header header"
        "sidebar main"
        "footer footer";

    grid-template-columns: 250px 1fr;
}
```

```css
.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }
```

---

# 29. Gap & Alignment

Gap:

```css
gap: 20px;
```

Separate:

```css
row-gap: 10px;
column-gap: 20px;
```

Flex:

```css
justify-content: center;
align-items: center;
```

Grid:

```css
justify-items: center;
align-items: center;
```

Perfect grid centering:

```css
.container {
    display: grid;
    place-items: center;
}
```

Perfect flex centering:

```css
.container {
    display: flex;
    justify-content: center;
    align-items: center;
}
```

---

# 30. Images & Object Fit

Responsive image:

```css
img {
    max-width: 100%;
    height: auto;
}
```

Fixed box:

```css
img {
    width: 300px;
    height: 200px;
    object-fit: cover;
}
```

Object fit values:

```text
fill
contain
cover
none
scale-down
```

Position:

```css
object-position: center;
```

Example:

```css
img {
    width: 300px;
    height: 200px;
    object-fit: cover;
    object-position: top;
}
```

---

# 31. Lists

Remove bullets:

```css
ul {
    list-style: none;
}
```

Bullet type:

```css
list-style-type: square;
```

Common:

```text
disc
circle
square
decimal
lower-alpha
upper-alpha
lower-roman
upper-roman
none
```

Position:

```css
list-style-position: inside;
```

Custom marker:

```css
li::marker {
    color: red;
}
```

---

# 32. Tables

```css
table {
    width: 100%;
    border-collapse: collapse;
}
```

```css
th,
td {
    padding: 10px;
    border: 1px solid #ccc;
}
```

Caption:

```css
caption {
    caption-side: bottom;
}
```

---

# 33. Forms

Input:

```css
input {
    width: 100%;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 6px;
}
```

Focus:

```css
input:focus-visible {
    outline: 3px solid #93c5fd;
    border-color: #2563eb;
}
```

Placeholder:

```css
input::placeholder {
    color: #888;
}
```

Textarea:

```css
textarea {
    resize: vertical;
}
```

Resize values:

```text
none
both
horizontal
vertical
```

Checkbox/radio:

```css
input[type="checkbox"],
input[type="radio"] {
    accent-color: blue;
}
```

---

# 34. Buttons & Links

Button:

```css
button {
    padding: 10px 20px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
}
```

Hover:

```css
button:hover {
    transform: translateY(-2px);
}
```

Disabled:

```css
button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}
```

Link:

```css
a {
    color: blue;
    text-decoration: none;
}
```

Hover:

```css
a:hover {
    text-decoration: underline;
}
```

Focus:

```css
a:focus-visible {
    outline: 2px solid blue;
}
```

---

# 35. Transitions

Basic:

```css
button {
    background: blue;
    transition: background-color 0.3s ease;
}

button:hover {
    background: black;
}
```

Multiple:

```css
button {
    transition:
        background-color 0.3s ease,
        transform 0.2s ease,
        box-shadow 0.3s ease;
}
```

Shorthand:

```css
transition:
    property
    duration
    timing-function
    delay;
```

---

# 36. Transforms

Translate:

```css
transform: translate(20px, 10px);
```

X:

```css
transform: translateX(20px);
```

Y:

```css
transform: translateY(20px);
```

Scale:

```css
transform: scale(1.1);
```

Rotate:

```css
transform: rotate(45deg);
```

Skew:

```css
transform: skew(10deg);
```

Multiple:

```css
transform:
    translateY(-5px)
    scale(1.05)
    rotate(2deg);
```

Origin:

```css
transform-origin: center;
```

---

# 37. Animations

Define:

```css
@keyframes slide {
    from {
        transform: translateX(0);
    }

    to {
        transform: translateX(100px);
    }
}
```

Use:

```css
.box {
    animation: slide 2s ease-in-out;
}
```

Properties:

```text
animation-name
animation-duration
animation-timing-function
animation-delay
animation-iteration-count
animation-direction
animation-fill-mode
animation-play-state
```

Example:

```css
.box {
    animation-name: slide;
    animation-duration: 2s;
    animation-timing-function: ease;
    animation-delay: 0s;
    animation-iteration-count: infinite;
    animation-direction: alternate;
    animation-fill-mode: both;
}
```

Percentage keyframes:

```css
@keyframes fade {
    0% {
        opacity: 0;
    }

    50% {
        opacity: 0.5;
    }

    100% {
        opacity: 1;
    }
}
```

---

# 38. Shadows

Box shadow:

```css
.card {
    box-shadow:
        0 10px 30px
        rgb(0 0 0 / 20%);
}
```

Syntax:

```css
box-shadow:
    offset-x
    offset-y
    blur-radius
    spread-radius
    color;
```

Inset:

```css
box-shadow:
    inset 0 0 10px
    rgb(0 0 0 / 20%);
```

Text shadow:

```css
text-shadow:
    2px 2px 4px
    rgb(0 0 0 / 30%);
```

---

# 39. Gradients

Linear:

```css
background:
    linear-gradient(
        to right,
        blue,
        purple
    );
```

Angle:

```css
background:
    linear-gradient(
        45deg,
        blue,
        purple
    );
```

Multiple colors:

```css
background:
    linear-gradient(
        90deg,
        red,
        yellow,
        green
    );
```

Radial:

```css
background:
    radial-gradient(
        circle,
        white,
        blue
    );
```

Conic:

```css
background:
    conic-gradient(
        red,
        yellow,
        green,
        blue,
        red
    );
```

---

# 40. Filters

Blur:

```css
filter: blur(5px);
```

Brightness:

```css
filter: brightness(1.2);
```

Contrast:

```css
filter: contrast(1.2);
```

Grayscale:

```css
filter: grayscale(100%);
```

Sepia:

```css
filter: sepia(100%);
```

Saturation:

```css
filter: saturate(150%);
```

Opacity:

```css
filter: opacity(50%);
```

Drop shadow:

```css
filter:
    drop-shadow(
        0 4px 10px
        rgb(0 0 0 / 30%)
    );
```

Multiple:

```css
filter:
    grayscale(100%)
    brightness(0.8);
```

---

# 41. CSS Functions

Variables:

```css
color: var(--primary);
```

URL:

```css
background-image: url("image.jpg");
```

RGB:

```css
color: rgb(255 0 0);
```

HSL:

```css
color: hsl(200 80% 50%);
```

Calc:

```css
width: calc(100% - 40px);
```

Min:

```css
width: min(90%, 1200px);
```

Max:

```css
width: max(300px, 50%);
```

Clamp:

```css
font-size: clamp(1.5rem, 4vw, 3rem);
```

Repeat:

```css
grid-template-columns: repeat(3, 1fr);
```

Minmax:

```css
grid-template-columns:
    repeat(auto-fit, minmax(250px, 1fr));
```

---

# 42. calc(), min(), max(), clamp()

## calc()

```css
width: calc(100% - 40px);
```

## min()

```css
width: min(90%, 1200px);
```

## max()

```css
width: max(300px, 50%);
```

## clamp()

```css
font-size:
    clamp(
        1.5rem,
        4vw,
        3rem
    );
```

Concept:

```text
clamp(minimum, preferred, maximum)
```

---

# 43. Media Queries

Basic:

```css
@media (max-width: 768px) {

    .container {
        padding: 10px;
    }

}
```

Minimum:

```css
@media (min-width: 768px) {

    .container {
        max-width: 700px;
    }

}
```

Modern range:

```css
@media (width >= 768px) and (width < 1200px) {

    .container {
        padding: 30px;
    }

}
```

Orientation:

```css
@media (orientation: landscape) {

    .hero {
        min-height: 70vh;
    }

}
```

Reduced motion:

```css
@media (prefers-reduced-motion: reduce) {

    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }

}
```

---

# 44. Responsive Design

Mobile-first:

```css
.grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
}

@media (min-width: 768px) {

    .grid {
        grid-template-columns: repeat(2, 1fr);
    }

}

@media (min-width: 1100px) {

    .grid {
        grid-template-columns: repeat(3, 1fr);
    }

}
```

Responsive container:

```css
.container {
    width: min(92%, 1200px);
    margin-inline: auto;
}
```

Responsive image:

```css
img {
    max-width: 100%;
    height: auto;
}
```

Responsive typography:

```css
h1 {
    font-size: clamp(2rem, 5vw, 4rem);
}
```

---

# 45. Container Queries

Define container:

```css
.card-container {
    container-type: inline-size;
}
```

Query it:

```css
@container (min-width: 500px) {

    .card {
        display: flex;
    }

}
```

Named container:

```css
.card-container {
    container: card / inline-size;
}
```

```css
@container card (min-width: 500px) {

    .card {
        display: grid;
        grid-template-columns: 1fr 1fr;
    }

}
```

---

# 46. Dark Mode

CSS variables:

```css
:root {
    --background: white;
    --text: #222;
}

.dark {
    --background: #111;
    --text: white;
}

body {
    background: var(--background);
    color: var(--text);
}
```

System preference:

```css
@media (prefers-color-scheme: dark) {

    :root {
        --background: #111;
        --text: white;
    }

}
```

---

# 47. CSS Nesting

Modern CSS supports nesting:

```css
.card {
    padding: 20px;

    .title {
        font-size: 24px;
    }

    &:hover {
        transform: translateY(-5px);
    }
}
```

`&` refers to the parent selector.

---

# 48. Logical Properties

Instead of:

```css
margin-left: 20px;
margin-right: 20px;
```

Use:

```css
margin-inline: 20px;
```

Instead of:

```css
padding-top: 10px;
padding-bottom: 10px;
```

Use:

```css
padding-block: 10px;
```

Other useful properties:

```text
margin-inline
margin-block
padding-inline
padding-block
inset-inline
inset-block
border-inline
border-block
```

---

# 49. Aspect Ratio

Video ratio:

```css
.video {
    aspect-ratio: 16 / 9;
}
```

Square:

```css
.avatar {
    aspect-ratio: 1;
}
```

Image:

```css
.thumbnail {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
}
```

---

# 50. Cursor & User Selection

Pointer:

```css
button {
    cursor: pointer;
}
```

Common:

```text
default
pointer
not-allowed
grab
grabbing
text
move
wait
help
crosshair
zoom-in
zoom-out
```

Prevent selection:

```css
.no-select {
    user-select: none;
}
```

Normal:

```css
user-select: auto;
```

Text:

```css
user-select: text;
```

Use `user-select: none` carefully because it can prevent useful copying.

---

# 51. CSS Counters

Reset:

```css
body {
    counter-reset: section;
}
```

Increment:

```css
h2 {
    counter-increment: section;
}
```

Display:

```css
h2::before {
    content: counter(section) ". ";
}
```

---

# 52. Custom Fonts

```css
@font-face {
    font-family: "MyFont";

    src:
        url("fonts/myfont.woff2")
        format("woff2");

    font-weight: 400;
    font-style: normal;
    font-display: swap;
}
```

Use:

```css
body {
    font-family: "MyFont", sans-serif;
}
```

Common web font formats:

```text
woff2
woff
```

---

# 53. Accessibility

Visible focus:

```css
button:focus-visible {
    outline: 3px solid #2563eb;
    outline-offset: 3px;
}
```

Reduced motion:

```css
@media (prefers-reduced-motion: reduce) {

    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }

}
```

Don't communicate information only through color.

Good:

```html
<p class="error">
    Error: Invalid email address.
</p>
```

Avoid removing focus indicators without providing an equivalent replacement.

---

# 54. Common CSS Patterns

## Center container

```css
.container {
    width: min(92%, 1200px);
    margin-inline: auto;
}
```

## Perfect center

```css
.center {
    display: grid;
    place-items: center;
}
```

## Flex center

```css
.center {
    display: flex;
    justify-content: center;
    align-items: center;
}
```

## Responsive card grid

```css
.cards {
    display: grid;

    grid-template-columns:
        repeat(
            auto-fit,
            minmax(250px, 1fr)
        );

    gap: 20px;
}
```

## Card

```css
.card {
    padding: 24px;
    border: 1px solid #ddd;
    border-radius: 12px;
    background: white;

    box-shadow:
        0 8px 30px
        rgb(0 0 0 / 10%);
}
```

## Sticky navbar

```css
.navbar {
    position: sticky;
    top: 0;
    z-index: 100;
}
```

## Full-screen section

```css
.hero {
    min-height: 100dvh;
}
```

## Image cover

```css
.thumbnail {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
}
```

## One-line ellipsis

```css
.title {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}
```

## Multiline truncation

```css
.description {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    overflow: hidden;
}
```

## Visually hidden but accessible

```css
.visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}
```

---

# 55. Complete Starter Stylesheet

```css
/* ========================================
   RESET
======================================== */

*,
*::before,
*::after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    margin: 0;

    font-family:
        Arial,
        Helvetica,
        sans-serif;

    line-height: 1.5;

    color: #222;
    background: #f7f7f7;
}

img,
video {
    display: block;
    max-width: 100%;
    height: auto;
}

button,
input,
textarea,
select {
    font: inherit;
}


/* ========================================
   VARIABLES
======================================== */

:root {
    --primary: #2563eb;
    --primary-dark: #1d4ed8;

    --text: #222;
    --muted: #666;

    --background: #f7f7f7;
    --surface: #fff;

    --border: #ddd;

    --radius: 12px;

    --space-1: 4px;
    --space-2: 8px;
    --space-3: 12px;
    --space-4: 16px;
    --space-5: 24px;
    --space-6: 32px;
}


/* ========================================
   CONTAINER
======================================== */

.container {
    width: min(92%, 1200px);
    margin-inline: auto;
}


/* ========================================
   NAVIGATION
======================================== */

nav {
    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: var(--space-4);
    padding-block: var(--space-4);
}

nav a {
    color: var(--text);
    text-decoration: none;
}

nav a:hover {
    color: var(--primary);
}


/* ========================================
   HERO
======================================== */

.hero {
    min-height: 70dvh;

    display: grid;
    place-items: center;

    padding-block: 80px;

    text-align: center;
}

.hero h1 {
    margin: 0;

    font-size:
        clamp(
            2rem,
            5vw,
            4rem
        );
}


/* ========================================
   CARDS
======================================== */

.cards {
    display: grid;

    grid-template-columns:
        repeat(
            auto-fit,
            minmax(250px, 1fr)
        );

    gap: var(--space-5);
}

.card {
    padding: var(--space-5);

    background: var(--surface);

    border: 1px solid var(--border);
    border-radius: var(--radius);

    box-shadow:
        0 8px 30px
        rgb(0 0 0 / 8%);

    transition:
        transform 0.2s ease,
        box-shadow 0.2s ease;
}

.card:hover {
    transform: translateY(-4px);

    box-shadow:
        0 12px 35px
        rgb(0 0 0 / 12%);
}


/* ========================================
   BUTTON
======================================== */

.button {
    display: inline-block;

    padding: 10px 18px;

    border: 0;
    border-radius: 8px;

    background: var(--primary);
    color: white;

    text-decoration: none;
    cursor: pointer;

    transition:
        background-color 0.2s ease,
        transform 0.2s ease;
}

.button:hover {
    background: var(--primary-dark);
}

.button:active {
    transform: translateY(1px);
}

.button:focus-visible {
    outline: 3px solid
        rgb(37 99 235 / 35%);
    outline-offset: 3px;
}


/* ========================================
   FORMS
======================================== */

.form-group {
    display: grid;
    gap: 6px;
    margin-bottom: var(--space-4);
}

input,
textarea,
select {
    width: 100%;

    padding: 10px 12px;

    border: 1px solid var(--border);
    border-radius: 8px;

    background: white;
    color: var(--text);
}

input:focus-visible,
textarea:focus-visible,
select:focus-visible {
    outline: 3px solid
        rgb(37 99 235 / 25%);

    border-color: var(--primary);
}


/* ========================================
   FOOTER
======================================== */

footer {
    margin-top: 80px;
    padding-block: 30px;

    background: #111;
    color: white;

    text-align: center;
}


/* ========================================
   RESPONSIVE
======================================== */

@media (max-width: 700px) {

    nav {
        flex-direction: column;
        align-items: flex-start;
    }

    .hero {
        min-height: 60dvh;
        padding-block: 50px;
    }

}


/* ========================================
   REDUCED MOTION
======================================== */

@media (prefers-reduced-motion: reduce) {

    html {
        scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }

}
```

---

# 56. Best Practices

## Use external CSS

```html
<link rel="stylesheet" href="style.css">
```

## Prefer classes for reusable styles

```css
.card {
    padding: 20px;
}
```

## Avoid excessive IDs for styling

Prefer:

```css
.button {}
```

instead of using IDs for every reusable component.

## Avoid excessive `!important`

```css
/* Usually avoid */
color: red !important;
```

## Use variables

```css
:root {
    --primary: #2563eb;
}
```

## Use responsive units

Useful:

```text
%
rem
em
vw
vh
dvh
fr
```

## Mobile-first

```css
.grid {
    grid-template-columns: 1fr;
}

@media (min-width: 768px) {
    .grid {
        grid-template-columns: repeat(2, 1fr);
    }
}
```

## Organize CSS

A useful order:

```text
Reset
↓
Variables
↓
Base styles
↓
Layout
↓
Components
↓
Utilities
↓
Responsive styles
↓
Accessibility
```

---

# 57. Quick Property Reference

## Text

```text
color
font-family
font-size
font-weight
font-style
line-height
letter-spacing
word-spacing
text-align
text-decoration
text-transform
text-indent
text-shadow
white-space
text-overflow
```

## Background

```text
background
background-color
background-image
background-size
background-position
background-repeat
background-attachment
```

## Box

```text
width
min-width
max-width
height
min-height
max-height
margin
padding
border
border-width
border-style
border-color
border-radius
box-sizing
box-shadow
```

## Layout

```text
display
position
top
right
bottom
left
inset
z-index
overflow
```

## Flexbox

```text
flex-direction
flex-wrap
justify-content
align-items
align-content
gap
row-gap
column-gap
flex
flex-grow
flex-shrink
flex-basis
align-self
order
```

## Grid

```text
grid-template-columns
grid-template-rows
grid-template-areas
grid-column
grid-row
grid-area
grid-auto-columns
grid-auto-rows
grid-auto-flow
gap
justify-items
align-items
place-items
```

## Images

```text
object-fit
object-position
aspect-ratio
```

## Animation

```text
transition
transition-property
transition-duration
transition-delay
transition-timing-function
transform
animation
animation-name
animation-duration
animation-delay
animation-timing-function
animation-iteration-count
animation-direction
animation-fill-mode
animation-play-state
@keyframes
```

## Responsive

```text
@media
@container
```

## Other

```text
cursor
user-select
filter
opacity
content
counter-reset
counter-increment
```

---

# 58. HTML + CSS + JavaScript

Typical project:

```text
project/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── images/
    ├── logo.png
    └── hero.jpg
```

HTML:

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>My Website</title>

    <link
        rel="stylesheet"
        href="css/style.css"
    >

    <script
        src="js/script.js"
        defer>
    </script>
</head>

<body>

    <main class="container">

        <h1 class="title">
            Hello World
        </h1>

        <button
            class="button"
            id="helloButton">
            Click Me
        </button>

    </main>

</body>

</html>
```

CSS:

```css
:root {
    --primary: #2563eb;
}

*,
*::before,
*::after {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
}

.container {
    width: min(92%, 1200px);
    margin-inline: auto;
}

.title {
    color: var(--primary);
}

.button {
    padding: 10px 20px;
    border: 0;
    border-radius: 8px;
    background: var(--primary);
    color: white;
    cursor: pointer;
}

.button:hover {
    background: #1d4ed8;
}
```

JavaScript:

```javascript
const button =
    document.getElementById("helloButton");

button.addEventListener("click", () => {
    alert("Hello!");
});
```

---

# CSS Learning Map

```text
CSS
│
├── Syntax
├── Selectors
│   ├── Element
│   ├── Class
│   ├── ID
│   ├── Attribute
│   ├── Combinators
│   ├── Pseudo-classes
│   └── Pseudo-elements
│
├── Cascade
├── Specificity
├── Inheritance
│
├── Units
├── Colors
├── Variables
│
├── Text & Fonts
├── Backgrounds
├── Borders
├── Box Model
├── Margin
├── Padding
│
├── Display
├── Position
├── Overflow
├── Z-index
│
├── Flexbox
├── Grid
├── Alignment
├── Gap
│
├── Images
├── Forms
├── Tables
│
├── Transitions
├── Transforms
├── Animations
├── Shadows
├── Gradients
├── Filters
│
├── Functions
│   ├── var()
│   ├── calc()
│   ├── min()
│   ├── max()
│   ├── clamp()
│   ├── repeat()
│   └── minmax()
│
├── Responsive Design
├── Media Queries
├── Container Queries
├── Dark Mode
├── Accessibility
└── Best Practices
```

# Most Important CSS Topics to Master First

```text
1. Selectors
2. Specificity
3. Box Model
4. Colors
5. Fonts and Text
6. Margin and Padding
7. Display
8. Position
9. Flexbox
10. Grid
11. Responsive Design
12. Media Queries
13. Pseudo-classes
14. Transitions
15. Transforms
16. CSS Variables
17. Animations
```

## Remember

```text
HTML       → Structure
CSS        → Design
JavaScript → Behavior
```
