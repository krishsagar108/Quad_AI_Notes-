# HTML Complete Reference & Cheat Sheet

> A practical HTML reference for writing websites without needing to search the internet.
>
> **HTML = HyperText Markup Language**
>
> HTML provides the **structure and meaning** of a webpage. CSS handles presentation, and JavaScript handles behavior.

---

# Table of Contents

1. [Basic HTML Document](#1-basic-html-document)
2. [HTML Syntax](#2-html-syntax)
3. [Comments](#3-comments)
4. [Elements and Nesting](#4-elements-and-nesting)
5. [Attributes](#5-attributes)
6. [Global Attributes](#6-global-attributes)
7. [Block and Inline Elements](#7-block-and-inline-elements)
8. [Headings](#8-headings)
9. [Paragraphs and Text](#9-paragraphs-and-text)
10. [Links](#10-links)
11. [Images](#11-images)
12. [Audio](#12-audio)
13. [Video](#13-video)
14. [Iframes](#14-iframes)
15. [Lists](#15-lists)
16. [Tables](#16-tables)
17. [Forms](#17-forms)
18. [Input Types](#18-input-types)
19. [Form Validation Attributes](#19-form-validation-attributes)
20. [Semantic HTML](#20-semantic-html)
21. [Div and Span](#21-div-and-span)
22. [HTML Head and Metadata](#22-html-head-and-metadata)
23. [Favicon](#23-favicon)
24. [CSS in HTML](#24-css-in-html)
25. [JavaScript in HTML](#25-javascript-in-html)
26. [Entities and Special Characters](#26-entities-and-special-characters)
27. [Quotations and Citations](#27-quotations-and-citations)
28. [Code and Computer Text](#28-code-and-computer-text)
29. [Details and Disclosure](#29-details-and-disclosure)
30. [Dialog](#30-dialog)
31. [Progress and Meter](#31-progress-and-meter)
32. [Date and Time](#32-date-and-time)
33. [Responsive Images](#33-responsive-images)
34. [SVG](#34-svg)
35. [Canvas](#35-canvas)
36. [Data Attributes](#36-data-attributes)
37. [Accessibility](#37-accessibility)
38. [HTML Forms: Complete Example](#38-html-forms-complete-example)
39. [Complete Website Template](#39-complete-website-template)
40. [Common HTML Patterns](#40-common-html-patterns)
41. [File Paths](#41-file-paths)
42. [URL and Link Patterns](#42-url-and-link-patterns)
43. [Character Encoding](#43-character-encoding)
44. [Deprecated/Obsolete Elements](#44-deprecatedobsolete-elements)
45. [HTML Best Practices](#45-html-best-practices)
46. [Quick Tag Reference](#46-quick-tag-reference)
47. [HTML + CSS + JavaScript Relationship](#47-html--css--javascript-relationship)

---

# 1. Basic HTML Document

The standard starting structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>My Website</title>
</head>

<body>

    <h1>Hello World!</h1>
    <p>This is my webpage.</p>

</body>
</html>
```

## What each part means

```html
<!DOCTYPE html>
```

Tells the browser to use modern HTML standards.

```html
<html lang="en">
```

Root element of the page. `lang="en"` says the page is in English.

```html
<head>
```

Contains information about the document that is generally not displayed as page content.

```html
<body>
```

Contains the visible webpage content.

```html
<title>
```

Sets the browser tab title.

---

# 2. HTML Syntax

Basic element:

```html
<tag>Content</tag>
```

Example:

```html
<p>Hello World</p>
```

Opening tag:

```html
<p>
```

Content:

```text
Hello World
```

Closing tag:

```html
</p>
```

Complete element:

```html
<p>Hello World</p>
```

## Void elements

Some HTML elements do not have closing tags.

```html
<br>
<hr>
<img>
<input>
<meta>
<link>
<source>
<track>
<area>
<base>
<embed>
<param>
<wbr>
```

Example:

```html
<img src="photo.jpg" alt="A photo">
<br>
<hr>
```

Do not write:

```html
</br>
```

---

# 3. Comments

HTML comment syntax:

```html
<!-- This is a comment -->
```

Multiline:

```html
<!--
    This is
    a multiline
    comment
-->
```

Comments are not displayed on the webpage.

---

# 4. Elements and Nesting

HTML elements can be placed inside other elements.

```html
<div>
    <h1>My Website</h1>
    <p>This is my paragraph.</p>
</div>
```

This is called **nesting**.

## Correct nesting

```html
<p>
    Hello <strong>World</strong>
</p>
```

## Incorrect nesting

```html
<p>
    Hello <strong>World</p></strong>
```

Always close nested elements in the reverse order in which they were opened.

---

# 5. Attributes

Attributes provide additional information about an element.

Syntax:

```html
<tag attribute="value">Content</tag>
```

Example:

```html
<a href="https://example.com">Visit</a>
```

Here:

```text
href = attribute
"https://example.com" = attribute value
```

Multiple attributes:

```html
<img
    src="photo.jpg"
    alt="Profile photo"
    width="300"
    height="300"
>
```

## Boolean attributes

Some attributes do not need a value.

```html
<input type="text" required>
<input type="checkbox" checked>
<input type="text" disabled>
<input type="text" readonly>
<video controls>
```

Common boolean attributes:

```text
required
disabled
readonly
checked
multiple
autofocus
controls
loop
muted
autoplay
open
hidden
selected
```

---

# 6. Global Attributes

Global attributes can be used on many HTML elements.

## id

Identifies one element.

```html
<h1 id="main-title">Hello</h1>
```

IDs should normally be unique within a page.

## class

Groups elements for CSS/JavaScript.

```html
<p class="text">Hello</p>
<p class="text">World</p>
```

Multiple classes:

```html
<div class="card active large">
```

## title

Tooltip-like information:

```html
<button title="Click to submit">Submit</button>
```

## style

Inline CSS:

```html
<p style="color: red;">Hello</p>
```

Usually prefer an external CSS file.

## hidden

Hides an element:

```html
<p hidden>This is hidden.</p>
```

## lang

Specifies language:

```html
<p lang="en">Hello</p>
<p lang="hi">नमस्ते</p>
```

## dir

Text direction:

```html
<p dir="ltr">Left to right</p>
<p dir="rtl">Right to left</p>
```

## data-* attributes

Custom data:

```html
<div data-user-id="123" data-role="student">
    Student
</div>
```

---

# 7. Block and Inline Elements

## Block-level elements

Traditionally, these elements start on a new line:

```text
<div>
<p>
<h1> - <h6>
<header>
<nav>
<main>
<section>
<article>
<aside>
<footer>
<form>
<table>
<ul>
<ol>
<li>
<blockquote>
<pre>
<hr>
<figure>
<figcaption>
<address>
```

## Inline elements

Traditionally, these remain within the current line:

```text
<span>
<a>
<strong>
<b>
<em>
<i>
<u>
<mark>
<small>
<sub>
<sup>
<del>
<ins>
<img>
<input>
<label>
<button>
<code>
<kbd>
<samp>
<var>
<abbr>
<time>
<q>
<cite>
```

### Important

CSS can change how an element is displayed:

```css
display: block;
display: inline;
display: inline-block;
```

So "block vs inline" is mainly a traditional/default behavior, not an unchangeable property.

---

# 8. Headings

HTML provides six heading levels:

```html
<h1>Main Heading</h1>
<h2>Section Heading</h2>
<h3>Subsection</h3>
<h4>Smaller Heading</h4>
<h5>Smaller Heading</h5>
<h6>Smallest Heading</h6>
```

Recommended structure:

```html
<h1>Website Title</h1>

<h2>About</h2>
<p>...</p>

<h2>Courses</h2>

<h3>Python</h3>
<p>...</p>

<h3>JavaScript</h3>
<p>...</p>
```

Use headings according to document structure, not merely to make text look bigger.

---

# 9. Paragraphs and Text

## Paragraph

```html
<p>This is a paragraph.</p>
```

## Line break

```html
<p>Hello<br>World</p>
```

## Horizontal rule

```html
<hr>
```

## Bold/importance

```html
<strong>Important text</strong>
```

```html
<b>Bold text</b>
```

`<strong>` conveys importance. `<b>` is mainly stylistic.

## Italic/emphasis

```html
<em>Emphasized text</em>
```

```html
<i>Italic text</i>
```

## Underline

```html
<u>Underlined text</u>
```

## Highlight

```html
<mark>Highlighted text</mark>
```

## Small text

```html
<small>Small text</small>
```

## Deleted text

```html
<del>Old price</del>
```

## Inserted text

```html
<ins>New text</ins>
```

## Superscript

```html
x<sup>2</sup>
```

Displays approximately:

```text
x²
```

## Subscript

```html
H<sub>2</sub>O
```

Displays approximately:

```text
H₂O
```

## Combining text formatting

```html
<p>
    This is <strong>very <em>important</em></strong>.
</p>
```

---

# 10. Links

Basic:

```html
<a href="https://example.com">Visit Website</a>
```

Open in a new tab:

```html
<a href="https://example.com" target="_blank" rel="noopener">
    Visit Website
</a>
```

## Relative link

```html
<a href="about.html">About</a>
```

## Link to folder/page

```html
<a href="pages/contact.html">Contact</a>
```

## Link to an ID

```html
<a href="#contact">Go to Contact</a>

<section id="contact">
    <h2>Contact</h2>
</section>
```

## Email

```html
<a href="mailto:someone@example.com">Email me</a>
```

## Telephone

```html
<a href="tel:+911234567890">Call</a>
```

## Download

```html
<a href="file.pdf" download>Download PDF</a>
```

## Link with title

```html
<a href="about.html" title="Learn about us">
    About
</a>
```

---

# 11. Images

Basic:

```html
<img src="photo.jpg" alt="Description of photo">
```

With dimensions:

```html
<img
    src="photo.jpg"
    alt="A mountain"
    width="800"
    height="500"
>
```

## Important image attributes

```text
src
alt
width
height
loading
decoding
```

Example:

```html
<img
    src="photo.jpg"
    alt="Mountain landscape"
    width="800"
    height="500"
    loading="lazy"
>
```

## Figure

```html
<figure>
    <img src="mountain.jpg" alt="Mountain">
    <figcaption>A mountain landscape.</figcaption>
</figure>
```

## Decorative image

If an image is purely decorative:

```html
<img src="decoration.png" alt="">
```

Do not omit `alt` from an `<img>`; use an empty `alt` when appropriate for decorative images.

---

# 12. Audio

Basic:

```html
<audio controls src="song.mp3"></audio>
```

Multiple formats:

```html
<audio controls>
    <source src="audio.mp3" type="audio/mpeg">
    <source src="audio.ogg" type="audio/ogg">
    Your browser does not support audio.
</audio>
```

Useful attributes:

```text
controls
autoplay
loop
muted
preload
```

Example:

```html
<audio controls loop>
    <source src="audio.mp3" type="audio/mpeg">
</audio>
```

---

# 13. Video

Basic:

```html
<video controls width="800">
    <source src="video.mp4" type="video/mp4">
</video>
```

Useful attributes:

```text
controls
autoplay
loop
muted
poster
preload
width
height
playsinline
```

Example:

```html
<video
    controls
    width="800"
    poster="thumbnail.jpg"
    preload="metadata"
>
    <source src="lecture.mp4" type="video/mp4">
    Your browser does not support video.
</video>
```

Autoplay generally requires muted playback in modern browsers:

```html
<video autoplay muted playsinline>
    <source src="video.mp4" type="video/mp4">
</video>
```

---

# 14. Iframes

Embed another webpage/resource:

```html
<iframe
    src="https://example.com"
    width="800"
    height="600"
    title="Example website">
</iframe>
```

YouTube-style embed:

```html
<iframe
    width="560"
    height="315"
    src="https://www.youtube.com/embed/VIDEO_ID"
    title="YouTube video"
    allowfullscreen>
</iframe>
```

Useful attributes:

```text
src
width
height
title
loading
allow
allowfullscreen
sandbox
referrerpolicy
```

---

# 15. Lists

## Unordered list

```html
<ul>
    <li>Python</li>
    <li>JavaScript</li>
    <li>HTML</li>
</ul>
```

## Ordered list

```html
<ol>
    <li>Open VS Code</li>
    <li>Create HTML file</li>
    <li>Write code</li>
</ol>
```

## Ordered list with starting number

```html
<ol start="5">
    <li>Item</li>
    <li>Item</li>
</ol>
```

## Reversed list

```html
<ol reversed>
    <li>Third</li>
    <li>Second</li>
    <li>First</li>
</ol>
```

## Description list

```html
<dl>
    <dt>HTML</dt>
    <dd>HyperText Markup Language</dd>

    <dt>CSS</dt>
    <dd>Cascading Style Sheets</dd>
</dl>
```

## Nested list

```html
<ul>
    <li>Programming
        <ul>
            <li>Python</li>
            <li>JavaScript</li>
        </ul>
    </li>

    <li>Web Development</li>
</ul>
```

---

# 16. Tables

Basic:

```html
<table>
    <tr>
        <th>Name</th>
        <th>Age</th>
    </tr>

    <tr>
        <td>Krish</td>
        <td>18</td>
    </tr>
</table>
```

## Semantic table structure

```html
<table>
    <caption>Student Marks</caption>

    <thead>
        <tr>
            <th>Name</th>
            <th>Maths</th>
            <th>Science</th>
        </tr>
    </thead>

    <tbody>
        <tr>
            <td>Krish</td>
            <td>90</td>
            <td>85</td>
        </tr>
    </tbody>

    <tfoot>
        <tr>
            <td>Total</td>
            <td>90</td>
            <td>85</td>
        </tr>
    </tfoot>
</table>
```

## Rowspan

```html
<td rowspan="2">Same cell for two rows</td>
```

## Colspan

```html
<td colspan="2">Same cell across two columns</td>
```

## Header scope

```html
<th scope="col">Name</th>
<th scope="row">Krish</th>
```

---

# 17. Forms

Basic:

```html
<form action="/submit" method="post">

    <label for="name">Name:</label>
    <input type="text" id="name" name="name">

    <button type="submit">Submit</button>

</form>
```

## Form attributes

Common attributes:

```text
action
method
autocomplete
novalidate
target
enctype
name
```

Example:

```html
<form
    action="/register"
    method="post"
    autocomplete="on">
</form>
```

---

# 18. Input Types

## Text

```html
<input type="text" name="username">
```

## Password

```html
<input type="password" name="password">
```

## Email

```html
<input type="email" name="email">
```

## Number

```html
<input type="number" name="age" min="1" max="100">
```

## Telephone

```html
<input type="tel" name="phone">
```

## URL

```html
<input type="url" name="website">
```

## Search

```html
<input type="search" name="query">
```

## Date

```html
<input type="date" name="birthdate">
```

## Time

```html
<input type="time" name="time">
```

## Date and time

```html
<input type="datetime-local" name="meeting">
```

## Month

```html
<input type="month" name="month">
```

## Week

```html
<input type="week" name="week">
```

## Color

```html
<input type="color" name="color">
```

## Range

```html
<input
    type="range"
    name="volume"
    min="0"
    max="100"
    value="50"
>
```

## Checkbox

```html
<label>
    <input type="checkbox" name="terms" value="yes">
    I agree
</label>
```

## Radio

Radio buttons with the same `name` form a group:

```html
<label>
    <input type="radio" name="gender" value="male">
    Male
</label>

<label>
    <input type="radio" name="gender" value="female">
    Female
</label>
```

## File

```html
<input type="file" name="photo">
```

Multiple files:

```html
<input type="file" name="photos" multiple>
```

Accept certain file types:

```html
<input
    type="file"
    name="photo"
    accept="image/*"
>
```

Multiple accepted types:

```html
<input
    type="file"
    accept=".pdf,.doc,.docx"
>
```

## Hidden

```html
<input type="hidden" name="user_id" value="123">
```

## Submit

```html
<input type="submit" value="Submit">
```

## Reset

```html
<input type="reset" value="Reset">
```

## Button

```html
<input type="button" value="Click">
```

---

# 19. Form Validation Attributes

## required

```html
<input type="text" required>
```

## minlength

```html
<input type="text" minlength="3">
```

## maxlength

```html
<input type="text" maxlength="50">
```

## min/max

```html
<input type="number" min="1" max="100">
```

## step

```html
<input type="number" min="0" max="100" step="5">
```

## pattern

```html
<input
    type="text"
    pattern="[A-Za-z]+"
>
```

## placeholder

```html
<input
    type="text"
    placeholder="Enter your name"
>
```

## readonly

```html
<input type="text" value="Cannot edit" readonly>
```

## disabled

```html
<input type="text" disabled>
```

## autofocus

```html
<input type="text" autofocus>
```

## autocomplete

```html
<input type="email" autocomplete="email">
```

---

# 20. Semantic HTML

Semantic elements describe the meaning of content.

## Header

```html
<header>
    <h1>Website</h1>
</header>
```

## Navigation

```html
<nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
</nav>
```

## Main

```html
<main>
    Main page content
</main>
```

A page should normally have one main content area.

## Section

```html
<section>
    <h2>Our Courses</h2>
    <p>Course information...</p>
</section>
```

## Article

```html
<article>
    <h2>My Blog Post</h2>
    <p>Article content...</p>
</article>
```

## Aside

```html
<aside>
    Related information
</aside>
```

## Footer

```html
<footer>
    <p>Copyright information</p>
</footer>
```

## Complete semantic structure

```html
<body>

    <header>
        <h1>My Website</h1>

        <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
        </nav>
    </header>

    <main>

        <section>
            <h2>Latest Articles</h2>

            <article>
                <h3>Article Title</h3>
                <p>Article content...</p>
            </article>
        </section>

        <aside>
            Related links
        </aside>

    </main>

    <footer>
        <p>Footer</p>
    </footer>

</body>
```

---

# 21. Div and Span

## div

Generic block container:

```html
<div class="card">
    <h2>Title</h2>
    <p>Content</p>
</div>
```

## span

Generic inline container:

```html
<p>
    This is <span class="highlight">important</span>.
</p>
```

Use semantic elements when they describe the content better.

Prefer:

```html
<article>...</article>
```

over:

```html
<div class="article">...</div>
```

when the content actually represents an article.

---

# 22. HTML Head and Metadata

Basic:

```html
<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>My Website</title>

</head>
```

## Description

```html
<meta
    name="description"
    content="A website about web development."
>
```

## Author

```html
<meta name="author" content="Krish">
```

## Keywords

```html
<meta
    name="keywords"
    content="HTML, CSS, JavaScript"
>
```

Keywords meta tags generally have little/no SEO value in modern search engines, so don't rely on them.

## Robots

```html
<meta name="robots" content="index, follow">
```

## Canonical URL

```html
<link
    rel="canonical"
    href="https://example.com/page"
>
```

## External CSS

```html
<link rel="stylesheet" href="style.css">
```

## Preconnect

```html
<link rel="preconnect" href="https://example.com">
```

---

# 23. Favicon

Basic:

```html
<link
    rel="icon"
    href="favicon.ico"
    type="image/x-icon"
>
```

PNG:

```html
<link
    rel="icon"
    href="favicon.png"
    type="image/png"
>
```

SVG:

```html
<link
    rel="icon"
    href="favicon.svg"
    type="image/svg+xml"
>
```

---

# 24. CSS in HTML

## Inline CSS

```html
<p style="color: red;">
    Hello
</p>
```

Useful for quick tests, but generally avoid for large projects.

## Internal CSS

```html
<head>
    <style>
        p {
            color: red;
        }
    </style>
</head>
```

## External CSS

HTML:

```html
<link rel="stylesheet" href="style.css">
```

CSS:

```css
p {
    color: red;
}
```

Recommended for most real projects.

---

# 25. JavaScript in HTML

## Inline JavaScript

```html
<button onclick="alert('Hello')">
    Click
</button>
```

Generally avoid inline JavaScript in larger projects.

## Internal JavaScript

```html
<script>
    console.log("Hello");
</script>
```

## External JavaScript

```html
<script src="script.js"></script>
```

## defer

```html
<script src="script.js" defer></script>
```

`defer` allows the HTML to be parsed while the external script is downloaded, then executes the script after parsing.

## async

```html
<script src="analytics.js" async></script>
```

`async` is useful for scripts that don't depend on document parsing or other scripts.

---

# 26. Entities and Special Characters

Some characters have special meanings in HTML.

## Less than

```html
&lt;
```

Displays:

```text
<
```

## Greater than

```html
&gt;
```

Displays:

```text
>
```

## Ampersand

```html
&amp;
```

Displays:

```text
&
```

## Double quote

```html
&quot;
```

## Single quote

```html
&apos;
```

## Non-breaking space

```html
&nbsp;
```

## Copyright

```html
&copy;
```

## Registered trademark

```html
&reg;
```

## Trademark

```html
&trade;
```

## Euro

```html
&euro;
```

## Rupee

```html
&#8377;
```

or:

```html
₹
```

---

# 27. Quotations and Citations

## Short quotation

```html
<p>
    He said <q>Hello</q>.
</p>
```

## Block quotation

```html
<blockquote cite="https://example.com/source">
    This is a longer quotation.
</blockquote>
```

## Citation

```html
<p>
    I am reading <cite>Book Name</cite>.
</p>
```

## Abbreviation

```html
<abbr title="HyperText Markup Language">
    HTML
</abbr>
```

---

# 28. Code and Computer Text

## Inline code

```html
<p>
    Use <code>print()</code> in Python.
</p>
```

## Code block

```html
<pre><code>
function hello() {
    console.log("Hello");
}
</code></pre>
```

## Keyboard input

```html
<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd>.</p>
```

## Sample output

```html
<samp>File saved successfully.</samp>
```

## Variable

```html
<var>x</var> = 10
```

---

# 29. Details and Disclosure

Expandable content:

```html
<details>
    <summary>Click to learn more</summary>

    <p>
        This content is hidden until expanded.
    </p>
</details>
```

Open by default:

```html
<details open>
    <summary>Information</summary>
    <p>Visible initially.</p>
</details>
```

---

# 30. Dialog

A dialog element represents a dialog/modal.

```html
<dialog open>
    <p>Hello!</p>
</dialog>
```

JavaScript can control it:

```html
<dialog id="myDialog">
    <p>Hello!</p>
    <button onclick="myDialog.close()">Close</button>
</dialog>

<button onclick="myDialog.showModal()">
    Open
</button>
```

---

# 31. Progress and Meter

## Progress

Shows progress toward completion:

```html
<progress value="70" max="100">
    70%
</progress>
```

## Meter

Represents a measurement within a known range:

```html
<meter
    min="0"
    max="100"
    value="80">
    80%
</meter>
```

---

# 32. Date and Time

## time

```html
<time datetime="2026-10-02">
    October 2, 2026
</time>
```

Date + time:

```html
<time datetime="2026-10-02T11:30">
    October 2 at 11:30
</time>
```

Machine-readable values are useful for browsers and other software.

---

# 33. Responsive Images

## picture

Use different images for different conditions:

```html
<picture>

    <source
        media="(min-width: 1000px)"
        srcset="large.jpg"
    >

    <source
        media="(min-width: 600px)"
        srcset="medium.jpg"
    >

    <img
        src="small.jpg"
        alt="Landscape"
    >

</picture>
```

## srcset

```html
<img
    src="small.jpg"
    srcset="
        small.jpg 480w,
        medium.jpg 800w,
        large.jpg 1200w
    "
    sizes="
        (max-width: 600px) 480px,
        (max-width: 1000px) 800px,
        1200px
    "
    alt="Landscape"
>
```

---

# 34. SVG

SVG can be embedded directly in HTML.

Simple circle:

```html
<svg
    width="200"
    height="200"
    viewBox="0 0 200 200"
    aria-label="Circle illustration"
>
    <circle
        cx="100"
        cy="100"
        r="50"
        fill="blue"
    />
</svg>
```

Rectangle:

```html
<svg width="200" height="100">
    <rect
        x="10"
        y="10"
        width="180"
        height="80"
        fill="green"
    />
</svg>
```

Line:

```html
<svg width="200" height="100">
    <line
        x1="10"
        y1="10"
        x2="190"
        y2="90"
        stroke="black"
    />
</svg>
```

SVG can also be used as an image:

```html
<img src="logo.svg" alt="Company logo">
```

---

# 35. Canvas

Canvas provides a drawing area controlled by JavaScript.

```html
<canvas
    id="myCanvas"
    width="500"
    height="300">
</canvas>
```

JavaScript example:

```html
<script>
    const canvas = document.getElementById("myCanvas");
    const ctx = canvas.getContext("2d");

    ctx.fillRect(50, 50, 100, 100);
</script>
```

Canvas itself does not create graphics using HTML markup; JavaScript normally draws on it.

---

# 36. Data Attributes

Custom data attributes start with `data-`.

```html
<button
    data-user-id="123"
    data-role="student">
    Profile
</button>
```

JavaScript can access them:

```javascript
const button = document.querySelector("button");

console.log(button.dataset.userId);
console.log(button.dataset.role);
```

HTML:

```html
<div
    data-course="python"
    data-level="beginner">
</div>
```

JavaScript:

```javascript
element.dataset.course;
element.dataset.level;
```

---

# 37. Accessibility

Accessibility means making webpages usable by people with different abilities and assistive technologies.

## Always provide useful alt text

Good:

```html
<img
    src="teacher.jpg"
    alt="Teacher explaining a lesson to students"
>
```

Decorative:

```html
<img src="decoration.png" alt="">
```

## Use labels for inputs

Good:

```html
<label for="email">Email</label>

<input
    type="email"
    id="email"
    name="email"
>
```

## Button vs link

Use a button for an action:

```html
<button type="button">
    Open Menu
</button>
```

Use a link for navigation:

```html
<a href="/about.html">
    About
</a>
```

Do not use a `<div>` as a replacement for a button when a real `<button>` is appropriate.

## Use semantic HTML

Prefer:

```html
<nav>...</nav>
<main>...</main>
<article>...</article>
<footer>...</footer>
```

over using only:

```html
<div>...</div>
<div>...</div>
<div>...</div>
```

## ARIA

ARIA can provide additional accessibility information when native HTML is not enough.

Example:

```html
<button
    aria-label="Close menu">
    ×
</button>
```

Another example:

```html
<div
    role="status"
    aria-live="polite">
    Saved successfully.
</div>
```

### Important ARIA rule

Prefer native HTML whenever possible.

Prefer:

```html
<button>Submit</button>
```

instead of:

```html
<div role="button">Submit</div>
```

---

# 38. HTML Forms: Complete Example

```html
<form
    action="/register"
    method="post"
    autocomplete="on">

    <fieldset>

        <legend>Registration</legend>

        <div>
            <label for="name">Full Name</label>

            <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                required
                minlength="2"
                maxlength="50"
            >
        </div>

        <div>
            <label for="email">Email</label>

            <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                required
                autocomplete="email"
            >
        </div>

        <div>
            <label for="password">Password</label>

            <input
                type="password"
                id="password"
                name="password"
                required
                minlength="8"
                autocomplete="new-password"
            >
        </div>

        <fieldset>
            <legend>Gender</legend>

            <label>
                <input
                    type="radio"
                    name="gender"
                    value="male"
                >
                Male
            </label>

            <label>
                <input
                    type="radio"
                    name="gender"
                    value="female"
                >
                Female
            </label>
        </fieldset>

        <div>
            <label for="course">Course</label>

            <select id="course" name="course">
                <option value="">Choose a course</option>
                <option value="python">Python</option>
                <option value="javascript">JavaScript</option>
                <option value="web">Web Development</option>
            </select>
        </div>

        <div>
            <label for="message">Message</label>

            <textarea
                id="message"
                name="message"
                rows="5"
                cols="40"
                placeholder="Write your message">
            </textarea>
        </div>

        <label>
            <input
                type="checkbox"
                name="terms"
                required
            >
            I agree to the terms.
        </label>

        <button type="submit">
            Register
        </button>

        <button type="reset">
            Reset
        </button>

    </fieldset>

</form>
```

---

# 39. Complete Website Template

Use this as a starting point for most small websites:

```html
<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <meta
        name="description"
        content="Description of my website"
    >

    <title>My Website</title>

    <link
        rel="icon"
        href="favicon.png"
        type="image/png"
    >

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

    <header>

        <nav aria-label="Main navigation">

            <a href="index.html">
                Home
            </a>

            <a href="about.html">
                About
            </a>

            <a href="contact.html">
                Contact
            </a>

        </nav>

    </header>

    <main>

        <section>

            <h1>Welcome to My Website</h1>

            <p>
                This is the main content of the webpage.
            </p>

        </section>

        <section>

            <h2>Features</h2>

            <article>
                <h3>Feature One</h3>
                <p>Description.</p>
            </article>

            <article>
                <h3>Feature Two</h3>
                <p>Description.</p>
            </article>

        </section>

    </main>

    <footer>

        <p>
            &copy; 2026 My Website
        </p>

    </footer>

</body>

</html>
```

---

# 40. Common HTML Patterns

## Navigation bar

```html
<nav>
    <ul>
        <li>
            <a href="/">Home</a>
        </li>

        <li>
            <a href="/about.html">About</a>
        </li>

        <li>
            <a href="/contact.html">Contact</a>
        </li>
    </ul>
</nav>
```

## Card

```html
<article class="card">

    <img
        src="course.jpg"
        alt="Python course"
    >

    <div class="card-content">

        <h2>Python Course</h2>

        <p>
            Learn Python from beginner to advanced.
        </p>

        <a href="/python.html">
            Learn More
        </a>

    </div>

</article>
```

## Button

```html
<button type="button">
    Click Me
</button>
```

## Search form

```html
<form action="/search" method="get">

    <label for="search">
        Search
    </label>

    <input
        type="search"
        id="search"
        name="q"
        placeholder="Search..."
    >

    <button type="submit">
        Search
    </button>

</form>
```

## Login form

```html
<form action="/login" method="post">

    <label for="email">
        Email
    </label>

    <input
        type="email"
        id="email"
        name="email"
        required
    >

    <label for="password">
        Password
    </label>

    <input
        type="password"
        id="password"
        name="password"
        required
    >

    <button type="submit">
        Login
    </button>

</form>
```

## Image link

```html
<a href="profile.html">
    <img
        src="profile.jpg"
        alt="View profile"
    >
</a>
```

## Email link

```html
<a href="mailto:hello@example.com">
    hello@example.com
</a>
```

## Phone link

```html
<a href="tel:+911234567890">
    Call us
</a>
```

## Back to top

```html
<a href="#top">Back to top</a>

<body id="top">
```

---

# 41. File Paths

## Same folder

```html
<img src="photo.jpg" alt="Photo">
```

## File inside folder

```html
<img src="images/photo.jpg" alt="Photo">
```

## Parent folder

```html
<img src="../photo.jpg" alt="Photo">
```

## Parent folder + another folder

```html
<img src="../images/photo.jpg" alt="Photo">
```

## Root-relative URL

```html
<img src="/images/photo.jpg" alt="Photo">
```

## Website URL

```html
<img
    src="https://example.com/images/photo.jpg"
    alt="Photo"
>
```

### Example project structure

```text
project/
│
├── index.html
├── about.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── images/
│   ├── logo.png
│   └── hero.jpg
│
└── videos/
    └── lecture.mp4
```

From `index.html`:

```html
<link rel="stylesheet" href="css/style.css">

<script src="js/script.js" defer></script>

<img src="images/logo.png" alt="Logo">

<video controls>
    <source src="videos/lecture.mp4" type="video/mp4">
</video>
```

---

# 42. URL and Link Patterns

## HTTPS

```html
<a href="https://example.com">
    Website
</a>
```

## Relative page

```html
<a href="about.html">
    About
</a>
```

## Query parameters

```html
<a href="search.html?q=python">
    Search Python
</a>
```

## Fragment

```html
<a href="about.html#team">
    Our Team
</a>
```

## Email

```html
<a href="mailto:hello@example.com">
    Email
</a>
```

## Phone

```html
<a href="tel:+911234567890">
    Call
</a>
```

---

# 43. Character Encoding

Always use:

```html
<meta charset="UTF-8">
```

UTF-8 supports a huge range of characters.

Example:

```html
<p>₹ 100</p>
<p>नमस्ते</p>
<p>こんにちは</p>
<p>Hello 🌍</p>
```

---

# 44. Deprecated/Obsolete Elements

Avoid old HTML elements such as:

```text
<font>
<center>
<big>
<strike>
<tt>
<acronym>
<frameset>
<frame>
<noframes>
<marquee>
```

Instead use CSS and modern semantic HTML.

For example, avoid:

```html
<center>Hello</center>
```

Use CSS:

```html
<p class="center-text">Hello</p>
```

```css
.center-text {
    text-align: center;
}
```

---

# 45. HTML Best Practices

## 1. Always use DOCTYPE

```html
<!DOCTYPE html>
```

## 2. Set the language

```html
<html lang="en">
```

## 3. Use UTF-8

```html
<meta charset="UTF-8">
```

## 4. Use the viewport meta tag

```html
<meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
>
```

## 5. Use semantic HTML

Prefer:

```html
<header>
<nav>
<main>
<section>
<article>
<aside>
<footer>
```

when appropriate.

## 6. Use alt text

```html
<img src="photo.jpg" alt="Description">
```

## 7. Connect labels to inputs

```html
<label for="email">Email</label>
<input id="email" type="email">
```

## 8. Use buttons for actions

```html
<button type="button">Open</button>
```

## 9. Use links for navigation

```html
<a href="about.html">About</a>
```

## 10. Keep CSS and JavaScript separate

Prefer:

```html
<link rel="stylesheet" href="style.css">
<script src="script.js" defer></script>
```

## 11. Keep IDs unique

Good:

```html
<h1 id="page-title">
```

Avoid using the same ID multiple times.

## 12. Indent your code

Good:

```html
<section>
    <h2>Courses</h2>

    <p>
        Learn programming.
    </p>
</section>
```

## 13. Use meaningful names

Good:

```html
<div class="course-card">
```

Less useful:

```html
<div class="box1">
```

## 14. Don't use HTML for styling

Avoid:

```html
<font color="red">Hello</font>
```

Use CSS:

```html
<span class="error">Hello</span>
```

```css
.error {
    color: red;
}
```

---

# 46. Quick Tag Reference

## Document

```text
<!DOCTYPE html>
<html>
<head>
<body>
<title>
```

## Metadata

```text
<meta>
<link>
<base>
<style>
```

## Structure

```text
<header>
<nav>
<main>
<section>
<article>
<aside>
<footer>
<address>
```

## Text

```text
<h1> <h2> <h3> <h4> <h5> <h6>
<p>
<br>
<hr>
<strong>
<b>
<em>
<i>
<u>
<mark>
<small>
<del>
<ins>
<sub>
<sup>
```

## Links

```text
<a>
```

## Media

```text
<img>
<audio>
<video>
<source>
<track>
<picture>
<iframe>
```

## Lists

```text
<ul>
<ol>
<li>
<dl>
<dt>
<dd>
```

## Tables

```text
<table>
<caption>
<thead>
<tbody>
<tfoot>
<tr>
<th>
<td>
<colgroup>
<col>
```

## Forms

```text
<form>
<label>
<input>
<textarea>
<select>
<option>
<optgroup>
<button>
<fieldset>
<legend>
<datalist>
<output>
```

## Generic containers

```text
<div>
<span>
```

## Quotes

```text
<blockquote>
<q>
<cite>
<abbr>
```

## Code

```text
<code>
<pre>
<kbd>
<samp>
<var>
```

## Interactive

```text
<details>
<summary>
<dialog>
```

## Graphics

```text
<svg>
<canvas>
```

## Other useful elements

```text
<figure>
<figcaption>
<time>
<progress>
<meter>
<template>
```

---

# 47. HTML + CSS + JavaScript Relationship

A webpage commonly uses three technologies:

```text
HTML
 │
 ├── Structure
 ├── Content
 └── Meaning
       │
       ▼
CSS
 │
 ├── Colors
 ├── Fonts
 ├── Spacing
 ├── Layout
 └── Responsive design
       │
       ▼
JavaScript
 │
 ├── Interaction
 ├── Events
 ├── Dynamic content
 ├── API requests
 └── Application logic
```

Example:

### HTML

```html
<button id="helloButton">
    Click Me
</button>
```

### CSS

```css
#helloButton {
    padding: 10px 20px;
    font-size: 16px;
}
```

### JavaScript

```javascript
const button = document.getElementById("helloButton");

button.addEventListener("click", () => {
    alert("Hello!");
});
```

---

# Final HTML Cheat Sheet

When starting a new page:

```html
<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>Page Title</title>

    <link rel="stylesheet" href="style.css">

    <script src="script.js" defer></script>

</head>

<body>

    <header>
        <nav>
            <a href="/">Home</a>
            <a href="/about.html">About</a>
        </nav>
    </header>

    <main>

        <h1>Main Heading</h1>

        <section>

            <h2>Section Heading</h2>

            <p>
                Paragraph text.
            </p>

            <img
                src="image.jpg"
                alt="Image description"
            >

        </section>

    </main>

    <footer>
        <p>&copy; 2026 My Website</p>
    </footer>

</body>

</html>
```

---

# Most Important Things to Remember

```text
HTML
├── Document structure
├── Headings
├── Paragraphs
├── Text formatting
├── Links
├── Images
├── Audio
├── Video
├── Iframes
├── Lists
├── Tables
├── Forms
├── Semantic elements
├── Metadata
├── Accessibility
├── SVG
├── Canvas
├── Data attributes
└── HTML + CSS + JavaScript integration
```

## Core tags to know first

```html
<html>
<head>
<title>
<meta>
<link>
<body>

<header>
<nav>
<main>
<section>
<article>
<aside>
<footer>

<h1>
<h2>
<h3>
<p>

<a>
<img>

<ul>
<ol>
<li>

<table>
<tr>
<th>
<td>

<form>
<label>
<input>
<textarea>
<select>
<option>
<button>

<div>
<span>

<strong>
<em>
<br>
<hr>
```

## Remember

```text
HTML  → Structure
CSS   → Appearance
JS    → Behavior
```

HTML is the foundation of web development. Once these concepts are comfortable, the next major step is CSS, followed by JavaScript and DOM manipulation.
