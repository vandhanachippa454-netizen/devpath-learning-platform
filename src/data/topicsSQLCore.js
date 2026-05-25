const mcq = (id, question, options, answer, explanation) => ({ type:"mcq", id, question, options, answer, explanation });
const coding = (id, question, starterCode, sampleSolution) => ({ type:"coding", id, question, starterCode, sampleSolution });

const TOPIC_AGGREGATE_FUNCTIONS = {
  id: "aggregate-functions",
  title: "Aggregate Functions",
  courseId: "sql",
  section: "core",
  prev: null,
  next: "grouping-data",
  introduction: `Aggregate functions perform calculations on a set of rows and return a single summary value. They are fundamental to reporting and analytics in SQL, allowing you to count records, sum amounts, find averages, and identify extremes. Common aggregate functions include COUNT(), SUM(), AVG(), MIN(), and MAX(). These functions ignore NULL values by default (except COUNT(*)), which is important to keep in mind when analyzing data. Mastering aggregate functions is essential for writing meaningful analytical queries.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: The Office Manager",
    body: `Imagine an office manager reviewing employee records. Instead of reading every record individually, they summarize: "How many employees do we have?" (COUNT), "What is the total payroll?" (SUM), "What is the average salary?" (AVG), "Who earns the least?" (MIN), "Who earns the most?" (MAX). Aggregate functions do exactly this — they collapse many rows into a single meaningful number.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "COUNT() — Counting Rows",
      explanation: `COUNT(*) counts all rows including NULLs. COUNT(column) counts only non-NULL values in that column. Use COUNT(DISTINCT column) to count unique values. It is the most commonly used aggregate function.`,
      code: `-- Count all employees
SELECT COUNT(*) AS total_employees
FROM employees;

-- Count employees who have a dept_id assigned (non-NULL)
SELECT COUNT(dept_id) AS assigned_employees
FROM employees;

-- Count distinct departments represented
SELECT COUNT(DISTINCT dept_id) AS dept_count
FROM employees;`
    },
    {
      step: 2,
      title: "SUM() and AVG() — Totals and Averages",
      explanation: `SUM() adds up all non-NULL values in a numeric column. AVG() computes the arithmetic mean of non-NULL values. Both are widely used in financial and performance reporting.`,
      code: `-- Total salary expense
SELECT SUM(salary) AS total_salary
FROM employees;

-- Average order amount
SELECT AVG(amount) AS avg_order_amount
FROM orders;

-- Average salary rounded to 2 decimal places
SELECT ROUND(AVG(salary), 2) AS avg_salary
FROM employees;`
    },
    {
      step: 3,
      title: "MIN() and MAX() — Extremes",
      explanation: `MIN() returns the smallest value and MAX() returns the largest value in a column. They work on numeric, date, and text columns alike. For text columns they use alphabetical ordering.`,
      code: `-- Lowest and highest salary
SELECT MIN(salary) AS lowest_salary,
       MAX(salary) AS highest_salary
FROM employees;

-- Earliest and latest order date
SELECT MIN(order_date) AS first_order,
       MAX(order_date) AS last_order
FROM orders;`
    },
    {
      step: 4,
      title: "Combining Multiple Aggregates",
      explanation: `You can use multiple aggregate functions in the same SELECT statement to produce a summary row. This is extremely useful for dashboards and executive-level reports.`,
      code: `-- Full payroll summary
SELECT
  COUNT(*)          AS total_employees,
  SUM(salary)       AS total_payroll,
  ROUND(AVG(salary),2) AS avg_salary,
  MIN(salary)       AS min_salary,
  MAX(salary)       AS max_salary
FROM employees;

-- Order statistics
SELECT
  COUNT(*)      AS total_orders,
  SUM(amount)   AS revenue,
  AVG(amount)   AS avg_order_value,
  MAX(amount)   AS largest_order
FROM orders;`
    },
    {
      step: 5,
      title: "Aggregate with WHERE Clause",
      explanation: `Combine WHERE with aggregate functions to compute summaries on a filtered subset of rows. The WHERE clause filters rows before aggregation occurs.`,
      code: `-- Average salary in department 2 only
SELECT AVG(salary) AS dept2_avg_salary
FROM employees
WHERE dept_id = 2;

-- Total revenue from orders above 500
SELECT SUM(amount) AS high_value_revenue
FROM orders
WHERE amount > 500;

-- Count orders placed in 2024
SELECT COUNT(*) AS orders_2024
FROM orders
WHERE YEAR(order_date) = 2024;`
    }
  ],
  keyTakeaways: [
    "COUNT(*) includes NULL rows; COUNT(column) skips NULLs.",
    "SUM(), AVG(), MIN(), MAX() all ignore NULL values automatically.",
    "Use COUNT(DISTINCT col) to count unique non-NULL values.",
    "Aggregates collapse multiple rows into a single result row.",
    "WHERE filters rows before aggregation; use HAVING to filter after."
  ],
  practiceQuestions: [
    mcq(
      "agg-mcq-1",
      "Which aggregate function returns the number of non-NULL values in a column?",
      ["COUNT(column)", "COUNT(*)", "SUM(column)", "AVG(column)"],
      0,
      "COUNT(column) counts only non-NULL values in the specified column, while COUNT(*) counts all rows regardless of NULLs."
    ),
    mcq(
      "agg-mcq-2",
      "What does AVG() do when a column contains NULL values?",
      ["It ignores NULL values in the calculation", "It treats NULLs as 0", "It returns NULL for the entire result", "It throws an error"],
      0,
      "AVG() ignores NULL values, computing the average only over non-NULL entries."
    ),
    coding(
      "agg-coding-1",
      "Write a query that returns the total number of orders, the total revenue (sum of amount), and the average order amount from the orders table.",
      `-- Write your query here
SELECT
  -- total orders
  -- total revenue
  -- average amount
FROM orders;`,
      `SELECT
  COUNT(*)          AS total_orders,
  SUM(amount)       AS total_revenue,
  ROUND(AVG(amount), 2) AS avg_order_amount
FROM orders;`
    )
  ]
};

const TOPIC_GROUPING_DATA = {
  id: "grouping-data",
  title: "Grouping Data",
  courseId: "sql",
  section: "core",
  prev: "aggregate-functions",
  next: "string-functions",
  introduction: `The GROUP BY clause divides query results into groups based on one or more columns, then applies aggregate functions to each group separately. This is how you answer questions like "What is the total salary per department?" or "How many orders did each customer place?". The HAVING clause filters groups after aggregation, playing the same role for groups that WHERE plays for rows. Understanding the difference between WHERE (pre-aggregation filter) and HAVING (post-aggregation filter) is critical for writing correct grouped queries.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Sorting and Summarizing Receipts",
    body: `Imagine you have a box of receipts from multiple stores. You first sort them into piles — one pile per store (GROUP BY). Then you total each pile (aggregate function). Finally, you discard piles whose total is below $100 (HAVING). WHERE would be like removing individual receipts from the box before you even sort them.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Basic GROUP BY",
      explanation: `GROUP BY groups rows that share the same value in a column and applies aggregate functions to each group. Every column in SELECT that is not inside an aggregate function must appear in GROUP BY.`,
      code: `-- Total salary per department
SELECT dept_id, SUM(salary) AS total_salary
FROM employees
GROUP BY dept_id;

-- Number of employees per department
SELECT dept_id, COUNT(*) AS employee_count
FROM employees
GROUP BY dept_id;`
    },
    {
      step: 2,
      title: "GROUP BY with Multiple Columns",
      explanation: `You can group by more than one column. The result has one row per unique combination of the grouped columns.`,
      code: `-- Count employees per department and hire year
SELECT dept_id,
       YEAR(hire_date) AS hire_year,
       COUNT(*) AS employee_count
FROM employees
GROUP BY dept_id, YEAR(hire_date)
ORDER BY dept_id, hire_year;`
    },
    {
      step: 3,
      title: "HAVING — Filtering Groups",
      explanation: `HAVING filters the result of GROUP BY. It is applied after aggregation, so you can reference aggregate function results in HAVING. You cannot use WHERE to filter on aggregate values.`,
      code: `-- Departments with more than 3 employees
SELECT dept_id, COUNT(*) AS employee_count
FROM employees
GROUP BY dept_id
HAVING COUNT(*) > 3;

-- Departments where average salary exceeds 60000
SELECT dept_id, AVG(salary) AS avg_salary
FROM employees
GROUP BY dept_id
HAVING AVG(salary) > 60000;`
    },
    {
      step: 4,
      title: "WHERE vs HAVING",
      explanation: `WHERE filters individual rows before grouping. HAVING filters groups after aggregation. They can both appear in the same query — WHERE first, then GROUP BY, then HAVING.`,
      code: `-- WHERE filters rows first, HAVING filters groups after
SELECT dept_id,
       COUNT(*) AS employee_count,
       AVG(salary) AS avg_salary
FROM employees
WHERE salary > 30000          -- exclude low-salary rows before grouping
GROUP BY dept_id
HAVING COUNT(*) >= 2          -- keep only groups with 2+ employees
ORDER BY avg_salary DESC;`
    },
    {
      step: 5,
      title: "GROUP BY with JOIN",
      explanation: `GROUP BY is often combined with JOINs so you can display the group label (e.g., department name) alongside the aggregated value.`,
      code: `-- Revenue per department using a join
SELECT d.dept_name,
       COUNT(e.emp_id) AS headcount,
       SUM(e.salary)   AS total_salary
FROM departments d
JOIN employees e ON d.dept_id = e.dept_id
GROUP BY d.dept_id, d.dept_name
HAVING SUM(e.salary) > 100000
ORDER BY total_salary DESC;`
    }
  ],
  keyTakeaways: [
    "GROUP BY collapses rows with the same column value into a single group.",
    "Every non-aggregated SELECT column must appear in GROUP BY.",
    "WHERE filters rows before grouping; HAVING filters groups after aggregation.",
    "You can GROUP BY multiple columns to get finer-grained groups.",
    "Combine GROUP BY with JOIN to display meaningful group labels."
  ],
  practiceQuestions: [
    mcq(
      "grp-mcq-1",
      "Which clause is used to filter the results of a GROUP BY query?",
      ["HAVING", "WHERE", "FILTER", "GROUP FILTER"],
      0,
      "HAVING filters groups produced by GROUP BY, whereas WHERE filters individual rows before grouping."
    ),
    mcq(
      "grp-mcq-2",
      "A query uses GROUP BY dept_id. Which of the following is valid in the SELECT list?",
      ["dept_id, COUNT(*)", "name, COUNT(*)", "salary, dept_id", "name, salary"],
      0,
      "Only dept_id (the grouped column) and aggregate functions like COUNT(*) are valid in the SELECT list without error."
    ),
    coding(
      "grp-coding-1",
      "Write a query that shows each dept_id, the number of employees in it, and the average salary. Only include departments where the average salary is greater than 50000.",
      `-- Write your query here
SELECT
  -- dept_id
  -- employee count
  -- average salary
FROM employees
-- group and filter`,
      `SELECT dept_id,
       COUNT(*)          AS employee_count,
       ROUND(AVG(salary),2) AS avg_salary
FROM employees
GROUP BY dept_id
HAVING AVG(salary) > 50000
ORDER BY avg_salary DESC;`
    )
  ]
};

