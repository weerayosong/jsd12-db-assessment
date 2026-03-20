// Task 1 Bonus: Sides Menu Board
// The owner wants to update the printed menu board that displays only the side dishes.
// They need a list of every item in the 'Side' category along with its current price,
// so the designer can produce an accurate board without having to check each item manually.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: Write a query on the menu_items collection to find the name and price
// of all documents where the category is 'Side'.

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking: MQL is easier to think about its logic than SQL, especially in aggregate pipeline, it's order in the seqeunce of mind.
//                like this >> choose db >> choose collection >> choose function() -> agg [pipeline] >> {stage1:filter(match) them} >> {stage2:project them}
//
use("chrome-burger-db");


db.menu_items.aggregate([        // FROM menu_items(Collection)

  { 
    $match: { category: "Side" } // WHERE category = 'Side'
  },

  { 
    $project: { // SELECT name, price (projection of the final output(documents) that have field name of menu_items.name and menu_items.price)
      _id: 0, 
      name: 1, 
      price: 1 
    } 
  }

]);