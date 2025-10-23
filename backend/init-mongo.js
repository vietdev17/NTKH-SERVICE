// Initialize MongoDB database for furniture e-commerce
db = db.getSiblingDB('furniture_ecommerce');

// Create user for application
db.createUser({
  user: 'furniture_user',
  pwd: 'furniture_pass',
  roles: [
    {
      role: 'readWrite',
      db: 'furniture_ecommerce'
    }
  ]
});

// Create initial collections with indexes
db.createCollection('users');
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "phone": 1 }, { unique: true, sparse: true });
db.users.createIndex({ "username": 1 }, { unique: true });

db.createCollection('categories');
db.categories.createIndex({ "slug": 1 }, { unique: true });
db.categories.createIndex({ "parentId": 1 });

db.createCollection('brands');
db.brands.createIndex({ "slug": 1 }, { unique: true });

db.createCollection('suppliers');
db.suppliers.createIndex({ "code": 1 }, { unique: true });

db.createCollection('products');
db.products.createIndex({ "sku": 1 }, { unique: true });
db.products.createIndex({ "categoryId": 1 });
db.products.createIndex({ "brandId": 1 });
db.products.createIndex({ "supplierId": 1 });

db.createCollection('productvariants');
db.productvariants.createIndex({ "productId": 1 });

db.createCollection('orderitems');
db.orderitems.createIndex({ "orderId": 1 });
db.orderitems.createIndex({ "productId": 1 });

db.createCollection('orders');
db.orders.createIndex({ "customerId": 1 });
db.orders.createIndex({ "status": 1 });
db.orders.createIndex({ "createdAt": -1 });

print('Database initialized successfully!');