const TOPIC_STRING_FUNCTIONS = {
  id: "string-functions",
  title: "String Functions",
  courseId: "sql",
  section: "core",
  prev: "grouping-data",
  next: "date-functions",
  introduction: `SQL string functions let you manipulate and transform text data directly within your queries. They are essential for cleaning data, formatting output, and building dynamic string values from existing columns. Different database systems (MySQL, SQL Server, PostgreSQL, Oracle) share most of these functions but occasionally differ in name or syntax. Knowing the most common string functions allows you to handle text processing without pulling data into application code. This topic covers the most widely used string functions with cross-dialect notes.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Word Processor Tools",
    body: `Think of SQL string functions as the toolbar of a word processor. UPPER and LOWER change the case of selected text. TRIM removes leading and trailing spaces like the strip formatting button. CONCAT stitches words together. SUBSTRING cuts out a portion of text. REPLACE swaps one word for another. CHARINDEX finds where a word starts. Together, they give you full control over text without leaving the query.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "CONCAT(), UPPER(), LOWER()",
      explanation: `CONCAT() joins two or more strings. UPPER() converts text to uppercase; LOWER() converts to lowercase. These are used for display formatting and case-insensitive comparisons.`,
      code: `-- Full name from first and last name columns
-- (assuming employees has a 'name' column we split for demo)
SELECT CONCAT(name, ' - Dept ', dept_id) AS label
FROM employees;

-- Case conversion
SELECT UPPER(name) AS name_upper,
       LOWER(name) AS name_lower
FROM employees;

-- Case-insensitive search
SELECT * FROM employees
WHERE LOWER(name) = 'alice';`
    },
    {
      step: 2,
      title: "LENGTH() / LEN() and TRIM()",
      explanation: `LENGTH() (MySQL/PostgreSQL) or LEN() (SQL Server) returns the number of characters. TRIM() removes leading and trailing whitespace. LTRIM() and RTRIM() remove only left or right spaces.`,
      code: `-- Character count of each employee name
SELECT name, LENGTH(name) AS name_length
FROM employees;

-- Remove accidental spaces around names
SELECT TRIM(name) AS clean_name
FROM employees;

-- SQL Server equivalent
-- SELECT LEN(name) AS name_length FROM employees;
-- SELECT LTRIM(RTRIM(name)) AS clean_name FROM employees;`
    },
    {
      step: 3,
      title: "SUBSTRING() / SUBSTR()",
      explanation: `SUBSTRING(str, start, length) extracts part of a string. In MySQL the start index is 1-based. SQL Server uses SUBSTRING with the same syntax; PostgreSQL supports both SUBSTRING and SUBSTR.`,
      code: `-- First 3 characters of the employee name
SELECT name, SUBSTRING(name, 1, 3) AS name_abbr
FROM employees;

-- Extract year portion from a stored string date column
SELECT order_id, SUBSTRING(CAST(order_date AS CHAR), 1, 4) AS order_year
FROM orders;`
    },
    {
      step: 4,
      title: "REPLACE() and CHARINDEX() / INSTR()",
      explanation: `REPLACE(str, old, new) substitutes all occurrences of a substring. CHARINDEX(find, str) in SQL Server and INSTR(str, find) in MySQL return the position (1-based) of the first occurrence of a substring, or 0 if not found.`,
      code: `-- Replace underscores with spaces in dept names
SELECT REPLACE(dept_name, '_', ' ') AS formatted_name
FROM departments;

-- MySQL: find position of 'a' in name
SELECT name, INSTR(name, 'a') AS pos_of_a
FROM employees;

-- SQL Server: find position
-- SELECT name, CHARINDEX('a', name) AS pos_of_a FROM employees;`
    },
    {
      step: 5,
      title: "Combining String Functions",
      explanation: `String functions can be nested and combined to achieve complex transformations in a single expression, reducing the need to post-process data in application code.`,
      code: `-- Create a formatted employee label: "EMP-001: Alice (IT)"
SELECT CONCAT(
         'EMP-',
         LPAD(CAST(emp_id AS CHAR), 3, '0'),
         ': ',
         name,
         ' (',
         UPPER(SUBSTRING(d.dept_name, 1, 2)),
         ')'
       ) AS emp_label
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id;`
    }
  ],
  keyTakeaways: [
    "CONCAT() joins strings; UPPER()/LOWER() change case for formatting or comparison.",
    "LENGTH()/LEN() counts characters; TRIM() strips leading/trailing spaces.",
    "SUBSTRING() extracts a portion of a string using 1-based start index.",
    "REPLACE() substitutes substrings; INSTR()/CHARINDEX() finds positions.",
    "String function names vary slightly across database engines (MySQL vs SQL Server vs PostgreSQL)."
  ],
  practiceQuestions: [
    mcq(
      "str-mcq-1",
      "Which function would you use to remove leading and trailing spaces from a string in MySQL?",
      ["TRIM()", "STRIP()", "CLEAN()", "LTRIM()"],
      0,
      "TRIM() removes both leading and trailing whitespace. LTRIM() and RTRIM() handle only one side."
    ),
    mcq(
      "str-mcq-2",
      "What does SUBSTRING('Hello World', 7, 5) return?",
      ["World", "Hello", "llo W", "World!"],
      0,
      "Starting at position 7 (the 'W') and taking 5 characters yields 'World'."
    ),
    coding(
      "str-coding-1",
      "Write a query that returns each employee's name in uppercase and the length of their name, ordered by name length descending.",
      `-- Write your query here
SELECT
  -- uppercase name
  -- name length
FROM employees
ORDER BY -- name length descending;`,
      `SELECT
  UPPER(name)    AS name_upper,
  LENGTH(name)   AS name_length
FROM employees
ORDER BY LENGTH(name) DESC;`
    )
  ]
};

const TOPIC_DATE_FUNCTIONS = {
  id: "date-functions",
  title: "Date Functions",
  courseId: "sql",
  section: "core",
  prev: "string-functions",
  next: "conditional-stmts",
  introduction: `Date and time functions are indispensable in SQL for filtering records by time periods, calculating durations, and formatting date output for reports. Every major database — MySQL, SQL Server, PostgreSQL, and Oracle — provides a rich set of date functions, though the exact names and syntax vary. You will regularly need to extract parts of a date (year, month, day), compute differences between dates, add or subtract intervals, and format dates for display. Understanding these functions allows you to write time-based analytics directly in SQL rather than in application code.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Calendar Assistant",
    body: `Imagine a personal assistant who manages your calendar. When you ask "How long ago did we place that order?" they compute the difference between today and the order date (DATEDIFF). When you ask "What day will the delivery arrive if it takes 7 days?" they add 7 days to today's date (DATEADD / DATE_ADD). When you ask for a report formatted as "May 2024", they reformat the date for you (DATE_FORMAT / FORMAT). SQL date functions are this calendar assistant built into the database.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Getting the Current Date and Time",
      explanation: `NOW() (MySQL) returns the current date and time. GETDATE() (SQL Server) does the same. CURDATE() (MySQL) returns only the date. CURRENT_DATE is standard SQL and works in PostgreSQL and MySQL.`,
      code: `-- MySQL
SELECT NOW()       AS current_datetime,
       CURDATE()   AS current_date,
       CURTIME()   AS current_time;

-- SQL Server
-- SELECT GETDATE() AS current_datetime;
-- SELECT CAST(GETDATE() AS DATE) AS current_date;

-- Find employees hired before today
SELECT name, hire_date
FROM employees
WHERE hire_date < CURDATE();`
    },
    {
      step: 2,
      title: "Extracting Date Parts — YEAR(), MONTH(), DAY()",
      explanation: `These functions extract a specific component from a date column. They are useful for grouping and filtering by time periods without needing full date comparisons.`,
      code: `-- Extract parts of hire_date
SELECT name,
       YEAR(hire_date)  AS hire_year,
       MONTH(hire_date) AS hire_month,
       DAY(hire_date)   AS hire_day
FROM employees;

-- Count orders per year
SELECT YEAR(order_date) AS order_year,
       COUNT(*) AS total_orders
FROM orders
GROUP BY YEAR(order_date)
ORDER BY order_year;`
    },
    {
      step: 3,
      title: "DATEDIFF() — Date Differences",
      explanation: `DATEDIFF(end, start) in MySQL returns the number of days between two dates. In SQL Server, DATEDIFF(unit, start, end) takes a unit argument (DAY, MONTH, YEAR, etc.) and the argument order is reversed.`,
      code: `-- MySQL: days since each employee was hired
SELECT name,
       hire_date,
       DATEDIFF(CURDATE(), hire_date) AS days_employed
FROM employees;

-- Orders placed in the last 30 days (MySQL)
SELECT order_id, order_date, amount
FROM orders
WHERE DATEDIFF(CURDATE(), order_date) <= 30;

-- SQL Server equivalent:
-- SELECT DATEDIFF(DAY, hire_date, GETDATE()) AS days_employed FROM employees;`
    },
    {
      step: 4,
      title: "DATE_ADD() / DATEADD() — Date Arithmetic",
      explanation: `DATE_ADD(date, INTERVAL n unit) in MySQL adds an interval to a date. SQL Server uses DATEADD(unit, n, date). This is useful for computing deadlines, expiry dates, and future/past event windows.`,
      code: `-- MySQL: order delivery date 7 days after order
SELECT order_id,
       order_date,
       DATE_ADD(order_date, INTERVAL 7 DAY) AS delivery_date
FROM orders;

-- Employees hired more than 2 years ago
SELECT name, hire_date
FROM employees
WHERE hire_date < DATE_ADD(CURDATE(), INTERVAL -2 YEAR);

-- SQL Server equivalent:
-- SELECT DATEADD(DAY, 7, order_date) AS delivery_date FROM orders;`
    },
    {
      step: 5,
      title: "DATE_FORMAT() / FORMAT() — Formatting Dates",
      explanation: `DATE_FORMAT(date, format) in MySQL formats a date as a string using format specifiers. SQL Server uses FORMAT(date, pattern). This is often used to create human-readable report labels.`,
      code: `-- MySQL: format order date as "January 2024"
SELECT order_id,
       DATE_FORMAT(order_date, '%M %Y') AS order_period
FROM orders;

-- Format as DD/MM/YYYY
SELECT order_id,
       DATE_FORMAT(order_date, '%d/%m/%Y') AS formatted_date
FROM orders;

-- SQL Server equivalent:
-- SELECT FORMAT(order_date, 'MMMM yyyy') AS order_period FROM orders;

-- Group orders by month label
SELECT DATE_FORMAT(order_date, '%Y-%m') AS month,
       COUNT(*) AS order_count,
       SUM(amount) AS monthly_revenue
FROM orders
GROUP BY DATE_FORMAT(order_date, '%Y-%m')
ORDER BY month;`
    }
  ],
  keyTakeaways: [
    "NOW()/GETDATE() returns the current datetime; CURDATE()/CAST AS DATE returns today's date only.",
    "YEAR(), MONTH(), DAY() extract individual components from a date value.",
    "DATEDIFF() computes the number of days between two dates (argument order differs by database).",
    "DATE_ADD()/DATEADD() adds or subtracts a time interval from a date.",
    "DATE_FORMAT()/FORMAT() converts a date to a readable string using format specifiers."
  ],
  practiceQuestions: [
    mcq(
      "date-mcq-1",
      "In MySQL, which function adds 30 days to a given date column?",
      ["DATE_ADD(col, INTERVAL 30 DAY)", "DATEADD(DAY, 30, col)", "ADD_DATE(col, 30)", "DATE_PLUS(col, 30)"],
      0,
      "MySQL uses DATE_ADD(date, INTERVAL n unit). DATEADD is the SQL Server syntax."
    ),
    mcq(
      "date-mcq-2",
      "What does DATEDIFF('2024-12-31', '2024-01-01') return in MySQL?",
      ["365", "364", "366", "-365"],
      0,
      "DATEDIFF(end, start) returns the number of days from start to end. From Jan 1 to Dec 31 2024 (a leap year) is 365 days."
    ),
    coding(
      "date-coding-1",
      "Write a query that returns the order_id, order_date, and the number of days since the order was placed (call the column days_ago). Only include orders placed in the year 2024.",
      `-- Write your query here
SELECT
  order_id,
  order_date,
  -- days since order was placed
FROM orders
WHERE -- only 2024 orders;`,
      `SELECT
  order_id,
  order_date,
  DATEDIFF(CURDATE(), order_date) AS days_ago
FROM orders
WHERE YEAR(order_date) = 2024
ORDER BY order_date DESC;`
    )
  ]
};

