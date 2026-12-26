# Namaste React - Food Ordering Application

A React-based food ordering and restaurant browsing project built as a learning project for modern React concepts. The application fetches restaurant data, displays restaurant cards, supports restaurant search, shows online/offline status, and includes routing for About, Contact, menu, and restaurant pages.

> This project is based on learning concepts from the Namaste React course and is inspired by food delivery applications such as Swiggy.

## Live project

- **Repository:** https://github.com/Saikat-InTech/Namaste-React
- **GitHub Pages (verify deployment):** https://saikat-intech.github.io/Namaste-React/

The GitHub Pages address follows the standard GitHub Pages format for this repository. It may not be active unless GitHub Pages is configured for the repository. Replace it with the actual Netlify, Vercel, or other hosting URL if the project is deployed elsewhere.

## Features

- Displays restaurant cards with name, cuisine, cost, rating, and image.
- Filters restaurant cards using the search field.
- Shows a shimmer loading screen while restaurant data is loading.
- Displays promoted restaurant cards with a “One free delivery” badge.
- Tracks browser online/offline status with custom hook logic.
- Uses React Router for home, About, Contact, menu, and restaurant routes.
- Includes accordion-style menu items using local mock data.
- Loads the About page lazily and fetches GitHub profile details.
- Demonstrates functional components, class components, hooks, props, state, lifecycle methods, and Higher-Order Components.

## How the project works

### 1. Application entry point

[index.html](index.html) provides the `root` DOM element and loads [app.js](app.js) as a module.

[app.js](app.js) creates the React root and configures routes with `createBrowserRouter` and `RouterProvider`:

- `/` renders the food page.
- `/about` renders the lazy-loaded About page.
- `/contact` renders the Contact page.
- `/menu/:resid` renders the menu card page.
- `/restaurant/:slug` renders the restaurant menu page.

### 2. Home page composition

The `/` route renders `FoodPage`, which composes:

- `Heading`: application navigation and online/offline status.
- `Body`: restaurant search, filtering, loading UI, and restaurant cards.

### 3. Restaurant data flow

`Body` calls the `useResturant` custom hook. The hook:

1. Initializes restaurant state as an empty array.
2. Runs `fetch` inside `useEffect` after the component mounts.
3. Requests restaurant listing data through a CORS proxy.
4. Parses the response and extracts the restaurant array.
5. Updates state with the extracted restaurants.
6. Returns the restaurant list to `Body`.

`Body` stores the active/filtered list and maps over it to render `Card` components. Clicking a restaurant navigates to `/menu/:id` and also sends the restaurant name through route state.

### 4. Search flow

The search input is controlled by `value` state. Selecting Search filters the complete restaurant list by restaurant name and stores the result in `dvalue`, which is the list rendered on screen.

### 5. Online/offline status

`useStatus` listens for the browser's `online` and `offline` events. It updates a boolean state used by `Heading` and `Body` to show online/offline status or an offline message.

### 6. Loading and promoted cards

While `useResturant` has not returned restaurant data, `Body` renders `Shimmer`. Open restaurants are wrapped by `withPromotedCard`, a Higher-Order Component that adds a promotional badge to a normal `Card`.

### 7. Menu flow

`Menucard` is an accordion-style menu implemented with local mock data and component state. Selecting an item toggles its expanded/collapsed state.

`ResturantCardMenu` fetches menu data for a fixed restaurant and manages loading, error, and menu state. It is intended to pass fetched menu data to `ResCard`.

### 8. About page flow

The About route is lazy loaded using `React.lazy` and `lazy(() => import(...))`. The class component fetches GitHub profile data in `componentDidMount`, stores it in state, and renders it together with function/class user components.

## Project structure

```text
.
|-- app.js                         # React root and router configuration
|-- index.html                     # HTML entry point
|-- package.json                   # Scripts and dependencies
|-- style.css                      # Global styles
|-- src/
|   |-- components/
|   |   |-- About.js               # About page and lifecycle example
|   |   |-- Body.js                # Search and restaurant list
|   |   |-- Card.js                # Restaurant card and HOC
|   |   |-- Contact.js
|   |   |-- Error.js
|   |   |-- FoodPage.js
|   |   |-- Heading.js
|   |   |-- Menucard.js
|   |   |-- ResCard.js
|   |   |-- ResturantCardMenu.js
|   |   |-- Shimmer.js
|   |   `-- ...
|   `-- util/
|       |-- constant.js
|       |-- mock_data.js
|       |-- useResturant.js        # Custom restaurant data hook
|       `-- useStatus.js           # Custom online/offline hook
```

## Technologies used

- React 19
- React DOM
- React Router DOM
- JavaScript ES6+
- Tailwind CSS
- PostCSS
- Parcel
- REST APIs and `fetch`

## Getting started

### Prerequisites

- Node.js and npm installed.
- Internet access for API requests.

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Parcel will start the local development server and print the local URL in the terminal.

### Production build

```bash
npm run build
```

## API and CORS notes

The project uses Swiggy endpoints and `cors.io` as a CORS proxy. Public APIs and proxy services can change, stop working, reject requests, or have unstable availability. If restaurant or menu data does not load:

- Open browser Developer Tools and inspect Network and Console errors.
- Verify that the CORS proxy is available.
- Confirm that the Swiggy API response shape has not changed.
- Consider using a backend/CORS proxy that you control instead of a public proxy.

When deployed, a CORS proxy or API provider used by the project must also allow the deployed origin.

## Known project areas

- API response structures can change and should be guarded with safe optional checks.
- The CORS proxy is external and should not be relied on for a production deployment.
- Restaurant/menu rendering can require updating component props and route parameter handling.
- Event listeners in `useStatus` should be cleaned up in the hook's effect for best lifecycle behavior.

## Learning outcomes

- React component composition and reusable UI.
- Props, state, controlled inputs, conditional rendering, and list keys.
- `useEffect`, `useState`, custom hooks, and browser events.
- Functional components and class component lifecycle methods.
- Higher-Order Components and lazy loading.
- Client-side routing and dynamic route parameters.
- API integration with `fetch`, async/await, loading, and error states.
- Parcel, npm, and Tailwind CSS setup.
