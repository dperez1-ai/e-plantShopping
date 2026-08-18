# Paradise Nursery Shopping Cart App - e-plantShopping

This is the final project for the IBM Skills Network React course: a shopping cart application for **Paradise Nursery**, an online plant shop offering a variety of house plants.

## Features

- **Landing page** with a company description and a **Get Started** button that links to the product listing page.
- **Navigation bar** with links to the landing page, the product listing page, and the shopping cart page.
- **Product listing page** with plant cards grouped into three categories (Air Purifying Plants, Aromatic Plants, and Medicinal Plants), each showing an image, name, description, cost, and an **Add to Cart** button.
- **Add to Cart** functionality powered by **Redux Toolkit**, which disables the button and updates the cart icon count dynamically after an item is added.
- **Shopping cart page** with a card per plant type: thumbnail, unit price, subtotal, quantity increment/decrement buttons, a **Delete** button, and buttons for **Continue Shopping** and **Checkout** (checkout shows a "coming soon" alert).

## Technologies

- React (functional components, hooks: `useState`)
- Redux Toolkit (`createSlice`, actions, reducers, store)
- React Redux (`useSelector`, `useDispatch`, `Provider`)
- Vite

## How to run

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

The repository is named `e-plantShopping` and is configured to be deployed on GitHub Pages:

```bash
npm run deploy
```

After running the deploy command, go to the repository **Settings > Pages**, select the **gh-pages** branch as the source and save.

## Files

- `src/App.jsx` - main layout, navigation and landing page.
- `src/AboutUs.jsx` - company details for the landing page.
- `src/ProductList.jsx` - plant catalog with Add to Cart.
- `src/CartItem.jsx` - shopping cart page.
- `src/CartSlice.jsx` - Redux slice with `addItem`, `removeItem` and `updateQuantity` reducers.
- `src/store.js` - Redux store configuration.

## Author

IBM Skills Network final project - adapted for learning purposes.