const TOPIC_CONDITIONAL_STMTS = {
  id: "conditional-stmts",
  title: "Conditional Statements",
  courseId: "sql",
  section: "core",
  prev: "date-functions",
  next: "sql-joins",
  introduction: `Conditional expressions in SQL allow you to return different values based on conditions, much like if-else logic in programming languages. The CASE expression is the most powerful, enabling multi-branch logic inside any SELECT, WHERE, or ORDER BY clause. COALESCE() and IFNULL()/ISNULL() handle NULL values elegantly, replacing them with a default value. NULLIF() returns NULL when two expressions are equal, which is handy for avoiding division-by-zero errors. Together, these tools let you encode business logic directly in your queries.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: The Grading Rubric",
    body: `A teacher grading exams applies a rubric: if the score is 90+, mark it A; if 80–89, mark it B; if 70–79, mark it C; otherwise mark it F. CASE WHEN does exactly this, evaluating conditions top-to-bottom and returning the first match. COALESCE is like saying "if the student left the name blank, use 'Unknown' instead." NULLIF is like saying "if the score equals the penalty value, treat it as null so it doesn't skew the average."`
  },
  conceptSteps: [
    {
      step: 1,
      title: "CASE WHEN THEN ELSE END",
      explanation: `The CASE expression evaluates conditions in order and returns the value from the first matching WHEN branch. ELSE provides a default if no condition matches. Without ELSE, unmatched rows return NULL.`,
      code: `-- Salary band classification
SELECT name, salary,
  CASE
    WHEN salary >= 90000 THEN 'Senior'
    WHEN salary >= 60000 THEN 'Mid-Level'
    WHEN salary >= 30000 THEN 'Junior'
    ELSE 'Intern'
  END AS salary_band
FROM employees;`
    },
    {
      step: 2,
      title: "Simple (Equality) CASE",
      explanation: `The simple CASE form compares a single expression against multiple values, similar to a switch statement. It is more concise than the searched CASE when checking one column for exact matches.`,
      code: `-- Map dept_id to department label
SELECT name,
  CASE dept_id
    WHEN 1 THEN 'Engineering'
    WHEN 2 THEN 'Marketing'
    WHEN 3 THEN 'HR'
    ELSE 'Unknown'
  END AS department_name
FROM employees;`
    },
    {
      step: 3,
      title: "IFNULL() / ISNULL() — Null Replacement",
      explanation: `IFNULL(expr, default) (MySQL) or ISNULL(expr, default) (SQL Server) returns the second argument when the first is NULL. Use it to display a placeholder instead of blank cells.`,
      code: `-- Replace NULL dept_id with 0
SELECT name, IFNULL(dept_id, 0) AS dept_id_safe
FROM employees;

-- Show 'Unassigned' for employees without a department
SELECT name,
       IFNULL(CAST(dept_id AS CHAR), 'Unassigned') AS department
FROM employees;

-- SQL Server: ISNULL(dept_id, 0)
-- PostgreSQL: COALESCE(dept_id, 0)`
    },
    {
      step: 4,
      title: "COALESCE() — First Non-NULL Value",
      explanation: `COALESCE(expr1, expr2, ...) returns the first non-NULL value in the list. Unlike IFNULL, it accepts multiple fallback arguments and is the ANSI SQL standard (works in all databases).`,
      code: `-- Assume employees has both a work_phone and personal_phone column
-- Return the first non-null phone number available
-- (for illustration we use dept_id and emp_id as proxies)
SELECT name,
       COALESCE(dept_id, 0) AS dept_or_default
FROM employees;

-- Use in order amount display: prefer amount, fall back to 0
SELECT order_id,
       COALESCE(amount, 0) AS safe_amount
FROM orders;`
    },
    {
      step: 5,
      title: "NULLIF() — Return NULL on Match",
      explanation: `NULLIF(expr1, expr2) returns NULL if both expressions are equal; otherwise it returns expr1. Its main practical use is preventing division-by-zero errors in calculations.`,
      code: `-- Avoid division by zero when computing ratio
-- Suppose we track a 'quota' column on orders
SELECT order_id,
       amount,
       NULLIF(amount, 0) AS safe_amount -- returns NULL if amount=0
FROM orders;

-- Use NULLIF to avoid dividing by zero in salary ratio
SELECT name, salary,
       salary / NULLIF((SELECT AVG(salary) FROM employees), 0) AS salary_ratio
FROM employees;`
    }
  ],
  keyTakeaways: [
    "CASE WHEN is SQL's if-else, usable in SELECT, WHERE, ORDER BY, and HAVING.",
    "The simple CASE form checks a single expression against equality values.",
    "IFNULL()/ISNULL() replaces NULL with a specified default value.",
    "COALESCE() is the ANSI standard and accepts multiple fallback values.",
    "NULLIF() prevents division-by-zero by returning NULL when two values are equal."
  ],
  practiceQuestions: [
    mcq(
      "cond-mcq-1",
      "Which function accepts multiple fallback values and returns the first non-NULL one?",
      ["COALESCE()", "IFNULL()", "ISNULL()", "NVL()"],
      0,
      "COALESCE() accepts any number of arguments and returns the first non-NULL value. IFNULL/ISNULL accept only two."
    ),
    mcq(
      "cond-mcq-2",
      "What does NULLIF(5, 5) return?",
      ["NULL", "5", "0", "FALSE"],
      0,
      "NULLIF returns NULL when both arguments are equal. Since 5 equals 5, the result is NULL."
    ),
    coding(
      "cond-coding-1",
      "Write a query that shows each employee's name, salary, and a 'level' column: 'High' if salary >= 80000, 'Medium' if salary >= 50000, otherwise 'Low'.",
      `-- Write your query here
SELECT name, salary,
  CASE
    -- High condition
    -- Medium condition
    -- else Low
  END AS level
FROM employees;`,
      `SELECT name, salary,
  CASE
    WHEN salary >= 80000 THEN 'High'
    WHEN salary >= 50000 THEN 'Medium'
    ELSE 'Low'
  END AS level
FROM employees
ORDER BY salary DESC;`
    )
  ]
};

const TOPIC_SQL_JOINS = {
  id: "sql-joins",
  title: "SQL Joins",
  courseId: "sql",
  section: "core",
  prev: "conditional-stmts",
  next: "subqueries",
  introduction: `Joins are the mechanism by which SQL combines rows from two or more tables based on a related column. They are arguably the most important concept in relational databases, because data is intentionally split across multiple normalized tables and must be reassembled for reporting. The most common join types are INNER JOIN (only matching rows), LEFT JOIN (all rows from the left table), RIGHT JOIN (all rows from the right table), and FULL OUTER JOIN (all rows from both tables). SELF JOIN and CROSS JOIN cover special scenarios. Understanding joins unlocks the full power of relational data.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Combining Two Lists",
    body: `Imagine two lists: one of employees and one of departments. An INNER JOIN is like creating a combined list that only includes employees who belong to a department that exists — no orphans, no empty departments. A LEFT JOIN keeps every employee on the list, even those not yet assigned to a department (their department columns will be blank). A RIGHT JOIN keeps every department even if it has no employees. A FULL OUTER JOIN keeps everyone from both lists. A CROSS JOIN pairs every employee with every department, producing every possible combination.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "INNER JOIN — Matching Rows Only",
      explanation: `INNER JOIN returns only rows where the join condition matches in both tables. Rows without a match in either table are excluded. This is the default JOIN type.`,
      code: `-- Get employee names with their department names
SELECT e.name, d.dept_name
FROM employees e
INNER JOIN departments d ON e.dept_id = d.dept_id;

-- Employees with their order totals (only employees who placed orders)
SELECT e.name, COUNT(o.order_id) AS order_count, SUM(o.amount) AS total_spent
FROM employees e
INNER JOIN orders o ON e.emp_id = o.customer_id
GROUP BY e.emp_id, e.name;`
    },
    {
      step: 2,
      title: "LEFT JOIN — All Left Rows",
      explanation: `LEFT JOIN (or LEFT OUTER JOIN) returns all rows from the left table plus matching rows from the right table. When there is no match, the right-side columns are NULL. Use it to find unmatched rows by filtering WHERE right.col IS NULL.`,
      code: `-- All employees, including those not in any department
SELECT e.name, d.dept_name
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.dept_id;

-- Find employees with NO orders (anti-join pattern)
SELECT e.name
FROM employees e
LEFT JOIN orders o ON e.emp_id = o.customer_id
WHERE o.order_id IS NULL;`
    },
    {
      step: 3,
      title: "RIGHT JOIN and FULL OUTER JOIN",
      explanation: `RIGHT JOIN returns all rows from the right table plus matching left rows. FULL OUTER JOIN returns all rows from both tables, with NULLs where there is no match. Note: MySQL does not natively support FULL OUTER JOIN — simulate it with UNION of LEFT and RIGHT joins.`,
      code: `-- All departments, even those with no employees
SELECT e.name, d.dept_name
FROM employees e
RIGHT JOIN departments d ON e.dept_id = d.dept_id;

-- Full outer join (MySQL simulation with UNION)
SELECT e.name, d.dept_name
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.dept_id
UNION
SELECT e.name, d.dept_name
FROM employees e
RIGHT JOIN departments d ON e.dept_id = d.dept_id;`
    },
    {
      step: 4,
      title: "SELF JOIN — Joining a Table to Itself",
      explanation: `A SELF JOIN joins a table to itself using two different aliases. It is used when a table stores hierarchical relationships, such as an employee referencing their own manager within the same employees table.`,
      code: `-- Find each employee and their manager
-- Assume employees has a manager_id column referencing emp_id
SELECT e.name AS employee,
       m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.emp_id;

-- Find pairs of employees in the same department
SELECT a.name AS emp1, b.name AS emp2, a.dept_id
FROM employees a
JOIN employees b ON a.dept_id = b.dept_id AND a.emp_id < b.emp_id;`
    },
    {
      step: 5,
      title: "CROSS JOIN — Cartesian Product",
      explanation: `CROSS JOIN produces every combination of rows from both tables (the Cartesian product). It has no ON clause. Use it deliberately for generating combinations; avoid it accidentally because it can create enormous result sets.`,
      code: `-- Generate all employee-department combinations (for assignment planning)
SELECT e.name AS employee, d.dept_name AS department
FROM employees e
CROSS JOIN departments d
ORDER BY e.name, d.dept_name;

-- Practical: generate a price list for all items and currencies
-- SELECT item_name, currency_code FROM items CROSS JOIN currencies;`
    }
  ],
  keyTakeaways: [
    "INNER JOIN returns only rows with matches in both tables.",
    "LEFT JOIN keeps all rows from the left table; unmatched right columns are NULL.",
    "RIGHT JOIN keeps all rows from the right table.",
    "SELF JOIN joins a table to itself using aliases — useful for hierarchical data.",
    "CROSS JOIN produces every possible row combination — use carefully."
  ],
  practiceQuestions: [
    mcq(
      "join-mcq-1",
      "Which join type returns all rows from the left table even if there is no matching row in the right table?",
      ["LEFT JOIN", "INNER JOIN", "RIGHT JOIN", "CROSS JOIN"],
      0,
      "LEFT JOIN returns all left-table rows and NULL for right-table columns when no match exists."
    ),
    mcq(
      "join-mcq-2",
      "A CROSS JOIN between a table of 5 rows and a table of 4 rows produces how many rows?",
      ["20", "9", "5", "4"],
      0,
      "CROSS JOIN creates a Cartesian product: 5 × 4 = 20 rows."
    ),
    coding(
      "join-coding-1",
      "Write a query that returns each employee's name and their department name. Include employees who have not been assigned to any department (their department should show as 'Unassigned').",
      `-- Write your query here
SELECT
  e.name,
  -- department name or 'Unassigned'
FROM employees e
-- appropriate join
;`,
      `SELECT
  e.name,
  COALESCE(d.dept_name, 'Unassigned') AS department_name
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.dept_id
ORDER BY e.name;`
    )
  ]
};

const TOPIC_SUBQUERIES = {
  id: "subqueries",
  title: "Subqueries",
  courseId: "sql",
  section: "core",
  prev: "sql-joins",
  next: "exists-in",
  introduction: `A subquery is a query nested inside another SQL statement. Subqueries let you use the result of one query as input to another, enabling multi-step data retrieval within a single statement. They can appear in the SELECT list, FROM clause, or WHERE clause. There are three main categories: scalar subqueries (return a single value), multi-row subqueries (return a column of values), and correlated subqueries (reference the outer query). Subqueries are an alternative to joins and are sometimes more readable for expressing complex filtering or aggregation requirements.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Question Within a Question",
    body: `Imagine asking a colleague: "Give me a list of all employees who earn more than the average salary." To answer this, your colleague first has to compute the average salary (the inner question), and then compare each employee against that number (the outer question). A subquery works the same way — the database executes the inner query first, then uses its result to evaluate the outer query.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Scalar Subquery — Returns One Value",
      explanation: `A scalar subquery returns exactly one row and one column. It can be used anywhere a single value is expected: in SELECT, WHERE, or HAVING. The database executes it once and substitutes the result.`,
      code: `-- Employees earning above the company average
SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);

-- Show each employee's salary and the company average
SELECT name, salary,
       (SELECT ROUND(AVG(salary), 2) FROM employees) AS company_avg
FROM employees;`
    },
    {
      step: 2,
      title: "Multi-Row Subquery — Returns Multiple Rows",
      explanation: `A multi-row subquery returns a column of values. Use it with IN, NOT IN, ANY, or ALL operators. For example, find all employees who work in departments that have made orders.`,
      code: `-- Employees in departments that have at least one order
SELECT name, dept_id
FROM employees
WHERE dept_id IN (
  SELECT DISTINCT dept_id
  FROM departments
  WHERE dept_id IN (SELECT dept_id FROM orders)
);

-- Employees NOT in HR or Marketing departments
SELECT name
FROM employees
WHERE dept_id NOT IN (
  SELECT dept_id FROM departments
  WHERE dept_name IN ('HR', 'Marketing')
);`
    },
    {
      step: 3,
      title: "Subquery in FROM — Derived Table",
      explanation: `When a subquery appears in the FROM clause, it acts as a temporary (derived) table. You must give it an alias. This is useful for multi-step aggregations where you need to aggregate an already-aggregated result.`,
      code: `-- Average of per-department salary averages
SELECT AVG(dept_avg) AS overall_avg
FROM (
  SELECT dept_id, AVG(salary) AS dept_avg
  FROM employees
  GROUP BY dept_id
) AS dept_averages;

-- Top 3 orders by amount using subquery in FROM
SELECT * FROM (
  SELECT order_id, customer_id, amount
  FROM orders
  ORDER BY amount DESC
  LIMIT 3
) AS top_orders;`
    },
    {
      step: 4,
      title: "Correlated Subquery — References the Outer Query",
      explanation: `A correlated subquery references a column from the outer query. It is re-evaluated once for every row the outer query processes, making it more expensive but extremely powerful for row-by-row comparisons.`,
      code: `-- Employees earning more than their department's average
SELECT e.name, e.salary, e.dept_id
FROM employees e
WHERE e.salary > (
  SELECT AVG(salary)
  FROM employees
  WHERE dept_id = e.dept_id   -- references outer query's dept_id
);`
    },
    {
      step: 5,
      title: "Nested Subqueries",
      explanation: `Subqueries can be nested multiple levels deep. Each inner query runs first and passes its result upward. Deep nesting can reduce readability — CTEs (Common Table Expressions with WITH) are often a cleaner alternative.`,
      code: `-- Find the name of the employee with the highest salary in the most expensive department
SELECT name
FROM employees
WHERE dept_id = (
  SELECT dept_id
  FROM employees
  GROUP BY dept_id
  ORDER BY SUM(salary) DESC
  LIMIT 1
)
AND salary = (
  SELECT MAX(salary)
  FROM employees
  WHERE dept_id = (
    SELECT dept_id
    FROM employees
    GROUP BY dept_id
    ORDER BY SUM(salary) DESC
    LIMIT 1
  )
);`
    }
  ],
  keyTakeaways: [
    "Scalar subqueries return a single value and can appear anywhere a value is expected.",
    "Multi-row subqueries return a column of values and are used with IN, NOT IN, ANY, ALL.",
    "A derived table subquery in FROM acts as a temporary table and must have an alias.",
    "Correlated subqueries reference outer-query columns and re-execute once per outer row.",
    "Deep nesting hurts readability — consider CTEs (WITH clause) for complex logic."
  ],
  practiceQuestions: [
    mcq(
      "sub-mcq-1",
      "What type of subquery is re-evaluated for each row processed by the outer query?",
      ["Correlated subquery", "Scalar subquery", "Derived table", "Multi-row subquery"],
      0,
      "A correlated subquery references columns from the outer query, so it must be re-evaluated for each row."
    ),
    mcq(
      "sub-mcq-2",
      "Where can a derived table (subquery in FROM) be used?",
      ["In the FROM clause with an alias", "In the WHERE clause", "In the SELECT list", "In the GROUP BY clause"],
      0,
      "A derived table appears in the FROM clause and must be given an alias to be referenced by the outer query."
    ),
    coding(
      "sub-coding-1",
      "Write a query that returns the names of employees whose salary is above the average salary of all employees.",
      `-- Write your query here
