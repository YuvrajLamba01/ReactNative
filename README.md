# CampusStore Mobile

CampusStore is an Expo Router and React Native campus essentials browsing app built with the Class 1 and 2 syllabus concepts.

## Navigation flow

Home tab -> choose a category -> dynamic `/category/[id]` screen -> browse products -> ADD shows a placeholder Alert.

The Explore tab displays the complete catalog. Unknown category IDs show a separate Category not found view.

## Folder tree

```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
```

## TypeScript models

- `Category`: id, name, image
- `Product`: id, categoryId, name, price, quantity, image
- Product `categoryId` references a Category `id`.

## Test scenarios

1. Start the app and confirm the Home header, search input, and category grid.
2. Enter text and confirm the controlled search preview and Clear button.
3. Tap every category and verify the matching title and product cards.
4. Open `/category/999` or its equivalent route and verify the invalid-category view.
5. Tap ADD and confirm the product-specific cart-coming-soon alert.
6. Confirm the Explore tab uses a readable two-column product grid.

## Run

```bash
npm install
npm start
```
