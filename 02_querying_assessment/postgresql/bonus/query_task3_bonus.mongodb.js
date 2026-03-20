// Task 3 Bonus: Staff Performance Review
// At the end of the month, the owner wants to reward the hardest-working cashiers.
// To decide fairly, they want to see how many orders each staff member has processed,
// with the busiest staff member appearing at the top of the list.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: Write an aggregation query on the orders collection to count the number of orders
// per staff member. Each order embeds the staff member's first and last name directly.
// The result should show each staff member's full name and their total order count,
// ordered by the count in descending order.

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking: this aggregation MQL made me confuse than i though, okay let's go
//                MQL need the fiter procedure first 1. I $ match only >> staff.role that equal to "Cashier"
//                2a. my conceptual mind want to  project this >> i want full_name(staff <- Left Table), total_count_orders(order <- Right Table) then
//                2b. ..with the busiest staff member >> I want LEFT JOIN 
//                3. Then project them with DESC(z-a) order.
//
use("chrome-burger-db");


db.staff.aggregate([

    { 
        $match: { role: "Cashier" } 
    },

    {
        // Join with the 'orders' collection
        // I wanna match staff._id with orders.staff_id
        $lookup: {
        from: "orders",
        localField: "_id",
        foreignField: "staff.staff_id",
        as: "staff_orders"
    }
    },
    {
        // prohect output and count the orders
        $project: {
        _id: 0,
        // Concatenate to full_name
        full_name: { $concat: ["$first_name", " ", "$last_name"] },
        role: 1,
        // Use $ size to count how many order documents were found in the join
        total_orders: { $size: "$staff_orders" }
    }
    },
    {
        $sort: { total_orders: -1 }
    }
]);