SELECT name
FROM employees
WHERE salary > (
  -- subquery for average salary
);`,
      `SELECT name, salary
FROM employees
WHERE salary > (
  SELECT AVG(salary)
  FROM employees
)
ORDER BY salary DESC;`
    )
  ]
};

const TOPIC_EXISTS_IN = {
  id: "exists-in",
  title: "EXISTS & IN Operators",
  courseId: "sql",
  section: "core",
  prev: "subqueries",
  next: "views",
  introduction: `The IN and EXISTS operators are used to filter rows based on the results of a subquery. IN checks whether a value matches any value in a list or subquery result set, while EXISTS checks whether a subquery returns any rows at all. NOT IN and NOT EXISTS invert these checks. The ANY and ALL operators extend comparisons beyond simple equality. Understanding the performance implications of each operator — particularly the pitfall of NOT IN with NULLs — helps you write both correct and efficient queries.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Guest Lists",
    body: `Imagine a club with a VIP guest list. IN is like checking "is your name on this list of approved names?" EXISTS is like asking a bouncer to check "does this person have at least one record in our system?" — the bouncer stops as soon as one record is found, making EXISTS fast for large datasets. NOT IN is like saying "deny entry to anyone on the banned list" — but if even one name on the banned list is unknown (NULL), the whole check breaks down.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "IN Operator — List and Subquery",
      explanation: `IN(value1, value2, ...) checks if a value matches any item in the list. IN(subquery) checks against the result column of the subquery. It is concise and readable for exact-match filtering.`,
      code: `-- Employees in departments 1 or 3
SELECT name, dept_id
FROM employees
WHERE dept_id IN (1, 3);

-- Employees in departments that have a name starting with 'E'
SELECT name
FROM employees
WHERE dept_id IN (
  SELECT dept_id FROM departments
  WHERE dept_name LIKE 'E%'
);`
    },
    {
      step: 2,
      title: "NOT IN — Exclusion Filter",
      explanation: `NOT IN returns rows where the value does not match any item in the list. Critical warning: if the subquery or list contains any NULL, NOT IN returns no rows at all. Always use NOT EXISTS or filter out NULLs when NULLs are possible.`,
      code: `-- Employees NOT in departments 2 or 4
SELECT name
FROM employees
WHERE dept_id NOT IN (2, 4);

-- DANGEROUS: if any dept_id in subquery is NULL, returns 0 rows
-- Avoid this pattern:
-- WHERE dept_id NOT IN (SELECT dept_id FROM departments)

-- Safe alternative using NOT EXISTS (see next step)
-- or add: WHERE dept_id NOT IN (SELECT dept_id FROM departments WHERE dept_id IS NOT NULL)`
    },
    {
      step: 3,
      title: "EXISTS and NOT EXISTS",
      explanation: `EXISTS(subquery) returns TRUE if the subquery returns at least one row. It does not care about the actual values returned — only whether any row exists. EXISTS is often faster than IN for large datasets because it short-circuits on the first match.`,
      code: `-- Employees who have placed at least one order
SELECT e.name
FROM employees e
WHERE EXISTS (
  SELECT 1 FROM orders o
  WHERE o.customer_id = e.emp_id
);

-- Employees who have placed NO orders
SELECT e.name
FROM employees e
WHERE NOT EXISTS (
  SELECT 1 FROM orders o
  WHERE o.customer_id = e.emp_id
);`
    },
    {
      step: 4,
      title: "ANY and ALL Operators",
      explanation: `ANY returns TRUE if the comparison is true for at least one value returned by the subquery. ALL returns TRUE only if the comparison is true for every value. They pair with comparison operators (=, >, <, >=, <=, <>).`,
      code: `-- Employees earning more than at least one employee in dept 2
SELECT name, salary
FROM employees
WHERE salary > ANY (
  SELECT salary FROM employees WHERE dept_id = 2
);

-- Employees earning more than ALL employees in dept 2 (highest in dept 2)
SELECT name, salary
FROM employees
WHERE salary > ALL (
  SELECT salary FROM employees WHERE dept_id = 2
);`
    },
    {
      step: 5,
      title: "Performance Notes: IN vs EXISTS",
      explanation: `For small, static lists, IN is perfectly fine. For large subqueries especially with NULLs, EXISTS is safer and often faster. When the outer table is small and the inner table is large, EXISTS wins because it stops at the first match. When the inner table is small, IN can be faster. In practice, prefer EXISTS for correlated subquery patterns and IN for simple value lists.`,
      code: `-- Preferred pattern: EXISTS for correlated check
SELECT d.dept_name
FROM departments d
WHERE EXISTS (
  SELECT 1 FROM employees e
  WHERE e.dept_id = d.dept_id
    AND e.salary > 70000
);

-- IN is fine for small literal lists
SELECT name FROM employees
WHERE dept_id IN (1, 2, 3);`
    }
  ],
  keyTakeaways: [
    "IN checks if a value matches any item in a list or subquery result.",
    "NOT IN breaks silently when the list or subquery contains NULLs — use NOT EXISTS instead.",
    "EXISTS returns TRUE as soon as one matching row is found (short-circuit evaluation).",
    "ANY means at least one comparison is true; ALL means every comparison must be true.",
    "EXISTS is generally preferred over IN for correlated subqueries on large tables."
  ],
  practiceQuestions: [
    mcq(
      "exin-mcq-1",
      "Why can NOT IN produce incorrect (empty) results when used with a subquery?",
      ["If any value in the subquery result is NULL, all comparisons evaluate to UNKNOWN", "NOT IN does not support subqueries", "It only works with literal lists", "NULL is treated as zero"],
      0,
      "NULL comparisons with NOT IN produce UNKNOWN, which means no rows pass the filter — a common bug."
    ),
    mcq(
      "exin-mcq-2",
      "Which operator stops evaluating as soon as one matching row is found?",
      ["EXISTS", "IN", "ALL", "ANY"],
      0,
      "EXISTS short-circuits after finding the first matching row, making it efficient for large inner tables."
    ),
    coding(
      "exin-coding-1",
      "Write a query that returns the names of departments that have at least one employee with a salary greater than 75000. Use EXISTS.",
      `-- Write your query here
SELECT dept_name
FROM departments d
WHERE EXISTS (
  -- subquery checking employees
);`,
      `SELECT dept_name
FROM departments d
WHERE EXISTS (
  SELECT 1
  FROM employees e
  WHERE e.dept_id = d.dept_id
    AND e.salary > 75000
)
ORDER BY dept_name;`
    )
  ]
};

const TOPIC_VIEWS = {
  id: "views",
  title: "Views",
  courseId: "sql",
  section: "core",
  prev: "exists-in",
  next: "indexes",
  introduction: `A view is a named, stored SELECT query that behaves like a virtual table. When you query a view, the database runs the underlying SELECT statement and returns the results as if they were a real table. Views do not store data themselves (unless materialized) — they are saved query definitions. They serve several important purposes: simplifying complex queries by giving them a reusable name, enforcing data security by exposing only selected columns to users, and providing a stable interface to data even when the underlying table structure changes.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Custom Report Template",
    body: `Think of a view like a pre-built report template at a company. The HR department can access a view called "Employee Summary" that shows name, department, and hire date — but not salary, which is kept private. The Finance team has their own view showing payroll information. Each team sees a tailored "window" into the same underlying data. The template is defined once and can be run any number of times, always showing current data.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "CREATE VIEW",
      explanation: `CREATE VIEW saves a SELECT query with a name. Querying the view re-executes the underlying query. The syntax is CREATE VIEW view_name AS SELECT ....`,
      code: `-- Create a view showing employee and department info
CREATE VIEW employee_details AS
SELECT e.emp_id, e.name, e.salary, d.dept_name, e.hire_date
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.dept_id;

-- Query the view just like a table
SELECT * FROM employee_details;

-- Filter from the view
SELECT name, dept_name
FROM employee_details
WHERE dept_name = 'Engineering';`
    },
    {
      step: 2,
      title: "CREATE OR REPLACE VIEW",
      explanation: `CREATE OR REPLACE VIEW modifies an existing view's definition without dropping and recreating it. This preserves any permissions granted on the view. (SQL Server uses ALTER VIEW instead.)`,
      code: `-- Update the view to include a salary band column
CREATE OR REPLACE VIEW employee_details AS
SELECT e.emp_id, e.name, e.salary,
       d.dept_name, e.hire_date,
       CASE
         WHEN e.salary >= 80000 THEN 'Senior'
         WHEN e.salary >= 50000 THEN 'Mid'
         ELSE 'Junior'
       END AS salary_band
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.dept_id;

-- SQL Server: ALTER VIEW employee_details AS SELECT ...;`
    },
    {
      step: 3,
      title: "Views for Security — Hiding Columns",
      explanation: `Views can expose only a subset of columns from a table. This is a simple and effective way to restrict access: grant users SELECT on the view, not on the base table.`,
      code: `-- A public-facing view that hides salary
CREATE VIEW public_employee_info AS
SELECT emp_id, name, dept_id, hire_date
FROM employees;

-- This view does NOT expose salary
SELECT * FROM public_employee_info;

-- An aggregated view for managers
CREATE VIEW dept_salary_summary AS
SELECT dept_id,
       COUNT(*) AS headcount,
       AVG(salary) AS avg_salary
FROM employees
GROUP BY dept_id;`
    },
    {
      step: 4,
      title: "Updatable Views",
      explanation: `Simple views (no GROUP BY, DISTINCT, aggregate functions, or joins) are updatable — you can run INSERT, UPDATE, or DELETE against them and the changes propagate to the base table. Complex views are read-only.`,
      code: `-- Simple updatable view (single table, no aggregation)
CREATE VIEW high_earners AS
SELECT emp_id, name, salary
FROM employees
WHERE salary > 70000;

-- Update through the view (affects base table)
UPDATE high_earners
SET salary = salary * 1.05
WHERE name = 'Alice';

-- This works because the view is a simple pass-through of one table`
    },
    {
      step: 5,
      title: "DROP VIEW",
      explanation: `DROP VIEW removes the view definition. It does not affect the underlying data in the base tables. Use IF EXISTS to avoid an error if the view does not exist.`,
      code: `-- Drop a single view
DROP VIEW employee_details;

-- Safe drop (no error if view doesn't exist)
DROP VIEW IF EXISTS employee_details;

-- Drop multiple views
DROP VIEW IF EXISTS public_employee_info, dept_salary_summary;`
    }
  ],
  keyTakeaways: [
    "A view is a stored SELECT query — a virtual table with no data of its own.",
    "Views simplify complex queries by giving them a reusable, named interface.",
    "Use views to enforce column-level security without duplicating data.",
    "Simple single-table views are updatable; joins and aggregations make views read-only.",
    "DROP VIEW removes the definition but never affects underlying table data."
  ],
  practiceQuestions: [
    mcq(
      "view-mcq-1",
      "What does a view store in the database?",
      ["The SELECT query definition", "A copy of the query results", "Indexes on the base table", "Stored procedure code"],
      0,
      "A standard view stores only the query definition. The results are generated dynamically each time the view is queried."
    ),
    mcq(
      "view-mcq-2",
      "Which of the following makes a view non-updatable?",
      ["Using GROUP BY and aggregate functions", "Selecting from a single table", "Adding a WHERE clause", "Using column aliases"],
      0,
      "Aggregate functions, GROUP BY, DISTINCT, and joins generally make views non-updatable."
    ),
    coding(
      "view-coding-1",
      "Create a view named 'dept_headcount' that shows each dept_id, dept_name, and the number of employees (as 'headcount') in that department.",
      `-- Write your CREATE VIEW statement
CREATE VIEW dept_headcount AS
SELECT
  -- dept_id, dept_name, COUNT(*)
FROM departments d
-- join and group;`,
      `CREATE VIEW dept_headcount AS
SELECT d.dept_id,
       d.dept_name,
       COUNT(e.emp_id) AS headcount
FROM departments d
LEFT JOIN employees e ON d.dept_id = e.dept_id
GROUP BY d.dept_id, d.dept_name;

-- Query the view
SELECT * FROM dept_headcount ORDER BY headcount DESC;`
    )
  ]
};

