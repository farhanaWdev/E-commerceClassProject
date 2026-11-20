const express = require('express');
const { createCategory, getAllCategory, createSubCategoryController, getAllsubCategory, getAllCategoryWisesubCategory, getAllCategoryOWNERWisesubCategory } = require('../controllers/vendorController');
const { createProductController, getAllProduct } = require('../controllers/productController');
const multer = require('multer');
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads')
  },
  filename: function (req, file, cb) {

    let uniqueName=`eco-${Date.now()}`
      cb(null, uniqueName+'-'+file.originalname)

  }
})
const _ = express.Router();

// All Controllers
_.post('/create/category', createCategory );
_.get('/get', getAllCategory );
_.post('/create/subcategory', createSubCategoryController );
_.get('/get/allsubcategory', getAllsubCategory );
_.get('/get/:id/allsubcategory', getAllCategoryWisesubCategory );
_.get('/get/:id/allsubcategoryownerwise', getAllCategoryOWNERWisesubCategory );

//products route
_.post("/createproduct",upload.array('phptos'),  createProductController);
_.get('get/products',getAllProduct)




module.exports = _;