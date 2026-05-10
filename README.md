# ShoPperZ E-Commerce Website

ShoPperZ is a responsive front-end e-commerce website built with HTML, CSS, and JavaScript. It presents a professional online shopping experience with a curated product catalog, category filtering, sorting, shopping cart functionality, featured collections, and smooth UI animations.

## Features

- Professional responsive storefront design
- Hero image slider with call-to-action buttons
- Featured lifestyle collection cards
- Product catalog with 75 products
- Category filtering for fashion, electronics, home, accessories, beauty, and fitness
- Price range filtering
- Product sorting by featured, price, and rating
- Search functionality
- Shopping cart with quantity controls
- Cart subtotal, shipping, and total calculation
- Wishlist-style favorite buttons
- Scroll reveal and hover animations
- Contact form and newsletter form UI
- Mobile navigation menu

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Ionicons
- External product images from Pexels and image providers

## Project Structure

```text
E-commerce Website/
├── index.html   # Main website markup
├── style.css    # Styling, responsive layout, and animations
├── work.js      # Product data, filtering, sorting, cart, and interactions
└── README.md    # Project documentation
```

## How To Run

1. Open the project folder in VS Code.
2. Open `index.html`.
3. Right-click inside the file and choose **Open with Live Server** if you have the extension installed.
4. You can also open `index.html` directly in your browser.

No build tools or package installation are required.

## Main Sections

- **Header:** Navigation, search bar, cart button, and mobile menu.
- **Hero:** Large promotional banner with animated image slider.
- **Trust Bar:** Delivery, checkout, returns, and support highlights.
- **Collections:** Visual category cards for quick product discovery.
- **Filters:** Category, price, and sorting controls.
- **Products:** Dynamic product grid generated from JavaScript data.
- **Cart:** Slide-in cart modal with quantity updates.
- **About:** Store benefits and customer promise.
- **Contact:** Simple customer message form.
- **Newsletter:** Email signup section.

## Customization

To add or edit products, update the `products` array in `work.js`.

Each product object uses this structure:

```js
{
  id: 1,
  name: 'Product Name',
  price: 89.99,
  image: 'image-url',
  description: 'Product description',
  category: 'fashion',
  rating: 4.7,
  reviews: 342,
  stock: 45,
  badge: 'bestseller',
  sku: 'SKU-001'
}
```

Supported categories include:

- `fashion`
- `electronics`
- `home`
- `accessories`
- `beauty`
- `fitness`

## Notes

This is a front-end project. Cart data is stored in the browser using `localStorage`, and checkout/contact/newsletter actions currently show UI notifications instead of sending data to a backend server.
