# 🎬 Cine-Stream — QA Automation Sprint

Cine-Stream is a Next.js-based movie application developed as part of the Frontend Specialist track. This sprint focuses on Quality Assurance Automation using Jest and React Testing Library.

The project includes automated component testing, user interaction testing, state validation, asynchronous API testing, network mocking, and code coverage analysis.

---

## 🚀 Live Demo

🔗 **Live Website:** https://sprint-11-six.vercel.app/

---

## 🛠️ Technologies Used

- Next.js 15.5.20
- React
- JavaScript
- Jest
- React Testing Library
- @testing-library/user-event
- @testing-library/jest-dom
- CSS
- Vercel

---

# ✨ Sprint Objectives

The main objective of this sprint was to implement automated Quality Assurance testing for the Cine-Stream application.

### Phase 1 — Base Architecture

- Configured Jest with Next.js.
- Configured React Testing Library.
- Configured Jest DOM.
- Created component-level tests.
- Tested component rendering.
- Tested text and data passed through props.

### Phase 2 — State & Integration

- Implemented user interaction testing.
- Used `userEvent` for realistic user actions.
- Tested Counter state changes.
- Tested increment and decrement functionality.
- Tested SearchBar input interactions.

### Phase 3 — Advanced Optimization

- Tested asynchronous API requests.
- Mocked network requests.
- Tested loading states.
- Tested successful API responses.
- Tested empty API responses.
- Tested API error handling.
- Generated test coverage reports.

---

# 🧪 Components Tested

The following components were tested:

### 1. Header

Tests:

- Component renders successfully.
- Cine-Stream title is displayed.
- Home navigation is displayed.
- Favorites navigation is displayed.

### 2. SearchBar

Tests:

- Component renders successfully.
- Default placeholder is displayed.
- Custom placeholder passed through props is displayed.
- User typing updates the input.
- Search value is updated in the DOM.

### 3. MovieCard

Tests:

- Component renders successfully.
- Movie title is displayed.
- Release year is displayed.
- Movie rating is displayed.
- Movie poster is displayed.

### 4. Counter

Tests:

- Initial count is zero.
- Increment button increases the count.
- Multiple increments work correctly.
- Decrement button decreases the count.

### 5. MovieList

Tests:

- Loading state is displayed.
- Movies are displayed after a successful request.
- Empty state is displayed when no movies are returned.
- Network errors are displayed.
- Failed server responses are handled correctly.
- Network requests are mocked during testing.

---

# 📊 Test Results

All automated tests passed successfully.

```text
Test Suites: 5 passed, 5 total
Tests:       22 passed, 22 total
Snapshots:   0 total
