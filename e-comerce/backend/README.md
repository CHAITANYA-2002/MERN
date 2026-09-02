# E-commerce backend

The backend is an ES module Express application started from [`server.js`](server.js). It connects Mongoose to MongoDB, mounts four API routers, serves local uploads and a production React build, and shares its HTTP server with Socket.IO.

## Runtime and request path

```mermaid
flowchart LR
  request[HTTP request] --> json[JSON / URL-encoded parsers]
  json --> router{Mounted route}
  router --> upload[/api/uploads]
  router --> user[/api/users]
  router --> product[/api/products]
  router --> order[/api/orders]
  upload --> disk[/uploads/]
  user --> mongo[(MongoDB)]
  product --> mongo
  order --> mongo
  router --> errors[500 JSON error middleware]
```

`GET /api/config/paypal` and `GET /api/config/google` are defined directly in `server.js`. All other unmatched paths are sent to `frontend/build/index.html`, after static upload and build middleware.

## Environment variables

| Name | Required to start? | Use |
| --- | --- | --- |
| `PORT` | No | Listener port, with `5000` fallback. |
| `MONGODB_URL` | No | Mongoose connection string, with `mongodb://localhost/amazona` fallback. |
| `JWT_SECRET` | No, but strongly recommended | JWT signing and validation key; source has a development fallback. |
| `PAYPAL_CLIENT_ID` | No | Returned to the client from the PayPal config route; `sb` fallback. |
| `GOOGLE_API_KEY` | No | Returned to the client from the Google config route; empty-string fallback. |
| `MAILGUN_API_KEY` | Only for payment email | Mailgun API key. |
| `MAILGUN_DOMIAN` | Only for payment email | Mailgun domain key as spelled in `utils.js`. |

## Authentication gates

Protected routes expect an `Authorization: Bearer <JWT>` header. `isAuth` verifies a token and places its decoded user payload on `req.user`. `isAdmin` requires `req.user.isAdmin`; `isSellerOrAdmin` accepts either `isSeller` or `isAdmin`.

Authentication is a route gate, not a complete ownership model. The endpoint table below records the checks performed in the router source; consumers should not infer any additional ownership or validation.

## HTTP API

### Configuration and uploads

| Method | Path | Gate | Current behavior |
| --- | --- | --- | --- |
| `GET` | `/api/config/paypal` | Public | Returns `PAYPAL_CLIENT_ID` or `sb`. |
| `GET` | `/api/config/google` | Public | Returns `GOOGLE_API_KEY` or an empty string. |
| `POST` | `/api/uploads` | Authenticated | Accepts one multipart field named `image`; writes it to `uploads/` and returns its path. |

### Products

| Method | Path | Gate | Current behavior |
| --- | --- | --- | --- |
| `GET` | `/api/products` | Public | Lists products with optional `pageNumber`, `name`, `category`, `seller`, `min`, `max`, `rating`, and `order` query parameters. Results contain `products`, `page`, and `pages`; page size is 3. |
| `GET` | `/api/products/categories` | Public | Returns distinct product categories. |
| `GET` | `/api/products/seed` | Public | Inserts sample products for the first seller account; fails when no seller exists. |
| `GET` | `/api/products/:id` | Public | Returns one populated product or 404. |
| `POST` | `/api/products` | Seller or admin | Creates a product with generated sample values. |
| `PUT` | `/api/products/:id` | Seller or admin | Replaces editable product fields from the request body. |
| `DELETE` | `/api/products/:id` | Admin | Deletes the identified product. |
| `POST` | `/api/products/:id/reviews` | Authenticated | Adds a rating/comment review if a review with the same user name does not already exist. |

### Users

