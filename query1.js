// . Find the top 5 most sold products by total quantity ordered.
db.orders.aggregate([

  { $unwind: "$order_items" },

  {
    $group: {
      _id: "$order_items.product_id",
      total_qty: { $sum: "$order_items.quantity" }
    }
  },

  {
    $lookup: {
      from: "products",       
      localField: "_id",
      foreignField: "_id",
      as: "product_details"
    }
  },
  { $unwind: "$product_details" },


  {
    $project: {
      _id: 0,
      product_id: "$_id",
      product_name: "$product_details.name",
      total_qty: 1
    }
  },


  { $sort: { total_qty: -1 } },

 
  { $limit: 5 }
]);
