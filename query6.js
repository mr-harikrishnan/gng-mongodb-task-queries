//  Show all products that have never been ordered.
db.products.aggregate([

  {
    $lookup: {
      from: "orders",
      localField: "_id",
      foreignField: "order_items.product_id",
      as: "orders"
    }
  },


  {
    $match: {
      orders: { $eq: [] } 
    }
  },


  {
    $project: {
      name: 1,
    }
  }
]);
