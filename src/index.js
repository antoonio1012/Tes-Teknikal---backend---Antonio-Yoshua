const express = require('express');
const app = express();
const PORT = 3000;


const merekRoutes = require('./routes/merek.routes');
const productRoutes = require('./routes/product.routes')

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Selamat Datang di API GUDANG');
});

// app.use('/api/products', productRoutes);
app.use('/api', merekRoutes);
app.use('/api', productRoutes);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