| Method | Path | Gate | Current behavior |
| --- | --- | --- | --- |
| `GET` | `/api/users/top-sellers` | Public | Returns up to three sellers sorted by `seller.rating` descending. |
| `GET` | `/api/users/seed` | Public | Inserts the sample users from `data.js`. |
| `POST` | `/api/users/signin` | Public | Validates email and password and returns user fields plus a JWT. |
| `POST` | `/api/users/register` | Public | Creates a user with a bcrypt-hashed password and returns user fields plus a JWT. |
| `GET` | `/api/users/:id` | Public | Returns a user by ID or 404. |
| `PUT` | `/api/users/profile` | Authenticated | Updates the current user and seller profile fields when applicable. |
| `GET` | `/api/users` | Admin | Lists all users. |
| `PUT` | `/api/users/:id` | Admin | Updates name, email, seller flag, and admin flag. |
| `DELETE` | `/api/users/:id` | Admin | Deletes a user except the hard-coded `admin@example.com` account. |

### Orders

| Method | Path | Gate | Current behavior |
| --- | --- | --- | --- |
| `GET` | `/api/orders` | Seller or admin | Lists orders; optional `seller` query controls the database filter. |
| `GET` | `/api/orders/summary` | Admin | Returns aggregate order/user counts, daily sales/order aggregates, and product category counts. |
| `GET` | `/api/orders/mine` | Authenticated | Lists orders whose `user` matches the token subject. |
| `POST` | `/api/orders` | Authenticated | Creates an order when `orderItems` is non-empty. |
| `GET` | `/api/orders/:id` | Authenticated | Returns an order by ID or 404. |
| `PUT` | `/api/orders/:id/pay` | Authenticated | Marks the order paid, stores client-supplied payment fields, and attempts a Mailgun confirmation email. |
| `PUT` | `/api/orders/:id/deliver` | Admin | Marks the order delivered. |
| `DELETE` | `/api/orders/:id` | Admin | Deletes the order. |

## Persistence model

```mermaid
erDiagram
  USER ||--o{ PRODUCT : sells
  USER ||--o{ ORDER : places
  PRODUCT ||--o{ REVIEW : contains
  PRODUCT ||--o{ ORDER_ITEM : referenced_by
  ORDER ||--|{ ORDER_ITEM : contains

  USER {
    ObjectId _id
    string name
    string email
    string password
    boolean isAdmin
    boolean isSeller
  }
  PRODUCT {
    ObjectId _id
    ObjectId seller
    string name
    number price
    string category
    number countInStock
  }
  ORDER {
    ObjectId _id
    ObjectId user
    ObjectId seller
    boolean isPaid
    boolean isDelivered
    number totalPrice
  }
```

The complete schema fields are defined in [`models/userModel.js`](models/userModel.js), [`models/productModel.js`](models/productModel.js), and [`models/orderModel.js`](models/orderModel.js). Key embedded values include seller profile details on `User`, reviews on `Product`, and order items, shipping address, payment result, and timestamps on `Order`.

## Socket.IO support events

The Socket.IO server is mounted on the same HTTP server as Express and accepts all origins in its current CORS configuration.

| Client event | Server behavior |
| --- | --- |
| `onLogin(user)` | Marks the supplied user online in the process-memory `users` array, notifies an online admin, and sends `listUsers` to an admin logging in. |
| `onUserSelected(user)` | Sends `selectUser` to an online admin. |
| `onMessage(message)` | Routes a message between online admin and customer sockets or returns a fixed unavailable response to a customer. |
| `disconnect` | Marks the matching in-memory user offline and notifies an online admin. |

Server-emitted events are `updateUser`, `listUsers`, `selectUser`, and `message`. There is no database collection, delivery guarantee, or restart recovery for these messages.

## File locations

| Path | Responsibility |
| --- | --- |
| [`server.js`](server.js) | Express middleware, router mounting, static serving, database connection, Socket.IO listeners. |
| [`routers/`](routers/) | Product, user, order, and upload HTTP handlers. |
| [`models/`](models/) | Mongoose `User`, `Product`, and `Order` schemas. |
| [`data.js`](data.js) | Sample users and products used by the public seed routes. |
| [`utils.js`](utils.js) | JWT helpers, role middleware, Mailgun client factory, and payment-email HTML. |

## Deployment review notes

Before deploying, set a non-default JWT secret, restrict Socket.IO origins, protect or remove seed routes, review ID/ownership validation, and choose durable object storage for uploads if uploads must survive restarts. These are observations from the existing code, not changes made by this documentation pass.
