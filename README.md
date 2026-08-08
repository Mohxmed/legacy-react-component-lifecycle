# React Component Lifecycle — Class Components

A simple React project for understanding the **Component Lifecycle** using React Class Components.

This project demonstrates how a component is created, rendered, updated, and removed from the DOM, with console logs to make the lifecycle flow easy to observe.

## What This Project Covers

* Class Components
* `constructor()`
* `render()`
* `componentDidMount()`
* `componentDidUpdate()`
* `componentWillUnmount()`
* `getDerivedStateFromProps()`
* `shouldComponentUpdate()`
* `getSnapshotBeforeUpdate()`
* `getDerivedStateFromError()`
* `componentDidCatch()`
* Props and State
* State updates with `setState()`
* Functional State Updates
* Mounting, Updating, and Unmounting

---

## Component Lifecycle

A React Class Component has three main lifecycle phases:

```text
Mounting
   ↓
Updating
   ↓
Unmounting
```

### 1. Mounting

This happens when the component is created and added to the DOM.

The main lifecycle flow is:

```text
constructor()
     ↓
getDerivedStateFromProps()
     ↓
render()
     ↓
componentDidMount()
```

### `constructor()`

Runs when the component is created.

Commonly used for:

* Initializing state
* Initializing methods
* Binding methods

Example:

```jsx
constructor(props) {
    super(props);

    this.state = {
        counter: 0
    };
}
```

---

### `getDerivedStateFromProps()`

Runs before `render()` during mounting and updating.

```jsx
static getDerivedStateFromProps(props, state) {
    return null;
}
```

It is used in advanced cases where state needs to be derived from props.

It should not be used as a general replacement for normal state management.

---

### `render()`

Returns the UI that React should render.

```jsx
render() {
    return (
        <h1>
            Counter: {this.state.counter}
        </h1>
    );
}
```

`render()` can run many times during the component's lifetime.

It should remain pure and should not perform side effects such as API requests or `setState()`.

---

### `componentDidMount()`

Runs once after the component has been mounted.

```jsx
componentDidMount() {
    console.log("Component Mounted");
}
```

Common use cases:

* API requests
* Timers
* Event listeners
* Subscriptions
* DOM operations

---

# 2. Updating

Updating happens when the component's:

* State changes
* Props change
* Parent causes a re-render

A simplified update flow is:

```text
setState() / new props
        ↓
getDerivedStateFromProps()
        ↓
shouldComponentUpdate()
        ↓
render()
        ↓
getSnapshotBeforeUpdate()
        ↓
DOM Update
        ↓
componentDidUpdate()
```

---

### `shouldComponentUpdate()`

Determines whether React should continue with the update.

```jsx
shouldComponentUpdate(nextProps, nextState) {
    return true;
}
```

Returning:

```js
false
```

prevents the component from rendering for that update.

It is mainly used for performance optimization.

---

### `getSnapshotBeforeUpdate()`

Runs immediately before React updates the DOM.

```jsx
getSnapshotBeforeUpdate(prevProps, prevState) {
    return window.scrollY;
}
```

The returned value is passed to `componentDidUpdate()`:

```jsx
componentDidUpdate(prevProps, prevState, snapshot) {
    console.log(snapshot);
}
```

A common use case is capturing information from the DOM before it changes, such as scroll position.

---

### `componentDidUpdate()`

Runs after the component has updated.

```jsx
componentDidUpdate(prevProps, prevState) {
    console.log("Component Updated");

    console.log("Previous State:", prevState);
    console.log("Current State:", this.state);
}
```

You can compare:

```text
Previous
   ↓
prevProps / prevState
   ↓
Current
   ↓
this.props / this.state
```

Be careful when calling `setState()` inside `componentDidUpdate()`.

Without a condition, it can cause an infinite update loop.

Example:

```jsx
componentDidUpdate(prevProps, prevState) {
    if (prevState.counter !== this.state.counter) {
        // Safe because there is a condition
    }
}
```

---

# 3. Unmounting

Unmounting happens when React removes the component from the DOM.

```text
componentWillUnmount()
        ↓
Component Removed
```

### `componentWillUnmount()`

Runs immediately before the component is removed.

```jsx
componentWillUnmount() {
    console.log("Component Will Unmount");
}
```

It is mainly used for cleanup.

For example:

