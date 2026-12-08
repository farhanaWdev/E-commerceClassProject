const category = require("../models/categorySchema");
const Subcategory = require("../models/subCategorySchema");

let createCategory = async (req, res) => {
  let { name, owner } = req.body;

  let existingName = await category.findOne({ name: name.toLowerCase() });

  if (existingName) {
    return res.status(400).json({
      success: false,
      message: "Category already existis",
    });
  }

  let category = new category({
    name: name.toLowerCase(),
  });
  category.save();
  return res.status(201).json({
    success: true,
    message: "Category created",
  });
};

let getAllCategory = async (req, res) => {
  let category = await category.find({}).populate({
    path: "owner",
    select: "-password",
  });
  res.status(200).json({
    success: true,
    message: "All Category",
    data: category,
  });
};

let createSubCategoryController = async (req, res) => {
  try {
    let { name, parentCategory } = req.body;

    let existingName = await Subcategory.findOne({ name: name.toLowerCase() });

    if (existingName) {
      return res.status(400).json({
        success: false,
        message: "Category already existis",
      });
    }

    let category = new Subcategory({
      name: name.toLowerCase(),
      parentCategory,
    });

    await Category.findByIdAndUpdate(
      { _id: parentCategory },
      { $push: { subCategory: category._id } }
    );

    await category.save();

    return res.status(201).json({
      success: true,
      message: "Category created",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

let getAllsubCategory = async (req, res) => {
  try {
    let category = await Subcategory.find({}).populate("parentCategory");
    return res.status(200).json({
      success: true,
      message: "All Category",
      data: category,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

let getAllCategoryWisesubCategory = async (req, res) => {
  try {
    let { id } = req.params;
    let category = await Subcategory.find({ parentCategory: id });
    return res.status(200).json({
      success: true,
      message: "All Category",
      data: category,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

let getAllCategoryOWNERWisesubCategory = async (req, res) => {
  try {
    let { id } = req.params;
    let data = await category.find({ owner: id });
    return res.status(200).json({
      success: true,
      message: "All Category",
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = {
  createCategory,
  getAllCategory,
  createSubCategoryController,
  getAllsubCategory,
  getAllCategoryWisesubCategory,
  getAllCategoryOWNERWisesubCategory,
};
