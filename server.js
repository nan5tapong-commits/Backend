const express = require('express');
const cors = require('cors'); // 1. นำเข้า cors
const app = express();

app.use(cors()); // 2. เปิดใช้งาน cors ตรงนี้
app.use(express.json());

const productRoute = require('./src/routes/product.route');
const categoryRoute = require('./src/routes/category.route');

app.use('/api/products', productRoute);
app.use('/api/categories', categoryRoute);

app.listen(4000, () => {
    console.log("Server is running on http://localhost:4000");
});