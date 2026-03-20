// Task 4: Total Revenue Summary
// At the end of the trading period, the owner wants a single figure that shows how much revenue
// the truck has generated across all recorded orders. This number will be used in their
// financial summary report, so the result should be returned as a single value named total_revenue.
//
// Hint: Write an aggregation query on the orders collection to calculate the total revenue from all orders combined.
// The result should be a single document with a field named total_revenue.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task4_bonus.sql

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking: I can't think anything out of the GROUP BY concept(SQL), and it's look up in 1 collection,
//                first I $ addFields tempPK in stage1, then in stage2 i let my new collection(via $ group) made every record have the same _id,
//                now that I can use $sum properly, finally project this out "returned as a single value named total_revenue"
//
use("chrome-burger-db");


db.orders.aggregate([

  {
    $addFields: {
        tempPK: "Temporary ID"
    }
  },

  {
    $group: {
        _id: "$tempPK", 
        total_revenue: { $sum: "$total_price" }
    }
  },

  {
    $project: {
        _id: 0,
        total_revenue: 1
    }
  }

]);