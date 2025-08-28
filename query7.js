// Find the most popular payment method by total transactions.
db.orders.aggregate([
    {
        $group: {
            _id: "$payment_method",
            total_transactions: { $sum: 1 }
        }
    },


    {
        $sort: { total_transactions: -1 }
    },


    {
        $limit: 1
    },

    {
        $lookup: {
            from: "payment_types",
            localField: "_id",
            foreignField: "_id",
            as: "payment_type_info"
        }
    },

    {
        $unwind: {
            path: "$payment_type_info",

        }
    },
    {
        $project: {
            total_transaction: 1,
            payment_type: "$payment_type_info.name"
        }
    }
]);