const TOPIC_INDEXES = {
  id: "indexes",
  title: "Indexes",
  courseId: "sql",
  section: "core",
  prev: "views",
  next: "transactions",
  introduction: `An index is a database object that speeds up data retrieval by creating a separate data structure (typically a B-tree) that allows the database engine to find rows without scanning every row in the table. Indexes work similarly to the index at the back of a book — instead of reading every page, you jump directly to the relevant page. While indexes dramatically improve read performance, they add overhead to write operations (INSERT, UPDATE, DELETE) and consume disk space. Choosing which columns to index — and when not to index — is an essential database performance skill.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Library Card Catalog",
    body: `Before digital systems, libraries used a card catalog — a cabinet of alphabetically sorted index cards, each pointing to a book's location. Without it, finding a book meant walking through every shelf. An SQL index is this card catalog for your table: it is a separately maintained data structure ordered by one or more columns that lets the database engine jump directly to matching rows instead of scanning the entire table.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "CREATE INDEX",
      explanation: `CREATE INDEX creates a non-clustered index on one or more columns. The database maintains this index automatically as data changes. Index names should be descriptive and conventionally follow the pattern idx_table_column.`,
      code: `-- Index on the salary column to speed up salary range queries
CREATE INDEX idx_employees_salary ON employees(salary);

-- Index on dept_id for faster join lookups
CREATE INDEX idx_employees_dept_id ON employees(dept_id);

-- Composite index (both columns used together in queries)
CREATE INDEX idx_orders_customer_date ON orders(customer_id, order_date);`
    },
    {
      step: 2,
      title: "Unique Index",
      explanation: `A UNIQUE INDEX enforces uniqueness on the indexed column(s), preventing duplicate values. Primary keys automatically have a unique index. You can add unique indexes to other columns that should be unique (like email addresses).`,
      code: `-- Ensure no two employees have the same name (illustration)
CREATE UNIQUE INDEX idx_employees_name_unique ON employees(name);

-- A UNIQUE constraint also creates a unique index internally
ALTER TABLE employees ADD CONSTRAINT uq_emp_name UNIQUE (name);`
    },
    {
      step: 3,
      title: "Clustered vs Non-Clustered Indexes",
      explanation: `A clustered index determines the physical order of rows in the table. Each table can have only one clustered index (the primary key by default in most databases). A non-clustered index is a separate structure with pointers back to the table rows. Multiple non-clustered indexes can exist on one table.`,
      code: `-- In MySQL (InnoDB), the PRIMARY KEY is always the clustered index
-- Additional indexes are non-clustered (secondary indexes)

CREATE TABLE employees (
  emp_id   INT PRIMARY KEY,  -- clustered index created automatically
  name     VARCHAR(100),
  dept_id  INT,
  salary   DECIMAL(10,2),
  hire_date DATE
);

-- Non-clustered index on salary (secondary index)
CREATE INDEX idx_emp_salary ON employees(salary);

-- SQL Server: explicitly specify CLUSTERED or NONCLUSTERED
-- CREATE CLUSTERED INDEX idx_emp_pk ON employees(emp_id);
-- CREATE NONCLUSTERED INDEX idx_emp_salary ON employees(salary);`
    },
    {
      step: 4,
      title: "Composite Indexes and Index Order",
      explanation: `A composite (multi-column) index speeds up queries that filter or sort on multiple columns. Column order matters: the index is most useful when the query filters on the leading (leftmost) columns first. A composite index on (dept_id, salary) helps queries filtering on dept_id alone or on both dept_id and salary, but not on salary alone.`,
      code: `-- Composite index: dept_id first, salary second
CREATE INDEX idx_emp_dept_salary ON employees(dept_id, salary);

-- This query benefits from the composite index (uses both columns)
SELECT * FROM employees
WHERE dept_id = 2 AND salary > 50000;

-- This also benefits (leading column used)
SELECT * FROM employees WHERE dept_id = 2;

-- This does NOT benefit from the composite index (non-leading column only)
SELECT * FROM employees WHERE salary > 50000;`
    },
    {
      step: 5,
      title: "DROP INDEX and When to Avoid Indexes",
      explanation: `Drop unused indexes to reduce write overhead. Avoid indexing: very small tables (full scan is faster), columns with low cardinality (e.g., a boolean), and columns that are rarely used in WHERE or JOIN conditions. Too many indexes slow down INSERT/UPDATE/DELETE operations.`,
      code: `-- Drop an index (MySQL)
DROP INDEX idx_employees_salary ON employees;

-- SQL Server
-- DROP INDEX employees.idx_employees_salary;

-- Check existing indexes on a table (MySQL)
SHOW INDEX FROM employees;

-- Guidelines for indexing:
-- DO index: foreign keys, columns in WHERE/JOIN/ORDER BY, high-cardinality columns
-- AVOID indexing: rarely-queried columns, very small tables, low-cardinality columns`
    }
  ],
  keyTakeaways: [
    "Indexes speed up reads but add overhead to writes and consume disk space.",
    "Each table can have only one clustered index (the primary key), but many non-clustered indexes.",
    "Composite indexes are most effective when queries filter on the leftmost columns first.",
    "Unique indexes enforce data integrity in addition to improving performance.",
    "Avoid over-indexing: too many indexes slow down INSERT, UPDATE, and DELETE operations."
  ],
  practiceQuestions: [
    mcq(
      "idx-mcq-1",
      "How many clustered indexes can a table have?",
      ["1", "Unlimited", "2", "Up to the number of columns"],
      0,
      "A table can have only one clustered index because it determines the physical row order of the table."
    ),
    mcq(
      "idx-mcq-2",
      "A composite index is created on columns (dept_id, salary). Which query will best use this index?",
      ["WHERE dept_id = 2 AND salary > 50000", "WHERE salary > 50000", "WHERE salary BETWEEN 40000 AND 60000", "ORDER BY salary"],
      0,
      "A composite index is most useful when the query filters on the leading column (dept_id) first, then the subsequent column (salary)."
    ),
    coding(
      "idx-coding-1",
      "Write the SQL to create a non-clustered index named 'idx_orders_date' on the order_date column of the orders table, then write a SELECT query that would benefit from this index.",
      `-- Create the index
CREATE INDEX ...

-- Query that benefits from the index
SELECT ...`,
      `-- Create the index on order_date
CREATE INDEX idx_orders_date ON orders(order_date);

-- Query that benefits: filtering by date range
SELECT order_id, customer_id, amount
FROM orders
WHERE order_date >= '2024-01-01'
  AND order_date <= '2024-12-31'
ORDER BY order_date;`
    )
  ]
};

const TOPIC_TRANSACTIONS = {
  id: "transactions",
  title: "Transactions",
  courseId: "sql",
  section: "core",
  prev: "indexes",
  next: "db-design",
  introduction: `A transaction is a sequence of one or more SQL operations treated as a single logical unit of work. Either all operations in the transaction succeed and are permanently saved (COMMIT), or all are undone (ROLLBACK) if any step fails. Transactions are the mechanism that ensures databases remain consistent even in the face of errors, crashes, or concurrent users. The four properties that define reliable transactions are captured by the acronym ACID: Atomicity, Consistency, Isolation, and Durability. Understanding transactions is essential for writing safe, multi-step data modification code.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: ATM Bank Transfer",
    body: `When you transfer money between accounts at an ATM, two things must happen: your account is debited and the recipient's account is credited. If the system crashes after the debit but before the credit, money would simply vanish — a disaster. A transaction wraps both steps together: either both succeed and are committed to the bank's records, or both are rolled back and neither account changes. This all-or-nothing guarantee is Atomicity.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "BEGIN TRANSACTION, COMMIT, ROLLBACK",
      explanation: `BEGIN TRANSACTION (or START TRANSACTION in MySQL) marks the start of a transaction block. COMMIT saves all changes permanently. ROLLBACK reverts all changes made since the transaction began.`,
      code: `-- MySQL syntax
START TRANSACTION;

UPDATE employees SET salary = salary + 5000 WHERE emp_id = 1;
UPDATE employees SET salary = salary - 5000 WHERE emp_id = 2;

-- If both updates succeed, commit
COMMIT;

-- If an error occurs mid-way, rollback all changes
-- ROLLBACK;

-- SQL Server / PostgreSQL
-- BEGIN TRANSACTION;
-- ... statements ...
-- COMMIT TRANSACTION;`
    },
    {
      step: 2,
      title: "SAVEPOINT — Partial Rollback",
      explanation: `SAVEPOINT creates a named checkpoint within a transaction. You can rollback to a specific savepoint without undoing the entire transaction. RELEASE SAVEPOINT removes a savepoint but keeps changes up to that point.`,
      code: `START TRANSACTION;

INSERT INTO orders (order_id, customer_id, amount, order_date)
VALUES (1001, 5, 250.00, CURDATE());

SAVEPOINT after_order_insert;

INSERT INTO orders (order_id, customer_id, amount, order_date)
VALUES (1002, 5, 400.00, CURDATE());

-- Something went wrong with the second insert, roll back to savepoint
ROLLBACK TO SAVEPOINT after_order_insert;

-- First insert is still pending; commit it
COMMIT;`
    },
    {
      step: 3,
      title: "ACID — Atomicity and Consistency",
      explanation: `Atomicity means a transaction is all-or-nothing: all statements succeed together or all are rolled back together. Consistency means the database moves from one valid state to another — no constraint (primary key, foreign key, NOT NULL) is violated by a committed transaction.`,
      code: `-- Atomicity example: both rows update or neither does
START TRANSACTION;

-- Step 1: debit sender
UPDATE accounts SET balance = balance - 1000 WHERE account_id = 101;

-- Step 2: credit receiver
UPDATE accounts SET balance = balance + 1000 WHERE account_id = 202;

-- Only commit when both succeed
COMMIT;

-- If step 2 failed, ROLLBACK ensures step 1 is also undone
-- preventing a phantom debit with no corresponding credit`
    },
    {
      step: 4,
      title: "ACID — Isolation and Durability",
      explanation: `Isolation means concurrent transactions do not see each other's intermediate (uncommitted) changes. Isolation levels (READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, SERIALIZABLE) trade concurrency for data visibility guarantees. Durability means once a transaction is committed, the changes survive system crashes (written to disk/transaction log).`,
      code: `-- Set isolation level (MySQL)
SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;

START TRANSACTION;

-- Within REPEATABLE READ: reads within this transaction
-- see a consistent snapshot even if other transactions commit
SELECT salary FROM employees WHERE emp_id = 1;
-- ... other statements ...
SELECT salary FROM employees WHERE emp_id = 1; -- same value as above

COMMIT;

-- Common isolation levels (from least to most strict):
-- READ UNCOMMITTED: can see uncommitted changes ("dirty reads")
-- READ COMMITTED:   only see committed changes (default in many DBs)
-- REPEATABLE READ:  same query returns same rows within transaction
-- SERIALIZABLE:     full isolation, transactions run as if sequential`
    },
    {
      step: 5,
      title: "Autocommit and Implicit Transactions",
      explanation: `Most databases default to autocommit mode, where each statement is automatically its own transaction. To group multiple statements into a single transaction, you must explicitly start one. In MySQL, SET autocommit = 0 disables autocommit for the session.`,
      code: `-- Disable autocommit (MySQL)
SET autocommit = 0;

-- Now each statement is NOT auto-committed
UPDATE employees SET salary = 90000 WHERE emp_id = 3;
-- Must explicitly commit or rollback
COMMIT;

-- Re-enable autocommit
SET autocommit = 1;

-- Check if autocommit is on
SHOW VARIABLES LIKE 'autocommit';`
    }
  ],
  keyTakeaways: [
    "A transaction groups multiple SQL statements into an all-or-nothing unit of work.",
    "COMMIT permanently saves changes; ROLLBACK undoes all changes since BEGIN.",
    "SAVEPOINT creates a named checkpoint for partial rollbacks within a transaction.",
    "ACID: Atomicity (all-or-nothing), Consistency (valid state), Isolation (no dirty reads), Durability (survives crashes).",
    "Most databases default to autocommit — use explicit transactions for multi-step operations."
  ],
  practiceQuestions: [
    mcq(
      "txn-mcq-1",
      "Which ACID property ensures that a committed transaction's changes survive a system crash?",
      ["Durability", "Atomicity", "Consistency", "Isolation"],
      0,
      "Durability guarantees that once a transaction is committed, the changes are permanently stored and survive crashes."
    ),
    mcq(
      "txn-mcq-2",
      "What does ROLLBACK TO SAVEPOINT sp1 do?",
      ["Undoes changes made after savepoint sp1, keeping changes before it", "Rolls back the entire transaction", "Commits changes up to sp1", "Deletes savepoint sp1"],
      0,
      "ROLLBACK TO SAVEPOINT reverts only the changes made after the named savepoint, leaving earlier changes in place."
    ),
    coding(
      "txn-coding-1",
      "Write a transaction that inserts a new employee (emp_id=50, name='David', dept_id=1, salary=55000, hire_date=today) and updates department 1's headcount. If any step fails, roll back. Use SAVEPOINT after the insert.",
      `-- Write your transaction here
START TRANSACTION;

-- Insert new employee
-- SAVEPOINT after insert
-- Update (simulate: increase salary of all dept 1 employees by 1000)
-- COMMIT or ROLLBACK`,
      `START TRANSACTION;

INSERT INTO employees (emp_id, name, dept_id, salary, hire_date)
VALUES (50, 'David', 1, 55000.00, CURDATE());

SAVEPOINT after_insert;

UPDATE employees
SET salary = salary + 1000
WHERE dept_id = 1 AND emp_id != 50;

-- If all succeeded, commit
COMMIT;

-- To rollback to after insert (undo the UPDATE but keep INSERT):
-- ROLLBACK TO SAVEPOINT after_insert;
-- COMMIT;`
    )
  ]
};

