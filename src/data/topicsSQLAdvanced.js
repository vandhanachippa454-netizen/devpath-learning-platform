const mcq = (id, question, options, answer, explanation) => ({ type:"mcq", id, question, options, answer, explanation });
const coding = (id, question, starterCode, sampleSolution) => ({ type:"coding", id, question, starterCode, sampleSolution });

// ─── 1. Advanced SQL Queries ─────────────────────────────────────────────────
const TOPIC_ADVANCED_QUERIES = {
  id: "advanced-queries",
  title: "Advanced SQL Queries",
  courseId: "sql",
  section: "advanced",
  prev: null,
  next: "window-functions",
  introduction: `Advanced SQL goes far beyond simple SELECT statements. You will combine data from multiple tables with complex joins, correlate subqueries to outer queries, combine result sets with set operators, and traverse hierarchical data with recursive CTEs. Mastering these techniques lets you answer sophisticated business questions directly in SQL without pulling raw data into application code.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: The Research Assistant",
    body: `Imagine you are a research assistant in a library. A simple query is fetching one book. A join is fetching a book and its author's biography simultaneously. A correlated subquery is: for each book, go back to the shelf and check whether that specific author has written anything else before deciding to include it. A recursive query is following a chain of references — book A cites book B, which cites book C — until no more references exist. Advanced SQL gives you all these research superpowers in a single request.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Complex Multi-Table Joins",
      explanation: `You can join three or more tables in one query. Use meaningful aliases to keep the query readable. INNER JOIN returns only matching rows; LEFT JOIN preserves all rows from the left table even when no match exists on the right.`,
      code: `-- Employees, their department name, and their manager's name
SELECT
    e.employee_id,
    e.first_name || ' ' || e.last_name  AS employee,
    d.department_name,
    m.first_name || ' ' || m.last_name  AS manager
FROM employees e
JOIN departments d ON e.department_id = d.department_id
LEFT JOIN employees m ON e.manager_id = m.employee_id
ORDER BY d.department_name, e.last_name;`
    },
    {
      step: 2,
      title: "Correlated Subqueries",
      explanation: `A correlated subquery references columns from the outer query. It is re-executed once per row of the outer query, making it powerful but potentially slow on large tables. Use it when the subquery must adapt to each outer row.`,
      code: `-- Employees who earn more than the average salary IN THEIR OWN department
SELECT employee_id, first_name, last_name, salary, department_id
FROM employees e_outer
WHERE salary > (
    SELECT AVG(salary)
    FROM employees e_inner
    WHERE e_inner.department_id = e_outer.department_id  -- correlation
)
ORDER BY department_id, salary DESC;`
    },
    {
      step: 3,
      title: "Set Operators: UNION, UNION ALL, INTERSECT, EXCEPT",
      explanation: `Set operators combine result sets from two SELECT statements. Both sides must have the same number of columns with compatible types. UNION removes duplicates; UNION ALL keeps them (faster). INTERSECT returns only rows present in both. EXCEPT (MINUS in Oracle) returns rows in the first set that are absent from the second.`,
      code: `-- UNION: all customers who placed orders in 2023 OR 2024 (no duplicates)
SELECT customer_id FROM orders WHERE YEAR(order_date) = 2023
UNION
SELECT customer_id FROM orders WHERE YEAR(order_date) = 2024;

-- INTERSECT: customers who ordered in BOTH years
SELECT customer_id FROM orders WHERE YEAR(order_date) = 2023
INTERSECT
SELECT customer_id FROM orders WHERE YEAR(order_date) = 2024;

-- EXCEPT: customers who ordered in 2023 but NOT in 2024
SELECT customer_id FROM orders WHERE YEAR(order_date) = 2023
EXCEPT
SELECT customer_id FROM orders WHERE YEAR(order_date) = 2024;`
    },
    {
      step: 4,
      title: "Recursive Queries with WITH RECURSIVE",
      explanation: `A recursive CTE has an anchor member (base case) and a recursive member joined with UNION ALL. The engine evaluates the anchor once, then keeps applying the recursive member until no new rows are produced. This is the standard way to query hierarchical or graph data (org charts, bill-of-materials, category trees).`,
      code: `-- Traverse an org chart: find all reports under employee 1 (any depth)
WITH RECURSIVE org_hierarchy AS (
    -- Anchor: start with the top-level employee
    SELECT employee_id, first_name, manager_id, 0 AS depth
    FROM employees
    WHERE employee_id = 1

    UNION ALL

    -- Recursive: join each child to its parent already in the CTE
    SELECT e.employee_id, e.first_name, e.manager_id, oh.depth + 1
    FROM employees e
    JOIN org_hierarchy oh ON e.manager_id = oh.employee_id
)
SELECT employee_id, first_name, depth
FROM org_hierarchy
ORDER BY depth, employee_id;`
    },
    {
      step: 5,
      title: "EXISTS and NOT EXISTS",
      explanation: `EXISTS returns TRUE as soon as the subquery produces at least one row — it short-circuits, making it faster than IN for large datasets. NOT EXISTS is the cleaner alternative to NOT IN when NULLs might be present.`,
      code: `-- Departments that have AT LEAST ONE employee earning > 80000
SELECT department_id, department_name
FROM departments d
WHERE EXISTS (
    SELECT 1
    FROM employees e
    WHERE e.department_id = d.department_id
      AND e.salary > 80000
);

-- Customers who have NEVER placed an order
SELECT customer_id, customer_name
FROM customers c
WHERE NOT EXISTS (
    SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id
);`
    }
  ],
  keyTakeaways: [
    "Multi-table joins with aliases keep complex queries readable; always specify the join condition explicitly.",
    "Correlated subqueries run once per outer row — powerful for row-by-row comparisons but can be slow; consider replacing with a JOIN or window function when performance matters.",
    "UNION removes duplicates (adds a sort step); UNION ALL preserves all rows and is faster when duplicates are acceptable.",
    "WITH RECURSIVE is the SQL standard way to traverse trees and graphs without application-side loops.",
    "EXISTS / NOT EXISTS short-circuits on the first matching row and handles NULLs more predictably than IN / NOT IN."
  ],
  practiceQuestions: [
    mcq("aq-1", "Which set operator returns only rows that appear in BOTH result sets?", ["UNION ALL", "UNION", "INTERSECT", "EXCEPT"], 2, "INTERSECT returns the common rows between two result sets."),
    mcq("aq-2", "What makes a subquery 'correlated'?", ["It uses GROUP BY", "It references a column from the outer query", "It is written inside a JOIN clause", "It always uses EXISTS"], 1, "A correlated subquery references at least one column from the outer query, causing it to be re-evaluated for each outer row."),
    coding("aq-3", "Write a query that returns each product and the total number of orders for that product, including products that have never been ordered (show 0 for those). Tables: products(product_id, product_name), order_items(order_id, product_id, quantity).",
      `-- Starter: join products to order_items
SELECT p.product_id, p.product_name, COUNT(oi.order_id) AS total_orders
FROM products p
-- your join here
GROUP BY p.product_id, p.product_name;`,
      `SELECT p.product_id, p.product_name, COUNT(oi.order_id) AS total_orders
FROM products p
LEFT JOIN order_items oi ON p.product_id = oi.product_id
GROUP BY p.product_id, p.product_name
ORDER BY total_orders DESC;`)
  ]
};

// ─── 2. Window Functions ──────────────────────────────────────────────────────
const TOPIC_WINDOW_FUNCTIONS = {
  id: "window-functions",
  title: "Window Functions",
  courseId: "sql",
  section: "advanced",
  prev: "advanced-queries",
  next: "cte",
  introduction: `Window functions perform calculations across a set of rows related to the current row — the "window" — without collapsing those rows into a single output row the way GROUP BY does. They are one of the most powerful features in modern SQL, enabling ranking, running totals, moving averages, and comparisons with previous or next rows all inside a single SELECT statement.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: The Sliding Scoreboard",
    body: `Think of a sports league table that is updated after every match. After each game the entire table is recalculated, but every team's individual row remains visible. A window function is like the statistician who, while keeping every team's row intact, annotates each row with "your current rank", "how many points ahead of you the next team is", and "your points three games ago". The rows are never merged — they just gain extra contextual columns.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "The OVER() Clause",
      explanation: `Every window function requires OVER(). An empty OVER() means the window is the entire result set. PARTITION BY divides rows into independent groups (like GROUP BY but without collapsing). ORDER BY inside OVER() defines the sort order within each partition for ranking and navigation functions.`,
      code: `-- Running total of salary across the whole table (no partition)
SELECT
    employee_id,
    first_name,
    salary,
    SUM(salary) OVER (ORDER BY employee_id) AS running_total,
    AVG(salary) OVER ()                      AS company_avg
FROM employees;`
    },
    {
      step: 2,
      title: "Ranking Functions: ROW_NUMBER, RANK, DENSE_RANK",
      explanation: `ROW_NUMBER assigns a unique sequential integer regardless of ties. RANK skips numbers after ties (1,1,3). DENSE_RANK never skips (1,1,2). Choose based on whether ties should share a rank and whether the next rank should be gapped.`,
      code: `SELECT
    employee_id,
    first_name,
    department_id,
    salary,
    ROW_NUMBER()  OVER (PARTITION BY department_id ORDER BY salary DESC) AS row_num,
    RANK()        OVER (PARTITION BY department_id ORDER BY salary DESC) AS rnk,
    DENSE_RANK()  OVER (PARTITION BY department_id ORDER BY salary DESC) AS dense_rnk
FROM employees;

-- Find the top earner in each department using ROW_NUMBER
SELECT * FROM (
    SELECT employee_id, first_name, department_id, salary,
           ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rn
    FROM employees
) ranked
WHERE rn = 1;`
    },
    {
      step: 3,
      title: "LAG() and LEAD()",
      explanation: `LAG(col, n) returns the value of col from n rows before the current row within the partition. LEAD(col, n) looks n rows ahead. Both accept an optional default value when no such row exists. These are perfect for comparing a row with its predecessor or successor.`,
      code: `-- Month-over-month revenue change
SELECT
    month,
    revenue,
    LAG(revenue, 1, 0) OVER (ORDER BY month)          AS prev_month_revenue,
    revenue - LAG(revenue, 1, 0) OVER (ORDER BY month) AS mom_change,
    LEAD(revenue, 1)   OVER (ORDER BY month)           AS next_month_revenue
FROM monthly_sales
ORDER BY month;`
    },
    {
      step: 4,
      title: "FIRST_VALUE() and LAST_VALUE()",
      explanation: `FIRST_VALUE(col) returns the value of col from the first row of the window frame. LAST_VALUE(col) returns the last row. Be careful: the default frame for LAST_VALUE is RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW, so you often need ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING to get the true last value of the partition.`,
      code: `SELECT
    employee_id,
    department_id,
    salary,
    FIRST_VALUE(salary) OVER (
        PARTITION BY department_id ORDER BY salary DESC
    ) AS dept_max_salary,
    LAST_VALUE(salary) OVER (
        PARTITION BY department_id ORDER BY salary DESC
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS dept_min_salary
FROM employees;`
    },
    {
      step: 5,
      title: "NTILE() and Aggregate Window Functions",
      explanation: `NTILE(n) divides the ordered partition into n roughly equal buckets and assigns each row a bucket number — useful for quartile/decile analysis. Standard aggregate functions (SUM, AVG, COUNT, MIN, MAX) also work as window functions when combined with OVER().`,
      code: `-- Divide customers into 4 spending quartiles
SELECT
    customer_id,
    total_spend,
    NTILE(4) OVER (ORDER BY total_spend) AS spending_quartile
FROM customer_totals;

-- Running count and cumulative % of orders by date
SELECT
    order_date,
    order_id,
    COUNT(*) OVER (ORDER BY order_date
                   ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cumulative_orders,
    ROUND(
        100.0 * COUNT(*) OVER (ORDER BY order_date ROWS UNBOUNDED PRECEDING)
        / COUNT(*) OVER (), 2
    ) AS pct_of_total
FROM orders;`
    }
  ],
  keyTakeaways: [
    "Window functions never reduce the number of output rows — unlike GROUP BY, each input row keeps its own output row.",
    "PARTITION BY in OVER() resets the calculation for each group, just as GROUP BY defines groups but without collapsing them.",
    "ROW_NUMBER produces unique ranks; RANK gaps after ties; DENSE_RANK does not gap — choose based on business rules.",
    "LAG/LEAD are the clearest way to compare a row with its neighbors; avoid self-joins for this pattern.",
    "Always specify the frame clause (ROWS BETWEEN ...) explicitly with LAST_VALUE to avoid the default frame cutting off early."
  ],
  practiceQuestions: [
    mcq("wf-1", "Which function assigns rank 1,1,2 (no gap after a tie)?", ["RANK()", "ROW_NUMBER()", "DENSE_RANK()", "NTILE(2)"], 2, "DENSE_RANK never skips numbers after ties, producing consecutive ranks even when rows share a value."),
    mcq("wf-2", "What does LAG(salary, 2) return?", ["The salary 2 rows ahead", "The salary 2 rows behind", "The second-lowest salary in the partition", "The salary lagged by 2%"], 1, "LAG(col, n) returns the value of col from n rows before the current row in the window ordering."),
    coding("wf-3", "Using a window function, write a query that returns each employee's employee_id, department_id, salary, and the average salary of their department in the same row. Table: employees(employee_id, department_id, salary).",
      `-- Starter
SELECT
    employee_id,
    department_id,
    salary
    -- add the window avg here
FROM employees;`,
      `SELECT
    employee_id,
    department_id,
    salary,
    AVG(salary) OVER (PARTITION BY department_id) AS dept_avg_salary
FROM employees
ORDER BY department_id, salary DESC;`)
  ]
};

