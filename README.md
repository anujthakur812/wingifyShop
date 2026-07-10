# Wingify Shop

A modern e-commerce website built with HTML, CSS, and JavaScript.

## Pages

- **Home** (`index.html`) — Hero, categories, about section, promo banners, and footer links
- **Products** (`products.html`) — All products with category filters, images, and Add to Cart
- **Cart** (`cart.html`) — View cart items, adjust quantities, see totals
- **Checkout** (`checkout.html`) — Address form, payment options, place order
- **Account** (`account.html`) — Sign up form with First Name, Last Name, Email, Phone

## How to Run

Open `index.html` in your browser, or run a local server:

```bash
cd ~/Desktop/wingifyShop
python3 -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080)

## Features

- 18 products across 6 categories (Electronics, Fashion, Home, Sports, Beauty, Books)
- Cart persisted in browser localStorage
- Account sign-up with name shown in header account icon
- Logout from account dropdown menu
- 8 payment methods on checkout (Credit Card, Debit Card, UPI, Net Banking, Wallet, COD, PayPal, EMI)