const TOPIC_DB_DESIGN = {
  id: "db-design",
  title: "Database Design",
  courseId: "sql",
  section: "core",
  prev: "transactions",
  next: "normalization",
  introduction: `Database design is the process of structuring data so that it is stored efficiently, remains consistent, and can be queried effectively. A good design starts with understanding the real-world domain — the entities (things) that exist, the attributes that describe them, and the relationships between them. Entity-Relationship (ER) diagrams are the standard visual tool for capturing this model before writing any SQL. Translating an ER diagram into tables, primary keys, foreign keys, and constraints is called logical and physical database design. A well-designed schema prevents data anomalies, reduces redundancy, and supports future growth.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Architectural Blueprint",
    body: `Before construction begins, an architect draws blueprints: rooms (entities), their dimensions and features (attributes), and how they connect via corridors and doors (relationships). Nobody builds a house without blueprints. An ER diagram is the database architect's blueprint — drawn before writing a single CREATE TABLE statement. Just as a poorly planned building is hard to expand or fix, a poorly designed database becomes increasingly painful to maintain as data grows.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Entities and Attributes",
      explanation: `An entity is a real-world object or concept that you want to store data about (e.g., Employee, Department, Order). Attributes are the properties of an entity (e.g., emp_id, name, salary). The primary key attribute uniquely identifies each entity instance.`,
      code: `-- Entities become tables; attributes become columns
CREATE TABLE employees (
  emp_id    INT          PRIMARY KEY AUTO_INCREMENT,
  name      VARCHAR(100) NOT NULL,
  salary    DECIMAL(10,2),
  hire_date DATE
);

CREATE TABLE departments (
  dept_id   INT          PRIMARY KEY AUTO_INCREMENT,
  dept_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE orders (
  order_id    INT            PRIMARY KEY AUTO_INCREMENT,
  customer_id INT            NOT NULL,
  amount      DECIMAL(10,2)  NOT NULL,
  order_date  DATE           NOT NULL
);`
    },
    {
      step: 2,
      title: "Relationships and Foreign Keys",
      explanation: `Relationships define how entities associate with each other. A foreign key column in one table references the primary key in another, enforcing referential integrity. The three types of cardinality are One-to-One, One-to-Many, and Many-to-Many.`,
      code: `-- One-to-Many: one department has many employees
ALTER TABLE employees
ADD COLUMN dept_id INT,
ADD CONSTRAINT fk_emp_dept
  FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
  ON DELETE SET NULL
  ON UPDATE CASCADE;

-- Many-to-Many: students and courses require a junction table
CREATE TABLE student_courses (
  student_id INT,
  course_id  INT,
  PRIMARY KEY (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES students(student_id),
  FOREIGN KEY (course_id)  REFERENCES courses(course_id)
);`
    },
    {
      step: 3,
      title: "Cardinality Notation",
      explanation: `Cardinality describes how many instances of one entity relate to how many instances of another. One-to-One (1:1): a person has one passport. One-to-Many (1:N): a department has many employees. Many-to-Many (M:N): a student enrolls in many courses; a course has many students. M:N relationships require a junction (bridge) table.`,
      code: `-- One-to-One: each employee has at most one HR record
CREATE TABLE hr_records (
  hr_id       INT PRIMARY KEY AUTO_INCREMENT,
  emp_id      INT UNIQUE NOT NULL,  -- UNIQUE enforces 1:1
  tax_id      VARCHAR(20),
  FOREIGN KEY (emp_id) REFERENCES employees(emp_id)
);

-- Many-to-Many: orders and products (an order has many products; a product is in many orders)
CREATE TABLE order_items (
  order_id   INT,
  product_id INT,
  quantity   INT NOT NULL DEFAULT 1,
  PRIMARY KEY (order_id, product_id),
  FOREIGN KEY (order_id)   REFERENCES orders(order_id),
  FOREIGN KEY (product_id) REFERENCES products(product_id)
);`
    },
    {
      step: 4,
      title: "Constraints — Enforcing Data Integrity",
      explanation: `Constraints are rules the database enforces automatically. PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK, and DEFAULT are the standard constraint types. They prevent invalid data from entering the database without application-level validation.`,
      code: `CREATE TABLE employees (
  emp_id    INT           PRIMARY KEY AUTO_INCREMENT,
  name      VARCHAR(100)  NOT NULL,                         -- cannot be NULL
  email     VARCHAR(150)  UNIQUE,                           -- no duplicates
  salary    DECIMAL(10,2) CHECK (salary >= 0),              -- non-negative
  dept_id   INT,
  hire_date DATE          DEFAULT (CURRENT_DATE),           -- default today
  FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);`
    },
    {
      step: 5,
      title: "Designing from Requirements",
      explanation: `Given a business requirement — "Track employees, their departments, and the orders they place" — identify entities (Employee, Department, Order), their attributes, and relationships (Employee belongs to Department: 1:N; Employee places Orders: 1:N). Then translate directly to CREATE TABLE statements.`,
      code: `-- Full schema from our running example
CREATE TABLE departments (
  dept_id   INT         PRIMARY KEY AUTO_INCREMENT,
  dept_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE employees (
  emp_id    INT           PRIMARY KEY AUTO_INCREMENT,
  name      VARCHAR(100)  NOT NULL,
  dept_id   INT,
  salary    DECIMAL(10,2) CHECK (salary >= 0),
  hire_date DATE          DEFAULT (CURRENT_DATE),
  FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
    ON DELETE SET NULL
);

CREATE TABLE orders (
  order_id    INT           PRIMARY KEY AUTO_INCREMENT,
  customer_id INT           NOT NULL,
  amount      DECIMAL(10,2) NOT NULL CHECK (amount > 0),
  order_date  DATE          NOT NULL DEFAULT (CURRENT_DATE),
  FOREIGN KEY (customer_id) REFERENCES employees(emp_id)
);`
    }
  ],
  keyTakeaways: [
    "Entities become tables; attributes become columns; primary keys uniquely identify rows.",
    "Foreign keys enforce referential integrity between related tables.",
    "Cardinality (1:1, 1:N, M:N) determines table structure — M:N requires a junction table.",
    "Constraints (NOT NULL, UNIQUE, CHECK, DEFAULT) enforce data rules at the database level.",
    "Always design the ER model before writing CREATE TABLE statements."
  ],
  practiceQuestions: [
    mcq(
      "dbd-mcq-1",
      "What type of relationship requires a junction (bridge) table in SQL?",
      ["Many-to-Many", "One-to-One", "One-to-Many", "Zero-to-Many"],
      0,
      "Many-to-Many relationships cannot be represented directly with a foreign key in either table — they require a separate junction table with foreign keys to both sides."
    ),
    mcq(
      "dbd-mcq-2",
      "Which constraint ensures that a column's value is always present (never NULL)?",
      ["NOT NULL", "UNIQUE", "CHECK", "DEFAULT"],
      0,
      "NOT NULL prevents a column from storing NULL values, making it mandatory."
    ),
    coding(
      "dbd-coding-1",
      "Design and write the CREATE TABLE statements for a simple library system: Books (book_id, title, isbn) and Authors (author_id, name), with a Many-to-Many relationship between them.",
      `-- Create Books table
CREATE TABLE books (
  -- columns and constraints
);

-- Create Authors table
CREATE TABLE authors (
  -- columns and constraints
);

-- Create junction table
CREATE TABLE book_authors (
  -- composite primary key and foreign keys
);`,
      `CREATE TABLE books (
  book_id INT         PRIMARY KEY AUTO_INCREMENT,
  title   VARCHAR(200) NOT NULL,
  isbn    VARCHAR(20)  UNIQUE NOT NULL
);

CREATE TABLE authors (
  author_id INT         PRIMARY KEY AUTO_INCREMENT,
  name      VARCHAR(100) NOT NULL
);

CREATE TABLE book_authors (
  book_id   INT NOT NULL,
  author_id INT NOT NULL,
  PRIMARY KEY (book_id, author_id),
  FOREIGN KEY (book_id)   REFERENCES books(book_id)   ON DELETE CASCADE,
  FOREIGN KEY (author_id) REFERENCES authors(author_id) ON DELETE CASCADE
);`
    )
  ]
};

const TOPIC_NORMALIZATION = {
  id: "normalization",
  title: "Normalization",
  courseId: "sql",
  section: "core",
  prev: "db-design",
  next: "stored-procedures",
  introduction: `Normalization is the process of organizing a database schema to reduce data redundancy and improve data integrity. It proceeds through a series of rules called Normal Forms (1NF, 2NF, 3NF, BCNF), each building on the previous. An unnormalized table might store the same city name hundreds of times for every customer in that city — wasting storage and creating update anomalies (changing the city name requires updating hundreds of rows, and missing one creates inconsistency). Normalization breaks such tables into smaller, related tables linked by foreign keys. Denormalization is the intentional reversal of normalization for read performance, applied when query speed outweighs storage and consistency concerns.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Address Books and City Directories",
    body: `Imagine storing every customer's full address — including the city's zip code and state — directly in the customer record. If a city's zip code changes, you must update thousands of rows. Instead, create a separate Cities table with the correct zip code, and have each customer record reference the city by ID. Now a zip code change requires updating only one row. Normalization applies this same "store facts once, reference by key" principle systematically across all data.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "1NF — First Normal Form",
      explanation: `1NF requires: (1) Each column contains atomic (indivisible) values. (2) No repeating groups or arrays within a row. (3) Each row is unique (has a primary key). A table violates 1NF if a cell contains a comma-separated list or if the same data attribute appears in multiple columns.`,
      code: `-- VIOLATION: storing multiple phone numbers in one cell
-- employees_bad: emp_id | name | phones
-- 1           | Alice | "555-1111, 555-2222"   <- NOT 1NF

-- FIX: separate table for phone numbers
CREATE TABLE employees (
  emp_id INT PRIMARY KEY,
  name   VARCHAR(100) NOT NULL
);

CREATE TABLE employee_phones (
  phone_id INT PRIMARY KEY AUTO_INCREMENT,
  emp_id   INT NOT NULL,
  phone    VARCHAR(20) NOT NULL,
  FOREIGN KEY (emp_id) REFERENCES employees(emp_id)
);`
    },
    {
      step: 2,
      title: "2NF — Second Normal Form",
      explanation: `2NF requires 1NF plus: every non-key attribute must depend on the ENTIRE primary key (no partial dependency). Partial dependency only occurs when the primary key is composite. If a non-key column depends on only part of the composite key, it should move to a separate table.`,
      code: `-- VIOLATION: composite PK is (order_id, product_id)
-- product_name depends only on product_id, NOT the full PK
-- order_items_bad: order_id | product_id | product_name | quantity

-- FIX: move product_name to its own table
CREATE TABLE products (
  product_id   INT         PRIMARY KEY,
  product_name VARCHAR(100) NOT NULL
);

CREATE TABLE order_items (
  order_id   INT NOT NULL,
  product_id INT NOT NULL,
  quantity   INT NOT NULL,
  PRIMARY KEY (order_id, product_id),
  FOREIGN KEY (product_id) REFERENCES products(product_id)
);`
    },
    {
      step: 3,
      title: "3NF — Third Normal Form",
      explanation: `3NF requires 2NF plus: no transitive dependencies. A transitive dependency is when a non-key column A depends on another non-key column B, which depends on the primary key. The fix is to move A and B into a new table with B as the key.`,
      code: `-- VIOLATION: employees table with dept_id and dept_name
-- dept_name depends on dept_id (not on emp_id directly) -> transitive dependency
-- employees_bad: emp_id | name | dept_id | dept_name

-- FIX: move dept_name to departments table
CREATE TABLE departments (
  dept_id   INT         PRIMARY KEY,
  dept_name VARCHAR(100) NOT NULL
);

CREATE TABLE employees (
  emp_id  INT  PRIMARY KEY,
  name    VARCHAR(100),
  dept_id INT,
  FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);
-- Now dept_name is stored once in departments, not repeated for every employee`
    },
    {
      step: 4,
      title: "BCNF — Boyce-Codd Normal Form",
      explanation: `BCNF is a stricter version of 3NF. It requires that for every functional dependency X → Y, X must be a superkey. Most 3NF tables are also in BCNF. BCNF violations are rare and mainly arise in tables with multiple overlapping candidate keys.`,
      code: `-- BCNF example (illustrative): course scheduling
-- courses: student | course | instructor
-- FD1: (student, course) -> instructor (a student takes a course from one instructor)
-- FD2: instructor -> course (an instructor teaches only one course)
-- This violates BCNF because 'instructor' is not a superkey but determines 'course'

-- FIX: decompose
CREATE TABLE instructor_courses (
  instructor VARCHAR(100) PRIMARY KEY,
  course     VARCHAR(100) NOT NULL
);

CREATE TABLE student_instructors (
  student    VARCHAR(100),
  instructor VARCHAR(100),
  PRIMARY KEY (student, instructor),
  FOREIGN KEY (instructor) REFERENCES instructor_courses(instructor)
);`
    },
    {
      step: 5,
      title: "Denormalization — Intentional Redundancy",
      explanation: `Denormalization deliberately introduces redundancy to improve read query performance. Common in data warehouses and reporting databases (OLAP), where reads vastly outnumber writes and complex joins are slow. Strategies include storing precomputed aggregates, duplicating frequently joined columns, or using wide flat tables. The trade-off is harder data maintenance.`,
      code: `-- Normalized: requires join to get dept_name
SELECT e.name, d.dept_name
FROM employees e JOIN departments d ON e.dept_id = d.dept_id;

-- Denormalized: dept_name stored directly in employees (redundancy!)
-- employees_denorm: emp_id | name | dept_id | dept_name
SELECT name, dept_name FROM employees_denorm;  -- no join needed

-- Use denormalization in:
-- - Read-heavy reporting tables
-- - Data warehouse fact/dimension tables
-- - When join performance is a bottleneck at scale`
    }
  ],
  keyTakeaways: [
    "1NF: atomic values, no repeating groups, unique rows with a primary key.",
    "2NF: 1NF + no partial dependencies (every non-key column depends on the whole composite PK).",
    "3NF: 2NF + no transitive dependencies (non-key columns depend only on the PK, not on other non-key columns).",
    "BCNF: every functional dependency X → Y requires X to be a superkey.",
    "Denormalization trades redundancy for read performance — appropriate for reporting/warehouse workloads."
  ],
  practiceQuestions: [
    mcq(
      "norm-mcq-1",
      "A table has composite PK (order_id, product_id). The column 'product_name' depends only on product_id. Which normal form is violated?",
      ["2NF", "1NF", "3NF", "BCNF"],
      0,
      "A partial dependency — where a non-key attribute depends on only part of a composite primary key — violates 2NF."
    ),
    mcq(
      "norm-mcq-2",
      "Storing dept_name in the employees table alongside dept_id violates which normal form?",
      ["3NF", "1NF", "2NF", "BCNF"],
      0,
      "dept_name transitively depends on emp_id through dept_id — a non-key attribute depending on another non-key attribute — violating 3NF."
    ),
    coding(
      "norm-coding-1",
      "The following table is not in 3NF: orders_flat(order_id, customer_id, customer_name, amount, order_date). Write the normalized CREATE TABLE statements to bring it to 3NF.",
      `-- Currently: orders_flat(order_id, customer_id, customer_name, amount, order_date)
-- customer_name depends on customer_id (transitive dependency)

-- Create customers table
CREATE TABLE customers ( ... );

-- Create normalized orders table
CREATE TABLE orders ( ... );`,
      `-- customers table: customer_name depends on customer_id
CREATE TABLE customers (
  customer_id   INT          PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL
);

-- orders table: all columns now depend directly on order_id
CREATE TABLE orders (
  order_id    INT           PRIMARY KEY AUTO_INCREMENT,
  customer_id INT           NOT NULL,
  amount      DECIMAL(10,2) NOT NULL,
  order_date  DATE          NOT NULL,
  FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);`
    )
  ]
};