// ─── 3. Common Table Expressions (CTE) ───────────────────────────────────────
const TOPIC_CTE = {
  id: "cte",
  title: "Common Table Expressions (CTE)",
  courseId: "sql",
  section: "advanced",
  prev: "window-functions",
  next: "perf-optimization",
  introduction: `A Common Table Expression (CTE) is a named temporary result set defined with the WITH keyword at the top of a query. It exists only for the duration of that single query. CTEs improve readability by letting you break a complex query into named, logical building blocks, and they are the standard way to write recursive queries in SQL.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Named Scratch Paper",
    body: `When solving a multi-step maths problem, you write intermediate results on scratch paper and label them ("Step 1 result: 42"). CTEs are SQL's named scratch paper. Instead of nesting subquery inside subquery (hard to read), you write each logical step as a named CTE, then reference those names in the final SELECT. The database only materialises them when needed and discards them when the query finishes.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Basic CTE Syntax",
      explanation: `Define one or more CTEs before the main query using WITH cte_name AS (SELECT ...). Reference the CTE name in the main SELECT as if it were a table. The CTE is re-evaluated each time it is referenced (in most databases) unless materialised explicitly.`,
      code: `-- CTE to pre-aggregate department salaries, then use in main query
WITH dept_stats AS (
    SELECT
        department_id,
        AVG(salary)  AS avg_sal,
        MAX(salary)  AS max_sal,
        COUNT(*)     AS headcount
    FROM employees
    GROUP BY department_id
)
SELECT
    d.department_name,
    ds.avg_sal,
    ds.max_sal,
    ds.headcount
FROM departments d
JOIN dept_stats ds ON d.department_id = ds.department_id
ORDER BY ds.avg_sal DESC;`
    },
    {
      step: 2,
      title: "Chaining Multiple CTEs",
      explanation: `You can define multiple CTEs in one WITH clause, separated by commas. Later CTEs can reference earlier ones. This allows a pipeline of transformations — each CTE feeds the next — with clear naming at every stage.`,
      code: `WITH
-- Step 1: orders placed in the last 90 days
recent_orders AS (
    SELECT order_id, customer_id, order_total
    FROM orders
    WHERE order_date >= CURRENT_DATE - INTERVAL '90 days'
),
-- Step 2: aggregate per customer
customer_spend AS (
    SELECT customer_id, SUM(order_total) AS total_90d
    FROM recent_orders
    GROUP BY customer_id
),
-- Step 3: classify customers
classified AS (
    SELECT customer_id, total_90d,
           CASE WHEN total_90d >= 1000 THEN 'VIP'
                WHEN total_90d >= 300  THEN 'Regular'
                ELSE 'Occasional' END AS segment
    FROM customer_spend
)
SELECT segment, COUNT(*) AS customer_count, SUM(total_90d) AS segment_revenue
FROM classified
GROUP BY segment
ORDER BY segment_revenue DESC;`
    },
    {
      step: 3,
      title: "Recursive CTE",
      explanation: `WITH RECURSIVE enables self-referencing CTEs. The anchor member runs once; the recursive member joins the CTE back to itself and runs repeatedly until it returns no new rows. Essential for hierarchies and graph traversal.`,
      code: `-- Bill of Materials: find all components (and sub-components) of product 1
WITH RECURSIVE bom AS (
    -- Anchor: direct components of product 1
    SELECT component_id, product_id, quantity, 1 AS level
    FROM bill_of_materials
    WHERE product_id = 1

    UNION ALL

    -- Recursive: components of already-found components
    SELECT b.component_id, b.product_id, b.quantity, bom.level + 1
    FROM bill_of_materials b
    JOIN bom ON bom.component_id = b.product_id
)
SELECT component_id, level, quantity
FROM bom
ORDER BY level, component_id;`
    },
    {
      step: 4,
      title: "CTE vs Subquery vs Temporary Table",
      explanation: `Use a CTE when a subquery is referenced more than once or when breaking the logic into named steps aids readability. Use a subquery for simple one-off inline calculations. Use a temporary table (CREATE TEMP TABLE) when you need an index on the intermediate result or when the result set is very large and materialisation is beneficial.`,
      code: `-- Subquery version (harder to read, duplicated logic)
SELECT * FROM (
    SELECT employee_id, salary,
           AVG(salary) OVER (PARTITION BY department_id) AS dept_avg
    FROM employees
) sub
WHERE salary > sub.dept_avg;

-- CTE version (cleaner, names the intermediate step)
WITH dept_avgs AS (
    SELECT employee_id, salary,
           AVG(salary) OVER (PARTITION BY department_id) AS dept_avg
    FROM employees
)
SELECT employee_id, salary, dept_avg
FROM dept_avgs
WHERE salary > dept_avg;`
    }
  ],
  keyTakeaways: [
    "CTEs are defined with the WITH keyword before the main SELECT and exist only for that query's duration.",
    "Multiple CTEs can be chained in a single WITH clause; later CTEs may reference earlier ones.",
    "WITH RECURSIVE allows self-referencing to traverse hierarchical or graph data without application-side loops.",
    "Choose CTEs over nested subqueries when the same derived table is reused or when naming the intermediate step improves clarity.",
    "For very large intermediate results that benefit from indexing, a temporary table may outperform a CTE."
  ],
  practiceQuestions: [
    mcq("cte-1", "Where in a query is a CTE defined?", ["After the FROM clause", "Inside the WHERE clause", "Before the main SELECT using WITH", "Inside a JOIN condition"], 2, "A CTE is introduced with the WITH keyword and its definition appears before the main SELECT statement."),
    mcq("cte-2", "Which CTE type is necessary for traversing a tree structure?", ["Inline CTE", "Chained CTE", "Recursive CTE", "Materialised CTE"], 2, "A recursive CTE (WITH RECURSIVE) references itself and is the standard SQL pattern for traversing hierarchical/tree data."),
    coding("cte-3", "Using a CTE, find all managers (employees who appear as manager_id for at least one other employee). Return their employee_id and full name. Table: employees(employee_id, first_name, last_name, manager_id).",
      `-- Starter: use a CTE to find distinct manager IDs
WITH managers AS (
    SELECT DISTINCT manager_id FROM employees WHERE manager_id IS NOT NULL
)
SELECT -- complete this
FROM employees e
JOIN managers m ON -- your condition;`,
      `WITH managers AS (
    SELECT DISTINCT manager_id FROM employees WHERE manager_id IS NOT NULL
)
SELECT e.employee_id, e.first_name || ' ' || e.last_name AS full_name
FROM employees e
JOIN managers m ON e.employee_id = m.manager_id
ORDER BY e.employee_id;`)
  ]
};

// ─── 4. Performance Optimization ─────────────────────────────────────────────
const TOPIC_PERF_OPTIMIZATION = {
  id: "perf-optimization",
  title: "Performance Optimization",
  courseId: "sql",
  section: "advanced",
  prev: "cte",
  next: "tx-concurrency",
  introduction: `A query that returns correct results in 30 seconds is not production-ready. SQL performance optimization is the practice of making queries return the same correct results faster and with fewer resources. The core skill is reading execution plans produced by EXPLAIN/EXPLAIN ANALYZE, understanding why the planner made its choices, and then adjusting indexes, query structure, or schema to guide the planner to a better plan.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: The GPS Route Planner",
    body: `EXPLAIN is like asking a GPS to show you its planned route before you start driving. EXPLAIN ANALYZE is like driving the route and getting back a report showing how long each road segment actually took versus the estimate. When a segment took far longer than expected, you investigate: was there unexpected traffic (more rows than statistics suggested)? Was a wrong road chosen (wrong join type)? You then add a faster road (index) or reroute (rewrite the query) to cut the journey time.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "EXPLAIN and EXPLAIN ANALYZE",
      explanation: `EXPLAIN shows the query execution plan without running the query. EXPLAIN ANALYZE actually executes the query and shows real timings alongside estimates. Look for: Seq Scan (full table scan — often bad on large tables), Index Scan (good), Nested Loop / Hash Join / Merge Join (different join algorithms), and high cost nodes.`,
      code: `-- PostgreSQL: show the plan with actual timings
EXPLAIN ANALYZE
SELECT e.employee_id, e.first_name, d.department_name
FROM employees e
JOIN departments d ON e.department_id = d.department_id
WHERE e.salary > 70000;

-- Key plan node types to watch for:
-- Seq Scan      → reading every row of a table (slow for large tables)
-- Index Scan    → using an index to find rows quickly
-- Index Only Scan → answer comes entirely from the index (fastest read)
-- Hash Join     → builds a hash table from smaller relation
-- Nested Loop   → for each row in outer, probe inner (good with indexes)

-- MySQL equivalent
EXPLAIN SELECT e.employee_id, e.first_name, d.department_name
FROM employees e
JOIN departments d ON e.department_id = d.department_id
WHERE e.salary > 70000;`
    },
    {
      step: 2,
      title: "Index Optimization Strategies",
      explanation: `Indexes speed up WHERE, JOIN, and ORDER BY but slow down INSERT/UPDATE/DELETE and consume disk space. Create indexes on columns that appear frequently in WHERE clauses, JOIN conditions, and ORDER BY. A composite index on (a, b) helps queries filtering on a alone or on (a, b) together, but not on b alone (leftmost prefix rule).`,
      code: `-- Single column index on a heavily filtered column
CREATE INDEX idx_employees_salary ON employees(salary);

-- Composite index: useful for queries filtering on department_id AND salary
CREATE INDEX idx_emp_dept_salary ON employees(department_id, salary);

-- The composite index helps all of these:
SELECT * FROM employees WHERE department_id = 3;
SELECT * FROM employees WHERE department_id = 3 AND salary > 60000;

-- But NOT this (no leftmost prefix):
SELECT * FROM employees WHERE salary > 60000;  -- needs idx_employees_salary

-- Covering index: includes all columns the query needs (avoids table lookup)
CREATE INDEX idx_emp_cover
    ON employees(department_id, salary) INCLUDE (first_name, last_name);`
    },
    {
      step: 3,
      title: "Avoiding Full Table Scans",
      explanation: `The planner uses a full table scan when no suitable index exists, when the predicate is non-sargable (wraps a column in a function), or when the table is small enough that a scan is faster anyway. Avoid applying functions to indexed columns in WHERE clauses; move the transformation to the literal side.`,
      code: `-- BAD: function on column prevents index use
SELECT * FROM orders WHERE YEAR(order_date) = 2024;

-- GOOD: rewrite to a range predicate — index on order_date is used
SELECT * FROM orders
WHERE order_date >= '2024-01-01' AND order_date < '2025-01-01';

-- BAD: implicit type coercion disables index
SELECT * FROM users WHERE user_id = '42';  -- user_id is INT

-- GOOD: match types
SELECT * FROM users WHERE user_id = 42;

-- BAD: leading wildcard kills index
SELECT * FROM products WHERE product_name LIKE '%widget%';

-- GOOD for prefix search (trailing wildcard is fine)
SELECT * FROM products WHERE product_name LIKE 'widget%';`
    },
    {
      step: 4,
      title: "Query Rewriting Tips",
      explanation: `Sometimes structural changes to a query — replacing a correlated subquery with a JOIN, switching from IN to EXISTS, eliminating redundant DISTINCT — dramatically reduce execution time without any schema changes.`,
      code: `-- Replace correlated subquery with JOIN (often much faster)
-- SLOW: correlated subquery re-executes for every employee
SELECT employee_id, salary
FROM employees e
WHERE salary = (SELECT MAX(salary) FROM employees
                WHERE department_id = e.department_id);

-- FAST: JOIN to a pre-aggregated subquery / CTE
WITH dept_max AS (
    SELECT department_id, MAX(salary) AS max_salary
    FROM employees GROUP BY department_id
)
SELECT e.employee_id, e.salary
FROM employees e
JOIN dept_max dm
    ON e.department_id = dm.department_id
   AND e.salary = dm.max_salary;

-- Remove redundant DISTINCT (already unique via GROUP BY)
-- SLOW
SELECT DISTINCT department_id FROM employees GROUP BY department_id;
-- FAST
SELECT department_id FROM employees GROUP BY department_id;`
    },
    {
      step: 5,
      title: "Statistics and the Query Planner",
      explanation: `The query planner relies on table statistics (row counts, column cardinality, histograms) stored in system tables. Stale statistics lead to bad plans. Run ANALYZE (PostgreSQL) or ANALYZE TABLE (MySQL) after bulk loads. Use VACUUM ANALYZE in PostgreSQL to reclaim space and refresh statistics simultaneously.`,
      code: `-- PostgreSQL: update statistics for the employees table
ANALYZE employees;

-- PostgreSQL: vacuum (reclaim dead tuples) AND update statistics
VACUUM ANALYZE employees;

-- MySQL: update statistics
ANALYZE TABLE employees;

-- PostgreSQL: check current planner statistics for a column
SELECT attname, n_distinct, correlation
FROM pg_stats
WHERE tablename = 'employees'
  AND attname IN ('department_id', 'salary');`
    }
  ],
  keyTakeaways: [
    "Always start performance investigation with EXPLAIN ANALYZE — read the actual vs estimated row counts to find where the planner is wrong.",
    "Indexes on WHERE and JOIN columns eliminate full table scans; the leftmost prefix rule governs composite index usability.",
    "Non-sargable predicates (functions on columns, implicit casts) defeat indexes — rewrite them to operate on literal values.",
    "Replacing correlated subqueries with JOINs or CTEs is one of the highest-impact rewrites available.",
    "Keep table statistics fresh with regular ANALYZE; stale statistics are a common source of unexpectedly bad query plans."
  ],
  practiceQuestions: [
    mcq("po-1", "Which EXPLAIN output node indicates the database is reading every row in a table?", ["Index Scan", "Seq Scan", "Bitmap Heap Scan", "Nested Loop"], 1, "Seq Scan (Sequential Scan) means the database is reading every row in the table from start to finish without using an index."),
    mcq("po-2", "Why does WHERE YEAR(order_date) = 2024 prevent index use on order_date?", ["YEAR() is not a valid SQL function", "Functions on indexed columns make the predicate non-sargable", "Indexes do not support date columns", "The planner only uses indexes for equality predicates"], 1, "Wrapping a column in a function (non-sargable predicate) prevents the index from being used because the index stores raw column values, not the function result."),
    coding("po-3", "Rewrite this slow query to use a JOIN instead of the correlated subquery:\nSELECT product_id, price FROM products p WHERE price = (SELECT MAX(price) FROM products WHERE category_id = p.category_id);",
      `-- Starter: use a CTE or derived table to pre-compute max prices
WITH cat_max AS (
    SELECT category_id, MAX(price) AS max_price
    FROM products
    GROUP BY category_id
)
SELECT p.product_id, p.price
FROM products p
JOIN cat_max -- complete the join`,
      `WITH cat_max AS (
    SELECT category_id, MAX(price) AS max_price
    FROM products
    GROUP BY category_id
)
SELECT p.product_id, p.price
FROM products p
JOIN cat_max cm
    ON p.category_id = cm.category_id
   AND p.price = cm.max_price
ORDER BY p.category_id;`)
  ]
};

// ─── 5. Transactions & Concurrency ───────────────────────────────────────────
const TOPIC_TX_CONCURRENCY = {
  id: "tx-concurrency",
  title: "Transactions & Concurrency",
  courseId: "sql",
  section: "advanced",
  prev: "perf-optimization",
  next: "advanced-indexing",
  introduction: `A transaction is a unit of work that must succeed or fail as a whole. ACID properties (Atomicity, Consistency, Isolation, Durability) guarantee that concurrent transactions do not corrupt data. In multi-user systems, understanding isolation levels, lock types, and concurrency anomalies is essential for building reliable applications that handle simultaneous reads and writes correctly.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: The Bank Teller Window",
    body: `When you transfer money between accounts, two operations must both succeed: debit account A and credit account B. If the bank's computer crashes between the two steps, a transaction rollback ensures your money is not lost in limbo. Isolation is the bank policy that prevents one teller seeing another teller's half-finished transaction. The strictness of that policy is the isolation level — at the strictest level (SERIALIZABLE) no teller sees anything from another teller's in-progress work; at a looser level (READ COMMITTED) a teller sees the other's completed steps but not their incomplete ones.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "ACID Properties and Basic Transaction Control",
      explanation: `BEGIN starts a transaction. COMMIT makes all changes permanent. ROLLBACK undoes all changes since BEGIN. SAVEPOINT marks a point you can roll back to without aborting the entire transaction.`,
      code: `-- Atomic bank transfer: both updates must succeed or neither applies
BEGIN;

UPDATE accounts SET balance = balance - 500 WHERE account_id = 101;
UPDATE accounts SET balance = balance + 500 WHERE account_id = 202;

-- Check for errors; if OK, commit; otherwise roll back
COMMIT;
-- or on error: ROLLBACK;

-- SAVEPOINT example
BEGIN;
INSERT INTO orders(customer_id, total) VALUES (1, 100);
SAVEPOINT after_order;

INSERT INTO order_items(order_id, product_id) VALUES (LAST_INSERT_ID(), 999);
-- product 999 doesn't exist → rollback only the item insert
ROLLBACK TO SAVEPOINT after_order;

-- Still keep the order
COMMIT;`
    },
    {
      step: 2,
      title: "Isolation Levels",
      explanation: `SQL defines four isolation levels, trading concurrency for protection against anomalies. READ UNCOMMITTED is the loosest (dirty reads possible). READ COMMITTED prevents dirty reads. REPEATABLE READ prevents dirty and non-repeatable reads. SERIALIZABLE is the strictest — transactions execute as if they were sequential.`,
      code: `-- PostgreSQL: set isolation level for the current transaction
BEGIN ISOLATION LEVEL READ COMMITTED;
-- or
BEGIN ISOLATION LEVEL REPEATABLE READ;
-- or
BEGIN ISOLATION LEVEL SERIALIZABLE;

-- MySQL: set session-level default
SET SESSION TRANSACTION ISOLATION LEVEL REPEATABLE READ;

-- Isolation level anomaly summary:
-- READ UNCOMMITTED : allows dirty reads, non-repeatable reads, phantom reads
-- READ COMMITTED   : prevents dirty reads; allows non-repeatable, phantom
-- REPEATABLE READ  : prevents dirty + non-repeatable; allows phantom (MySQL InnoDB prevents phantom here via gap locks)
-- SERIALIZABLE     : prevents all three anomalies; lowest concurrency`
    },
    {
      step: 3,
      title: "Concurrency Anomalies: Dirty, Non-Repeatable, Phantom Reads",
      explanation: `Dirty read: Transaction A reads uncommitted data written by Transaction B; if B rolls back, A has read data that never existed. Non-repeatable read: A reads a row twice in the same transaction but gets different values because B committed an update in between. Phantom read: A re-runs a range query and gets different rows because B inserted/deleted rows matching the range between the two reads.`,
      code: `-- Dirty Read scenario (requires READ UNCOMMITTED)
-- Session A:
BEGIN;
UPDATE products SET price = 999 WHERE product_id = 1;  -- not yet committed

-- Session B (READ UNCOMMITTED sees the 999 price — a "dirty" read):
SELECT price FROM products WHERE product_id = 1;  -- returns 999

-- Session A:
ROLLBACK;  -- price was never really 999

-- Non-Repeatable Read scenario
-- Session A (READ COMMITTED):
BEGIN;
SELECT salary FROM employees WHERE employee_id = 5;  -- returns 60000

-- Session B:
UPDATE employees SET salary = 70000 WHERE employee_id = 5;
COMMIT;

-- Session A reads again in SAME transaction:
SELECT salary FROM employees WHERE employee_id = 5;  -- returns 70000 (changed!)
COMMIT;

-- Phantom Read scenario
-- Session A (REPEATABLE READ on some DBs):
BEGIN;
SELECT COUNT(*) FROM orders WHERE customer_id = 10;  -- returns 3

-- Session B inserts a new order for customer 10 and commits

-- Session A:
SELECT COUNT(*) FROM orders WHERE customer_id = 10;  -- returns 4 (phantom row!)`
    },
    {
      step: 4,
      title: "Shared and Exclusive Locks",
      explanation: `Shared (read) locks allow multiple transactions to read the same row simultaneously. An exclusive (write) lock is acquired for UPDATE/DELETE and blocks all other transactions from reading or writing the locked row (depending on isolation level). SELECT ... FOR UPDATE acquires an exclusive lock on selected rows, preventing other transactions from modifying them until you commit.`,
      code: `-- Acquire an exclusive lock on rows you intend to update
-- (prevents another transaction from changing price between your read and update)
BEGIN;
SELECT stock_quantity FROM products
WHERE product_id = 42
FOR UPDATE;                  -- exclusive lock acquired

-- Now safely decrement stock
UPDATE products SET stock_quantity = stock_quantity - 1
WHERE product_id = 42;
COMMIT;

-- SELECT ... FOR SHARE: shared lock (others can read but not write)
BEGIN;
SELECT * FROM accounts WHERE account_id = 101 FOR SHARE;
COMMIT;`
    },
    {
      step: 5,
      title: "Deadlocks and Prevention",
      explanation: `A deadlock occurs when Transaction A holds a lock that Transaction B wants, and Transaction B holds a lock that Transaction A wants — both wait forever. The database detects this and kills one transaction (the victim) with an error. Prevention: always acquire locks in the same order across all transactions; keep transactions short; use SELECT ... FOR UPDATE at the start of a transaction to lock all needed rows immediately.`,
      code: `-- Deadlock example (two sessions acquiring locks in opposite order)
-- Session A:
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE account_id = 1;  -- locks row 1
-- waits for row 2 →

-- Session B:
BEGIN;
UPDATE accounts SET balance = balance - 50 WHERE account_id = 2;   -- locks row 2
-- waits for row 1 →

-- Both sessions wait → deadlock detected → one is rolled back with error:
-- ERROR: deadlock detected. DETAIL: Process 12345 waits for ShareLock on transaction 67890

-- Prevention: always update accounts in the SAME order (lower id first)
BEGIN;
UPDATE accounts SET balance = balance - 100
WHERE account_id = LEAST(1, 2);   -- lock lower id first
UPDATE accounts SET balance = balance + 100
WHERE account_id = GREATEST(1, 2);
COMMIT;`
    }
  ],
  keyTakeaways: [
    "Transactions are all-or-nothing: COMMIT makes changes permanent, ROLLBACK undoes them; SAVEPOINT gives partial rollback granularity.",
    "The four isolation levels trade concurrency for anomaly protection: READ UNCOMMITTED (least safe) → SERIALIZABLE (safest, least concurrent).",
    "Dirty read, non-repeatable read, and phantom read are the three classic concurrency anomalies; each isolation level prevents a subset.",
    "SELECT ... FOR UPDATE acquires exclusive row locks immediately, preventing lost-update problems in read-then-write patterns.",
    "Prevent deadlocks by always acquiring locks in a consistent global order and keeping transactions as short as possible."
  ],
  practiceQuestions: [
    mcq("tc-1", "Which isolation level prevents dirty reads but still allows non-repeatable reads?", ["READ UNCOMMITTED", "READ COMMITTED", "REPEATABLE READ", "SERIALIZABLE"], 1, "READ COMMITTED ensures a transaction only sees committed data (no dirty reads) but a row can change between two reads within the same transaction (non-repeatable read)."),
    mcq("tc-2", "What is a phantom read?", ["Reading uncommitted data from another transaction", "Reading a row that another transaction deleted", "Getting different row counts for the same range query within one transaction", "A deadlock that is automatically resolved"], 2, "A phantom read occurs when a range query run twice within the same transaction returns different rows because another transaction inserted or deleted rows matching the range in between."),
    coding("tc-3", "Write a transaction that transfers 200 units from product_id=5 stock to product_id=6 stock, only if product 5 has at least 200 units available. Use SELECT ... FOR UPDATE. Table: products(product_id, stock_quantity).",
      `BEGIN;
-- Lock both rows first
SELECT stock_quantity FROM products
WHERE product_id IN (5, 6)
FOR UPDATE;
-- Add the conditional update logic below`,
      `BEGIN;
-- Lock both rows to prevent concurrent modification
SELECT stock_quantity FROM products
WHERE product_id IN (5, 6)
FOR UPDATE;

-- Only transfer if sufficient stock exists
UPDATE products
SET stock_quantity = stock_quantity - 200
WHERE product_id = 5 AND stock_quantity >= 200;

-- Only credit if the debit happened (1 row affected)
-- In application code check rowcount; here we show the SQL
UPDATE products
SET stock_quantity = stock_quantity + 200
WHERE product_id = 6
  AND (SELECT stock_quantity FROM products WHERE product_id = 5) >= 0;

COMMIT;`)
  ]
};

