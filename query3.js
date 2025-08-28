// Show the highest-rated product for each category (by average rating).

db.products.aggregate([

    {
        $lookup: {
            from: "sub_categories",
            localField: "sub_category_id",
            foreignField: "_id",
            as: "sub_cat"
        }
    },
    
    { $unwind: "$sub_cat" },


    {
        $lookup: {
            from: "categories",
            localField: "sub_cat.category_id",
            foreignField: "_id",
            as: "cat"
        }
    },
    { $unwind: "$cat" },


    {
        $addFields: {
            avg_rating: { $avg: "$reviews.rating" }
        }
    },

  
    {
        $sort: { avg_rating: -1 }
    },


    {
        $group: {
            _id: "$cat._id",
            product_name: { $first: "$name" },
            category_name: { $first: "$cat.name" },
            avg_rating: { $first: "$avg_rating" }
        }
    }
]);
