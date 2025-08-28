//  Find the top 3 users who spent the most money on orders.
db.orders.aggregate([
    {
        $project: {
            user_id: 1,
            total_amount: 1
        }
    }, {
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

    }, {
        $project: {
            total_amount: 1,
            user_name: "$user_info.name"
        }
    }, {
        $sort: {
            total_amount: -1
        }
    },
    {
        $limit: 3
    }
]);