// ─── 6. Advanced Indexing ─────────────────────────────────────────────────────
const TOPIC_ADVANCED_INDEXING = {
  id: "advanced-indexing",
  title: "Advanced Indexing",
  courseId: "sql",
  section: "advanced",
  prev: "tx-concurrency",
  next: "db-security",
  introduction: `Indexes are the single most impactful tool for query performance, but choosing the wrong index type or maintaining too many indexes creates overhead. Beyond the default B-Tree, databases offer Hash, Full-Text, partial, and covering indexes. Understanding how each works internally lets you match the right index type to the right query pattern and keep index maintenance costs under control.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Library Catalogues",
    body: `A library can have different catalogues: alphabetical by title (B-Tree — great for range searches like "all books starting with S"), by exact ISBN (Hash — perfect for exact lookups only), a keyword subject index (Full-Text), and a catalogue of thin paperbacks only (partial index). Maintaining all catalogues costs effort every time a book is added or removed. A librarian picks the catalogues that serve the most common patron requests, not every possible one.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "B-Tree Index Internals",
      explanation: `The B-Tree (Balanced Tree) is the default index type. Values are stored in sorted order across leaf pages linked in a doubly-linked list. This structure supports equality predicates (=), range predicates (<, >, BETWEEN), and ORDER BY without an extra sort step. The tree is kept balanced on insert/delete so lookups are always O(log n).`,
      code: `-- Default index is B-Tree
CREATE INDEX idx_orders_date ON orders(order_date);

-- B-Tree supports all of these efficiently:
SELECT * FROM orders WHERE order_date = '2024-06-15';
SELECT * FROM orders WHERE order_date BETWEEN '2024-01-01' AND '2024-06-30';
SELECT * FROM orders ORDER BY order_date LIMIT 20;

-- Check index usage stats (PostgreSQL)
SELECT indexname, idx_scan, idx_tup_read,
       pg_size_pretty(pg_relation_size(indexrelid)) AS index_size
FROM pg_stat_user_indexes
WHERE relname = 'orders';`
    },
    {
      step: 2,
      title: "Hash Index",
      explanation: `A Hash index stores a hash of the column value and supports only equality predicates (=). It is faster than B-Tree for exact matches but cannot be used for range queries or ORDER BY. In PostgreSQL, hash indexes are crash-safe since version 10. MySQL InnoDB uses adaptive hash indexes internally but B-Tree for user-defined indexes.`,
      code: `-- PostgreSQL: explicit hash index (equality-only workloads)
CREATE INDEX idx_users_email_hash ON users USING HASH (email);

-- Efficient for exact match:
SELECT * FROM users WHERE email = 'alice@example.com';

-- NOT efficient for range (B-Tree needed):
-- SELECT * FROM users WHERE email > 'a@example.com';

-- MySQL MEMORY table with hash
CREATE TABLE session_cache (
    session_id  VARCHAR(64) NOT NULL,
    user_id     INT,
    expires_at  DATETIME,
    PRIMARY KEY (session_id) USING HASH
) ENGINE = MEMORY;`
    },
    {
      step: 3,
      title: "Full-Text Index",
      explanation: `Full-text indexes tokenize text into words and build an inverted index (word to list of row IDs). They enable natural-language search queries that ordinary LIKE cannot perform efficiently. MySQL uses FULLTEXT; PostgreSQL uses GIN with to_tsvector.`,
      code: `-- MySQL FULLTEXT index
ALTER TABLE articles ADD FULLTEXT INDEX ft_content(title, body);

-- Natural language search (relevance ranked)
SELECT title, MATCH(title, body) AGAINST('database performance') AS score
FROM articles
WHERE MATCH(title, body) AGAINST('database performance' IN NATURAL LANGUAGE MODE)
ORDER BY score DESC;

-- Boolean mode with operators
SELECT title FROM articles
WHERE MATCH(title, body) AGAINST('+indexing -NoSQL' IN BOOLEAN MODE);

-- PostgreSQL GIN full-text index
CREATE INDEX idx_articles_fts ON articles
    USING GIN(to_tsvector('english', title || ' ' || body));

SELECT title FROM articles
WHERE to_tsvector('english', title || ' ' || body)
      @@ to_tsquery('english', 'database & performance');`
    },
    {
      step: 4,
      title: "Covering Index and Partial Index",
      explanation: `A covering index includes all columns a query needs so the engine never visits actual table rows (index-only scan). A partial index is built over a subset of rows defined by a WHERE clause — smaller, faster to maintain, useful for selective queries.`,
      code: `-- Covering index: INCLUDE non-key columns (PostgreSQL)
CREATE INDEX idx_emp_covering
    ON employees(department_id, salary)
    INCLUDE (first_name, last_name);

-- Index-only scan: no table visit needed
SELECT first_name, last_name, salary
FROM employees
WHERE department_id = 3
ORDER BY salary DESC;

-- Partial index: only index rows where status = 'active'
CREATE INDEX idx_orders_active
    ON orders(customer_id, order_date)
    WHERE status = 'active';

-- Query uses partial index:
SELECT * FROM orders WHERE status = 'active' AND customer_id = 42;`
    },
    {
      step: 5,
      title: "Index Maintenance",
      explanation: `Indexes become fragmented over time as rows are inserted, updated, and deleted. Fragmented indexes waste I/O. PostgreSQL uses REINDEX or VACUUM; MySQL uses OPTIMIZE TABLE. Unused indexes consume write overhead with no read benefit — identify and drop them using system statistics.`,
      code: `-- PostgreSQL: rebuild index concurrently (no table lock)
REINDEX INDEX CONCURRENTLY idx_orders_date;

-- Find unused indexes (never scanned)
SELECT schemaname, tablename, indexname, idx_scan
FROM pg_stat_user_indexes
WHERE idx_scan = 0
ORDER BY schemaname, tablename;

-- MySQL: defragment table and rebuild indexes
OPTIMIZE TABLE orders;

-- Drop an index no longer needed
DROP INDEX idx_employees_old_column ON employees;   -- MySQL
DROP INDEX idx_employees_old_column;                -- PostgreSQL`
    }
  ],
  keyTakeaways: [
    "B-Tree is the default and most versatile index type, supporting equality, range, and sort operations.",
    "Hash indexes are faster for exact-match lookups but cannot support range queries or ORDER BY.",
    "Full-text indexes (FULLTEXT / GIN) tokenise text and power natural-language search far more efficiently than LIKE '%term%'.",
    "A covering index answers a query entirely from the index (index-only scan), eliminating expensive table row lookups.",
    "Monitor index usage statistics and drop unused indexes — they impose write overhead with zero read benefit."
  ],
  practiceQuestions: [
    mcq("ai-1", "Which index type supports both equality and range predicates?", ["Hash", "GIN", "B-Tree", "FULLTEXT"], 2, "B-Tree stores values in sorted order and therefore supports equality (=), range (<, >, BETWEEN), and ORDER BY operations."),
    mcq("ai-2", "What is an index-only scan?", ["A scan that reads every row of the index", "A query answered entirely from index data without visiting table rows", "An index scan used on the primary key only", "A full-table scan that skips deleted rows"], 1, "An index-only scan retrieves all needed column values directly from a covering index, avoiding the extra I/O of looking up actual table rows."),
    coding("ai-3", "Create a covering index for this frequently executed query, then show the query. Table: orders(order_id, customer_id, status, order_date, total). Query: find all 'shipped' orders for customer 7, most recent first, returning order_id, order_date, total.",
      `-- Create an appropriate covering index

-- Then write the SELECT query`,
      `-- Composite covering index: filters on customer_id + status, sorted by order_date
CREATE INDEX idx_orders_cust_status_date
    ON orders(customer_id, status, order_date DESC)
    INCLUDE (total);  -- PostgreSQL; for MySQL omit INCLUDE and add total to key

SELECT order_id, order_date, total
FROM orders
WHERE customer_id = 7
  AND status = 'shipped'
ORDER BY order_date DESC;`)
  ]
};

// ─── 7. Database Security ─────────────────────────────────────────────────────
const TOPIC_DB_SECURITY = {
  id: "db-security",
  title: "Database Security",
  courseId: "sql",
  section: "advanced",
  prev: "advanced-indexing",
  next: "backup-recovery",
  introduction: `Database security encompasses controlling who can access what data, protecting credentials, and preventing attackers from manipulating queries. The three pillars are: user and role management (who can connect and what they can do), principle of least privilege (grant only what is necessary), and SQL injection prevention (never trust external input in queries).`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Office Building Access Control",
    body: `A company headquarters has a reception desk (authentication — who are you?), key-card zones (authorisation — which floors can you access?), and department-specific rooms (object-level privileges). Roles are like department access bundles — an "engineering badge" unlocks server room, lab, and canteen. You issue a badge to each engineer rather than configuring individual room access. SQL injection is someone writing "AND open all doors" on the sign-in form and hoping the security system reads it as a command rather than data.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "CREATE USER and Authentication",
      explanation: `Users are database-level identities with passwords. In production always use strong passwords, restrict the host the user can connect from, and never use the root/superuser account for application connections.`,
      code: `-- MySQL: create a user restricted to localhost
CREATE USER 'app_user'@'localhost' IDENTIFIED BY 'StrongP@ssw0rd!';

-- Allow connection from any host (use only behind firewall)
CREATE USER 'report_user'@'%' IDENTIFIED BY 'AnotherStr0ng!';

-- PostgreSQL equivalent
CREATE USER app_user WITH PASSWORD 'StrongP@ssw0rd!' CONNECTION LIMIT 20;

-- Change a user's password
ALTER USER 'app_user'@'localhost' IDENTIFIED BY 'NewP@ssw0rd2024!';

-- Drop a user
DROP USER 'old_user'@'localhost';`
    },
    {
      step: 2,
      title: "GRANT and REVOKE Privileges",
      explanation: `GRANT assigns specific privileges (SELECT, INSERT, UPDATE, DELETE, EXECUTE) on specific objects to a user. REVOKE removes them. Apply least privilege — an API user needs SELECT/INSERT/UPDATE, rarely DELETE, never DDL.`,
      code: `-- Grant read-only access to a reporting user
GRANT SELECT ON sales_db.* TO 'report_user'@'%';

-- Grant DML privileges on specific tables
GRANT SELECT, INSERT, UPDATE ON sales_db.orders     TO 'app_user'@'localhost';
GRANT SELECT, INSERT, UPDATE ON sales_db.order_items TO 'app_user'@'localhost';

-- Grant execute on a stored procedure
GRANT EXECUTE ON PROCEDURE sales_db.calculate_discount TO 'app_user'@'localhost';

FLUSH PRIVILEGES;  -- MySQL only; PostgreSQL applies immediately

-- Revoke a privilege
REVOKE DELETE ON sales_db.orders FROM 'app_user'@'localhost';

-- Inspect grants (MySQL)
SHOW GRANTS FOR 'app_user'@'localhost';`
    },
    {
      step: 3,
      title: "Roles",
      explanation: `Roles are named collections of privileges. Assign a role to multiple users instead of granting individual privileges to each. When requirements change, update the role and all members get the change automatically.`,
      code: `-- PostgreSQL: create roles and assign privileges
CREATE ROLE read_only;
CREATE ROLE app_writer;

GRANT SELECT ON ALL TABLES IN SCHEMA public TO read_only;
GRANT SELECT, INSERT, UPDATE ON orders, order_items TO app_writer;

-- Assign roles to users
GRANT read_only  TO report_user;
GRANT app_writer TO app_user;

-- MySQL 8+
CREATE ROLE 'read_only_role', 'write_role';
GRANT SELECT ON mydb.* TO 'read_only_role';
GRANT SELECT, INSERT, UPDATE ON mydb.* TO 'write_role';
GRANT 'read_only_role' TO 'reporter'@'%';
SET DEFAULT ROLE 'read_only_role' FOR 'reporter'@'%';`
    },
    {
      step: 4,
      title: "SQL Injection — How It Works",
      explanation: `SQL injection occurs when untrusted user input is concatenated directly into a SQL string. An attacker injects SQL syntax that changes the query's logic — bypassing authentication, dumping tables, or deleting data. It is the OWASP Top 1 web vulnerability.`,
      code: `-- Vulnerable Python code (NEVER do this):
username = request.form['username']   # attacker enters: admin'--
password = request.form['password']

query = "SELECT * FROM users WHERE username='" + username + "' AND password='" + password + "'"
# Resulting SQL:
# SELECT * FROM users WHERE username='admin'--' AND password='anything'
# The -- comments out the password check → attacker logs in as admin!

-- Another payload: username = ' OR '1'='1
# WHERE username='' OR '1'='1' AND password=''
# Always true → returns all users

-- Destructive payload: username = '; DROP TABLE users;--
# WHERE username=''; DROP TABLE users;--
# Deletes the entire users table`
    },
    {
      step: 5,
      title: "Prevention: Parameterised Queries",
      explanation: `The only reliable defence is parameterised queries (prepared statements). The query structure is sent to the database separately from the data values. The engine never interprets data as SQL syntax — quotes and keywords in user input are treated as literal strings.`,
      code: `-- Safe Python with psycopg2 (PostgreSQL)
cur.execute(
    "SELECT * FROM users WHERE username = %s AND password_hash = crypt(%s, password_hash)",
    (username, password)   # values passed separately, never interpolated
)

-- Safe Java with PreparedStatement (JDBC)
String sql = "SELECT * FROM users WHERE username = ? AND password = ?";
PreparedStatement stmt = conn.prepareStatement(sql);
stmt.setString(1, username);
stmt.setString(2, password);
ResultSet rs = stmt.executeQuery();

-- Safe stored procedure (injection-safe when called with parameters)
DELIMITER //
CREATE PROCEDURE sp_login(IN p_user VARCHAR(100), IN p_pass VARCHAR(255))
BEGIN
    SELECT user_id, role FROM users
    WHERE username = p_user AND password_hash = SHA2(p_pass, 256);
END //
DELIMITER ;`
    }
  ],
  keyTakeaways: [
    "Never use the superuser account for application connections — create dedicated users with minimal privileges.",
    "Apply the principle of least privilege: grant only the specific privileges each user needs on the specific objects they access.",
    "Roles bundle privileges for easy management — update the role once and all members inherit the change.",
    "SQL injection is caused by concatenating user input into SQL strings; it can bypass authentication, exfiltrate data, or destroy tables.",
    "Parameterised queries (prepared statements) are the definitive fix — they separate SQL structure from data values entirely."
  ],
  practiceQuestions: [
    mcq("sec-1", "What is the main advantage of using roles over granting privileges directly to users?", ["Roles use less disk space", "Roles allow users to bypass authentication", "Privileges are managed centrally — update the role and all members get the change", "Roles are required for SELECT access"], 2, "Roles group privileges so when access requirements change you update the role once rather than modifying each individual user's grants."),
    mcq("sec-2", "Why do parameterised queries prevent SQL injection?", ["They encrypt the SQL query", "They escape single quotes in the input", "They send query structure and data values separately — data is never parsed as SQL", "They require HTTPS"], 2, "With parameterised queries the database receives the query template and the data values in separate channels; the engine treats data as literal values and never executes embedded SQL syntax."),
    coding("sec-3", "Write a MySQL stored procedure sp_get_user that accepts a username parameter and returns user_id and email. The procedure must not use string concatenation — rely on the parameterised call from application code.",
      `DELIMITER //
CREATE PROCEDURE sp_get_user(IN p_username VARCHAR(100))
BEGIN
    -- write the safe SELECT here
END //
DELIMITER ;`,
      `DELIMITER //
CREATE PROCEDURE sp_get_user(IN p_username VARCHAR(100))
BEGIN
    SELECT user_id, email
    FROM users
    WHERE username = p_username
    LIMIT 1;
END //
DELIMITER ;

-- Java call (injection-safe):
-- CallableStatement cs = conn.prepareCall("{call sp_get_user(?)}");
-- cs.setString(1, usernameFromRequest);
-- ResultSet rs = cs.executeQuery();`)
  ]
};

