# Assessment4 — Retail Store API

Node.js + Express.js + MySQL RESTful API for the retail store scenario (Products, Suppliers, Sales).

## 1. Setup

1. Make sure MySQL Server is installed and running locally.
2. Edit `.env` with your real MySQL credentials (a copy was made from `.env.example`):
   ```
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_real_password
   DB_NAME=retail_store
   PORT=3000
   ```
3. Install dependencies (already done if you ran this via Claude):
   ```
   npm install
   ```
4. Start the server:
   ```
   npm start
   ```
   On startup it automatically creates the `retail_store` database (if missing) and the
   `Suppliers`, `Products`, `Sales` tables with their foreign keys.

## 2. Seed the required demo data (assignment item 6)

```
curl -X POST http://localhost:3000/api/seed/initial-data
```
Adds supplier `FreshFoods`, products `Milk`/`Bread`/`Eggs`, and one sale of 2 units of Milk.

## 3. Endpoints

### Products — `/api/products`
| Method | Path | Purpose |
|---|---|---|
| POST | `/` | Create a product |
| GET | `/` | List all products |
| GET | `/:id` | Get one product |
| PUT | `/:id` | Update a product |
| DELETE | `/:id` | Delete a product |

### Suppliers — `/api/suppliers`
| Method | Path | Purpose |
|---|---|---|
| POST | `/` | Create a supplier |
| GET | `/` | List all suppliers |
| PUT | `/:id` | Update a supplier |
| DELETE | `/:id` | Delete a supplier |

### Sales — `/api/sales`
| Method | Path | Purpose |
|---|---|---|
| POST | `/` | Record a sale |
| GET | `/` | List all sales |
| GET | `/product/:productId` | Sales for one product |

### Schema migrations — `/api/schema` (assignment item 5)
| Method | Path | Purpose |
|---|---|---|
| POST | `/products/add-category-column` | Add `Category` to Products |
| POST | `/products/remove-category-column` | Drop `Category` from Products |
| POST | `/suppliers/contact-number-to-varchar15` | `ContactNumber` → VARCHAR(15) |
| POST | `/products/productname-not-null` | Add NOT NULL to `ProductName` |

### Seed / one-off endpoints — `/api/seed` (assignment items 6, 7, 8)
| Method | Path | Purpose |
|---|---|---|
| POST | `/initial-data` | Insert FreshFoods + Milk/Bread/Eggs + 1 sale |
| PATCH | `/update-bread-price` | Set Bread's price to 25.00 |
| DELETE | `/delete-eggs` | Delete the Eggs product |

### Reports — `/api/reports` (assignment items 9–13)
| Method | Path | Purpose |
|---|---|---|
| GET | `/total-quantity-sold` | Total units sold, per product |
| GET | `/highest-stock-product` | Product with the most stock |
| GET | `/suppliers-starting-with-f` | Suppliers whose name starts with F |
| GET | `/products-never-sold` | Products with zero sales |
| GET | `/sales-details` | All sales joined with product name |

## 4. MySQL user permissions (assignment items 14–16)

Run `sql/grants.sql` in a MySQL client while logged in as an admin user (e.g. root):
```
mysql -u root -p < sql/grants.sql
```
It creates `store_manager`, grants SELECT/INSERT/UPDATE, then revokes UPDATE, then grants
DELETE scoped only to the `Sales` table — in that order, matching the assignment.

## 5. Part 1 & 2 (ERD + schema mapping)

See `ERD_AND_SCHEMA.md` — written as Mermaid ER diagrams plus the mapped relational schema
(`CREATE TABLE` statements), viewable at https://mermaid.live or any diagram tool.

## 6. Bonus

`bonus.txt` contains the SQL solution submitted on LeetCode for
"Customer Who Visited but Did Not Make Any Transactions".
