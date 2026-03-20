-- Task 2 Bonus: Shift Activity Report
-- Jane Doe has an upcoming performance review and the manager wants to look at her order history
-- ahead of the meeting. They only need to see when each order was placed and what it was worth —
-- no other details are required for this particular review.
--
-- The dataset is identical in PostgreSQL — the same business insight can be retrieved.
--
-- Hint: Write a query to find the order_date and total_price from the Orders table
-- for all orders handled by Jane Doe. You will need to join with the Staff table
-- to filter by the staff member's name.

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking: 1. "look at her order history" >> Orders Table, history is order_date
--                2. "performance review" of Cashier(yup, that means all of her sales order) >> what's her? (yup, I need her,Jane Doe) >> I need Staff Table too,
--                to check that WHERE name Jane Doe have which order via staff_id
--                3. Boss's very strictly need me to show "o.order_date" and "o.total_price" only.
--
SELECT 
    o.order_date, 
    o.total_price
FROM Orders o
JOIN Staff s ON o.staff_id = s.staff_id
WHERE s.first_name = 'Jane' 
  AND s.last_name = 'Doe';