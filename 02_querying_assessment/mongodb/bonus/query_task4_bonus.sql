-- Task 4 Bonus: Total Revenue Summary
-- At the end of the trading period, the owner wants a single figure that shows how much revenue
-- the truck has generated across all recorded orders. This number will be used in their
-- financial summary report, so the result should be returned as a single value named total_revenue.
--
-- The dataset is identical in PostgreSQL — the same business insight can be retrieved.
--
-- Hint: Write a query that uses an aggregate function on the Orders table
-- to sum the total_price across all orders, returning the result as total_revenue.

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking: "..how much revenue(sum of price) ..across all recorded 'Orders Table'" and "returned as a single value named total_revenue",
--                then I use SUM() of total_price, Happy Ending?.
--
--                                       -- SQL can SUM this already?, It didn't want to COUNT the records like MQL.
-- SELECT 
--     SUM(total_price) AS total_revenue    <-- Simple way with SQL
-- FROM Orders;

SELECT 
    'Temporary ID' AS tempPK,            -- $addFields tempPK: "value"
    SUM(total_price) AS total_revenue
FROM Orders
GROUP BY tempPK;                         -- $group