const express = require('express')
const app = express()
const connectDB = require('./config/db')
const dotenv = require("dotenv")
const product = require('./router/productRouter');
dotenv.config();
connectDB();
app.use(express.json());

app.use('/api', product)
const port = process.env.PORT||3000

app.listen(port, () => {
  console.log(`Product app listening on port ${port}`)
})