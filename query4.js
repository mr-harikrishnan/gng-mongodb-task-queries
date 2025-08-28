// Find orders that took more than 7 days from order date to delivery date.
db.orders.aggregate([
  {
    $project:
      {
        _id: 1,
        user_id: 1,
        order_date: 1,
        delivery_date: 1,
        days_taken: {
          $divide: [
            {
              $subtract: [
                {
                  $toDate: "$delivery_date"
                },
                {
                  $toDate: "$order_date"
                }
              ]
            },
            1000 * 60 * 60 * 24
          ]
        }
      }
  },
  {
    $match:
      {
        days_taken: {
          $gt: 7
        }
      }
  }
]);