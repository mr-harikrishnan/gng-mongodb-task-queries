//  Get the list of users who have only purchased one product and reviewed it[
db.orders.aggregate([
    {
        $unwind:{
            path: "$order_items"
        }
    }
    {
        $group:{
            _id: "$user_id",
            purchased_products: {
                $addToSet: "$order_items.product_id"
            }
        }
    },
    {
        $project:
        {
            purchased_products: 1,
            total_purchased_products: {
                $size: "$purchased_products"
            }
        }
    },
    {
        $match:{
            total_purchased_products: 1
        }
    },
    {
        $unwind:
        {
            path: "$purchased_products"
        }
    },
    {
        $lookup:
        {
            from: "products",
            localField: "purchased_products",
            foreignField: "_id",
            as: "product_info"
        }
    },
    {
        $unwind:
        {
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
            $expr: {
                $eq: [
                    "$_id",
                    "$product_info.reviews.user_id"
                ]
            }
        }
    },
    {
        $lookup:
        {
            from: "users",
            localField: "_id",
            foreignField: "_id",
            as: "user_info"
        }
    },
    {
        $unwind:
        {
            path: "$user_info"
        }
    },
    {
        $project: {
            user_name: "$user_info.name",
            product_name: "$product_info.name"
        }
    }
]);