// List all users who have purchased products in more than 2 different categories

db.orders.aggregate([

  { $unwind: "$order_items" },


  {
    $lookup: {
      from: "products",
      localField: "order_items.product_id",
      foreignField: "_id",
      as: "product"
    }
  },
  { $unwind: "$product" },


  {
    $lookup: {
      from: "sub_categories",
      localField: "product.sub_category_id",
      foreignField: "_id",
      as: "subcat"
    }
  },
  { $unwind: "$subcat" },


  {
    $lookup: {
      from: "categories",
      localField: "subcat.category_id",
      foreignField: "_id",
      as: "cat"
    }
  },
  { $unwind: "$cat" },
  {
    $lookup: {
      from: "users",
      localField: "user_id",
      foreignField: "_id",
      as: "user_info"
    }
  }, {

    $unwind: {
      path: "$user_info",

    }

  },

  {
    $group: {
      _id: "$user_id",
      categories: { $addToSet: "$cat._id" },
      user_name:{$first:"$user_info.name"}
    }
  },


  {
    $addFields: {
      category_count: { $size: "$categories" }
    }
  },


  {
    $match: {
      category_count: { $gt: 2 }
    }
  }
]);