```jsx
componentDidMount() {
    this.timer = setInterval(() => {
        console.log("Running...");
    }, 1000);
}

componentWillUnmount() {
    clearInterval(this.timer);
}
```

Other cleanup examples:

* Remove event listeners
* Close WebSockets
* Cancel subscriptions
* Clear timers

---

# Error Boundaries

React Class Components also provide lifecycle methods for handling errors in child components.

## `getDerivedStateFromError()`

Runs when a child component throws an error.

```jsx
static getDerivedStateFromError(error) {
    return {
        hasError: true
    };
}
```

It can be used to display a fallback UI.

---

## `componentDidCatch()`

Used to catch and log errors.

```jsx
componentDidCatch(error, info) {
    console.error(error);
    console.error(info);
}
```

It is commonly used for error logging and monitoring.

---

# State and Props

## State

State belongs to the component.

```jsx
this.state = {
    counter: 0
};
```

Update state using:

```jsx
this.setState({
    counter: 10
});
```

When the new state depends on the previous state, use a functional update:

```jsx
this.setState(prevState => ({
    counter: prevState.counter + 1
}));
```

Do **not** mutate state directly:

```js
// ❌ Wrong
this.state.counter++;
```

Use:

```js
// ✅ Correct
this.setState(prevState => ({
    counter: prevState.counter + 1
}));
```

---

## Props

Props are data passed from a parent component to a child component.

Parent:

```jsx
<Cycle seed={this.state.seed} />
```

Child:

```jsx
this.props.seed
```

When props change, the child can update:

```text
Parent State Changes
        ↓
New Props
        ↓
Child Render
        ↓
componentDidUpdate()
```

---

# Complete Lifecycle Overview

```text
                    MOUNTING
                       │
                       ▼
                 constructor()
                       │
                       ▼
          getDerivedStateFromProps()
                       │
                       ▼
                    render()
                       │
                       ▼
             componentDidMount()
                       │
                       │
                       ▼
                  UPDATING
                       │
                       ▼
          getDerivedStateFromProps()
                       │
                       ▼
          shouldComponentUpdate()
                       │
                ┌──────┴──────┐
                │             │
              false          true
                │             │
                │             ▼
                │          render()
                │             │
                │             ▼
                │   getSnapshotBeforeUpdate()
                │             │
                │             ▼
                │        DOM Update
                │             │
                │             ▼
                │    componentDidUpdate()
                │
                ▼
                STOP


                  UNMOUNTING
                       │
                       ▼
            componentWillUnmount()
                       │
                       ▼
              Component Removed
```

# Console Demonstration

This project uses colored console logs to make each lifecycle stage easy to identify.

Example:

```jsx
console.log(
    "%c[Render]",
    "color: white; background: purple; padding: 5px;"
);
```

The console can be used to observe exactly when each lifecycle method executes.

---

# Lifecycle Methods Summary

| Method                       | Phase               | Purpose                               |
| ---------------------------- | ------------------- | ------------------------------------- |
| `constructor()`              | Mounting            | Initialize state and methods          |
| `getDerivedStateFromProps()` | Mounting / Updating | Derive state from props               |
| `render()`                   | Mounting / Updating | Return UI                             |
| `componentDidMount()`        | Mounting            | Run effects after mount               |
| `shouldComponentUpdate()`    | Updating            | Control re-rendering                  |
| `getSnapshotBeforeUpdate()`  | Updating            | Capture DOM information before update |
| `componentDidUpdate()`       | Updating            | Run logic after update                |
| `componentWillUnmount()`     | Unmounting          | Cleanup                               |
| `getDerivedStateFromError()` | Error Handling      | Update UI after child error           |
| `componentDidCatch()`        | Error Handling      | Log/handle child errors               |

---

## Learning Goal

The goal of this project is not just to memorize lifecycle method names.

The main goal is to understand the lifecycle as a sequence:

```text
Component Created
       ↓
Render
       ↓
Mounted
       ↓
State / Props Change
       ↓
Render Again
       ↓
Updated
       ↓
Component Removed
       ↓
Cleanup
```

After understanding Class Component Lifecycle, the next step is to understand how modern React Function Components handle similar concerns using:

* `useState`
* `useEffect`
* `useLayoutEffect`

---

## Tech Stack

* React
* JavaScript
* Vite
* React Class Components

## Author

**Mohamed Amr**

A learning project focused on understanding React fundamentals and component lifecycle behavior.
