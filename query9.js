// Find the average rating of products purchased by each user.

db.orders.aggregate(
    [
    {
        $unwind: {
            path: "$order_items"
        }
    },
    {
        $lookup: {
            from: "products",
            localField: "order_items.product_id",
            foreignField: "_id",
            as: "product_info"
        }
    },
    {
        $unwind: {
            path: "$product_info"
        }
    },
    {
        $unwind: {
            path: "$product_info.reviews"
        }
    },
    {
        $match: {
            $expr: { $eq: ["$product_info.reviews.user_id", "$user_id"] }
        }
    },
    {
        $group: {
            _id: "$user_id",
            avg_rating: { $avg: "$product_info.reviews.rating" }
        }
    },
    {
        $lookup: {
            from: "users",
            localField: "_id",
            foreignField: "_id",
            as: "user_info"
        }
    },
    {
        $unwind: {
            path: "$user_info"
        }
    },
    {
        $project: {
            user_name: "$user_info.name",
            avg_rating: 1
        }
    }
]
);
