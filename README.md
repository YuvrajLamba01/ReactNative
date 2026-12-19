# CampusStore Mobile

CampusStore is an Expo Router and React Native campus essentials app with a Supabase catalogue, shared in-memory cart and Supabase Authentication.

## Setup

1. Create a Supabase development project.
2. Run `database/schema.sql`, `database/seed.sql`, and `database/permissions.sql` in the Supabase SQL Editor.
3. Copy `.env.example` to `.env` and set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` to the project URL and publishable key only.
4. Install and run:

```bash
npm install
npx expo start
```

Never commit `.env`, database passwords, service-role keys or auth tokens.

## Navigation and state

- Home and Explore tabs browse live Supabase data.
- `/category/[id]` fetches category details and products by `category_id`.
- `/cart` uses the shared CartContext.
- `/signup` supports signup and sign-in.
- `/profile` verifies the active session and user.
- `CartProvider` wraps the complete route tree; cart state is intentionally in memory and resets after app restart or logout.

## Folder tree

```text
database/
  schema.sql
  seed.sql
  queries.sql
  permissions.sql
utils/
  supabase.ts
src/
  app/
  components/
  context/
  types/
```

## Models

- `Category`: `{ id, name, image }`
- `Product`: `{ id, category_id, name, price, quantity, image }`
- `CartItem`: `{ product, count }`

The database relationship is `products.category_id -> category.id`. Numeric database IDs and prices are normalized to strings and numbers in the app.

## Security

The publishable key is safe for an Expo client but does not grant write access. Supabase RLS, table grants and policies are separate controls. Catalogue tables allow public SELECT only; client code has no INSERT, UPDATE or DELETE operations.

## Test matrix

- Missing Supabase configuration uses the labeled demo catalogue; account actions explain that setup is required.
- Live category edit is reflected after reopening Home.
- Unknown category IDs show a separate not-found state.
- Valid categories with no products show an empty-catalogue state.
- Request errors, empty catalogues and unknown category IDs are distinct states.
- Two-column catalogue grids handle odd and even product counts.
- ADD/increment/decrement/removal stay synchronized across cards, cart bar and cart screen.
- Clearing the cart requires confirmation and hides the floating bar.
- Guest profile access redirects to signup.
- Sign-in and signup use the public publishable key; no credentials are stored in source.
- Logout clears user state and the in-memory basket.
- Cold app restart resets the basket; Supabase session persistence can restore an auth session on native.

## Known limitations

Email confirmation behavior depends on the Supabase Auth project setting. If confirmation is enabled, signup may return no session and must not open the profile. External image hosts may be unavailable; the app still separates data-model and network-image behavior. Session persistence uses AsyncStorage on native and is not a complete production security solution.

If Supabase is unavailable, Home and Explore show a labeled local demo catalogue. Demo categories work locally; Supabase-backed categories use database IDs and require the database setup above. Demo data is never written to Supabase. Account features require working Supabase credentials.

## GitHub

The repository includes a GitHub Actions workflow that installs dependencies, type-checks TypeScript and exports the web app. Configure a real Supabase URL and publishable key in a local `.env` for development; keep `.env` out of Git. The web build can run without credentials and uses the demo catalogue.
