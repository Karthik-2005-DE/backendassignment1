const express = require('express')

const app = express()

app.use(express.json());

const products = require('./product.json')

//to get all product

app.get('/getProducts', (req, res) => {
  res.json(products)
})
//to add the product

app.post('/addProduct', (req, res) => {
  const { productId, productName, description, Stock } = req.body;

  if (!productId || !productName || !description || Stock === undefined) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const newProduct = { productId, productName, description, Stock };
  products.push(newProduct)

  res.status(201).json({
    message: 'Product added successfully',
    products
  });
})
// to full update the product

app.put('/updateProduct/:id', (req, res) => {
   const { productId,  description } = req.body;
   if (!productId || description === undefined) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  
  const product = products.find(p => p.productId === productId);

 
  if (!product) {
    return res.status(404).json({ message: 'Product not found' })
  }


  
  product.description = description;
  
  res.json({
    message: ' updated product description successfully ',
    product
  })


})


//to delete product

app.delete('/deleteProduct/:id', (req, res) => {
  const productId = 3;
  const index = products.findIndex(p => p.productId === productId)
  if (index === -1) {
    return res.status(404).send('product not found')
  }

  products.splice(index, 1)
  res.send({ message: 'Product deleted successfully' })

})










const port = 3003

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})