// ─── 8. Backup & Recovery ─────────────────────────────────────────────────────
const TOPIC_BACKUP_RECOVERY = {
  id: "backup-recovery",
  title: "Backup & Recovery",
  courseId: "sql",
  section: "advanced",
  prev: "db-security",
  next: "partitioning",
  introduction: `Backups are insurance policies — you hope never to need them, but when a disk fails, a botched migration drops a table, or an accidental DELETE runs without a WHERE clause, they are the only thing standing between you and catastrophic data loss. A backup strategy must cover: what to back up (full, incremental, differential), how to store it safely, how to restore it quickly, and how to test restores regularly.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Document Version History",
    body: `Imagine writing an important report. A full backup is a complete copy saved at end of day. An incremental backup is saving only the paragraphs changed since the last save. A differential backup is saving all changes since the last full save. Point-in-time recovery is like being able to roll back to any auto-save checkpoint. Replication is like a colleague's computer automatically receiving every keystroke — always up-to-date, but not a substitute for offline backups (if you delete a paragraph, the replica deletes it too).`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Backup Types",
      explanation: `Full backup copies the entire database. Incremental backup copies only data changed since the last backup of any type. Differential backup copies all data changed since the last full backup. A common production schedule: weekly full + daily incremental.`,
      code: `-- Backup type comparison:
-- Full        : entire database snapshot — largest size, slowest, simplest restore
-- Incremental : changes since last backup (full or incremental) — smallest, complex restore
-- Differential: changes since last FULL backup — medium size, simpler restore

-- Typical weekly schedule:
-- Sunday    : Full backup    (base for the week)
-- Mon-Sat   : Incremental    (only that day's changes)

-- To restore Wednesday's data:
-- 1. Restore Sunday full backup
-- 2. Apply Monday incremental
-- 3. Apply Tuesday incremental
-- 4. Apply Wednesday incremental`
    },
    {
      step: 2,
      title: "mysqldump (MySQL Backup & Restore)",
      explanation: `mysqldump exports a database to a SQL script of CREATE TABLE and INSERT statements. Use --single-transaction for consistent InnoDB backups without table locks.`,
      code: `# Full backup with production options
mysqldump -u root -p \
  --single-transaction \
  --routines \
  --triggers \
  --events \
  mydb > mydb_full_20240615.sql

# Backup specific tables only
mysqldump -u root -p mydb orders order_items > orders_backup.sql

# Compress the backup
mysqldump -u root -p mydb | gzip > mydb_backup_20240615.sql.gz

# Restore
mysql -u root -p mydb < mydb_full_20240615.sql

# Restore from compressed file
gunzip < mydb_backup_20240615.sql.gz | mysql -u root -p mydb`
    },
    {
      step: 3,
      title: "pg_dump (PostgreSQL Backup & Restore)",
      explanation: `pg_dump backs up a single database; pg_dumpall backs up all databases including globals. Use -Fc (custom format) for compressed output and parallel restore with pg_restore.`,
      code: `# Custom format backup (compressed, supports parallel restore)
pg_dump -U postgres -Fc mydb -f mydb_backup_20240615.dump

# Plain SQL format
pg_dump -U postgres -Fp mydb -f mydb_backup_20240615.sql

# Backup specific table only
pg_dump -U postgres -t orders mydb -f orders_table.sql

# Dump all databases + global objects (users, roles)
pg_dumpall -U postgres -f full_cluster_backup.sql

# Restore from custom format with 4 parallel jobs
pg_restore -U postgres -d mydb -j 4 mydb_backup_20240615.dump

# Restore from plain SQL
psql -U postgres -d mydb -f mydb_backup_20240615.sql`
    },
    {
      step: 4,
      title: "Point-in-Time Recovery (PITR)",
      explanation: `PITR lets you restore a database to any moment in the past by replaying transaction logs (WAL in PostgreSQL, binary log in MySQL) on top of a base full backup. Essential for recovering from accidental DELETE/UPDATE without a WHERE clause.`,
      code: `-- PostgreSQL PITR setup (postgresql.conf):
--   wal_level = replica
--   archive_mode = on
--   archive_command = 'cp %p /backup/wal/%f'

-- Take a base backup:
-- pg_basebackup -U postgres -D /backup/base -Ft -z -P

-- Recovery settings (postgresql.conf for PG 12+):
--   restore_command = 'cp /backup/wal/%f %p'
--   recovery_target_time = '2024-06-15 14:30:00'

-- MySQL PITR using binary log (my.cnf):
--   log_bin = /var/log/mysql/mysql-bin.log

-- Restore full backup first, then replay binary logs:
-- mysqlbinlog --stop-datetime="2024-06-15 14:30:00" \
--     /var/log/mysql/mysql-bin.000123 | mysql -u root -p mydb`
    },
    {
      step: 5,
      title: "Replication Basics",
      explanation: `Replication automatically copies changes from a primary server to one or more replica servers. Replicas serve read traffic and can be promoted if the primary fails. Replication is NOT a backup — it copies every mistake in real time.`,
      code: `-- MySQL replication setup (my.cnf on primary):
--   server-id = 1
--   log_bin = /var/log/mysql/mysql-bin.log

-- Create replication user on primary
CREATE USER 'replica_user'@'10.0.0.%' IDENTIFIED BY 'ReplicaP@ss!';
GRANT REPLICATION SLAVE ON *.* TO 'replica_user'@'10.0.0.%';
FLUSH PRIVILEGES;

-- Get binary log position on primary
SHOW MASTER STATUS;
-- File=mysql-bin.000123, Position=456789

-- Configure replica
CHANGE MASTER TO
    MASTER_HOST     = '10.0.0.1',
    MASTER_USER     = 'replica_user',
    MASTER_PASSWORD = 'ReplicaP@ss!',
    MASTER_LOG_FILE = 'mysql-bin.000123',
    MASTER_LOG_POS  = 456789;
START SLAVE;
SHOW SLAVE STATUS\G`
    }
  ],
  keyTakeaways: [
    "Full backups are the restore baseline; incrementals reduce backup size and time but increase restore complexity.",
    "mysqldump and pg_dump produce portable SQL scripts; use --single-transaction / -Fc for production-quality backups.",
    "Point-in-time recovery combines a full backup with transaction log replay to recover to any moment, not just backup checkpoints.",
    "Test restores regularly in a staging environment — an untested backup is an unknown backup.",
    "Replication provides read-scale and failover capability but is not a substitute for offline backups."
  ],
  practiceQuestions: [
    mcq("br-1", "Which backup type copies only data changed since the last FULL backup?", ["Full backup", "Incremental backup", "Differential backup", "Logical backup"], 2, "A differential backup captures all changes since the last full backup, making restore simpler (full + one differential) compared to incremental (full + many incrementals)."),
    mcq("br-2", "Why is replication NOT a substitute for backups?", ["Replication is slower than backup", "Replication copies every change including accidental DELETEs in real time", "Replication uses a different storage format", "Replication only works for read queries"], 1, "Replication continuously mirrors the primary server. If you accidentally delete all rows, the replica immediately loses those rows too. Only a backup made before the deletion allows recovery."),
    coding("br-3", "Write the mysqldump command to back up only the 'orders' and 'customers' tables from database 'ecomm', using single-transaction mode, and compress output to ecomm_tables_backup.sql.gz.",
      `# Write the command here`,
      `mysqldump -u root -p \\
  --single-transaction \\
  ecomm orders customers \\
  | gzip > ecomm_tables_backup.sql.gz`)
  ]
};

// ─── 9. Partitioning ──────────────────────────────────────────────────────────
const TOPIC_PARTITIONING = {
  id: "partitioning",
  title: "Partitioning",
  courseId: "sql",
  section: "advanced",
  prev: "backup-recovery",
  next: "db-optimization",
  introduction: `When a table grows to hundreds of millions of rows, even well-indexed queries slow down because the index itself becomes enormous. Partitioning splits a large table into smaller, physically separate sub-tables (partitions) that are still queried as one logical table. The database can skip entire partitions that cannot contain matching rows — a technique called partition pruning — dramatically reducing I/O.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Filing Cabinet Drawers",
    body: `A large filing cabinet stores millions of customer invoices. If all invoices are in one enormous drawer you must search the whole drawer for a 2022 invoice. If the cabinet has a drawer per year (RANGE partition by year), you open only the 2022 drawer. Partition pruning is the cabinet telling you which drawer to open before you start searching.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "RANGE Partitioning",
      explanation: `RANGE partitioning assigns rows to partitions based on whether the partition key falls within a defined range. Ideal for time-series data. Old partitions can be dropped instantly instead of slow DELETE statements.`,
      code: `-- MySQL: partition orders by year
CREATE TABLE orders (
    order_id    INT          NOT NULL,
    customer_id INT          NOT NULL,
    order_date  DATE         NOT NULL,
    total       DECIMAL(10,2),
    PRIMARY KEY (order_id, order_date)
)
PARTITION BY RANGE (YEAR(order_date)) (
    PARTITION p2022    VALUES LESS THAN (2023),
    PARTITION p2023    VALUES LESS THAN (2024),
    PARTITION p2024    VALUES LESS THAN (2025),
    PARTITION p_future VALUES LESS THAN MAXVALUE
);

-- Drop old partition instantly (no row-by-row DELETE)
ALTER TABLE orders DROP PARTITION p2022;

-- Add partition for 2025
ALTER TABLE orders REORGANIZE PARTITION p_future INTO (
    PARTITION p2025    VALUES LESS THAN (2026),
    PARTITION p_future VALUES LESS THAN MAXVALUE
);`
    },
    {
      step: 2,
      title: "HASH Partitioning",
      explanation: `HASH partitioning distributes rows evenly across a fixed number of partitions using a hash function on the partition key. Ensures even data distribution — useful for tables accessed by exact primary key.`,
      code: `-- MySQL: distribute user activity across 8 partitions
CREATE TABLE user_activity (
    activity_id BIGINT NOT NULL,
    user_id     INT    NOT NULL,
    action      VARCHAR(50),
    created_at  DATETIME,
    PRIMARY KEY (activity_id, user_id)
)
PARTITION BY HASH(user_id)
PARTITIONS 8;

-- PostgreSQL hash partitioning (PG 11+)
CREATE TABLE user_activity (
    activity_id BIGSERIAL,
    user_id     INT NOT NULL,
    action      VARCHAR(50)
) PARTITION BY HASH (user_id);

CREATE TABLE user_activity_p0 PARTITION OF user_activity
    FOR VALUES WITH (MODULUS 4, REMAINDER 0);
CREATE TABLE user_activity_p1 PARTITION OF user_activity
    FOR VALUES WITH (MODULUS 4, REMAINDER 1);
-- create p2, p3 similarly`
    },
    {
      step: 3,
      title: "LIST Partitioning",
      explanation: `LIST partitioning assigns rows to partitions based on an explicit set of discrete values of the partition key. Useful for categorical data such as region, country, or status.`,
      code: `-- PostgreSQL: partition sales by region
CREATE TABLE sales (
    sale_id   SERIAL,
    region    VARCHAR(20) NOT NULL,
    amount    DECIMAL(10,2),
    sale_date DATE
) PARTITION BY LIST (region);

CREATE TABLE sales_north PARTITION OF sales FOR VALUES IN ('NORTH', 'NORTHEAST');
CREATE TABLE sales_south PARTITION OF sales FOR VALUES IN ('SOUTH', 'SOUTHEAST');
CREATE TABLE sales_west  PARTITION OF sales FOR VALUES IN ('WEST',  'NORTHWEST');
CREATE TABLE sales_intl  PARTITION OF sales FOR VALUES IN ('EMEA',  'APAC', 'LATAM');

-- MySQL LIST partitioning
CREATE TABLE employees_by_dept (
    emp_id  INT NOT NULL,
    dept_id INT NOT NULL,
    name    VARCHAR(100),
    PRIMARY KEY (emp_id, dept_id)
)
PARTITION BY LIST (dept_id) (
    PARTITION p_eng   VALUES IN (1, 2, 3),
    PARTITION p_sales VALUES IN (4, 5),
    PARTITION p_ops   VALUES IN (6, 7, 8)
);`
    },
    {
      step: 4,
      title: "Partition Pruning",
      explanation: `Partition pruning is the optimizer's ability to skip irrelevant partitions. It activates when the WHERE clause filters on the partition key with a range or equality predicate. Always include the partition key in your WHERE clause for partition-pruned queries.`,
      code: `-- RANGE-partitioned orders (partitioned by YEAR(order_date))

-- Partition-pruned: only p2024 is scanned
SELECT COUNT(*), SUM(total)
FROM orders
WHERE order_date BETWEEN '2024-01-01' AND '2024-12-31';

-- MySQL EXPLAIN shows which partitions are accessed:
EXPLAIN SELECT COUNT(*) FROM orders WHERE order_date >= '2024-01-01';
-- partitions: p2024,p_future

-- No pruning: customer_id is not the partition key
SELECT * FROM orders WHERE customer_id = 42;

-- PostgreSQL: verify pruning
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM sales WHERE region = 'NORTH';
-- Should show: Seq Scan on sales_north (only one child partition)`
    }
  ],
  keyTakeaways: [
    "Partitioning splits one large logical table into smaller physical segments, reducing data scanned per query via partition pruning.",
    "RANGE partitioning is ideal for time-series data; dropping old date partitions is instantaneous compared to DELETE.",
    "HASH partitioning distributes rows evenly; best for high-volume tables accessed by exact key lookups.",
    "LIST partitioning is used for categorical partition keys (region, status, country).",
    "Partition pruning only activates when the WHERE clause filters on the partition key — always include it in performance-critical queries."
  ],
  practiceQuestions: [
    mcq("par-1", "Which partitioning type assigns rows based on an explicit set of discrete key values?", ["RANGE", "HASH", "LIST", "KEY"], 2, "LIST partitioning assigns each row to a partition whose definition contains the exact value of the partition key column."),
    mcq("par-2", "What is partition pruning?", ["Removing old partitions from the table", "The optimizer skipping partitions that cannot contain rows matching the WHERE clause", "Compressing inactive partitions to save disk", "Splitting one large partition into two smaller ones"], 1, "Partition pruning is the optimizer's technique of eliminating entire partitions from a scan when the WHERE predicate on the partition key proves those partitions hold no matching rows."),
    coding("par-3", "Create a RANGE-partitioned MySQL table 'transactions' partitioned by year of transaction_date, with partitions for 2022, 2023, 2024, and a catch-all. Columns: transaction_id INT, account_id INT, amount DECIMAL(12,2), transaction_date DATE.",
      `CREATE TABLE transactions (
    transaction_id   INT           NOT NULL,
    account_id       INT           NOT NULL,
    amount           DECIMAL(12,2),
    transaction_date DATE          NOT NULL,
    PRIMARY KEY (transaction_id, transaction_date)
)
-- add PARTITION BY clause here`,
      `CREATE TABLE transactions (
    transaction_id   INT           NOT NULL,
    account_id       INT           NOT NULL,
    amount           DECIMAL(12,2),
    transaction_date DATE          NOT NULL,
    PRIMARY KEY (transaction_id, transaction_date)
)
PARTITION BY RANGE (YEAR(transaction_date)) (
    PARTITION p2022    VALUES LESS THAN (2023),
    PARTITION p2023    VALUES LESS THAN (2024),
    PARTITION p2024    VALUES LESS THAN (2025),
    PARTITION p_future VALUES LESS THAN MAXVALUE
);`)
  ]
};

