const express = require('express')

const cors = require('cors')

const sequelize = require('./config/db')

const productRoutes = require('./routes/productRoutes')

const app = express()


app.use(cors())

app.use(express.json())


app.use('/api/products', productRoutes)


sequelize.sync()
  .then(() => {

    console.log('MySQL Connected')

  })
  .catch((err) => {

    console.log(err)

  })


app.get('/', (req, res) => {

  res.send('Lumora API Running')

})


app.listen(5000, () => {

  console.log('Server running on port 5000')

})