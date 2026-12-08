let Product = require("../models/productSchema");
let Cart = require("../models/cartSchema");

let createCart = async (req, res) => {
  let { productId, quantity = 1, owner } = req.body;

  if (!owner || !productId) {
    return res.status(400).json({
      success: false,
      message: "No Product Added",
    });
  }
  let existingProduct = await Product.findOne({ _id: productId });

  let existingCart = await Cart.findOne({ productId: productId, owner: owner });

  if (existingCart) {
    let total = existingCart.quantity + 1;
    if (total > existingProduct.stock) {
      return res.status(400).json({
        success: false,
        message: "Out of Stock",
      });
    }
    existingCart.quantity = existingCart.quantity + 1;
    existingCart.save();
    return res.status(201).json({
      success: true,
      message: "Product added",
    });
  }

  if (existingProduct.stock >= quantity) {
    let cart = new Cart({
      productId,
      quantity,
      owner,
    });

    cart.save();

    res.status(201).json({
      success: true,
      message: "Cart added",
    });
  } else {
    res.status(400).json({
      success: false,
      message: "Out of Stock",
    });
  }
};

module.exports = { createCart };