// ─── 10. Database Optimization ────────────────────────────────────────────────
const TOPIC_DB_OPTIMIZATION = {
  id: "db-optimization",
  title: "Database Optimization",
  courseId: "sql",
  section: "advanced",
  prev: "partitioning",
  next: "nosql-awareness",
  introduction: `Performance optimization extends beyond individual queries to schema design, caching strategies, and connection management. Denormalization, materialized views, result caching, and connection pooling each address a different bottleneck. Understanding when and how to apply each technique is the mark of a proficient database engineer.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Busy Restaurant Kitchen",
    body: `A normalized schema is a perfectly organized kitchen where every ingredient is stored in its correct place. At peak lunch hour the chef cannot afford to walk to the pantry for every tiny garnish, so frequently needed preparations are kept on the counter (denormalization / materialized views). A waiter's notepad of today's specials (result cache) means they do not ask the chef the same question 200 times. A pool of trained waitstaff (connection pool) means no customer waits for a new waiter to be hired from scratch for each meal.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Denormalization Strategies",
      explanation: `Denormalization intentionally introduces redundancy to reduce the number of joins needed at query time. Common techniques: storing a pre-computed aggregate column, duplicating a frequently joined column. Weigh read gain against write overhead and the risk of stale data.`,
      code: `-- Normalized: total must be calculated with JOIN every time
SELECT o.order_id, SUM(oi.price * oi.quantity) AS total
FROM orders o JOIN order_items oi ON o.order_id = oi.order_id
GROUP BY o.order_id;

-- Denormalized: store total on the orders row (maintained by trigger)
ALTER TABLE orders ADD COLUMN order_total DECIMAL(10,2);

-- MySQL trigger to keep order_total in sync
DELIMITER //
CREATE TRIGGER trg_update_order_total
AFTER INSERT ON order_items
FOR EACH ROW
BEGIN
    UPDATE orders
    SET order_total = (
        SELECT SUM(price * quantity) FROM order_items
        WHERE order_id = NEW.order_id
    )
    WHERE order_id = NEW.order_id;
END //
DELIMITER ;

-- Fast query with no JOIN needed:
SELECT order_id, order_total FROM orders WHERE customer_id = 42;`
    },
    {
      step: 2,
      title: "Materialized Views",
      explanation: `A materialized view stores the result of a query as a physical table. Unlike a regular view (which re-executes on every access), a materialized view is refreshed on a schedule or manually. Ideal for expensive aggregations used in dashboards.`,
      code: `-- PostgreSQL: create a materialized view
CREATE MATERIALIZED VIEW mv_monthly_sales AS
SELECT
    DATE_TRUNC('month', order_date) AS month,
    product_id,
    SUM(quantity)                   AS units_sold,
    SUM(quantity * unit_price)      AS revenue
FROM orders
JOIN order_items USING (order_id)
GROUP BY 1, 2;

CREATE INDEX idx_mv_monthly_sales ON mv_monthly_sales(month, product_id);

-- Refresh without blocking reads
REFRESH MATERIALIZED VIEW CONCURRENTLY mv_monthly_sales;

-- Query just like a table
SELECT month, SUM(revenue) AS total_revenue
FROM mv_monthly_sales
WHERE month >= '2024-01-01'
GROUP BY month
ORDER BY month;`
    },
    {
      step: 3,
      title: "Query Result Caching",
      explanation: `Application-level caching (Redis, Memcached) stores query results outside the database. The application checks the cache first; on a miss it queries the database and populates the cache. Set TTL appropriate to data staleness tolerance.`,
      code: `-- Python + Redis caching pattern
import redis, json

r = redis.Redis(host='localhost', port=6379)

def get_product_catalog(category_id):
    cache_key = f"catalog:{category_id}"
    cached = r.get(cache_key)
    if cached:
        return json.loads(cached)       # cache hit
    cur.execute(
        "SELECT product_id, name, price FROM products WHERE category_id = %s ORDER BY name",
        (category_id,)
    )
    rows = cur.fetchall()
    r.setex(cache_key, 300, json.dumps(rows))  # cache 5 minutes
    return rows

def update_product_price(product_id, new_price, category_id):
    cur.execute("UPDATE products SET price = %s WHERE product_id = %s",
                (new_price, product_id))
    conn.commit()
    r.delete(f"catalog:{category_id}")   # invalidate cache`
    },
    {
      step: 4,
      title: "Connection Pooling",
      explanation: `Opening a new database connection for every request is expensive. A connection pool maintains warm, pre-authenticated connections that are reused across requests. HikariCP (Java), PgBouncer (PostgreSQL), and ProxySQL (MySQL) are the standard solutions.`,
      code: `-- HikariCP in Spring Boot (application.properties)
spring.datasource.url=jdbc:postgresql://localhost:5432/mydb
spring.datasource.username=app_user
spring.datasource.password=secret

spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.maximum-pool-size=20
spring.datasource.hikari.idle-timeout=300000
spring.datasource.hikari.connection-timeout=30000
spring.datasource.hikari.max-lifetime=1800000

-- PgBouncer config (pgbouncer.ini)
[databases]
mydb = host=127.0.0.1 port=5432 dbname=mydb

[pgbouncer]
pool_mode        = transaction
max_client_conn  = 1000
default_pool_size = 25`
    },
    {
      step: 5,
      title: "Schema Optimization Tips",
      explanation: `Choose the smallest data type that holds the data (INT vs BIGINT). Use NOT NULL where possible. Use ENUM for low-cardinality status columns. Use generated/computed columns for derived values used in WHERE to enable indexing.`,
      code: `-- Use appropriate types to minimize row size
CREATE TABLE events (
    event_id   INT UNSIGNED NOT NULL AUTO_INCREMENT,
    event_type ENUM('click','view','purchase','share') NOT NULL,
    user_id    INT UNSIGNED NOT NULL,
    session_id CHAR(36)     NOT NULL,
    payload    JSON,
    created_at DATETIME(3)  NOT NULL DEFAULT NOW(3),
    PRIMARY KEY (event_id),
    INDEX idx_user_time (user_id, created_at)
);

-- Generated column enables index on derived value
ALTER TABLE orders
    ADD COLUMN order_year YEAR GENERATED ALWAYS AS (YEAR(order_date)) STORED,
    ADD INDEX idx_order_year (order_year);

SELECT * FROM orders WHERE order_year = 2024;`
    }
  ],
  keyTakeaways: [
    "Denormalization trades storage for read speed; use it selectively and maintain data integrity with triggers or application logic.",
    "Materialized views store pre-aggregated query results as physical tables and are refreshed on schedule — ideal for reporting workloads.",
    "Application-level caching (Redis/Memcached) offloads read-heavy queries; always implement cache invalidation on write.",
    "Connection pooling (HikariCP, PgBouncer) dramatically reduces connection overhead — configure pool size to match DB capacity.",
    "Schema design choices (data types, NOT NULL, ENUM, generated columns) compound over billions of rows — get them right early."
  ],
  practiceQuestions: [
    mcq("dbo-1", "What is the key difference between a view and a materialized view?", ["A view can have indexes; a materialized view cannot", "A materialized view stores results physically and must be refreshed; a view re-executes its query on every access", "A view is read-only; a materialized view is writable", "Materialized views are only available in MySQL"], 1, "A regular view is a stored SELECT that runs fresh every time. A materialized view pre-computes and stores the result set physically; you explicitly refresh it when you need updated data."),
    mcq("dbo-2", "What is the primary benefit of connection pooling?", ["It encrypts database connections", "It reuses pre-authenticated connections, avoiding the overhead of creating a new connection per request", "It load-balances queries across multiple database servers", "It caches query results in memory"], 1, "Connection pooling maintains a pool of open, authenticated connections handed out to requests and returned when done, eliminating per-request connection setup overhead."),
    coding("dbo-3", "Create a PostgreSQL materialized view mv_top_customers that shows customer_id, total_orders (COUNT), total_revenue (SUM of amount) from an 'orders' table. Add an index on customer_id and write the REFRESH statement.",
      `CREATE MATERIALIZED VIEW mv_top_customers AS
-- your SELECT here
;

-- Add an index

-- Write the refresh statement`,
      `CREATE MATERIALIZED VIEW mv_top_customers AS
SELECT
    customer_id,
    COUNT(*)    AS total_orders,
    SUM(amount) AS total_revenue
FROM orders
GROUP BY customer_id
ORDER BY total_revenue DESC;

CREATE INDEX idx_mv_top_cust ON mv_top_customers(customer_id);

REFRESH MATERIALIZED VIEW CONCURRENTLY mv_top_customers;`)
  ]
};

// ─── 11. NoSQL Awareness ──────────────────────────────────────────────────────
const TOPIC_NOSQL_AWARENESS = {
  id: "nosql-awareness",
  title: "NoSQL Awareness",
  courseId: "sql",
  section: "advanced",
  prev: "db-optimization",
  next: "cloud-databases",
  introduction: `NoSQL (Not Only SQL) databases emerged to address scalability and flexibility requirements that relational databases struggle with at web scale: flexible schemas for rapidly changing data, horizontal sharding across commodity servers, and ultra-low-latency key lookups. Understanding the major NoSQL categories and the CAP theorem helps you choose the right database for each use case rather than forcing every problem into a relational model.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Different Storage Systems for Different Items",
    body: `A household uses different storage for different needs: a filing cabinet (relational DB) for structured documents with strict organization, a photo album (document DB like MongoDB) for variable-format items grouped loosely, a whiteboard (key-value store like Redis) for quick sticky notes you look up by label, and archive boxes in a warehouse (column-family like Cassandra) for massive time-series records. No single storage system is optimal for everything.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "MongoDB — Document Model",
      explanation: `MongoDB stores data as JSON-like documents (BSON). Each document can have different fields — no fixed schema required. Documents are grouped in collections (analogous to tables). Embedded documents eliminate the need for joins in many cases.`,
      code: `// MongoDB: the order and its items live in one document — no JOIN needed
// Equivalent SQL needs: orders table + order_items table + JOIN

db.orders.insertOne({
  customer_id: 42,
  order_date:  ISODate("2024-06-15"),
  status:      "shipped",
  items: [
    { product_id: 101, name: "Laptop", qty: 1, price: 999.99 },
    { product_id: 205, name: "Mouse",  qty: 2, price: 29.99  }
  ],
  total: 1059.97
});

// Query with filter and projection
db.orders.find(
  { customer_id: 42, status: "shipped" },
  { order_date: 1, total: 1, _id: 0 }
).sort({ order_date: -1 });

// Aggregation pipeline (like GROUP BY)
db.orders.aggregate([
  { $match: { status: "shipped" } },
  { $group: { _id: "$customer_id", total_spent: { $sum: "$total" } } },
  { $sort:  { total_spent: -1 } }
]);`
    },
    {
      step: 2,
      title: "Cassandra — Column-Family Model",
      explanation: `Apache Cassandra is a wide-column store optimised for write-heavy workloads and time-series data at massive scale. Data is organised by a partition key (which node stores the row) and a clustering key (sort order within the partition). There are no joins — data is denormalized for specific query patterns.`,
      code: `-- Cassandra CQL (Cassandra Query Language)
-- Design table around query pattern, not normalisation

CREATE TABLE user_events (
    user_id     UUID,
    event_time  TIMESTAMP,
    event_type  TEXT,
    details     MAP<TEXT, TEXT>,
    PRIMARY KEY (user_id, event_time)   -- partition: user_id, cluster: event_time
) WITH CLUSTERING ORDER BY (event_time DESC);

INSERT INTO user_events (user_id, event_time, event_type, details)
VALUES (uuid(), toTimestamp(now()), 'login', {'ip': '1.2.3.4', 'device': 'mobile'});

-- Query always by partition key for efficiency
SELECT * FROM user_events
WHERE user_id = 550e8400-e29b-41d4-a716-446655440000
  AND event_time >= '2024-06-01'
LIMIT 100;`
    },
    {
      step: 3,
      title: "Redis — Key-Value Store",
      explanation: `Redis stores data as key-value pairs entirely in memory (with optional persistence). It supports rich data structures: strings, hashes, lists, sets, sorted sets, and streams. Used for session storage, caching, rate limiting, leaderboards, and pub/sub messaging.`,
      code: `-- Redis commands (CLI)
-- String: session token with TTL
SET session:u42 '{"user_id":42,"role":"admin"}' EX 3600
GET session:u42

-- Hash: user profile (field-level access)
HSET user:42 name "Alice" email "alice@ex.com" plan "pro"
HGET user:42 email
HGETALL user:42

-- Sorted Set: leaderboard (score-ordered)
ZADD leaderboard 9500 "alice" 8700 "bob" 11200 "carol"
ZREVRANGE leaderboard 0 9 WITHSCORES   -- top 10

-- Atomic counter (rate limiting)
INCR api:calls:user42
EXPIRE api:calls:user42 60             -- reset after 60 seconds

-- List as job queue
LPUSH job_queue '{"type":"email","to":"alice@ex.com"}'
BRPOP job_queue 0   -- blocking pop (worker waits for jobs)`
    },
    {
      step: 4,
      title: "CAP Theorem and SQL vs NoSQL Trade-offs",
      explanation: `The CAP theorem states a distributed system can guarantee at most two of: Consistency (every read sees the latest write), Availability (every request gets a response), Partition Tolerance (works even if nodes cannot communicate). NoSQL systems often prioritise Availability + Partition Tolerance (AP). SQL databases typically prioritise Consistency.`,
      code: `-- CAP theorem summary:
-- CP systems (Consistency + Partition Tolerance):
--   HBase, Zookeeper, MongoDB (majority write concern)
--   → Node failure may cause temporary unavailability
--   → All reads see the most recent data

-- AP systems (Availability + Partition Tolerance):
--   Cassandra, CouchDB, DynamoDB (eventual consistency default)
--   → Always available; replicas may briefly return stale data
--   → Eventually all replicas converge to the same state

-- Use SQL when:
--   - Data has clear relationships and fixed schema
--   - ACID transactions required (financial systems)
--   - Complex queries with joins and aggregations

-- Use NoSQL when:
--   - Schema evolves rapidly or varies per record (MongoDB)
--   - Write throughput > 100K ops/sec (Cassandra)
--   - Sub-millisecond key lookups (Redis)
--   - Horizontal scaling across commodity servers`
    },
    {
      step: 5,
      title: "When to Choose Each Database",
      explanation: `Each NoSQL type excels at specific patterns. Choosing the right data store — or combining multiple stores for different access patterns (polyglot persistence) — is a key architectural skill.`,
      code: `-- MongoDB (Document):
--   + Product catalogs with variable attributes
--   + Content management systems
--   + Real-time analytics dashboards

-- Cassandra (Wide-Column):
--   + IoT sensor time-series data (billions of rows)
--   + Activity/event feeds (Discord, Instagram messages)
--   + Any workload with extreme write throughput

-- Redis (Key-Value / In-Memory):
--   + Session store and auth tokens
--   + Query result cache (TTL-based)
--   + Real-time leaderboards and counters
--   + Rate limiting / pub-sub messaging

-- PostgreSQL / MySQL (Relational):
--   + Financial transactions and ledgers
--   + E-commerce orders and inventory
--   + HR and payroll systems
--   + Anything requiring JOINs and ACID guarantees`
    }
  ],
  keyTakeaways: [
    "NoSQL databases trade some SQL features (joins, ACID, fixed schema) for horizontal scalability, flexible schemas, or extreme performance.",
    "MongoDB stores variable-schema JSON documents; embedded documents often replace multi-table joins.",
    "Cassandra is optimised for write-heavy, time-series workloads; data is modelled around query patterns, not normalisation.",
    "Redis is an in-memory data structure store used for caching, sessions, leaderboards, and pub/sub — not a primary database.",
    "The CAP theorem means distributed databases must choose between consistency and availability during network partitions."
  ],
  practiceQuestions: [
    mcq("ns-1", "Which NoSQL database is best suited for ultra-low-latency session storage and caching?", ["MongoDB", "Cassandra", "Redis", "HBase"], 2, "Redis is an in-memory key-value store that provides sub-millisecond access times, making it the standard choice for session storage and caching."),
    mcq("ns-2", "Which two properties does Cassandra prioritise (CAP theorem)?", ["Consistency and Availability", "Consistency and Partition Tolerance", "Availability and Partition Tolerance", "All three simultaneously"], 2, "Cassandra is an AP system — it prioritises Availability and Partition Tolerance with eventual consistency."),
    coding("ns-3", "Write Redis commands to implement a rate limiter: user id=42, max 100 API calls per 60-second window. Show increment, expiry, and how to check if limit is exceeded.",
      `-- Use INCR and EXPIRE
-- Key: ratelimit:user:42`,
      `-- Increment counter for this window
INCR ratelimit:user:42

-- Set expiry only if key is new (NX flag)
EXPIRE ratelimit:user:42 60

-- Application check (Python redis-py):
-- pipe = r.pipeline()
-- pipe.incr(f"ratelimit:user:{user_id}")
-- pipe.expire(f"ratelimit:user:{user_id}", 60)
-- count, _ = pipe.execute()
-- if count > 100:
--     raise Exception("Rate limit exceeded")`)
  ]
};

