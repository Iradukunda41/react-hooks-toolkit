# React useRef Lab

## Overview
This project demonstrates how to use the React `useRef` Hook to access DOM elements and store values without causing unnecessary re-renders.

## Technologies Used
- React 19
- JavaScript
- Vite
- Tailwind CSS

## Features

### A. useRef Counter
Demonstrates how useRef stores a value without triggering a component re-render.

### B. Focus Input
Uses useRef to focus an input element programmatically.

### C. Scroll to Section
Uses scrollIntoView() to navigate to a specific section of the page.

### D. Measure Element
Uses getBoundingClientRect() to measure an element's width and height.

### E. Native Dialog
Uses showModal() and close() to control a native HTML dialog.

### F. Stopwatch
Uses useRef to store the interval ID and useState to display elapsed seconds. Includes cleanup with useEffect.

### G. Custom Input with Ref
Demonstrates passing a ref to a custom input component using React 19.

### H. Unmount Testing
Tests component mounting, unmounting, and timer cleanup.

## Installation

1. Clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

## Build

To create a production build, run:

```bash
npm run build
```

## Learning Objectives
- Understand the difference between useState and useRef.
- Access DOM elements directly.
- Manage timers using refs.
- Understand effect cleanup.
- Pass refs to custom components.

## Author
Iradukunda Flora
