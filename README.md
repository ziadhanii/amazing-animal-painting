# Amazing Animal Painting

An e-commerce storefront web application for browsing and purchasing animal paintings, built with Angular 18 and Angular Material.

## Technologies Used

- **Angular 18** (`@angular/core`, `@angular/router`, `@angular/forms`, `@angular/animations`)
- **TypeScript** (~5.5)
- **Angular Material** & **Angular CDK** (`@angular/material`, `@angular/cdk`)
- **ngx-layout** (`@ngbracket/ngx-layout`)
- **RxJS** (~7.8)
- **Karma** & **Jasmine** (unit testing)

## Project Structure

- `src/app/product/` — Product listing component, module, and service
- `src/app/cart/` — Shopping cart view component, module, and service
- `src/app/models/` — Data models (`Product`)
- `src/environments/` — Environment configurations
- `src/assets/images/` — Product painting images

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm start
   ```
   Navigate to `http://localhost:4200/`.
3. Run unit tests:
   ```bash
   npm test
   ```
4. Build for production:
   ```bash
   npm run build
   ```
