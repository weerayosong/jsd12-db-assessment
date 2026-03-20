// Task 4 Bonus: Supplier Dependency Check
// The manager has just heard that 'Freshest Farm Produce' may be delayed on their next delivery.
// Before deciding whether to source from an alternative supplier, they need to know exactly
// which ingredients depend on that supplier, so they can assess the impact on the menu.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: In the ingredients collection, supplier references are stored as ObjectIds rather than names.
// Use an aggregation pipeline with $lookup to join the ingredients collection with the suppliers
// collection, then filter where the supplier name is 'Freshest Farm Produce' and return
// only the ingredient names.

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking: 1. Join ingredients with suppliers collection first because i wanna use ingredients.name in the same table(collection) with suppliers.name for easier undestanding.
//                and give him a nickname as "supplier_info"
//                2. Deconstruct array "supplier_info" to a document instead of a list
//                3. My usual process $ match, to filter by the specific supplier name "Freshest Farm Produce"
//                4. I project 2 fields ingredient_name and supplier_name.
//
use("chrome-burger-db");


db.ingredients.aggregate([

  {
    $lookup: {
      from: "suppliers",
      localField: "supplier_id",
      foreignField: "_id",
      as: "supplier_info"
    }
  },

  {
    $unwind: "$supplier_info"
  },

  {
    $match: {
      "supplier_info.name": "Freshest Farm Produce"
    }
  },

  {
    $project: {
      _id: 0,
      ingredient_name: "$name",
      supplier_name: "$supplier_info.name"
    }
  }

]);