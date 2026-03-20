-- Task 4: Supplier Dependency Check
-- The manager has just heard that 'Freshest Farm Produce' may be delayed on their next delivery.
-- Before deciding whether to source from an alternative supplier, they need to know exactly
-- which ingredients depend on that supplier, so they can assess the impact on the menu.
--
-- Hint: Write a query to find the names of all ingredients supplied by 'Freshest Farm Produce'.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task4_bonus.mongodb.js

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking: - Aha! I see JOY in you! (it's JOIN not joy, lol) why? see below
--                - Manager wanna.. 'Freshest Farm Produce' may be delayed.. << yup, Suppliers!(Table)
--                - which INGREDIENTS depend on that SUPPLIER, now we have the second culprit ..you >> Ingredients(Table)
--                - and you two have a good RELATION, i.supplier_id = s.supplier_id
--                - The Main(Left) Criminal is you "Ingredients Table" Because the witness(Manager) Said that "which ingredients depend on.."
--                - And you! "Suppiers Table"(Right) you're an accomplice of this crime, Because Ingredients's not store the name of all suppliers, but you have them!
--                - That's all, project >> ingredients depend on that supplier 'Freshest Farm Produce', Case Closed.
--
SELECT i.name, s.name
FROM Ingredients i
JOIN Suppliers s ON i.supplier_id = s.supplier_id
WHERE s.name = 'Freshest Farm Produce';