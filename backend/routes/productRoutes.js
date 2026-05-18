const express = require('express')

const router = express.Router()

const Product = require('../models/Product')


// GET PRODUCTS
router.get('/', async (req, res) => {

  try {

    const products = await Product.findAll()

    res.json(products)

  } catch (error) {

    res.status(500).json({ message: error.message })

  }

})


// ADD PRODUCT
router.post('/', async (req, res) => {

  try {

    const product = await Product.create(req.body)

    res.json(product)

  } catch (error) {

    res.status(500).json({ message: error.message })

  }

})



module.exports = router