// ─── 12. Cloud Databases ──────────────────────────────────────────────────────
const TOPIC_CLOUD_DATABASES = {
  id: "cloud-databases",
  title: "Cloud Databases",
  courseId: "sql",
  section: "advanced",
  prev: "nosql-awareness",
  next: "sql-backend",
  introduction: `Cloud-managed database services remove the operational burden of installing, patching, scaling, and backing up database software. The cloud provider handles the infrastructure; you focus on schema design and queries. Understanding the main cloud database offerings — OLTP relational services (RDS, Azure SQL), analytical/warehouse services (BigQuery, Snowflake), and when to choose each — is essential for modern backend development.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Renting vs Owning a Server Room",
    body: `Running your own database on bare metal is like owning a server room — you control everything but must also replace failed disks and install patches at midnight. Amazon RDS is like renting a managed office with IT support — the provider patches the OS and handles disk failures. BigQuery is like renting access to a shared supercomputer — you pay per query and it auto-scales to petabytes with no configuration.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Amazon RDS",
      explanation: `Amazon Relational Database Service (RDS) is a managed service for running MySQL, PostgreSQL, MariaDB, Oracle, and SQL Server. AWS handles OS patching, automated backups (up to 35-day retention), Multi-AZ failover, and Read Replicas. You manage schema, users, and queries.`,
      code: `-- Spring Boot application.properties for RDS PostgreSQL
spring.datasource.url=jdbc:postgresql://mydb.abc123.us-east-1.rds.amazonaws.com:5432/appdb
spring.datasource.username=admin
spring.datasource.password=\${DB_PASSWORD}

-- RDS key features:
-- Multi-AZ: synchronous standby in a different Availability Zone
--           automatic failover in ~60 seconds on primary failure
-- Read Replicas: asynchronous copies for reporting workloads
-- Automated backups: daily snapshot + transaction logs (PITR up to 35 days)
-- Performance Insights: visualise DB load by SQL, wait events, users

-- AWS CLI: create a Read Replica
-- aws rds create-db-instance-read-replica \
--     --db-instance-identifier mydb-replica \
--     --source-db-instance-identifier mydb`
    },
    {
      step: 2,
      title: "Azure SQL Database",
      explanation: `Azure SQL Database is Microsoft's fully managed SQL Server as a service. It offers serverless (auto-pause when idle), elastic pools (share resources across many small databases), and Hyperscale tier for very large databases. Built-in intelligence tunes indexes and query plans automatically.`,
      code: `-- Azure SQL Database connection string (Java JDBC)
String url = "jdbc:sqlserver://myserver.database.windows.net:1433;"
           + "database=mydb;"
           + "user=admin@myserver;"
           + "password=yourPassword;"
           + "encrypt=true;"
           + "trustServerCertificate=false;";

-- Azure SQL serverless: auto-pauses after 1 hour of inactivity
-- Billing: vCore-seconds when active only (great for dev/test)

-- Query Store (built-in): track slow query trends over time
SELECT TOP 20
    q.query_id,
    t.query_sql_text,
    rs.avg_duration,
    rs.count_executions
FROM sys.query_store_query_text t
JOIN sys.query_store_query q        ON t.query_text_id = q.query_text_id
JOIN sys.query_store_plan p         ON q.query_id = p.query_id
JOIN sys.query_store_runtime_stats rs ON p.plan_id = rs.plan_id
ORDER BY rs.avg_duration DESC;`
    },
    {
      step: 3,
      title: "Google BigQuery",
      explanation: `BigQuery is Google's serverless, petabyte-scale analytical data warehouse. It uses columnar storage and massively parallel processing. There is no infrastructure to manage — you run SQL queries against petabytes of data and pay per TB scanned.`,
      code: `-- BigQuery SQL (standard SQL dialect)
-- Querying a public dataset
SELECT
    event_name,
    COUNT(*)                               AS event_count,
    COUNT(DISTINCT user_pseudo_id)         AS unique_users,
    ROUND(AVG(event_value_in_usd), 2)      AS avg_value_usd
FROM \`bigquery-public-data.ga4_obfuscated_sample_ecommerce.events_*\`
WHERE _TABLE_SUFFIX BETWEEN '20201101' AND '20201201'
  AND event_name IN ('purchase', 'add_to_cart', 'view_item')
GROUP BY event_name
ORDER BY event_count DESC;

-- Partitioned and clustered table (reduce cost and improve performance)
CREATE TABLE analytics.user_events
PARTITION BY DATE(event_timestamp)
CLUSTER BY user_id, event_type
AS
SELECT user_id, event_type,
       TIMESTAMP(event_date) AS event_timestamp, revenue
FROM raw.events;`
    },
    {
      step: 4,
      title: "Snowflake",
      explanation: `Snowflake is a cloud data warehouse that separates storage from compute. Multiple independent compute clusters can query the same data simultaneously. Time Travel lets you query historical versions of data up to 90 days back.`,
      code: `-- Snowflake SQL
-- Resize virtual warehouse without downtime
ALTER WAREHOUSE my_wh SET WAREHOUSE_SIZE = 'LARGE';

-- Zero-copy cloning: instantly clone a table for testing
CREATE TABLE orders_test CLONE orders;

-- Time Travel: query historical state
SELECT * FROM orders AT (TIMESTAMP => '2024-06-01 10:00:00'::TIMESTAMP);

-- Undrop a accidentally dropped table (within retention period)
DROP TABLE orders;
UNDROP TABLE orders;

-- Snowflake streams: track incremental changes for ETL
CREATE STREAM orders_changes ON TABLE orders;
SELECT * FROM orders_changes WHERE METADATA$ACTION = 'INSERT';

-- Semi-structured JSON data with VARIANT type
SELECT
    order_data:customer.name::STRING AS customer_name,
    order_data:items[0].price::FLOAT  AS first_item_price
FROM orders_json;`
    },
    {
      step: 5,
      title: "Cloud Database Advantages Summary",
      explanation: `Cloud databases provide operational advantages that are difficult and expensive to replicate on-premises: automatic scaling, managed backups, high availability, global replication, and pay-as-you-go pricing.`,
      code: `-- Cloud DB advantage summary:

-- 1. SCALING
--   RDS: vertical scale (larger instance) with minutes downtime
--   Aurora Serverless v2: instant scale up/down to 0 ACUs
--   BigQuery: auto-scales to petabytes, no configuration

-- 2. HIGH AVAILABILITY
--   RDS Multi-AZ: synchronous standby, ~60s automatic failover
--   Aurora: 6-way replication across 3 AZs, sub-30s failover
--   BigQuery: 99.99% SLA with no HA config required

-- 3. AUTOMATED BACKUPS
--   RDS: daily snapshots + continuous transaction logs (35-day PITR)
--   Snowflake Time Travel: query any historical state up to 90 days
--   BigQuery: automatic table snapshots and versioning

-- 4. GLOBAL REACH
--   Cloud Spanner: globally distributed ACID transactions
--   Azure SQL Geo-Replication: readable replica in any Azure region
--   DynamoDB Global Tables: multi-region active-active replication

-- 5. SECURITY
--   Encryption at rest and in transit by default
--   IAM-based access control integrated with cloud identity
--   VPC isolation, private endpoints`
    }
  ],
  keyTakeaways: [
    "Amazon RDS manages MySQL/PostgreSQL/SQL Server operations including patching, backups, and Multi-AZ failover.",
    "Azure SQL Database offers serverless (auto-pause) and elastic pools for cost-efficient management of many small databases.",
    "BigQuery is a serverless analytical warehouse — run SQL against petabytes, pay per TB scanned, no infrastructure management.",
    "Snowflake separates storage from compute, enabling multiple independent workloads to query the same data; Time Travel enables historical queries.",
    "Cloud databases trade control for operational simplicity — managed patching, automated backups, built-in HA, and elastic scaling."
  ],
  practiceQuestions: [
    mcq("cdb-1", "Which cloud database is best suited for ad-hoc analytical queries against petabytes of data with no infrastructure management?", ["Amazon RDS", "Azure SQL Database", "Google BigQuery", "Amazon DynamoDB"], 2, "BigQuery is a serverless MPP analytical warehouse. You run SQL and pay per TB scanned; no servers, clusters, or indexes need to be managed."),
    mcq("cdb-2", "What is the key architectural differentiator of Snowflake?", ["It only supports NoSQL data", "It separates storage from compute, allowing multiple independent compute clusters to query the same data", "It requires on-premises hardware", "It does not support SQL"], 1, "Snowflake's core innovation is decoupling storage (object storage) from compute (virtual warehouses), enabling multiple independent workloads to query the same dataset simultaneously."),
    coding("cdb-3", "Write a BigQuery SQL query that finds the top 5 products by total revenue for 2024. Tables: orders(order_id, order_date DATE, customer_id), order_items(order_id, product_id, quantity INT, unit_price FLOAT64). Use a partition filter on order_date.",
      `SELECT
    oi.product_id,
    -- aggregations
FROM \`myproject.myds.orders\` o
JOIN \`myproject.myds.order_items\` oi USING (order_id)
WHERE -- partition filter
GROUP BY oi.product_id
ORDER BY -- descending
LIMIT 5;`,
      `SELECT
    oi.product_id,
    SUM(oi.quantity * oi.unit_price) AS total_revenue,
    SUM(oi.quantity)                 AS units_sold
FROM \`myproject.myds.orders\` o
JOIN \`myproject.myds.order_items\` oi USING (order_id)
WHERE o.order_date BETWEEN '2024-01-01' AND '2024-12-31'
GROUP BY oi.product_id
ORDER BY total_revenue DESC
LIMIT 5;`)
  ]
};

