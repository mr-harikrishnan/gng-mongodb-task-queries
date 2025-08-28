// List all products with their thumbnail image URL.
db.products.aggregate([
    {
        $project: {
            name: 1,
            image_url: "$medias.url"
        }
    },
    {
        $unwind: {
            path: "$image_url"
        }
    }
]);
