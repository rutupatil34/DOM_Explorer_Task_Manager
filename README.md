# DOM Explorer - Interactive Task Manager

## Overview
This project is a fully interactive Task Manager Application built using only HTML, CSS, and Vanilla JavaScript. It demonstrates core DOM manipulation, event handling, and browser rendering concepts.

## Browser Rendering Pipeline

### Parsing
Parsing is the process of analyzing HTML and breaking it down into a structure that the browser can understand. The browser reads the HTML document character by character.

### Tokenization
Tokenization is the first step of parsing. The browser converts the HTML string into small units called tokens (e.g., start tags, end tags, attributes, text content).

### DOM Tree
The DOM (Document Object Model) Tree is a hierarchical tree representation of the HTML document. Each node in the tree represents an HTML element or text. It allows JavaScript to dynamically access and update the content, structure, and style of the document.

### CSSOM Tree
The CSSOM (CSS Object Model) Tree is similar to the DOM Tree but for CSS styles. It represents all the CSS rules and their hierarchy, allowing the browser to apply styles to elements.

### Render Tree
The Render Tree is created by combining the DOM Tree and CSSOM Tree. It contains only the elements needed to render the page (e.g., hidden elements are excluded). The browser uses this tree to calculate the layout and paint the pixels on the screen.

## Event Concepts

### Event Bubbling
Event bubbling is the process where an event starts from the target element and propagates up the DOM tree to its ancestors. The order is Child → Parent → Grandparent.

### Event Capturing
Event capturing (also known as trickling) is the opposite of bubbling. The event starts from the topmost ancestor and propagates down to the target element. The order is Grandparent → Parent → Child.

### Event Delegation
Event delegation is a technique where you attach a single event listener to a parent element instead of individual listeners to each child element. This is efficient because it leverages event bubbling and works for dynamically added elements.

## Features Implemented

1. Task Creation Module
2. Attributes vs Properties Demonstration
3. DOM Manipulation (append, prepend, before, after, replaceWith, remove)
4. Dark/Light Theme Toggle
5. Event Handling (Add, Delete, Edit, Complete Tasks)
6. Event Delegation
7. Event Propagation Demonstration
8. Browser Rendering Pipeline Visualization
9. Bonus Features: Task Search, Filter by Category, Counters, Clear All, Local Storage, Document Fragment