// ─── 13. SQL with Backend ─────────────────────────────────────────────────────
const TOPIC_SQL_BACKEND = {
  id: "sql-backend",
  title: "SQL with Backend",
  courseId: "sql",
  section: "advanced",
  prev: "cloud-databases",
  next: "realtime-projects",
  introduction: `SQL is most powerful when integrated with application code. Java developers access databases through JDBC (raw SQL), connection pools (HikariCP), ORM frameworks (Hibernate), the JPA specification, and Spring Data JPA (highest abstraction). Understanding the full stack from raw JDBC to Spring Data lets you choose the right level of abstraction for each situation and debug issues at any layer.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Different Levels of Driving",
    body: `JDBC is like driving a manual transmission car — complete control, maximum responsibility. HikariCP adds cruise control and a fuel gauge (connection management). Hibernate/ORM is like a semi-autonomous car — you set the destination (object operations) and it handles the driving (SQL generation). Spring Data JPA is like a self-driving car with programmable presets — you declare findByCustomerIdAndStatus() and the car figures out the route (SQL query) itself.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "JDBC Basics",
      explanation: `JDBC (Java Database Connectivity) is the low-level Java API for executing SQL. The core interfaces are Connection, PreparedStatement, and ResultSet. Always use PreparedStatement to prevent SQL injection and enable statement caching.`,
      code: `import java.sql.*;

public class JdbcExample {
    public static void main(String[] args) throws Exception {
        String url  = "jdbc:mysql://localhost:3306/mydb";
        try (Connection conn = DriverManager.getConnection(url, "app", "secret")) {

            // PreparedStatement — safe, parameterised
            String sql = "SELECT order_id, total FROM orders "
                       + "WHERE customer_id = ? AND status = ?";
            try (PreparedStatement ps = conn.prepareStatement(sql)) {
                ps.setInt(1, 42);
                ps.setString(2, "shipped");
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        System.out.printf("Order %d: $%.2f%n",
                            rs.getInt("order_id"), rs.getDouble("total"));
                    }
                }
            }

            // INSERT with generated key retrieval
            String insert = "INSERT INTO orders(customer_id, total, status) VALUES(?,?,?)";
            try (PreparedStatement ins = conn.prepareStatement(
                    insert, Statement.RETURN_GENERATED_KEYS)) {
                ins.setInt(1, 42);
                ins.setDouble(2, 199.99);
                ins.setString(3, "pending");
                ins.executeUpdate();
                try (ResultSet keys = ins.getGeneratedKeys()) {
                    if (keys.next()) System.out.println("New ID: " + keys.getInt(1));
                }
            }
        }
    }
}`
    },
    {
      step: 2,
      title: "Connection Pooling with HikariCP",
      explanation: `HikariCP is the fastest JDBC connection pool. Instead of creating a new Connection per request, you obtain one from the pool and return it when done. The pool manages lifecycle, validation, and eviction of stale connections.`,
      code: `import com.zaxxer.hikari.*;
import java.sql.*;

public class HikariExample {
    private static final HikariDataSource DS;

    static {
        HikariConfig cfg = new HikariConfig();
        cfg.setJdbcUrl("jdbc:postgresql://localhost:5432/mydb");
        cfg.setUsername("app_user");
        cfg.setPassword("secret");
        cfg.setMaximumPoolSize(20);
        cfg.setMinimumIdle(5);
        cfg.setIdleTimeout(300_000);
        cfg.setConnectionTimeout(30_000);
        cfg.addDataSourceProperty("cachePrepStmts", "true");
        cfg.addDataSourceProperty("prepStmtCacheSize", "250");
        DS = new HikariDataSource(cfg);
    }

    public static void findOrder(int orderId) throws SQLException {
        // try-with-resources returns connection to pool automatically
        try (Connection conn = DS.getConnection();
             PreparedStatement ps = conn.prepareStatement(
                 "SELECT * FROM orders WHERE order_id = ?")) {
            ps.setInt(1, orderId);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next())
                    System.out.println("Total: " + rs.getDouble("total"));
            }
        }
    }
}`
    },
    {
      step: 3,
      title: "Hibernate / JPA Entity Mapping",
      explanation: `Hibernate maps Java objects (entities) to database tables. Annotate a class with @Entity, mark the primary key with @Id, and Hibernate generates INSERT/SELECT/UPDATE/DELETE SQL automatically.`,
      code: `import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long orderId;

    @Column(name = "customer_id", nullable = false)
    private Integer customerId;

    @Column(name = "total")
    private Double total;

    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<OrderItem> items;
    // getters/setters omitted
}

// Using EntityManager (JPA standard)
EntityManager em = emf.createEntityManager();
em.getTransaction().begin();

Order o = new Order();
o.setCustomerId(42);  o.setTotal(199.99);  o.setStatus(OrderStatus.PENDING);
em.persist(o);                              // generates INSERT INTO orders ...

em.getTransaction().commit();

Order found = em.find(Order.class, 1L);    // SELECT ... WHERE order_id = 1

// JPQL query
List<Order> shipped = em.createQuery(
    "SELECT o FROM Order o WHERE o.customerId = :cid AND o.status = :st", Order.class)
    .setParameter("cid", 42).setParameter("st", OrderStatus.SHIPPED).getResultList();`
    },
    {
      step: 4,
      title: "Spring Data JPA",
      explanation: `Spring Data JPA eliminates DAO boilerplate. Extend JpaRepository and Spring generates implementations for CRUD. Method names are parsed by convention (findByCustomerId, findByStatusOrderByTotalDesc) to produce SQL automatically.`,
      code: `import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    // Derived queries — Spring parses method name and generates SQL
    List<Order> findByCustomerId(Integer customerId);
    List<Order> findByStatusOrderByTotalDesc(OrderStatus status);
    List<Order> findByCustomerIdAndStatus(Integer customerId, OrderStatus status);

    // Custom JPQL
    @Query("SELECT o FROM Order o WHERE o.total > :min AND o.status = :status")
    List<Order> findHighValueOrders(@Param("min") Double min,
                                    @Param("status") OrderStatus status);

    // Native SQL
    @Query(value = "SELECT * FROM orders WHERE DATE(created_at) = CURRENT_DATE",
           nativeQuery = true)
    List<Order> findTodaysOrders();

    // Update query
    @Modifying @Transactional
    @Query("UPDATE Order o SET o.status = :status WHERE o.orderId = :id")
    int updateStatus(@Param("id") Long id, @Param("status") OrderStatus status);
}

// Service layer
@Service
public class OrderService {
    @Autowired private OrderRepository repo;

    public List<Order> getCustomerOrders(Integer cid) {
        return repo.findByCustomerId(cid);
    }
    public Order save(Order o) { return repo.save(o); }
    public Order get(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Not found: " + id));
    }
}`
    },
    {
      step: 5,
      title: "@Transactional in Spring",
      explanation: `Spring's @Transactional wraps a method in a database transaction. The transaction commits on normal return and rolls back on unchecked exceptions. Use readOnly = true for SELECT-only methods to enable optimisations.`,
      code: `@Service
public class OrderService {
    @Autowired private OrderRepository orderRepo;
    @Autowired private InventoryRepository inventoryRepo;

    // Entire method is one transaction; rolls back on any RuntimeException
    @Transactional
    public Order placeOrder(Integer customerId, List<OrderItemDto> items) {
        for (OrderItemDto item : items) {
            int updated = inventoryRepo.decrementStock(
                item.getProductId(), item.getQty());
            if (updated == 0) {
                // RuntimeException triggers ROLLBACK of all preceding updates
                throw new InsufficientStockException(
                    "Out of stock: " + item.getProductId());
            }
        }
        Order order = new Order();
        order.setCustomerId(customerId);
        order.setStatus(OrderStatus.PENDING);
        order.setTotal(items.stream()
            .mapToDouble(i -> i.getPrice() * i.getQty()).sum());
        return orderRepo.save(order);
    }

    // readOnly hint: disables dirty checking, improves read performance
    @Transactional(readOnly = true)
    public List<Order> getHistory(Integer customerId) {
        return orderRepo.findByCustomerId(customerId);
    }
}`
    }
  ],
  keyTakeaways: [
    "JDBC is the low-level Java API; always use PreparedStatement with parameter binding to prevent SQL injection.",
    "HikariCP manages a pool of reusable connections — borrowing is far cheaper than opening a new connection per request.",
    "Hibernate/JPA maps Java objects to tables with annotations and auto-generates SQL via the EntityManager.",
    "Spring Data JPA eliminates DAO boilerplate — derived query methods and @Query cover 90% of access patterns.",
    "@Transactional wraps a method in a transaction; unchecked exceptions trigger automatic rollback."
  ],
  practiceQuestions: [
    mcq("sb-1", "Why should you always use PreparedStatement instead of Statement in JDBC?", ["PreparedStatement is faster to type", "PreparedStatement prevents SQL injection and enables server-side statement caching", "Statement does not support SELECT queries", "PreparedStatement automatically commits transactions"], 1, "PreparedStatement sends the SQL template and data values separately to the database, preventing injection. The server also caches the execution plan after the first call, improving performance for repeated executions."),
    mcq("sb-2", "What does Spring Data JPA's findByCustomerIdAndStatus() method do?", ["Throws a compile error", "Spring parses the method name and generates the equivalent JPQL query automatically", "Executes a raw SQL query defined in a file", "Returns all orders regardless of the parameters"], 1, "Spring Data JPA parses method names by convention and generates the corresponding JPQL or SQL at startup."),
    coding("sb-3", "Write a Spring Data JPA repository for an Employee entity (fields: id Long, departmentId Integer, salary Double, status String). Include: find by department, find by salary above threshold, and a native SQL query for the top earner per department.",
      `public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    // Find all in a department

    // Find by salary above threshold, sorted descending

    // Native SQL: top earner per department
}`,
      `public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    List<Employee> findByDepartmentId(Integer departmentId);

    List<Employee> findBySalaryGreaterThanOrderBySalaryDesc(Double minSalary);

    @Query(value = """
        SELECT e.* FROM employees e
        WHERE e.salary = (
            SELECT MAX(e2.salary) FROM employees e2
            WHERE e2.department_id = e.department_id
        )
        ORDER BY e.department_id
        """, nativeQuery = true)
    List<Employee> findTopEarnerPerDepartment();
}`)
  ]
};

// ─── 14. Real-Time Projects ───────────────────────────────────────────────────
const TOPIC_REALTIME_PROJECTS = {
  id: "realtime-projects",
  title: "Real-Time Projects",
  courseId: "sql",
  section: "advanced",
  prev: "sql-backend",
  next: "interview-prep-sql",
  introduction: `The best way to cement SQL skills is to build complete, realistic schemas. In this topic we design four production-style database schemas — Student Management, E-Commerce, Employee Payroll, and Sales Analytics — complete with CREATE TABLE statements, sample data, and the business queries each schema supports.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Learning to Cook by Making Full Meals",
    body: `You can memorise individual cooking techniques — how to chop, how to saute, how to season. But real mastery comes from cooking a complete meal: planning courses, managing timing, combining techniques. These four project schemas are complete meals — each one forces you to apply joins, aggregations, indexes, and constraints together in a realistic context.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Student Management System",
      explanation: `A university database manages students, courses, enrollments, and grades. Key relationships: students enroll in courses (many-to-many through enrollments), courses belong to departments.`,
      code: `-- Student Management System schema
CREATE TABLE departments (
    dept_id   INT PRIMARY KEY AUTO_INCREMENT,
    dept_name VARCHAR(100) NOT NULL UNIQUE,
    hod_name  VARCHAR(100)
);

CREATE TABLE students (
    student_id  INT PRIMARY KEY AUTO_INCREMENT,
    first_name  VARCHAR(50)  NOT NULL,
    last_name   VARCHAR(50)  NOT NULL,
    email       VARCHAR(100) NOT NULL UNIQUE,
    dept_id     INT,
    dob         DATE,
    enrolled_on DATE DEFAULT (CURRENT_DATE),
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);

CREATE TABLE courses (
    course_id   INT PRIMARY KEY AUTO_INCREMENT,
    course_name VARCHAR(100) NOT NULL,
    credits     TINYINT      NOT NULL CHECK (credits BETWEEN 1 AND 6),
    dept_id     INT,
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);

CREATE TABLE enrollments (
    enrollment_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id    INT  NOT NULL,
    course_id     INT  NOT NULL,
    semester      VARCHAR(10) NOT NULL,
    grade         CHAR(2),
    UNIQUE (student_id, course_id, semester),
    FOREIGN KEY (student_id) REFERENCES students(student_id),
    FOREIGN KEY (course_id)  REFERENCES courses(course_id)
);

-- Sample data
INSERT INTO departments VALUES (1,'Computer Science','Dr. Smith');
INSERT INTO students(first_name,last_name,email,dept_id,dob)
    VALUES ('Alice','Johnson','alice@uni.edu',1,'2002-03-15'),
           ('Bob','Williams','bob@uni.edu',1,'2001-07-22');
INSERT INTO courses(course_name,credits,dept_id)
    VALUES ('Database Systems',4,1),('Algorithms',4,1);
INSERT INTO enrollments(student_id,course_id,semester,grade)
    VALUES (1,1,'2024-S1','A+'),(1,2,'2024-S1','A'),(2,1,'2024-S1','B+');

-- GPA per student
SELECT s.student_id, CONCAT(s.first_name,' ',s.last_name) AS student,
    ROUND(AVG(CASE grade
        WHEN 'A+' THEN 4.3 WHEN 'A' THEN 4.0
        WHEN 'B+' THEN 3.3 WHEN 'B' THEN 3.0
        WHEN 'C'  THEN 2.0 WHEN 'F' THEN 0.0 END), 2) AS gpa
FROM students s JOIN enrollments e ON s.student_id = e.student_id
GROUP BY s.student_id, student ORDER BY gpa DESC;`
    },
    {
      step: 2,
      title: "E-Commerce Database",
      explanation: `An e-commerce platform manages users, products, categories, orders, and order items. Key design decisions: products belong to categories (tree via parent_id), cart and order are separate entities.`,
      code: `-- E-Commerce schema
CREATE TABLE categories (
    category_id   INT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(100) NOT NULL,
    parent_id     INT,
    FOREIGN KEY (parent_id) REFERENCES categories(category_id)
);

CREATE TABLE products (
    product_id   INT PRIMARY KEY AUTO_INCREMENT,
    name         VARCHAR(200) NOT NULL,
    category_id  INT,
    price        DECIMAL(10,2) NOT NULL CHECK (price >= 0),
    stock_qty    INT           NOT NULL DEFAULT 0,
    sku          VARCHAR(50)   UNIQUE,
    created_at   DATETIME DEFAULT NOW(),
    FOREIGN KEY (category_id) REFERENCES categories(category_id),
    INDEX idx_category (category_id),
    INDEX idx_price    (price)
);

CREATE TABLE users (
    user_id    INT PRIMARY KEY AUTO_INCREMENT,
    email      VARCHAR(100) NOT NULL UNIQUE,
    full_name  VARCHAR(100),
    created_at DATETIME DEFAULT NOW()
);

CREATE TABLE orders (
    order_id   INT PRIMARY KEY AUTO_INCREMENT,
    user_id    INT           NOT NULL,
    order_date DATETIME      DEFAULT NOW(),
    status     ENUM('pending','processing','shipped','delivered','cancelled') DEFAULT 'pending',
    total      DECIMAL(10,2),
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    INDEX idx_user_date (user_id, order_date)
);

CREATE TABLE order_items (
    item_id    INT PRIMARY KEY AUTO_INCREMENT,
    order_id   INT           NOT NULL,
    product_id INT           NOT NULL,
    quantity   INT           NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id)   REFERENCES orders(order_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);

-- Top 5 best-selling products by revenue this month
SELECT p.name, SUM(oi.quantity) AS units_sold,
       SUM(oi.quantity * oi.unit_price) AS revenue
FROM order_items oi
JOIN products p ON oi.product_id = p.product_id
JOIN orders o   ON oi.order_id = o.order_id
WHERE o.order_date >= DATE_FORMAT(NOW(),'%Y-%m-01')
  AND o.status != 'cancelled'
GROUP BY p.product_id, p.name
ORDER BY revenue DESC LIMIT 5;

-- Customers inactive for 90+ days (re-engagement targets)
SELECT u.user_id, u.email, MAX(o.order_date) AS last_order
FROM users u LEFT JOIN orders o ON u.user_id = o.user_id
GROUP BY u.user_id, u.email
HAVING last_order < NOW() - INTERVAL 90 DAY OR last_order IS NULL;`
    },
    {
      step: 3,
      title: "Employee Payroll System",
      explanation: `A payroll database manages employees, departments, salary structures, and monthly payroll runs. Key elements: salary structure with effective dates (to track history), monthly payroll computation.`,
      code: `-- Employee Payroll schema
CREATE TABLE departments (
    dept_id   INT PRIMARY KEY AUTO_INCREMENT,
    dept_name VARCHAR(100) NOT NULL
);

CREATE TABLE employees (
    emp_id     INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50)  NOT NULL,
    last_name  VARCHAR(50)  NOT NULL,
    email      VARCHAR(100) UNIQUE,
    dept_id    INT,
    manager_id INT,
    hire_date  DATE         NOT NULL,
    job_title  VARCHAR(100),
    status     ENUM('active','inactive','terminated') DEFAULT 'active',
    FOREIGN KEY (dept_id)    REFERENCES departments(dept_id),
    FOREIGN KEY (manager_id) REFERENCES employees(emp_id)
);

CREATE TABLE salary_structure (
    salary_id      INT PRIMARY KEY AUTO_INCREMENT,
    emp_id         INT           NOT NULL,
    basic          DECIMAL(10,2) NOT NULL,
    hra            DECIMAL(10,2) DEFAULT 0,
    allowances     DECIMAL(10,2) DEFAULT 0,
    deductions     DECIMAL(10,2) DEFAULT 0,
    effective_from DATE          NOT NULL,
    FOREIGN KEY (emp_id) REFERENCES employees(emp_id)
);

CREATE TABLE payroll_runs (
    run_id      INT PRIMARY KEY AUTO_INCREMENT,
    emp_id      INT           NOT NULL,
    pay_month   CHAR(7)       NOT NULL,
    days_worked TINYINT,
    gross_pay   DECIMAL(10,2),
    net_pay     DECIMAL(10,2),
    paid_on     DATE,
    UNIQUE (emp_id, pay_month),
    FOREIGN KEY (emp_id) REFERENCES employees(emp_id)
);

-- Monthly payroll calculation (INSERT for all active employees)
INSERT INTO payroll_runs (emp_id, pay_month, days_worked, gross_pay, net_pay, paid_on)
SELECT ss.emp_id, '2024-06', 22,
       ss.basic + ss.hra + ss.allowances,
       ss.basic + ss.hra + ss.allowances - ss.deductions,
       '2024-06-30'
FROM salary_structure ss
JOIN employees e ON ss.emp_id = e.emp_id AND e.status = 'active'
WHERE ss.effective_from = (
    SELECT MAX(effective_from) FROM salary_structure s2
    WHERE s2.emp_id = ss.emp_id AND s2.effective_from <= '2024-06-01'
);

-- Department payroll summary
SELECT d.dept_name, COUNT(pr.emp_id) AS headcount,
       SUM(pr.gross_pay) AS total_gross, SUM(pr.net_pay) AS total_net
FROM payroll_runs pr
JOIN employees e ON pr.emp_id = e.emp_id
JOIN departments d ON e.dept_id = d.dept_id
WHERE pr.pay_month = '2024-06'
GROUP BY d.dept_id, d.dept_name ORDER BY total_gross DESC;`
    },
    {
      step: 4,
      title: "Sales Analytics Database (Star Schema)",
      explanation: `A sales analytics schema uses dimensional modelling (star schema) for BI. Fact tables record transactional events; dimension tables describe the who/what/when. This design enables fast aggregation queries for dashboards.`,
      code: `-- Dimension: Date
CREATE TABLE dim_date (
    date_id    INT PRIMARY KEY,
    full_date  DATE NOT NULL,
    day_name   VARCHAR(10),
    month_num  TINYINT,
    month_name VARCHAR(10),
    quarter    TINYINT,
    year       SMALLINT,
    is_weekend BOOLEAN
);

-- Dimension: Product
CREATE TABLE dim_product (
    product_key  INT PRIMARY KEY AUTO_INCREMENT,
    product_id   INT     NOT NULL,
    product_name VARCHAR(200),
    category     VARCHAR(100),
    brand        VARCHAR(100),
    unit_cost    DECIMAL(10,2)
);

-- Dimension: Customer
CREATE TABLE dim_customer (
    customer_key INT PRIMARY KEY AUTO_INCREMENT,
    customer_id  INT     NOT NULL,
    full_name    VARCHAR(100),
    city         VARCHAR(100),
    country      VARCHAR(60),
    segment      ENUM('B2B','B2C','VIP')
);

-- Fact: Sales
CREATE TABLE fact_sales (
    sale_id      BIGINT PRIMARY KEY AUTO_INCREMENT,
    date_id      INT           NOT NULL,
    product_key  INT           NOT NULL,
    customer_key INT           NOT NULL,
    quantity     INT           NOT NULL,
    unit_price   DECIMAL(10,2),
    discount_pct DECIMAL(5,2)  DEFAULT 0,
    revenue      DECIMAL(12,2) GENERATED ALWAYS AS
                 (quantity * unit_price * (1 - discount_pct/100)) STORED,
    FOREIGN KEY (date_id)      REFERENCES dim_date(date_id),
    FOREIGN KEY (product_key)  REFERENCES dim_product(product_key),
    FOREIGN KEY (customer_key) REFERENCES dim_customer(customer_key),
    INDEX idx_date    (date_id),
    INDEX idx_product (product_key)
);

-- Monthly revenue by category
SELECT d.year, d.month_name, p.category,
       SUM(f.revenue) AS total_revenue, SUM(f.quantity) AS total_units
FROM fact_sales f
JOIN dim_date    d ON f.date_id     = d.date_id
JOIN dim_product p ON f.product_key = p.product_key
WHERE d.year = 2024
GROUP BY d.year, d.month_num, d.month_name, p.category
ORDER BY d.month_num, total_revenue DESC;

-- QoQ revenue growth using window function
WITH quarterly AS (
    SELECT d.year, d.quarter, SUM(f.revenue) AS revenue
    FROM fact_sales f JOIN dim_date d ON f.date_id = d.date_id
    GROUP BY d.year, d.quarter
)
SELECT year, quarter, revenue,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY year, quarter))
             / NULLIF(LAG(revenue) OVER (ORDER BY year, quarter), 0), 1) AS qoq_pct
FROM quarterly ORDER BY year, quarter;`
    },
    {
      step: 5,
      title: "Cross-Schema Analytics Query",
      explanation: `Real production projects often require combining data from multiple schemas. This example shows a combined query across the e-commerce schema that answers a complex business question: which product category drives the most repeat customers?`,
      code: `-- Which category has the highest repeat purchase rate?
-- (customers who ordered from that category more than once)
WITH customer_category_orders AS (
    SELECT
        u.user_id,
        c.category_id,
        c.category_name,
        COUNT(DISTINCT o.order_id) AS order_count
    FROM users u
    JOIN orders o        ON u.user_id    = o.user_id
    JOIN order_items oi  ON o.order_id   = oi.order_id
    JOIN products p      ON oi.product_id = p.product_id
    JOIN categories c    ON p.category_id = c.category_id
    WHERE o.status != 'cancelled'
    GROUP BY u.user_id, c.category_id, c.category_name
),
category_stats AS (
    SELECT
        category_id,
        category_name,
        COUNT(*) AS total_buyers,
        SUM(CASE WHEN order_count > 1 THEN 1 ELSE 0 END) AS repeat_buyers
    FROM customer_category_orders
    GROUP BY category_id, category_name
)
SELECT
    category_name,
    total_buyers,
    repeat_buyers,
    ROUND(100.0 * repeat_buyers / total_buyers, 1) AS repeat_rate_pct
FROM category_stats
WHERE total_buyers >= 10            -- minimum sample size
ORDER BY repeat_rate_pct DESC
LIMIT 10;`
    }
  ],
  keyTakeaways: [
    "Real schemas combine normalisation, foreign keys, indexes, constraints, and business-driven query patterns simultaneously.",
    "Many-to-many relationships (student-course, product-order) always resolve to a junction table with its own primary key and relationship attributes.",
    "Payroll and financial schemas benefit from effective-date patterns on salary/price tables to track historical changes.",
    "Star schema (fact + dimensions) is the standard OLAP design — numeric measures in fact tables, descriptive attributes in dimension tables.",
    "Generated/computed columns (revenue = qty * price * discount) enforce calculation consistency and enable indexing on derived values."
  ],
  practiceQuestions: [
    mcq("rtp-1", "In a star schema, what does a fact table contain?", ["Descriptive attributes like customer name and product category", "Numeric measures (revenue, quantity) and foreign keys to dimension tables", "Only the primary key and date", "Hierarchical data like category trees"], 1, "A fact table stores measurable numeric business events (sales amount, quantity, clicks) along with foreign keys linking to dimension tables."),
    mcq("rtp-2", "Why is a junction table needed for student-course enrollment?", ["To store grades and semester information alongside the relationship", "Students can only take one course", "Foreign keys cannot be stored in either students or courses alone", "Both A and C — a junction table models the many-to-many relationship and carries relationship attributes like grade"], 3, "A junction table resolves the many-to-many relationship and carries relationship-specific attributes like grade, semester, and enrollment date that belong to neither table alone."),
    coding("rtp-3", "Using the E-Commerce schema, write a query that shows each category's total revenue and average order value for Q1 2024 (January-March). Show: category_name, total_revenue, avg_order_value, total_orders.",
      `SELECT
    c.category_name,
    -- add aggregations
FROM categories c
JOIN products p      ON c.category_id = p.category_id
JOIN order_items oi  ON p.product_id  = oi.product_id
JOIN orders o        ON oi.order_id   = o.order_id
WHERE -- date filter
  AND o.status != 'cancelled'
GROUP BY c.category_id, c.category_name
ORDER BY total_revenue DESC;`,
      `SELECT
    c.category_name,
    ROUND(SUM(oi.quantity * oi.unit_price), 2) AS total_revenue,
    ROUND(AVG(o.total), 2)                      AS avg_order_value,
    COUNT(DISTINCT o.order_id)                  AS total_orders
FROM categories c
JOIN products p      ON c.category_id = p.category_id
JOIN order_items oi  ON p.product_id  = oi.product_id
JOIN orders o        ON oi.order_id   = o.order_id
WHERE o.order_date BETWEEN '2024-01-01' AND '2024-03-31'
  AND o.status != 'cancelled'
GROUP BY c.category_id, c.category_name
ORDER BY total_revenue DESC;`)
  ]
};