const TOPIC_STORED_PROCEDURES = {
  id: "stored-procedures",
  title: "Stored Procedures",
  courseId: "sql",
  section: "core",
  prev: "normalization",
  next: "sql-functions",
  introduction: `A stored procedure is a named, precompiled collection of SQL statements stored in the database and executed on demand by calling its name. Procedures can accept input parameters, perform complex logic with loops and conditionals, execute DML operations, and return output values. They centralize business logic at the database layer, reducing redundant SQL in application code and enabling consistent enforcement of rules. Stored procedures also offer performance benefits through precompiled execution plans and reduce network traffic by batching multiple operations into a single call.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Kitchen Recipe Card",
    body: `A stored procedure is like a laminated recipe card in a restaurant kitchen. The chef (developer) writes the recipe once (CREATE PROCEDURE), files it in the kitchen (stores it in the database), and any cook (application) can follow the recipe by name (CALL procedure_name). The cook only needs to know the name and what ingredients to bring (parameters) — not the full recipe details. The recipe is consistent, reusable, and already tested.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "CREATE PROCEDURE — Basic Syntax",
      explanation: `CREATE PROCEDURE defines a new stored procedure. The body is enclosed between BEGIN and END. In MySQL, you must change the delimiter temporarily (e.g., to //) so the semicolons inside the procedure do not end the CREATE statement prematurely.`,
      code: `-- Change delimiter so MySQL doesn't interpret inner semicolons as end-of-statement
DELIMITER //

CREATE PROCEDURE GetAllEmployees()
BEGIN
  SELECT emp_id, name, salary, dept_id
  FROM employees
  ORDER BY name;
END //

DELIMITER ;

-- Call the procedure
CALL GetAllEmployees();`
    },
    {
      step: 2,
      title: "IN Parameters — Passing Values In",
      explanation: `IN parameters receive values from the caller. They act like read-only local variables inside the procedure. Use them to filter or customize the procedure's behaviour based on caller input.`,
      code: `DELIMITER //

CREATE PROCEDURE GetEmployeesByDept(IN p_dept_id INT)
BEGIN
  SELECT emp_id, name, salary
  FROM employees
  WHERE dept_id = p_dept_id
  ORDER BY name;
END //

DELIMITER ;

-- Call with a specific department
CALL GetEmployeesByDept(2);
CALL GetEmployeesByDept(3);`
    },
    {
      step: 3,
      title: "OUT Parameters — Returning Values",
      explanation: `OUT parameters return a value to the caller. The procedure assigns a value to the OUT parameter; the caller reads it after the CALL. Use user-defined variables (prefixed with @) to capture OUT values in MySQL.`,
      code: `DELIMITER //

CREATE PROCEDURE GetEmployeeCount(IN p_dept_id INT, OUT p_count INT)
BEGIN
  SELECT COUNT(*) INTO p_count
  FROM employees
  WHERE dept_id = p_dept_id;
END //

DELIMITER ;

-- Call and capture the OUT parameter
CALL GetEmployeeCount(1, @emp_count);
SELECT @emp_count AS employee_count;`
    },
    {
      step: 4,
      title: "INOUT Parameters and Procedure Logic",
      explanation: `INOUT parameters serve as both input and output — the caller passes a value in, the procedure modifies it, and the modified value is returned. Procedures can also include IF/ELSE, WHILE loops, and variable declarations for complex logic.`,
      code: `DELIMITER //

CREATE PROCEDURE ApplySalaryRaise(
  IN  p_dept_id   INT,
  IN  p_raise_pct DECIMAL(5,2),
  OUT p_updated   INT
)
BEGIN
  UPDATE employees
  SET salary = salary * (1 + p_raise_pct / 100)
  WHERE dept_id = p_dept_id;

  SET p_updated = ROW_COUNT();  -- number of rows affected
END //

DELIMITER ;

-- Apply a 10% raise to department 1
CALL ApplySalaryRaise(1, 10.00, @rows_updated);
SELECT @rows_updated AS employees_updated;`
    },
    {
      step: 5,
      title: "DROP PROCEDURE and Benefits Summary",
      explanation: `DROP PROCEDURE removes a stored procedure from the database. Use IF EXISTS to avoid errors if it doesn't exist. Key benefits over ad-hoc SQL: reusability, precompiled execution plans, reduced network traffic, centralized business logic, and granular security (grant EXECUTE without granting direct table access).`,
      code: `-- Drop a procedure
DROP PROCEDURE IF EXISTS GetAllEmployees;
DROP PROCEDURE IF EXISTS GetEmployeesByDept;

-- Grant execute permission without table access (SQL Server syntax)
-- GRANT EXECUTE ON GetEmployeesByDept TO app_user;

-- Benefits recap:
-- 1. Reusability: write once, call from anywhere
-- 2. Performance: execution plan is cached
-- 3. Security: expose logic without exposing tables
-- 4. Network: one CALL replaces multiple round trips
-- 5. Maintenance: change business logic in one place`
    }
  ],
  keyTakeaways: [
    "Stored procedures are named, reusable collections of SQL stored in the database.",
    "IN parameters pass values in; OUT parameters return values to the caller; INOUT do both.",
    "Use DELIMITER // in MySQL to wrap the procedure body before CREATE PROCEDURE.",
    "Call procedures with CALL procedure_name(args); capture OUT values in @ variables.",
    "Procedures improve reusability, performance, security, and maintainability over ad-hoc SQL."
  ],
  practiceQuestions: [
    mcq(
      "proc-mcq-1",
      "What type of parameter is used to both receive a value from the caller AND return a modified value?",
      ["INOUT", "IN", "OUT", "RETURN"],
      0,
      "INOUT parameters accept an input value and can also return a modified value back to the caller."
    ),
    mcq(
      "proc-mcq-2",
      "Why do you need to change the DELIMITER when creating a stored procedure in MySQL?",
      ["So MySQL doesn't treat the semicolons inside the procedure body as end-of-statement", "To enable stored procedure syntax", "To set the character encoding", "To improve performance"],
      0,
      "MySQL uses semicolons as statement terminators by default. Changing the delimiter prevents it from stopping at the first semicolon inside the procedure body."
    ),
    coding(
      "proc-coding-1",
      "Write a stored procedure called 'GetHighEarners' that accepts a minimum salary as an IN parameter and returns all employees earning at or above that amount (name and salary columns).",
      `DELIMITER //

CREATE PROCEDURE GetHighEarners(IN p_min_salary DECIMAL(10,2))
BEGIN
  -- SELECT name and salary for employees meeting the condition
END //

DELIMITER ;

-- Call the procedure for salaries >= 70000
CALL GetHighEarners(70000);`,
      `DELIMITER //

CREATE PROCEDURE GetHighEarners(IN p_min_salary DECIMAL(10,2))
BEGIN
  SELECT name, salary
  FROM employees
  WHERE salary >= p_min_salary
  ORDER BY salary DESC;
END //

DELIMITER ;

-- Call the procedure
CALL GetHighEarners(70000);`
    )
  ]
};

const TOPIC_SQL_FUNCTIONS = {
  id: "sql-functions",
  title: "User-Defined Functions",
  courseId: "sql",
  section: "core",
  prev: "stored-procedures",
  next: "triggers",
  introduction: `User-Defined Functions (UDFs) allow you to encapsulate reusable SQL logic that returns a single value (scalar function) or a table (table-valued function). Unlike stored procedures, functions can be used directly inside SELECT, WHERE, and JOIN clauses — you call them just like built-in functions such as UPPER() or NOW(). Functions are ideal for encapsulating complex calculations or transformations that you want to reuse across many queries. The key distinction from procedures is that functions must return a value and cannot perform DML (INSERT/UPDATE/DELETE) on base tables in most databases.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Custom Calculator Button",
    body: `Imagine adding a custom button to a calculator labeled "Net Salary" that automatically deducts tax and benefits from gross salary when you press it. You define the formula once (CREATE FUNCTION) and can use it anywhere in your calculations (SELECT net_salary(gross)). Unlike a stored procedure which runs a full workflow, a function is a formula that produces a single answer you can plug into other expressions.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "CREATE FUNCTION — Scalar Functions",
      explanation: `A scalar function returns a single value. Define it with CREATE FUNCTION, specify parameter types, declare the return type with RETURNS, and set the function body between BEGIN and END. DETERMINISTIC means the function always returns the same output for the same input.`,
      code: `DELIMITER //

CREATE FUNCTION CalculateBonus(p_salary DECIMAL(10,2))
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
  DECLARE bonus DECIMAL(10,2);
  IF p_salary >= 80000 THEN
    SET bonus = p_salary * 0.15;
  ELSEIF p_salary >= 50000 THEN
    SET bonus = p_salary * 0.10;
  ELSE
    SET bonus = p_salary * 0.05;
  END IF;
  RETURN bonus;
END //

DELIMITER ;`
    },
    {
      step: 2,
      title: "Using Functions in SELECT",
      explanation: `Once created, scalar functions are called exactly like built-in functions in any SELECT clause, WHERE condition, or ORDER BY. This makes them highly versatile for embedding logic in queries without subqueries.`,
      code: `-- Use the function in a SELECT query
SELECT name,
       salary,
       CalculateBonus(salary) AS bonus,
       salary + CalculateBonus(salary) AS total_compensation
FROM employees;

-- Use in WHERE
SELECT name, salary
FROM employees
WHERE CalculateBonus(salary) > 8000;

-- Use in ORDER BY
SELECT name, salary
FROM employees
ORDER BY CalculateBonus(salary) DESC;`
    },
    {
      step: 3,
      title: "Function with Multiple Parameters",
      explanation: `Functions can accept multiple parameters. They are still restricted to returning a single value (for scalar functions). This allows complex multi-variable calculations to be encapsulated neatly.`,
      code: `DELIMITER //

CREATE FUNCTION YearsEmployed(p_hire_date DATE)
RETURNS INT
DETERMINISTIC
BEGIN
  RETURN TIMESTAMPDIFF(YEAR, p_hire_date, CURDATE());
END //

DELIMITER ;

-- Use in queries
SELECT name, hire_date,
       YearsEmployed(hire_date) AS years_of_service
FROM employees
ORDER BY years_of_service DESC;`
    },
    {
      step: 4,
      title: "Functions vs Stored Procedures",
      explanation: `Key differences: (1) Functions MUST return a value; procedures can optionally return values via OUT parameters. (2) Functions can be called in SQL expressions (SELECT, WHERE); procedures cannot. (3) Functions generally cannot execute DML (INSERT/UPDATE/DELETE); procedures can. (4) Procedures can call functions; the reverse is generally not possible.`,
      code: `-- Functions: used inline in queries
SELECT name, CalculateBonus(salary) AS bonus FROM employees;

-- Procedures: called separately with CALL
CALL GetEmployeesByDept(2);

-- Function: cannot do this (DML not allowed in functions in MySQL)
-- CREATE FUNCTION BadFunction() RETURNS INT
-- BEGIN UPDATE employees SET salary = 0; RETURN 1; END;

-- Procedure: can do DML
-- CREATE PROCEDURE RaiseSalaries() BEGIN UPDATE employees SET salary = salary*1.1; END;`
    },
    {
      step: 5,
      title: "DROP FUNCTION",
      explanation: `DROP FUNCTION removes a user-defined function from the database. Use IF EXISTS to prevent errors when the function doesn't exist. You can also use SHOW CREATE FUNCTION to inspect the function definition.`,
      code: `-- Drop functions safely
DROP FUNCTION IF EXISTS CalculateBonus;
DROP FUNCTION IF EXISTS YearsEmployed;

-- View function definition (MySQL)
SHOW CREATE FUNCTION CalculateBonus;

-- List all functions in the current database (MySQL)
SELECT ROUTINE_NAME, ROUTINE_TYPE
FROM INFORMATION_SCHEMA.ROUTINES
WHERE ROUTINE_SCHEMA = DATABASE()
  AND ROUTINE_TYPE = 'FUNCTION';`
    }
  ],
  keyTakeaways: [
    "Scalar UDFs return a single value and can be used inline in SELECT, WHERE, and ORDER BY.",
    "Functions must always return a value; stored procedures can optionally return values via OUT parameters.",
    "Functions generally cannot execute DML (INSERT/UPDATE/DELETE) on base tables.",
    "Use DETERMINISTIC when the function always returns the same output for the same input.",
    "DROP FUNCTION IF EXISTS safely removes a function without error if it doesn't exist."
  ],
  practiceQuestions: [
    mcq(
      "func-mcq-1",
      "What is the key syntactic difference between calling a stored procedure and calling a user-defined function?",
      ["Functions are called inline in SQL expressions; procedures are called with CALL", "Functions use CALL; procedures are called inline", "There is no difference", "Functions can only be called in WHERE clauses"],
      0,
      "Functions are embedded directly in SQL expressions (SELECT, WHERE, etc.), while stored procedures are invoked using the CALL statement."
    ),
    mcq(
      "func-mcq-2",
      "Which keyword indicates that a function will always return the same result for the same input?",
      ["DETERMINISTIC", "IMMUTABLE", "CONSISTENT", "STABLE"],
      0,
      "DETERMINISTIC tells the database the function output depends only on its inputs, enabling certain optimizations."
    ),
    coding(
      "func-coding-1",
      "Create a scalar function called 'GetSalaryGrade' that takes a salary parameter and returns 'A' if salary >= 80000, 'B' if >= 50000, or 'C' otherwise. Then use it in a SELECT query.",
      `DELIMITER //

CREATE FUNCTION GetSalaryGrade(p_salary DECIMAL(10,2))
RETURNS CHAR(1)
DETERMINISTIC
BEGIN
  -- DECLARE and RETURN logic
END //

DELIMITER ;

-- Use it in a SELECT
SELECT name, salary, GetSalaryGrade(salary) AS grade FROM employees;`,
      `DELIMITER //

CREATE FUNCTION GetSalaryGrade(p_salary DECIMAL(10,2))
RETURNS CHAR(1)
DETERMINISTIC
BEGIN
  DECLARE grade CHAR(1);
  IF p_salary >= 80000 THEN
    SET grade = 'A';
  ELSEIF p_salary >= 50000 THEN
    SET grade = 'B';
  ELSE
    SET grade = 'C';
  END IF;
  RETURN grade;
END //

DELIMITER ;

-- Use the function
SELECT name, salary,
       GetSalaryGrade(salary) AS grade
FROM employees
ORDER BY salary DESC;`
    )
  ]
};

