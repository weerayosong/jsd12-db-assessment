-- Task 3: Staff Performance Review
-- At the end of the month, the owner wants to reward the hardest-working cashiers.
-- To decide fairly, they want to see how many orders each staff member has processed,
-- with the busiest staff member appearing at the top of the list.
--
-- Hint: Write a query to find the total number of orders processed by each staff member.
-- The result should show the staff member's full name (concatenated) and their total order count,
-- ordered by the count in descending order.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task3_bonus.mongodb.js

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking: - first in mind, lol (CONCAT! || pipe operators and 1 space ' ')
--                i prepared them first (first_name last_name, and give them the alias as "full_name")
--                and comeback to focus on the question again.
--                - focus on question: reward the hardest-working cashiers -> 'Cashiers'(The cook name's John(staff_id = "2") has order too!)
--                - next keyword 'busiest staff member(cashier)' -> most order -> then count how many record they served. give this nickname(new column name as a "total_orders")
--                - group it by my new unique column (it's feel like a new temporary PK to me) -> 's.staff_id'
--                - then list them with decending way(z-a)
--                - finally, project this out : concat of "full_name", the hardest-working cashiers "role" and total count of the busiest staff member "total_orders"
--
SELECT 
    s.first_name || ' ' || s.last_name AS full_name,
    role,
    COUNT(o.order_id) AS total_orders
FROM Staff s
JOIN Orders o ON s.staff_id = o.staff_id
WHERE s.role = 'Cashier'
GROUP BY s.staff_id, s.first_name, s.last_name
ORDER BY total_orders DESC;