// ─── 15. Interview Preparation ────────────────────────────────────────────────
const TOPIC_INTERVIEW_PREP_SQL = {
  id: "interview-prep-sql",
  title: "Interview Preparation",
  courseId: "sql",
  section: "advanced",
  prev: "realtime-projects",
  next: null,
  introduction: `SQL interviews test both breadth (do you know the syntax?) and depth (can you reason about execution plans, performance, and concurrency?). This topic covers the most common scenario questions asked at top companies: classic ranking problems, duplicate detection, hierarchy queries, and optimisation reasoning. Work through each problem before reading the solution — that active recall is the most effective interview preparation.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Mock Exams Before the Real Test",
    body: `A student preparing for board exams doesn't just re-read notes — they solve past papers under timed conditions. The discomfort of not immediately knowing the answer, then working through it, builds the neural pathways needed on exam day. SQL interview prep works the same way: struggle with each problem, identify the pattern it tests (ranking? hierarchy? aggregation?), and memorise the elegant solution.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Nth Highest Salary",
      explanation: `One of the most classic SQL interview questions. Multiple approaches exist: subquery with OFFSET, DENSE_RANK window function, or correlated subquery. The window function approach is the most general and handles ties correctly.`,
      code: `-- Approach 1: DENSE_RANK (most robust — handles ties)
-- Find the 3rd highest salary
SELECT DISTINCT salary
FROM (
    SELECT salary,
           DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
    FROM employees
) ranked
WHERE rnk = 3;

-- Approach 2: LIMIT/OFFSET (simple but ignores ties)
SELECT DISTINCT salary
FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 2;   -- OFFSET N-1 for Nth highest

-- Approach 3: Correlated subquery
-- Returns salary where exactly N-1 distinct higher salaries exist
SELECT DISTINCT salary
FROM employees e1
WHERE 2 = (    -- N-1 = 2 for 3rd highest
    SELECT COUNT(DISTINCT salary)
    FROM employees e2
    WHERE e2.salary > e1.salary
);

-- Generalised stored procedure (MySQL)
DELIMITER //
CREATE PROCEDURE getNthHighestSalary(IN N INT)
BEGIN
    SET N = N - 1;
    SELECT DISTINCT salary FROM employees
    ORDER BY salary DESC LIMIT 1 OFFSET N;
END //
DELIMITER ;`
    },
    {
      step: 2,
      title: "Finding and Removing Duplicate Rows",
      explanation: `Detecting duplicates is a frequent data-quality task. Use GROUP BY with HAVING COUNT(*) > 1 to find duplicates. To delete duplicates while keeping one copy, use ROW_NUMBER with a CTE.`,
      code: `-- Find duplicate emails
SELECT email, COUNT(*) AS occurrences
FROM users
GROUP BY email
HAVING COUNT(*) > 1
ORDER BY occurrences DESC;

-- Find fully duplicate rows (all columns match)
SELECT email, first_name, last_name, COUNT(*) AS cnt
FROM users
GROUP BY email, first_name, last_name
HAVING cnt > 1;

-- Delete duplicates, keep the row with lowest user_id
WITH ranked AS (
    SELECT user_id,
           ROW_NUMBER() OVER (PARTITION BY email ORDER BY user_id ASC) AS rn
    FROM users
)
DELETE FROM users
WHERE user_id IN (SELECT user_id FROM ranked WHERE rn > 1);

-- PostgreSQL delete using ctid
WITH ranked AS (
    SELECT ctid,
           ROW_NUMBER() OVER (PARTITION BY email ORDER BY user_id) AS rn
    FROM users
)
DELETE FROM users
WHERE ctid IN (SELECT ctid FROM ranked WHERE rn > 1);`
    },
    {
      step: 3,
      title: "Self-Referential Queries (Org Chart)",
      explanation: `Self-referential tables (employees with manager_id pointing to another employee row) appear frequently. Use self-joins to compare rows, LEFT JOIN to find roots, and recursive CTEs to traverse trees.`,
      code: `-- Employees with no manager (top-level)
SELECT employee_id, first_name, last_name
FROM employees WHERE manager_id IS NULL;

-- Employees who ARE managers
SELECT DISTINCT m.employee_id, m.first_name
FROM employees e
JOIN employees m ON e.manager_id = m.employee_id;

-- Each manager and their direct report count
SELECT
    m.employee_id,
    CONCAT(m.first_name, ' ', m.last_name) AS manager,
    COUNT(e.employee_id) AS direct_reports
FROM employees m
LEFT JOIN employees e ON e.manager_id = m.employee_id
GROUP BY m.employee_id, manager
HAVING direct_reports > 0
ORDER BY direct_reports DESC;

-- Employees who earn MORE than their manager
SELECT e.employee_id, e.first_name, e.salary AS emp_salary,
       m.first_name AS manager, m.salary AS mgr_salary
FROM employees e
JOIN employees m ON e.manager_id = m.employee_id
WHERE e.salary > m.salary;`
    },
    {
      step: 4,
      title: "Classic Aggregation Challenges",
      explanation: `Interviewers test whether you can combine GROUP BY, HAVING, window functions, and conditional aggregation. These patterns appear in data analysis, reporting, and dashboard development roles.`,
      code: `-- Department with highest average salary
SELECT dept_id, AVG(salary) AS avg_salary
FROM employees
GROUP BY dept_id
ORDER BY avg_salary DESC LIMIT 1;

-- Employees earning above BOTH company avg AND their own dept avg
SELECT employee_id, first_name, salary, department_id
FROM employees e
WHERE salary > (SELECT AVG(salary) FROM employees)
  AND salary > (SELECT AVG(salary) FROM employees
                WHERE department_id = e.department_id);

-- Consecutive login streak (gap-and-island)
WITH dated AS (
    SELECT user_id, login_date,
           DATE_SUB(login_date,
               INTERVAL ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY login_date) DAY
           ) AS grp
    FROM user_logins GROUP BY user_id, login_date
),
streaks AS (
    SELECT user_id, grp, COUNT(*) AS streak_len, MIN(login_date) AS start_date
    FROM dated GROUP BY user_id, grp
)
SELECT user_id, start_date, streak_len
FROM streaks WHERE streak_len >= 3 ORDER BY streak_len DESC;

-- Running total + 7-day moving average
SELECT order_date, daily_rev,
    SUM(daily_rev) OVER (ORDER BY order_date
        ROWS UNBOUNDED PRECEDING) AS running_total,
    ROUND(AVG(daily_rev) OVER (ORDER BY order_date
        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW), 2) AS moving_7d_avg
FROM (SELECT DATE(order_date) AS order_date, SUM(total) AS daily_rev
      FROM orders GROUP BY DATE(order_date)) d
ORDER BY order_date;`
    },
    {
      step: 5,
      title: "Query Optimisation Questions and Scenarios",
      explanation: `Senior SQL roles test your ability to reason about performance. Common scenarios: rewriting a slow query, choosing between index strategies, explaining isolation levels, and describing EXPLAIN output.`,
      code: `-- Q: Why is this slow? How do you fix it?
-- Slow (non-sargable):
SELECT * FROM orders WHERE MONTH(order_date) = 6 AND YEAR(order_date) = 2024;

-- Fix: range predicate uses the index on order_date
SELECT * FROM orders
WHERE order_date >= '2024-06-01' AND order_date < '2024-07-01';

-- Q: Rewrite NOT IN to avoid NULL pitfall
-- Dangerous: if any dept_id in subquery is NULL, NOT IN returns 0 rows
SELECT * FROM employees WHERE department_id NOT IN
    (SELECT dept_id FROM dept_blacklist);

-- Safe: NOT EXISTS handles NULLs correctly
SELECT * FROM employees e
WHERE NOT EXISTS (
    SELECT 1 FROM dept_blacklist d WHERE d.dept_id = e.department_id
);

-- Q: Explain WHERE vs HAVING
SELECT department_id, AVG(salary) AS avg_sal
FROM employees
WHERE status = 'active'          -- filters rows BEFORE grouping (index usable)
GROUP BY department_id
HAVING avg_sal > 70000;          -- filters groups AFTER aggregation

-- Q: Second most recent order per customer
SELECT customer_id, order_id, order_date
FROM (
    SELECT customer_id, order_id, order_date,
           ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) AS rn
    FROM orders
) ranked
WHERE rn = 2;`
    }
  ],
  keyTakeaways: [
    "Nth highest salary: use DENSE_RANK() OVER (ORDER BY salary DESC) and filter WHERE rnk = N — handles ties correctly.",
    "Duplicate detection: GROUP BY + HAVING COUNT(*) > 1 finds them; ROW_NUMBER() + DELETE WHERE rn > 1 removes them cleanly.",
    "Self-referential employee queries: self-JOIN to compare employee vs manager salary or find roots (WHERE manager_id IS NULL).",
    "Non-sargable predicates (functions on columns in WHERE) are the most common cause of unexpected full table scans — rewrite to range predicates.",
    "WHERE filters rows before aggregation (index usable); HAVING filters after aggregation (on group results only)."
  ],
  practiceQuestions: [
    mcq("ip-1", "What is wrong with: WHERE UPPER(last_name) = 'SMITH'?", ["UPPER() is not a valid SQL function", "The predicate is non-sargable — the index on last_name cannot be used", "It will return no rows", "Double quotes must be used instead of single quotes"], 1, "Wrapping a column in a function makes the predicate non-sargable. The index stores raw values; the engine cannot use it to find UPPER(last_name) = 'SMITH' efficiently."),
    mcq("ip-2", "What does HAVING do that WHERE cannot?", ["Filter rows before the FROM clause", "Filter groups based on aggregate values like SUM() or COUNT()", "Join tables", "Use subqueries"], 1, "HAVING filters after GROUP BY aggregation and can reference aggregate functions. WHERE filters individual rows before grouping and cannot reference aggregates."),
    coding("ip-3", "Write a query to find customers who placed orders in every month of 2024 (all 12 months). Table: orders(order_id, customer_id, order_date). Return customer_id and total_orders.",
      `SELECT
    customer_id,
    COUNT(DISTINCT -- ?) AS months_with_orders,
    COUNT(order_id) AS total_orders
FROM orders
WHERE -- filter for 2024
GROUP BY customer_id
HAVING -- all 12 months`,
      `SELECT
    customer_id,
    COUNT(DISTINCT MONTH(order_date)) AS months_with_orders,
    COUNT(order_id)                   AS total_orders
FROM orders
WHERE order_date >= '2024-01-01'
  AND order_date <  '2025-01-01'
GROUP BY customer_id
HAVING months_with_orders = 12
ORDER BY total_orders DESC;`)
  ]
};

// ─── Registry and Export ──────────────────────────────────────────────────────

const SQL_ADVANCED_REGISTRY = {
  "sql::advanced::advanced-queries":   TOPIC_ADVANCED_QUERIES,
  "sql::advanced::window-functions":   TOPIC_WINDOW_FUNCTIONS,
  "sql::advanced::cte":                TOPIC_CTE,
  "sql::advanced::perf-optimization":  TOPIC_PERF_OPTIMIZATION,
  "sql::advanced::tx-concurrency":     TOPIC_TX_CONCURRENCY,
  "sql::advanced::advanced-indexing":  TOPIC_ADVANCED_INDEXING,
  "sql::advanced::db-security":        TOPIC_DB_SECURITY,
  "sql::advanced::backup-recovery":    TOPIC_BACKUP_RECOVERY,
  "sql::advanced::partitioning":       TOPIC_PARTITIONING,
  "sql::advanced::db-optimization":    TOPIC_DB_OPTIMIZATION,
  "sql::advanced::nosql-awareness":    TOPIC_NOSQL_AWARENESS,
  "sql::advanced::cloud-databases":    TOPIC_CLOUD_DATABASES,
  "sql::advanced::sql-backend":        TOPIC_SQL_BACKEND,
  "sql::advanced::realtime-projects":  TOPIC_REALTIME_PROJECTS,
  "sql::advanced::interview-prep-sql": TOPIC_INTERVIEW_PREP_SQL,
};

export function getSQLAdvancedContent(courseId, section, topicId) {
  return SQL_ADVANCED_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