const TOPIC_TRIGGERS = {
  id: "triggers",
  title: "Triggers",
  courseId: "sql",
  section: "core",
  prev: "sql-functions",
  next: null,
  introduction: `A trigger is a stored SQL procedure that automatically executes in response to a specific event on a table — INSERT, UPDATE, or DELETE. Triggers fire either BEFORE or AFTER the triggering event, giving you a chance to validate or modify data before it is saved, or to perform follow-up actions after a change is committed. Triggers are invisible to application code — they run silently at the database level. Common use cases include audit logging (recording who changed what and when), enforcing complex business rules that cannot be expressed as simple constraints, and automatically updating derived or summary data. Use triggers judiciously: they add hidden complexity that can make debugging difficult.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Automatic Alarm System",
    body: `A trigger is like a motion-activated alarm in a warehouse. You don't manually activate it — it fires automatically when someone enters (INSERT event). The alarm can react BEFORE the person fully enters (BEFORE trigger) or AFTER they are already inside (AFTER trigger). The warehouse owner (developer) defines the alarm logic once; the alarm system (database engine) handles the rest. The person entering (the application) may not even know the alarm exists.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "CREATE TRIGGER — Syntax Overview",
      explanation: `A trigger has three defining characteristics: when it fires (BEFORE or AFTER), what event triggers it (INSERT, UPDATE, DELETE), and which table it monitors. The body accesses the new and old row values using the NEW and OLD pseudo-tables (row aliases).`,
      code: `DELIMITER //

CREATE TRIGGER trigger_name
BEFORE INSERT ON employees
FOR EACH ROW
BEGIN
  -- trigger body: access new row values via NEW.column_name
  -- NEW.emp_id, NEW.name, NEW.salary, etc.
END //

DELIMITER ;

-- Trigger timing options: BEFORE | AFTER
-- Trigger events:        INSERT | UPDATE | DELETE
-- FOR EACH ROW: trigger fires once per affected row (row-level trigger)`
    },
    {
      step: 2,
      title: "BEFORE INSERT Trigger — Validation",
      explanation: `BEFORE INSERT triggers fire before a row is written to the table. You can read and modify NEW column values, or raise an error to abort the INSERT. This is ideal for data validation and setting computed default values.`,
      code: `DELIMITER //

-- Enforce minimum salary before any INSERT
CREATE TRIGGER trg_employee_min_salary
BEFORE INSERT ON employees
FOR EACH ROW
BEGIN
  IF NEW.salary < 20000 THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Salary cannot be less than 20000';
  END IF;

  -- Capitalize the first letter of name automatically
  SET NEW.name = CONCAT(UPPER(LEFT(NEW.name, 1)), LOWER(SUBSTRING(NEW.name, 2)));
END //

DELIMITER ;`
    },
    {
      step: 3,
      title: "AFTER INSERT / UPDATE Trigger — Audit Logging",
      explanation: `AFTER triggers run after the database operation completes. They are ideal for audit trails because they have access to the final committed values. You cannot modify NEW in an AFTER trigger, but you can write to other tables.`,
      code: `-- First, create an audit log table
CREATE TABLE employee_audit (
  audit_id    INT PRIMARY KEY AUTO_INCREMENT,
  emp_id      INT,
  action      VARCHAR(10),
  old_salary  DECIMAL(10,2),
  new_salary  DECIMAL(10,2),
  changed_at  DATETIME DEFAULT NOW()
);

DELIMITER //

-- Log every salary change
CREATE TRIGGER trg_salary_audit
AFTER UPDATE ON employees
FOR EACH ROW
BEGIN
  IF OLD.salary <> NEW.salary THEN
    INSERT INTO employee_audit (emp_id, action, old_salary, new_salary)
    VALUES (OLD.emp_id, 'UPDATE', OLD.salary, NEW.salary);
  END IF;
END //

DELIMITER ;`
    },
    {
      step: 4,
      title: "BEFORE DELETE Trigger and OLD Pseudo-Table",
      explanation: `DELETE triggers only have access to OLD (the row being deleted) — there is no NEW row. Use BEFORE DELETE to archive a row before deletion, or to prevent deletion under certain conditions.`,
      code: `-- Archive table for deleted employees
CREATE TABLE employees_archive (
  emp_id      INT,
  name        VARCHAR(100),
  salary      DECIMAL(10,2),
  dept_id     INT,
  hire_date   DATE,
  deleted_at  DATETIME DEFAULT NOW()
);

DELIMITER //

-- Archive before delete
CREATE TRIGGER trg_archive_employee
BEFORE DELETE ON employees
FOR EACH ROW
BEGIN
  INSERT INTO employees_archive (emp_id, name, salary, dept_id, hire_date)
  VALUES (OLD.emp_id, OLD.name, OLD.salary, OLD.dept_id, OLD.hire_date);
END //

DELIMITER ;`
    },
    {
      step: 5,
      title: "DROP TRIGGER and Practical Considerations",
      explanation: `DROP TRIGGER removes a trigger. Use SHOW TRIGGERS to list triggers on a table. Practical cautions: triggers fire silently — developers may be unaware of them, making debugging harder. Avoid triggers that call other triggers (cascading triggers) as they can create complex chains. Use triggers for cross-cutting concerns like audit logs, not for core business logic that belongs in application code.`,
      code: `-- Drop a trigger
DROP TRIGGER IF EXISTS trg_salary_audit;
DROP TRIGGER IF EXISTS trg_archive_employee;

-- List all triggers on employees table (MySQL)
SHOW TRIGGERS LIKE 'employees';

-- Or query the information schema
SELECT TRIGGER_NAME, EVENT_MANIPULATION, ACTION_TIMING
FROM INFORMATION_SCHEMA.TRIGGERS
WHERE EVENT_OBJECT_TABLE = 'employees'
  AND TRIGGER_SCHEMA = DATABASE();

-- Best practices:
-- DO use for: audit logging, enforcing complex constraints, auto-archiving
-- AVOID for: replacing application business logic, complex multi-table chains`
    }
  ],
  keyTakeaways: [
    "Triggers fire automatically on INSERT, UPDATE, or DELETE events — invisible to application code.",
    "BEFORE triggers can modify NEW column values or abort the operation; AFTER triggers cannot.",
    "NEW contains the incoming row data (INSERT/UPDATE); OLD contains the previous row data (UPDATE/DELETE).",
    "Common use cases: audit logging, data validation, auto-archiving deleted records.",
    "Use triggers sparingly — they add hidden complexity and can make debugging difficult."
  ],
  practiceQuestions: [
    mcq(
      "trg-mcq-1",
      "Which pseudo-table is available in a DELETE trigger but NOT in an INSERT trigger?",
      ["OLD", "NEW", "DELETED", "INSERTED"],
      0,
      "OLD contains the row values before deletion or update. For INSERT triggers there is no OLD row — only NEW."
    ),
    mcq(
      "trg-mcq-2",
      "What is the correct timing to use if you want to abort an INSERT based on a validation rule?",
      ["BEFORE INSERT", "AFTER INSERT", "BEFORE DELETE", "AFTER UPDATE"],
      0,
      "A BEFORE INSERT trigger fires before the row is written, allowing you to raise an error and abort the operation before the data reaches the table."
    ),
    coding(
      "trg-coding-1",
      "Write an AFTER INSERT trigger on the orders table that logs every new order to an 'order_audit' table containing order_id, customer_id, amount, and inserted_at timestamp.",
      `-- First create the audit table
CREATE TABLE order_audit (
  audit_id    INT PRIMARY KEY AUTO_INCREMENT,
  order_id    INT,
  customer_id INT,
  amount      DECIMAL(10,2),
  inserted_at DATETIME DEFAULT NOW()
);

DELIMITER //

-- Write the trigger
CREATE TRIGGER trg_order_audit
AFTER INSERT ON orders
FOR EACH ROW
BEGIN
  -- Insert into order_audit using NEW values
END //

DELIMITER ;`,
      `CREATE TABLE order_audit (
  audit_id    INT PRIMARY KEY AUTO_INCREMENT,
  order_id    INT,
  customer_id INT,
  amount      DECIMAL(10,2),
  inserted_at DATETIME DEFAULT NOW()
);

DELIMITER //

CREATE TRIGGER trg_order_audit
AFTER INSERT ON orders
FOR EACH ROW
BEGIN
  INSERT INTO order_audit (order_id, customer_id, amount)
  VALUES (NEW.order_id, NEW.customer_id, NEW.amount);
END //

DELIMITER ;

-- Test it
INSERT INTO orders (order_id, customer_id, amount, order_date)
VALUES (2001, 3, 350.00, CURDATE());

SELECT * FROM order_audit;`
    )
  ]
};

const SQL_CORE_REGISTRY = {
  "sql::core::aggregate-functions": TOPIC_AGGREGATE_FUNCTIONS,
  "sql::core::grouping-data":       TOPIC_GROUPING_DATA,
  "sql::core::string-functions":    TOPIC_STRING_FUNCTIONS,
  "sql::core::date-functions":      TOPIC_DATE_FUNCTIONS,
  "sql::core::conditional-stmts":   TOPIC_CONDITIONAL_STMTS,
  "sql::core::sql-joins":           TOPIC_SQL_JOINS,
  "sql::core::subqueries":          TOPIC_SUBQUERIES,
  "sql::core::exists-in":           TOPIC_EXISTS_IN,
  "sql::core::views":               TOPIC_VIEWS,
  "sql::core::indexes":             TOPIC_INDEXES,
  "sql::core::transactions":        TOPIC_TRANSACTIONS,
  "sql::core::db-design":           TOPIC_DB_DESIGN,
  "sql::core::normalization":       TOPIC_NORMALIZATION,
  "sql::core::stored-procedures":   TOPIC_STORED_PROCEDURES,
  "sql::core::sql-functions":       TOPIC_SQL_FUNCTIONS,
  "sql::core::triggers":            TOPIC_TRIGGERS,
};

export function getSQLCoreContent(courseId, section, topicId) {
  return SQL_CORE_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
