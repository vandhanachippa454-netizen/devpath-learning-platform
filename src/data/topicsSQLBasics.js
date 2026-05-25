const mcq = (id, question, options, answer, explanation) => ({ type: "mcq", id, question, options, answer, explanation });
const coding = (id, question, starterCode, sampleSolution) => ({ type: "coding", id, question, starterCode, sampleSolution });

// ─────────────────────────────────────────────────────────────────────────────
// 1. Introduction to Databases
// ─────────────────────────────────────────────────────────────────────────────
const TOPIC_INTRO_DATABASES = {
  id: "intro-databases",
  title: "Introduction to Databases",
  courseId: "sql",
  section: "basics",
  prev: null,
  next: "db-fundamentals",
  introduction: `Every application you use — from social media to banking — stores and retrieves information, and that information needs to live somewhere reliable. A database is an organized collection of data that can be easily accessed, managed, and updated. Before databases existed, developers stored data in plain files, which quickly became unmanageable as applications grew. Understanding why databases were invented, and what problems they solve, is the foundation of every SQL journey.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Library vs. a Pile of Books",
    body: `Imagine all the world's books thrown randomly in a warehouse — you could spend days searching for a single title. A library, by contrast, organises every book by genre, author, and ISBN, and a librarian can retrieve any title in seconds. Raw data without a database is like that chaotic warehouse; a database is the library with its catalogue system. The catalogue (schema) describes where everything is stored, making retrieval fast, consistent, and predictable.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Data vs. Information",
      explanation: `Data is raw, unprocessed facts — numbers, names, dates — with no inherent meaning on their own. Information is data that has been processed, organised, and interpreted so it is meaningful and useful. For example, "42" is data; "John's age is 42" is information. Databases store data and let you query it to extract information.`,
      code: `-- Raw data stored in a table
-- 42, 'John', '1982-03-15'  → just facts

-- A query turns data into information
SELECT name, age
FROM employees
WHERE age > 40;
-- Result: John | 42  (meaningful information)`,
    },
    {
      step: 2,
      title: "Structured vs. Unstructured Data",
      explanation: `Structured data follows a fixed schema — rows and columns like a spreadsheet. Unstructured data (images, emails, social-media posts) has no predefined format. Semi-structured data (JSON, XML) sits between the two. Relational databases excel at structured data; NoSQL databases handle unstructured and semi-structured data.`,
      code: `-- Structured data: every row matches the same columns
CREATE TABLE employees (
  id       INT,
  name     VARCHAR(100),
  salary   DECIMAL(10,2),
  hire_date DATE
);

-- Unstructured: a résumé PDF or a tweet
-- cannot be directly stored in a relational table`,
    },
    {
      step: 3,
      title: "Why Databases Are Needed",
      explanation: `File-based storage suffers from data redundancy (duplicate copies), inconsistency (copies get out of sync), lack of access control, no concurrent-user support, and poor performance on large datasets. A database management system (DBMS) solves all these problems by centralising data, enforcing consistency, and providing secure, concurrent access.`,
      code: `-- Without a database: same customer stored in two files
-- orders.csv   → "Alice", "alice@email.com"
-- shipping.csv → "Alice", "alice@gmail.com"  (out of sync!)

-- With a database: single source of truth
SELECT c.email
FROM customers c
JOIN orders o ON c.id = o.customer_id
WHERE o.id = 1001;
-- Always returns the latest email — one place to update`,
    },
    {
      step: 4,
      title: "File System vs. Database",
      explanation: `A file system stores data as flat files with no built-in querying, no relationships between files, no transaction support, and no fine-grained security. A DBMS adds a query language (SQL), enforces relationships (foreign keys), supports ACID transactions, provides role-based access control, and optimises retrieval through indexes.`,
      code: `-- File system approach (pseudo-code)
-- Open "employees.txt", read line by line, parse manually

-- Database approach
SELECT e.name, d.department_name
FROM employees e
JOIN departments d ON e.dept_id = d.id
WHERE d.department_name = 'Engineering'
ORDER BY e.name;
-- Declarative, fast, no manual parsing needed`,
    },
  ],
  keyTakeaways: [
    "Data is raw facts; information is processed, meaningful data — databases bridge the gap.",
    "Structured data fits neatly into rows and columns; relational databases are purpose-built for it.",
    "File-based storage introduces redundancy and inconsistency that databases eliminate.",
    "A DBMS provides querying, relationships, transactions, and security that flat files cannot.",
    "SQL is the language used to communicate with relational databases — everything starts here.",
  ],
  practiceQuestions: [
    mcq(
      "intro-db-mcq-1",
      "Which of the following is an example of structured data?",
      [
        "A customer record with fixed columns (id, name, email, phone)",
        "A JPEG photograph uploaded by a user",
        "A free-form customer support email",
        "A JSON document with varying fields per record",
      ],
      0,
      "Structured data has a fixed, predefined schema — exactly like a table row with consistent columns. Images, emails, and variable JSON are unstructured or semi-structured."
    ),
    mcq(
      "intro-db-mcq-2",
      "What is the main disadvantage of storing application data in plain text files?",
      [
        "Files cannot be opened by any program",
        "Data redundancy and lack of concurrent access control",
        "Files are always larger than database tables",
        "Text files cannot store numeric data",
      ],
      1,
      "The primary problems with file-based storage are data redundancy (duplicated data across files), inconsistency, and the inability to handle concurrent users safely."
    ),
    coding(
      "intro-db-coding-1",
      "Write a SELECT query against an `employees` table that retrieves the `name` and `hire_date` columns for all employees hired after January 1, 2020. Order the results by `hire_date` ascending.",
      `-- employees table columns: id, name, salary, hire_date, dept_id

SELECT -- your columns here
FROM employees
WHERE -- your condition here
ORDER BY -- your sort here;`,
      `-- Sample solution
SELECT name, hire_date
FROM employees
WHERE hire_date > '2020-01-01'
ORDER BY hire_date ASC;`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. Database Fundamentals
// ─────────────────────────────────────────────────────────────────────────────
const TOPIC_DB_FUNDAMENTALS = {
  id: "db-fundamentals",
  title: "Database Fundamentals",
  courseId: "sql",
  section: "basics",
  prev: "intro-databases",
  next: "db-components",
  introduction: `A Database Management System (DBMS) is the software layer that sits between users and the raw data files on disk. When that DBMS enforces relationships between tables and guarantees data integrity, it becomes a Relational DBMS (RDBMS). Popular RDBMS products include MySQL, PostgreSQL, Oracle, and Microsoft SQL Server. Understanding the DBMS architecture — how clients talk to the server, who the users are, and what advantages the relational model offers — gives you a mental model for every SQL skill that follows.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Bank and Its Tellers",
    body: `A bank vault (the raw data on disk) is never accessed directly by customers. Instead, tellers (the DBMS) stand between the vault and the public, enforcing rules: you can only withdraw your own money, two tellers won't hand the same cash to two people at once, and every transaction is logged. The bank manager sets up which tellers can do what (roles and permissions). The DBMS plays exactly this role for your data — it is the trusted intermediary that keeps everything safe, consistent, and accessible.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "What Is a DBMS?",
      explanation: `A DBMS (Database Management System) is software that enables users to define, create, maintain, and control access to a database. It abstracts the physical storage of data and exposes a logical view through queries. Examples include MySQL, PostgreSQL, SQLite, Oracle, and Microsoft SQL Server. The DBMS handles file I/O, memory caching, concurrency, and crash recovery so developers do not have to.`,
      code: `-- Interacting with a DBMS through SQL
-- The DBMS translates your SQL into physical file reads/writes

SHOW DATABASES;          -- MySQL: list all databases on the server
\l                        -- PostgreSQL: list all databases
SELECT name FROM sys.databases;  -- SQL Server`,
    },
    {
      step: 2,
      title: "What Is an RDBMS?",
      explanation: `An RDBMS (Relational DBMS) is a DBMS built on the relational model proposed by E.F. Codd in 1970. Data is stored in tables (relations), and tables can be linked by common columns (keys). An RDBMS enforces referential integrity — you cannot have an order that references a non-existent customer. The relational model enables powerful JOIN queries to combine data from multiple tables.`,
      code: `-- Relational model: two related tables
CREATE TABLE departments (
  id   INT PRIMARY KEY,
  name VARCHAR(100)
);

CREATE TABLE employees (
  id      INT PRIMARY KEY,
  name    VARCHAR(100),
  dept_id INT REFERENCES departments(id)  -- enforced relationship
);

-- JOIN across the relationship
SELECT e.name, d.name AS department
FROM employees e
JOIN departments d ON e.dept_id = d.id;`,
    },
    {
      step: 3,
      title: "Advantages of RDBMS",
      explanation: `RDBMS offers several key advantages: (1) Data Integrity — constraints ensure only valid data is stored. (2) Reduced Redundancy — normalisation eliminates duplicate data. (3) ACID Transactions — Atomicity, Consistency, Isolation, Durability guarantee reliable operations. (4) Security — fine-grained GRANT/REVOKE permissions. (5) Scalability — indexes, query optimisers, and replication handle large workloads.`,
      code: `-- ACID example: bank transfer (atomic — both succeed or neither does)
BEGIN;
  UPDATE accounts SET balance = balance - 500 WHERE id = 1;
  UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;  -- both changes saved together

-- If an error occurs before COMMIT:
ROLLBACK;  -- neither change is saved`,
    },
    {
      step: 4,
      title: "Client–Server Architecture",
      explanation: `Most production RDBMS products use a client-server model. The database server process runs continuously, listening on a network port (MySQL default: 3306, PostgreSQL: 5432). Client applications — your Java Spring Boot app, a Python script, or MySQL Workbench — connect over TCP/IP, send SQL queries, and receive result sets. This separation allows many clients to share a single database server concurrently.`,
      code: `-- Connecting from the MySQL CLI client to the server
-- mysql -h 127.0.0.1 -P 3306 -u root -p

-- Connecting from psql (PostgreSQL client)
-- psql -h localhost -p 5432 -U postgres -d mydb

-- Once connected, run SQL normally
SELECT version();   -- confirm connection and server version`,
    },
    {
      step: 5,
      title: "Database Users and Roles",
      explanation: `A production database has several categories of user: (1) Database Administrator (DBA) — full privileges, manages the server. (2) Developers — can CREATE/ALTER tables in dev, SELECT/INSERT in prod. (3) Application users — service accounts with minimal permissions for the running app. (4) Read-only analysts — SELECT only. Assigning least-privilege roles limits damage from bugs or breaches.`,
      code: `-- Create a limited application user (MySQL syntax)
CREATE USER 'app_user'@'%' IDENTIFIED BY 'strong_password';
GRANT SELECT, INSERT, UPDATE, DELETE ON mydb.* TO 'app_user'@'%';

-- Create a read-only analyst user
CREATE USER 'analyst'@'%' IDENTIFIED BY 'analyst_pass';
GRANT SELECT ON mydb.* TO 'analyst'@'%';

-- Revoke a privilege
REVOKE DELETE ON mydb.* FROM 'app_user'@'%';`,
    },
  ],
  keyTakeaways: [
    "A DBMS abstracts physical storage and exposes data through a query interface — SQL in the relational world.",
    "An RDBMS enforces the relational model: tables, keys, and referential integrity between related tables.",
    "ACID transactions (Atomicity, Consistency, Isolation, Durability) make relational databases trustworthy for financial and business data.",
    "Client-server architecture lets many applications share one database server concurrently over a network.",
    "Assigning least-privilege roles to database users is a fundamental security practice.",
  ],
  practiceQuestions: [
    mcq(
      "db-fund-mcq-1",
      "Which property of ACID transactions ensures that if a power failure occurs mid-transaction, the database is not left in a partial state?",
      [
        "Atomicity",
        "Consistency",
        "Isolation",
        "Durability",
      ],
      0,
      "Atomicity means a transaction is all-or-nothing. If the system crashes mid-transaction, the DBMS rolls back any partial changes, leaving the database unchanged."
    ),
    mcq(
      "db-fund-mcq-2",
      "What is the default port for a MySQL database server?",
      ["5432", "1433", "3306", "27017"],
      2,
      "MySQL listens on port 3306 by default. PostgreSQL uses 5432, SQL Server uses 1433, and MongoDB uses 27017."
    ),
    coding(
      "db-fund-coding-1",
      "Create a new database user called `report_user` with read-only (SELECT) access to all tables in the `sales` database. Use MySQL syntax.",
      `-- Create the user with a secure password
CREATE USER ___ IDENTIFIED BY '___';

-- Grant only the necessary privilege
GRANT ___ ON ___ TO ___;`,
      `-- Sample solution
CREATE USER 'report_user'@'%' IDENTIFIED BY 'Report@2024!';
GRANT SELECT ON sales.* TO 'report_user'@'%';`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 3. Database Components
// ─────────────────────────────────────────────────────────────────────────────
const TOPIC_DB_COMPONENTS = {
  id: "db-components",
  title: "Database Components",
  courseId: "sql",
  section: "basics",
  prev: "db-fundamentals",
  next: "sql-keys",
  introduction: `A relational database is made up of a small set of well-defined building blocks: tables, columns, rows, and the schema that describes them all. Mastering these terms is not just vocabulary — each concept maps directly to SQL syntax you will write every day. Once you can visualise a database as a collection of tables with typed columns and individual rows, every SELECT, INSERT, and JOIN you write will feel intuitive.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Spreadsheet Workbook",
    body: `Think of a database as an Excel workbook. Each worksheet is a table. The header row of each worksheet defines the columns (the schema). Every data row beneath the header is a record. The workbook itself (the collection of sheets) is the schema/database. Unlike a spreadsheet, however, a database enforces data types on each column (you cannot put text where a number is expected), supports millions of rows efficiently, and lets you define relationships between sheets so you never need to duplicate data.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Tables",
      explanation: `A table (also called a relation) is the primary storage structure in an RDBMS. It organises data into rows and columns, similar to a grid. Each table represents one entity type — customers, orders, products. Tables are created with CREATE TABLE and must have at least one column. A database typically contains many tables that are linked by keys.`,
      code: `-- Create an employees table
CREATE TABLE employees (
  id        INT           NOT NULL,
  name      VARCHAR(100)  NOT NULL,
  email     VARCHAR(150)  UNIQUE,
  salary    DECIMAL(10,2),
  hire_date DATE,
  dept_id   INT
);

-- See existing tables in MySQL
SHOW TABLES;

-- See table structure
DESCRIBE employees;`,
    },
    {
      step: 2,
      title: "Columns (Fields)",
      explanation: `A column (or field or attribute) defines one property of the entity the table represents. Every column has a name, a data type (INT, VARCHAR, DATE, etc.), and optional constraints (NOT NULL, UNIQUE). The set of column definitions is the table's structure or schema. Choosing the right data type per column is critical — it affects storage size, query performance, and what operations are valid.`,
      code: `-- A table with carefully typed columns
CREATE TABLE products (
  id          INT            PRIMARY KEY,
  sku         CHAR(10)       NOT NULL UNIQUE,   -- fixed-length code
  name        VARCHAR(255)   NOT NULL,
  description TEXT,                             -- long free text
  price       DECIMAL(8,2)   NOT NULL,          -- money: precise
  stock       INT            DEFAULT 0,
  created_at  TIMESTAMP      DEFAULT CURRENT_TIMESTAMP
);`,
    },
    {
      step: 3,
      title: "Rows (Records / Tuples)",
      explanation: `A row (also called a record or tuple) is a single instance of the entity — one employee, one product, one order. Every row must supply a value for each NOT NULL column. Rows are inserted with INSERT INTO and retrieved with SELECT. Each row in a well-designed table can be uniquely identified by its primary key column.`,
      code: `-- Insert individual rows into the employees table
INSERT INTO employees (id, name, email, salary, hire_date, dept_id)
VALUES (1, 'Alice Johnson', 'alice@company.com', 75000.00, '2021-03-15', 2);

INSERT INTO employees (id, name, email, salary, hire_date, dept_id)
VALUES (2, 'Bob Smith',    'bob@company.com',   82000.00, '2019-07-01', 1);

-- Retrieve all rows
SELECT * FROM employees;`,
    },
    {
      step: 4,
      title: "Schema",
      explanation: `A schema is the blueprint of a database — the complete definition of all its tables, columns, data types, constraints, indexes, and relationships. The term is used in two senses: (1) the structure of a single table (its column definitions), and (2) a named namespace inside a database server that groups related tables (e.g., the 'hr' schema holds HR tables, 'finance' holds finance tables). In MySQL, "schema" and "database" are interchangeable.`,
      code: `-- Create a named schema (namespace) — PostgreSQL / SQL Server
CREATE SCHEMA hr;
CREATE SCHEMA finance;

-- Create tables inside specific schemas
CREATE TABLE hr.employees (
  id   INT PRIMARY KEY,
  name VARCHAR(100)
);

CREATE TABLE finance.budgets (
  id     INT PRIMARY KEY,
  amount DECIMAL(15,2)
);

-- Query with schema prefix
SELECT * FROM hr.employees;`,
    },
    {
      step: 5,
      title: "Putting It All Together",
      explanation: `A complete mini-database illustrates how components fit together: the schema defines tables, each table has typed columns, rows populate those tables, and a foreign key column in one table references the primary key of another — creating a relationship. This is the pattern you will use for every real-world application.`,
      code: `-- Mini HR schema: departments + employees
CREATE TABLE departments (
  id   INT          PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE employees (
  id        INT          PRIMARY KEY,
  name      VARCHAR(100) NOT NULL,
  salary    DECIMAL(10,2),
  dept_id   INT,
  FOREIGN KEY (dept_id) REFERENCES departments(id)
);

-- Populate
INSERT INTO departments VALUES (1,'Engineering'),(2,'Marketing');
INSERT INTO employees VALUES (1,'Alice',75000,1),(2,'Bob',82000,1),(3,'Carol',69000,2);

-- Query combining both tables
SELECT e.name, d.name AS dept FROM employees e JOIN departments d ON e.dept_id = d.id;`,
    },
  ],
  keyTakeaways: [
    "A table is the core storage unit — it holds rows of one entity type and is defined by its columns.",
    "Columns have names, data types, and constraints; choosing the right type prevents invalid data from ever entering the system.",
    "Each row is one record uniquely identified by its primary key.",
    "A schema is the structural blueprint of a database — table definitions, types, constraints, and relationships.",
    "Foreign key columns create navigable relationships between tables, enabling powerful JOIN queries.",
  ],
  practiceQuestions: [
    mcq(
      "db-comp-mcq-1",
      "In relational database terminology, what is another name for a 'row'?",
      ["Attribute", "Field", "Record", "Schema"],
      2,
      "A row is also called a record (or tuple). 'Attribute' and 'Field' are synonyms for a column, while 'Schema' refers to the structural blueprint of the database."
    ),
    mcq(
      "db-comp-mcq-2",
      "Which SQL statement would you use to view the column definitions (names, types, constraints) of an existing table called `orders` in MySQL?",
      [
        "DESCRIBE orders;",
        "SELECT SCHEMA FROM orders;",
        "SHOW ROWS orders;",
        "LIST COLUMNS orders;",
      ],
      0,
      "DESCRIBE (or DESC) tablename; is the MySQL command for displaying column definitions. PostgreSQL uses \\d tablename in psql."
    ),
    coding(
      "db-comp-coding-1",
      "Create a `students` table with the following columns: `id` (integer, primary key), `name` (up to 100 characters, not null), `email` (up to 150 characters, unique), `gpa` (decimal with 3 total digits and 2 decimal places), `enrolled_on` (date). Then insert two sample rows.",
      `-- Create the students table
CREATE TABLE students (
  -- define your columns here
);

-- Insert two sample students
INSERT INTO students VALUES (___);
INSERT INTO students VALUES (___);`,
      `-- Sample solution
CREATE TABLE students (
  id          INT           PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  email       VARCHAR(150)  UNIQUE,
  gpa         DECIMAL(3,2),
  enrolled_on DATE
);

INSERT INTO students VALUES (1, 'Diana Prince', 'diana@uni.edu', 3.85, '2022-09-01');
INSERT INTO students VALUES (2, 'Clark Kent',   'clark@uni.edu', 3.72, '2021-09-01');`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 4. Keys in SQL
// ─────────────────────────────────────────────────────────────────────────────
const TOPIC_SQL_KEYS = {
  id: "sql-keys",
  title: "Keys in SQL",
  courseId: "sql",
  section: "basics",
  prev: "db-components",
  next: "db-relationships",
  introduction: `Keys are the cornerstone of relational database design. They uniquely identify rows, enforce data integrity, and establish relationships between tables. Understanding the difference between a Primary Key, Foreign Key, Candidate Key, Composite Key, and Unique Key is essential before you write your first JOIN — because every JOIN is ultimately a key matching another key. Poorly chosen keys lead to duplicate data, broken references, and queries that return incorrect results.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Passports and Visa Stamps",
    body: `Every citizen in a country has a unique passport number — that is their primary key. Your national ID number and your tax ID are also unique identifiers for you — those are candidate keys (either could have been chosen as the primary). When you travel and an immigration officer stamps your passport, that stamp references your passport number — it is like a foreign key. If a company wants to ensure no two employees share an email address, that email acts as a unique key. Keys in SQL work exactly like these real-world unique identifiers: they pin down exactly one person (or row) with no ambiguity.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Primary Key",
      explanation: `A Primary Key (PK) is one or more columns that uniquely identify every row in a table. It must be NOT NULL and UNIQUE — no two rows can share the same PK value. Every table should have exactly one primary key. The DBMS automatically creates an index on the primary key for fast lookups. Common choices are a surrogate integer (auto-increment ID) or a natural key (like a product SKU that is already unique).`,
      code: `-- Surrogate primary key (most common pattern)
CREATE TABLE employees (
  id     INT          AUTO_INCREMENT PRIMARY KEY,  -- MySQL
  name   VARCHAR(100) NOT NULL,
  email  VARCHAR(150) NOT NULL
);

-- PostgreSQL equivalent uses SERIAL or GENERATED
CREATE TABLE employees (
  id     SERIAL       PRIMARY KEY,
  name   VARCHAR(100) NOT NULL,
  email  VARCHAR(150) NOT NULL
);`,
    },
    {
      step: 2,
      title: "Foreign Key",
      explanation: `A Foreign Key (FK) is a column (or set of columns) in one table that references the Primary Key of another table. It enforces referential integrity — you cannot insert a row that references a non-existent parent row, and you cannot delete a parent row that still has child rows (unless ON DELETE CASCADE or similar is set). FKs are what make "relational" databases truly relational.`,
      code: `CREATE TABLE departments (
  id   INT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE employees (
  id      INT AUTO_INCREMENT PRIMARY KEY,
  name    VARCHAR(100) NOT NULL,
  dept_id INT,
  CONSTRAINT fk_dept
    FOREIGN KEY (dept_id) REFERENCES departments(id)
    ON DELETE SET NULL    -- employee stays if dept is deleted
    ON UPDATE CASCADE     -- if dept id changes, update here too
);`,
    },
    {
      step: 3,
      title: "Candidate Key",
      explanation: `A Candidate Key is any column or minimal set of columns that could serve as the Primary Key — it is unique and never null. A table may have multiple candidate keys. The database designer picks one as the Primary Key; the rest become Unique Keys. For example, in an employees table, both \`employee_id\` and \`national_insurance_number\` are candidate keys — each uniquely identifies one employee.`,
      code: `-- employees has two candidate keys: id and national_id
-- We choose id as PK and enforce national_id as UNIQUE
CREATE TABLE employees (
  id          INT         PRIMARY KEY AUTO_INCREMENT,
  national_id CHAR(11)    NOT NULL UNIQUE,   -- candidate key not chosen as PK
  name        VARCHAR(100) NOT NULL,
  email       VARCHAR(150) NOT NULL UNIQUE   -- another candidate key
);`,
    },
    {
      step: 4,
      title: "Composite Key",
      explanation: `A Composite Key is a Primary Key made up of two or more columns together. Neither column alone is unique, but the combination is. Composite keys are natural in junction (bridge) tables that model many-to-many relationships, such as a table recording which students are enrolled in which courses — neither \`student_id\` alone nor \`course_id\` alone is unique, but the pair is.`,
      code: `-- Junction table with a composite primary key
CREATE TABLE enrollments (
  student_id INT NOT NULL,
  course_id  INT NOT NULL,
  enrolled_on DATE,
  grade      CHAR(2),
  PRIMARY KEY (student_id, course_id),   -- composite PK
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (course_id)  REFERENCES courses(id)
);

-- A student can appear many times (different courses)
-- A course can appear many times (different students)
-- But (student_id, course_id) pair is unique`,
    },
    {
      step: 5,
      title: "Unique Key",
      explanation: `A Unique Key constraint ensures all values in a column are distinct, similar to a Primary Key, but with two differences: (1) a table can have multiple unique keys, and (2) a unique key column CAN contain NULL values (and in most databases, multiple NULLs are allowed because NULL is not equal to anything, including itself). Unique keys are ideal for business identifiers like email, username, or product SKU.`,
      code: `CREATE TABLE users (
  id       INT          PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50)  NOT NULL UNIQUE,   -- unique key
  email    VARCHAR(150) NOT NULL UNIQUE,   -- second unique key
  phone    VARCHAR(20)  UNIQUE,            -- nullable unique key
  name     VARCHAR(100) NOT NULL
);

-- This INSERT fails — duplicate email violates UNIQUE constraint
INSERT INTO users (username, email, name)
VALUES ('bob', 'alice@example.com', 'Bob');
-- Error: Duplicate entry 'alice@example.com' for key 'email'`,
    },
  ],
  keyTakeaways: [
    "The Primary Key uniquely identifies every row in a table; it must be NOT NULL and UNIQUE.",
    "A Foreign Key references a Primary Key in another table, enforcing referential integrity across tables.",
    "Candidate Keys are all columns that could be the PK; the one chosen becomes the PK, others become Unique Keys.",
    "Composite Keys use two or more columns together as the primary key — common in junction tables for many-to-many relationships.",
    "Unique Keys enforce column uniqueness like a PK but allow NULLs and can exist multiple times per table.",
  ],
  practiceQuestions: [
    mcq(
      "sql-keys-mcq-1",
      "Which key type allows NULL values in its column while still enforcing uniqueness for non-NULL values?",
      ["Primary Key", "Foreign Key", "Unique Key", "Composite Key"],
      2,
      "A UNIQUE constraint allows multiple NULL values (in most RDBMS) because NULL is not considered equal to anything. A PRIMARY KEY never permits NULLs."
    ),
    mcq(
      "sql-keys-mcq-2",
      "A `course_registrations` table has columns `student_id` and `course_id`. Neither column alone uniquely identifies a row, but together they do. What type of key should be used?",
      [
        "Two separate Primary Keys",
        "A Composite Primary Key on (student_id, course_id)",
        "A Unique Key on student_id only",
        "A Foreign Key on course_id only",
      ],
      1,
      "When two columns together form the unique identifier, a Composite Primary Key spanning both columns is the correct solution."
    ),
    coding(
      "sql-keys-coding-1",
      "Create an `orders` table with: `order_id` as an auto-increment primary key, `order_number` as a unique non-null identifier (VARCHAR 20), `customer_id` as a foreign key referencing `customers(id)`, and `total_amount` as a DECIMAL(10,2).",
      `-- Assume customers table already exists with an id INT PRIMARY KEY

CREATE TABLE orders (
  -- add your columns and constraints here
);`,
      `-- Sample solution
CREATE TABLE orders (
  order_id      INT           AUTO_INCREMENT PRIMARY KEY,
  order_number  VARCHAR(20)   NOT NULL UNIQUE,
  customer_id   INT,
  total_amount  DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  CONSTRAINT fk_customer
    FOREIGN KEY (customer_id) REFERENCES customers(id)
    ON DELETE SET NULL
);`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 5. Database Relationships
// ─────────────────────────────────────────────────────────────────────────────
const TOPIC_DB_RELATIONSHIPS = {
  id: "db-relationships",
  title: "Database Relationships",
  courseId: "sql",
  section: "basics",
  prev: "sql-keys",
  next: "sql-intro",
  introduction: `Real-world data is not isolated — employees belong to departments, orders contain multiple products, and students enrol in many courses. Relational databases model these connections through relationships between tables. There are three fundamental relationship types: One-to-One, One-to-Many, and Many-to-Many. Choosing the right relationship type and implementing it with the correct key structure is one of the most important database design decisions you will make.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: People, Families, and Clubs",
    body: `A person has exactly one passport (One-to-One). A parent can have many children, but each child has one biological mother (One-to-Many). A student can join many clubs, and each club has many members (Many-to-Many). Database relationships mirror these real-world connections exactly. The One-to-Many relationship is the workhorse of relational design — it appears in almost every schema. Many-to-Many always requires a bridge table, just as a club requires a membership register that lists which person joined which club.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "One-to-One Relationship",
      explanation: `In a One-to-One (1:1) relationship, each row in Table A corresponds to exactly one row in Table B, and vice versa. This is less common and is typically used to split a large table for performance or security reasons — for example, storing sensitive employee details (salary, SSN) in a separate table that only HR can access, while the main employees table is readable by all.`,
      code: `CREATE TABLE employees (
  id   INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL
);

-- One-to-one: each employee has at most one confidential record
CREATE TABLE employee_confidential (
  employee_id INT PRIMARY KEY,          -- PK is also FK → enforces 1:1
  salary      DECIMAL(10,2),
  ssn         CHAR(11) UNIQUE,
  FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);`,
    },
    {
      step: 2,
      title: "One-to-Many Relationship",
      explanation: `A One-to-Many (1:N) relationship is the most common type. One row in the parent table can relate to many rows in the child table, but each child row relates to exactly one parent. Implementation: add a foreign key column in the child table pointing to the parent's primary key. Examples: one department has many employees; one customer places many orders; one blog post has many comments.`,
      code: `CREATE TABLE departments (
  id   INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL
);

-- Many employees belong to ONE department
CREATE TABLE employees (
  id      INT          PRIMARY KEY AUTO_INCREMENT,
  name    VARCHAR(100) NOT NULL,
  dept_id INT,
  FOREIGN KEY (dept_id) REFERENCES departments(id)
);

-- Insert sample data
INSERT INTO departments (id, name) VALUES (1,'Engineering'),(2,'Sales');
INSERT INTO employees (name, dept_id) VALUES ('Alice',1),('Bob',1),('Carol',2);

-- Find all employees in Engineering
SELECT e.name FROM employees e
JOIN departments d ON e.dept_id = d.id
WHERE d.name = 'Engineering';`,
    },
    {
      step: 3,
      title: "Many-to-Many Relationship",
      explanation: `A Many-to-Many (M:N) relationship means a row in Table A can relate to many rows in Table B, and a row in Table B can also relate to many rows in Table A. This cannot be modelled with a single foreign key. Instead, a junction table (also called a bridge or associative table) is created with foreign keys to both parent tables. The junction table's composite primary key (or a surrogate key + unique constraint) ensures no duplicate associations.`,
      code: `CREATE TABLE students (
  id   INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE courses (
  id    INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(150) NOT NULL
);

-- Junction table for Many-to-Many
CREATE TABLE student_courses (
  student_id  INT  NOT NULL,
  course_id   INT  NOT NULL,
  enrolled_on DATE NOT NULL DEFAULT (CURRENT_DATE),
  PRIMARY KEY (student_id, course_id),
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  FOREIGN KEY (course_id)  REFERENCES courses(id)  ON DELETE CASCADE
);

-- Alice (id=1) is enrolled in SQL (id=1) and Java (id=2)
INSERT INTO student_courses (student_id, course_id) VALUES (1,1),(1,2);`,
    },
    {
      step: 4,
      title: "Querying Across Relationships",
      explanation: `Once relationships are defined through foreign keys, you use JOIN to query data across tables. The type of relationship determines what data you expect back: a 1:N join returns one parent row for every matching child row; a junction join requires two JOINs to traverse the M:N bridge. Understanding the cardinality of each relationship helps you predict result set size and spot accidental Cartesian products.`,
      code: `-- 1:N — list each employee with their department name
SELECT e.name AS employee, d.name AS department
FROM employees e
JOIN departments d ON e.dept_id = d.id
ORDER BY d.name, e.name;

-- M:N — list each student with all courses they're enrolled in
SELECT s.name AS student, c.title AS course
FROM students s
JOIN student_courses sc ON s.id = sc.student_id
JOIN courses c           ON sc.course_id = c.id
ORDER BY s.name, c.title;`,
    },
  ],
  keyTakeaways: [
    "One-to-One: each row in A matches at most one row in B — implement by making the FK column also the PK in the child table.",
    "One-to-Many is the most common relationship — add a foreign key column in the 'many' side table pointing to the 'one' side.",
    "Many-to-Many requires a junction (bridge) table with foreign keys to both parent tables and a composite primary key.",
    "Every JOIN in SQL is traversing a relationship; understanding cardinality prevents accidental duplicate rows in results.",
    "ON DELETE CASCADE and ON DELETE SET NULL control what happens to child rows when a parent row is deleted.",
  ],
  practiceQuestions: [
    mcq(
      "db-rel-mcq-1",
      "A `customers` table and an `orders` table need to be related. One customer can place many orders. Which relationship type is this, and where does the foreign key go?",
      [
        "Many-to-Many; a junction table is required",
        "One-to-Many; foreign key goes in the orders table",
        "One-to-One; foreign key goes in the customers table",
        "One-to-Many; foreign key goes in the customers table",
      ],
      1,
      "This is a One-to-Many relationship. The foreign key (customer_id) goes in the 'many' side — the orders table — pointing back to customers."
    ),
    mcq(
      "db-rel-mcq-2",
      "Which table structure correctly models a Many-to-Many relationship between `authors` and `books`?",
      [
        "Add an author_id column to books and a book_id column to authors",
        "Create an author_books junction table with author_id and book_id as a composite primary key",
        "Add a books_list TEXT column to the authors table",
        "Make author_id the primary key of the books table",
      ],
      1,
      "Many-to-Many always requires a junction table. Storing a list in a text column violates first normal form, and a single FK column can only point to one parent row."
    ),
    coding(
      "db-rel-coding-1",
      "Create the SQL for a Many-to-Many relationship between `doctors` and `patients`. Each doctor can treat many patients, and each patient can see many doctors. Include a `visit_date` column in the junction table.",
      `-- Create doctors table (id INT PK, name VARCHAR)
-- Create patients table (id INT PK, name VARCHAR)
-- Create junction table doctor_patients with composite PK and visit_date

CREATE TABLE doctors (___);

CREATE TABLE patients (___);

CREATE TABLE doctor_patients (___);`,
      `-- Sample solution
CREATE TABLE doctors (
  id   INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE patients (
  id   INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE doctor_patients (
  doctor_id  INT  NOT NULL,
  patient_id INT  NOT NULL,
  visit_date DATE NOT NULL,
  PRIMARY KEY (doctor_id, patient_id, visit_date),
  FOREIGN KEY (doctor_id)  REFERENCES doctors(id)  ON DELETE CASCADE,
  FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
);`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 6. SQL Introduction
// ─────────────────────────────────────────────────────────────────────────────
const TOPIC_SQL_INTRO = {
  id: "sql-intro",
  title: "SQL Introduction",
  courseId: "sql",
  section: "basics",
  prev: "db-relationships",
  next: "sql-setup",
  introduction: `SQL (Structured Query Language) is the universal language for communicating with relational databases. Developed at IBM in the 1970s, standardised as ANSI SQL, and implemented by every major RDBMS, SQL lets you define data structures, insert and modify data, control access, and query information — all with a human-readable, declarative syntax. Understanding SQL's four major categories (DDL, DML, DCL, TCL) gives you a mental filing system for every SQL command you will ever learn.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: SQL as a Restaurant Order System",
    body: `Imagine a restaurant with a kitchen (the database). DDL is like designing the menu and the kitchen layout — you define what dishes (tables) exist and what ingredients (columns) they contain. DML is the act of placing orders, modifying them, and cancelling them — the day-to-day operations on the data. DCL is the restaurant manager deciding which waiters can take which orders. TCL is the kitchen rule that a multi-course order is either served completely or cancelled entirely — no half-served meals. SQL maps perfectly onto these four roles.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "What Is SQL?",
      explanation: `SQL (Structured Query Language, pronounced "sequel" or "S-Q-L") is a declarative language — you describe what you want, and the DBMS decides how to retrieve it. Unlike procedural languages where you write step-by-step instructions, SQL expresses intent: "give me all employees in Engineering earning over 70 000". SQL is case-insensitive for keywords (SELECT = select), but table and column names may be case-sensitive depending on the OS.`,
      code: `-- SQL is declarative: you say WHAT, not HOW
SELECT name, salary
FROM   employees
WHERE  dept_id = 1
  AND  salary > 70000
ORDER  BY salary DESC;

-- The DBMS optimizer figures out the fastest execution plan
-- You don't write loops or file reads — just describe the result you need`,
    },
    {
      step: 2,
      title: "SQL vs. MySQL (and Other RDBMS)",
      explanation: `SQL is the language; MySQL, PostgreSQL, Oracle, and SQL Server are products (RDBMS engines) that implement SQL. They all support a common ANSI SQL core, but each adds proprietary extensions. For example, MySQL uses AUTO_INCREMENT, PostgreSQL uses SERIAL or GENERATED ALWAYS AS IDENTITY, and SQL Server uses IDENTITY. Learning standard SQL first means your core skills transfer across all platforms.`,
      code: `-- ANSI standard: works everywhere
SELECT name FROM employees WHERE salary > 50000;

-- MySQL specific
INSERT INTO logs SET action='login', ts=NOW();

-- PostgreSQL specific
SELECT name, salary, RANK() OVER (ORDER BY salary DESC) AS rank
FROM employees;

-- SQL Server specific
SELECT TOP 5 name FROM employees ORDER BY salary DESC;

-- Equivalent in MySQL / PostgreSQL
SELECT name FROM employees ORDER BY salary DESC LIMIT 5;`,
    },
    {
      step: 3,
      title: "DDL — Data Definition Language",
      explanation: `DDL commands define and modify the structure (schema) of database objects. They operate on tables, indexes, views, and schemas — not on the data inside them. Key DDL commands: CREATE (create a new object), ALTER (modify an existing object), DROP (permanently delete an object), TRUNCATE (remove all rows and reset the table structure). DDL statements auto-commit in most databases — there is no rollback.`,
      code: `-- CREATE: define a new table
CREATE TABLE departments (
  id   INT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

-- ALTER: add a new column
ALTER TABLE departments ADD COLUMN manager_id INT;

-- DROP: permanently remove the table and all its data
DROP TABLE departments;

-- TRUNCATE: remove all rows but keep the table structure
TRUNCATE TABLE departments;`,
    },
    {
      step: 4,
      title: "DML — Data Manipulation Language",
      explanation: `DML commands operate on the data inside tables. They are the commands you will use most frequently. Key DML commands: SELECT (retrieve rows), INSERT (add new rows), UPDATE (modify existing rows), DELETE (remove rows). Unlike DDL, DML statements participate in transactions — you can ROLLBACK a DELETE before you COMMIT it.`,
      code: `-- SELECT: retrieve data
SELECT id, name, salary FROM employees WHERE dept_id = 2;

-- INSERT: add a new row
INSERT INTO employees (name, salary, dept_id) VALUES ('David', 68000, 2);

-- UPDATE: modify existing data
UPDATE employees SET salary = salary * 1.10 WHERE dept_id = 1;

-- DELETE: remove rows (with WHERE — be careful without it!)
DELETE FROM employees WHERE id = 5;`,
    },
    {
      step: 5,
      title: "DCL & TCL — Access Control and Transactions",
      explanation: `DCL (Data Control Language) manages permissions: GRANT gives privileges to users; REVOKE takes them away. TCL (Transaction Control Language) manages transactions: BEGIN starts a transaction, COMMIT saves all changes, ROLLBACK undoes changes back to the last COMMIT or SAVEPOINT. Together, DCL and TCL handle the security and reliability layers of a production database.`,
      code: `-- DCL: grant SELECT on employees to a read-only user
GRANT SELECT ON employees TO 'analyst'@'%';

-- Revoke INSERT from an app user
REVOKE INSERT ON employees FROM 'app_user'@'%';

-- TCL: transaction example
BEGIN;
  UPDATE accounts SET balance = balance - 200 WHERE id = 1;
  UPDATE accounts SET balance = balance + 200 WHERE id = 2;
COMMIT;  -- both updates are saved permanently

-- If something went wrong:
ROLLBACK;  -- neither update is saved

-- Savepoints
SAVEPOINT before_update;
UPDATE employees SET salary = 99999 WHERE id = 1;
ROLLBACK TO before_update;  -- undo just the last update`,
    },
  ],
  keyTakeaways: [
    "SQL is a declarative language — you describe the desired result, and the DBMS determines the execution plan.",
    "SQL is a standard; MySQL, PostgreSQL, and SQL Server are RDBMS products that implement that standard with extensions.",
    "DDL (CREATE, ALTER, DROP, TRUNCATE) defines schema structure and auto-commits — changes cannot be rolled back.",
    "DML (SELECT, INSERT, UPDATE, DELETE) manipulates data inside tables and participates in transactions.",
    "DCL (GRANT, REVOKE) controls access; TCL (BEGIN, COMMIT, ROLLBACK) controls transaction boundaries.",
  ],
  practiceQuestions: [
    mcq(
      "sql-intro-mcq-1",
      "Which SQL category does the ALTER TABLE command belong to?",
      ["DML (Data Manipulation Language)", "DDL (Data Definition Language)", "DCL (Data Control Language)", "TCL (Transaction Control Language)"],
      1,
      "ALTER TABLE modifies the structure (schema) of an existing table, making it a DDL command. DDL includes CREATE, ALTER, DROP, and TRUNCATE."
    ),
    mcq(
      "sql-intro-mcq-2",
      "A developer runs DELETE FROM employees; without a WHERE clause, then immediately wants to undo the change. Which command can reverse it (assuming the transaction has not been committed)?",
      ["TRUNCATE", "ROLLBACK", "REVOKE", "DROP"],
      1,
      "ROLLBACK undoes all changes made since the last COMMIT within the current transaction. TRUNCATE is a DDL command that auto-commits and cannot be rolled back."
    ),
    coding(
      "sql-intro-coding-1",
      "Write four SQL statements demonstrating one command from each category: DDL (create a table), DML (insert a row), DCL (grant a privilege), TCL (commit a transaction). Use a simple `products` table.",
      `-- DDL: Create a products table with id and name columns
___

-- DML: Insert one product row
___

-- DCL: Grant SELECT on products to 'shop_user'@'%'
___

-- TCL: Commit the transaction
___`,
      `-- Sample solution
-- DDL
CREATE TABLE products (
  id   INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(200) NOT NULL,
  price DECIMAL(8,2) NOT NULL
);

-- DML
INSERT INTO products (name, price) VALUES ('Wireless Keyboard', 49.99);

-- DCL
GRANT SELECT ON products TO 'shop_user'@'%';

-- TCL
COMMIT;`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 7. SQL Environment Setup
// ─────────────────────────────────────────────────────────────────────────────
const TOPIC_SQL_SETUP = {
  id: "sql-setup",
  title: "SQL Environment Setup",
  courseId: "sql",
  section: "basics",
  prev: "sql-intro",
  next: "sql-datatypes",
  introduction: `Before writing your first real SQL query, you need a database server running on your machine and a client tool to connect to it. MySQL and PostgreSQL are the two most popular open-source RDBMS options — MySQL dominates web applications, while PostgreSQL is preferred for complex analytical workloads. Both offer free GUI tools (MySQL Workbench and pgAdmin) that make it easy to explore schemas, run queries, and visualise results. This topic walks you through the setup commands and the first SQL you will run in your new environment.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Setting Up a Workshop",
    body: `Installing a database server is like setting up a workshop: first you bolt down the workbench (install the RDBMS), then you hang your tools on the pegboard (install the GUI client), then you create your first project box to put work into (CREATE DATABASE). You would not start building furniture in an empty room with no tools. Similarly, investing twenty minutes in a proper database setup pays off every time you run a query in a clean, reliable environment.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Installing MySQL",
      explanation: `MySQL Community Edition is free and available at dev.mysql.com/downloads. The installer sets up the MySQL server process (mysqld), the command-line client (mysql), and optionally MySQL Workbench. During installation, you set a root password — keep this secure. After installation, the server starts automatically and listens on port 3306 by default.`,
      code: `-- After installation, connect via the CLI
-- Windows: open Command Prompt or PowerShell
-- mysql -u root -p
-- Enter your root password when prompted

-- Verify the server is running
SELECT VERSION();
-- Returns something like: 8.0.35

-- See all databases on the server
SHOW DATABASES;
-- information_schema, mysql, performance_schema, sys (system DBs)`,
    },
    {
      step: 2,
      title: "Installing PostgreSQL and pgAdmin",
      explanation: `PostgreSQL is available at postgresql.org/download. The installer includes the server, the psql CLI, and optionally pgAdmin 4 (a web-based GUI). The default superuser is 'postgres'. pgAdmin connects to the server over localhost:5432. PostgreSQL stores all server state in a "data directory" and uses pg_ctl to start/stop the server.`,
      code: `-- Connect via psql CLI
-- psql -U postgres

-- Check version
SELECT version();
-- PostgreSQL 16.1 on x86_64-pc-linux-gnu ...

-- List databases
\l

-- Connect to a specific database
\c mydb

-- List tables in current database
\dt`,
    },
    {
      step: 3,
      title: "Creating Your First Database",
      explanation: `After connecting to the server, the first step is to create a dedicated database for your project. Never build tables in the system databases (mysql, postgres, information_schema). Give your database a meaningful name, optionally specify a character set and collation, and then USE it so subsequent commands apply to it.`,
      code: `-- MySQL: create a database with UTF-8 encoding
CREATE DATABASE learning_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Switch to the new database
USE learning_db;

-- Confirm the active database
SELECT DATABASE();  -- returns 'learning_db'

-- PostgreSQL equivalent
CREATE DATABASE learning_db
  ENCODING 'UTF8'
  LC_COLLATE 'en_US.UTF-8'
  LC_CTYPE   'en_US.UTF-8';

\c learning_db   -- psql command to switch`,
    },
    {
      step: 4,
      title: "Creating the Sample Schema for This Course",
      explanation: `Throughout this course we use a consistent employees-departments schema. Setting it up now means every subsequent topic has real data to query. The script below creates the two core tables and inserts sample rows — run it once in your new learning_db database.`,
      code: `USE learning_db;  -- MySQL; skip for PostgreSQL (already connected)

CREATE TABLE departments (
  id   INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE employees (
  id        INT           PRIMARY KEY AUTO_INCREMENT,
  name      VARCHAR(100)  NOT NULL,
  email     VARCHAR(150)  UNIQUE,
  salary    DECIMAL(10,2) NOT NULL DEFAULT 0,
  hire_date DATE,
  dept_id   INT,
  FOREIGN KEY (dept_id) REFERENCES departments(id)
);

INSERT INTO departments (name) VALUES ('Engineering'),('Marketing'),('HR'),('Finance');

INSERT INTO employees (name, email, salary, hire_date, dept_id) VALUES
  ('Alice Johnson', 'alice@co.com',  95000, '2019-03-10', 1),
  ('Bob Smith',     'bob@co.com',    82000, '2020-07-01', 1),
  ('Carol Davis',   'carol@co.com',  75000, '2021-01-15', 2),
  ('David Lee',     'david@co.com',  68000, '2022-09-20', 2),
  ('Eve Martinez',  'eve@co.com',    91000, '2018-11-30', 1),
  ('Frank Wilson',  'frank@co.com',  72000, '2023-02-14', 3);`,
    },
    {
      step: 5,
      title: "Using MySQL Workbench",
      explanation: `MySQL Workbench provides a graphical environment to manage connections, browse the schema tree, write and run SQL in an editor pane, and view results in a grid. Key workflow: (1) Create a connection to localhost:3306 with your root credentials. (2) Open a new Query tab. (3) Select your database from the schema panel or run USE learning_db;. (4) Write SQL and press Ctrl+Shift+Enter to run all, or Ctrl+Enter to run the current statement.`,
      code: `-- Typical Workbench session
USE learning_db;

-- Test that setup is correct
SELECT e.name, e.salary, d.name AS department
FROM employees e
JOIN departments d ON e.dept_id = d.id
ORDER BY e.salary DESC;

-- Expected output (6 rows):
-- Alice Johnson | 95000 | Engineering
-- Eve Martinez  | 91000 | Engineering
-- Bob Smith     | 82000 | Engineering
-- Carol Davis   | 75000 | Marketing
-- Frank Wilson  | 72000 | HR
-- David Lee     | 68000 | Marketing`,
    },
  ],
  keyTakeaways: [
    "MySQL (port 3306) and PostgreSQL (port 5432) are the two most popular free RDBMS options for learning SQL.",
    "Always create a dedicated project database — never build tables inside system databases.",
    "UTF8MB4 (MySQL) / UTF8 (PostgreSQL) character set ensures proper storage of international text and emoji.",
    "MySQL Workbench and pgAdmin provide GUI interfaces that speed up schema exploration and query development.",
    "Establishing a consistent sample schema early lets you focus on SQL syntax rather than data setup throughout your studies.",
  ],
  practiceQuestions: [
    mcq(
      "sql-setup-mcq-1",
      "Which SQL command switches the active database to `learning_db` in MySQL?",
      ["CONNECT learning_db;", "USE learning_db;", "SET DATABASE = learning_db;", "SELECT learning_db;"],
      1,
      "The USE statement selects the active database for subsequent SQL commands in MySQL. PostgreSQL uses the \\c command in psql."
    ),
    mcq(
      "sql-setup-mcq-2",
      "What is the default port on which a MySQL server listens for connections?",
      ["5432", "1521", "3306", "27017"],
      2,
      "MySQL defaults to port 3306. PostgreSQL uses 5432, Oracle uses 1521, and MongoDB uses 27017."
    ),
    coding(
      "sql-setup-coding-1",
      "Write the SQL to create a new database called `shop_db` with UTF-8 encoding (MySQL syntax), switch to it, and create a `categories` table with `id` (auto-increment PK) and `name` (VARCHAR 100, NOT NULL) columns.",
      `-- Create the database with UTF-8 encoding
CREATE DATABASE ___ CHARACTER SET ___ COLLATE ___;

-- Switch to the database
USE ___;

-- Create the categories table
CREATE TABLE categories (
  ___
);`,
      `-- Sample solution
CREATE DATABASE shop_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE shop_db;

CREATE TABLE categories (
  id   INT          PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL
);`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 8. SQL Data Types
// ─────────────────────────────────────────────────────────────────────────────
const TOPIC_SQL_DATATYPES = {
  id: "sql-datatypes",
  title: "SQL Data Types",
  courseId: "sql",
  section: "basics",
  prev: "sql-setup",
  next: "ddl-commands",
  introduction: `Choosing the right data type for each column is one of the most impactful design decisions in database work. The data type determines what values are valid, how much disk space is consumed, how quickly the column can be indexed and searched, and what arithmetic or string operations can be applied. SQL provides three main families of types: numeric, character/string, and date-time. Picking VARCHAR(500) when CHAR(10) would suffice, or using FLOAT for monetary values, are classic mistakes that silently corrupt data or kill query performance.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Filing Cabinet Drawers",
    body: `Think of data types as different types of filing cabinet drawers. A small drawer (TINYINT) is perfect for storing a rating from 1 to 5 — using a huge drawer (BIGINT) for the same purpose wastes space and costs more. A fireproof drawer (DATE) is designed specifically for dates and rejects anything that is not a valid calendar date. A variable-size accordion folder (VARCHAR) expands to fit whatever text you put in it, while a fixed-size envelope (CHAR) always takes up the same space regardless of content. Using the right container for each type of information keeps your filing system efficient and accurate.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Numeric Types",
      explanation: `SQL numeric types are divided into exact integers (INT, BIGINT, SMALLINT, TINYINT) and approximate/exact decimals (FLOAT, DOUBLE, DECIMAL). Use integers for counts and IDs. Use DECIMAL(precision, scale) for money — it stores exact values with no floating-point rounding error. Use FLOAT/DOUBLE only for scientific measurements where approximate values are acceptable. BIGINT is needed for very large numbers like Twitter-style snowflake IDs.`,
      code: `CREATE TABLE products (
  id          INT            PRIMARY KEY AUTO_INCREMENT,  -- up to 2.1 billion
  sku         INT            UNSIGNED,    -- no negatives, 0–4.2 billion
  name        VARCHAR(200)   NOT NULL,
  price       DECIMAL(10,2)  NOT NULL,    -- exact: 99999999.99 max
  weight_kg   FLOAT,                      -- approximate: 1.234 kg
  stock       SMALLINT       DEFAULT 0,   -- –32768 to 32767
  rating      TINYINT        DEFAULT 0,   -- –128 to 127 (use for 1–5)
  view_count  BIGINT         DEFAULT 0    -- very large counters
);

-- DECIMAL(10,2): 10 total digits, 2 after the decimal point
-- Stores values like 12345678.90 — perfect for prices`,
    },
    {
      step: 2,
      title: "Character / String Types",
      explanation: `CHAR(n) is fixed-length — it always occupies n bytes regardless of actual content (padded with spaces). Use CHAR for data with a fixed known length like country codes or phone extensions. VARCHAR(n) is variable-length — it stores only the actual characters plus 1–2 bytes of overhead. Use VARCHAR for names, emails, and descriptions. TEXT (and its variants TINYTEXT, MEDIUMTEXT, LONGTEXT) stores large amounts of text — up to 4 GB — but cannot be fully indexed and should not be used for short strings.`,
      code: `CREATE TABLE employees (
  id          INT          PRIMARY KEY AUTO_INCREMENT,
  name        VARCHAR(100) NOT NULL,    -- variable: 'Alice' uses 5 bytes
  gender      CHAR(1),                  -- fixed: 'M' or 'F', always 1 byte
  country     CHAR(2),                  -- fixed: 'US', 'GB', 'IN'
  email       VARCHAR(150) UNIQUE,
  bio         TEXT,                     -- long free text, no length limit
  notes       VARCHAR(500)              -- medium text, can be indexed
);

-- CHAR(2) for country code: always 2 bytes
-- VARCHAR(100) for name: 'Bob' = 3 bytes + overhead (not 100 bytes)`,
    },
    {
      step: 3,
      title: "Date and Time Types",
      explanation: `DATE stores calendar dates ('YYYY-MM-DD'). TIME stores time of day ('HH:MM:SS'). DATETIME stores both date and time ('YYYY-MM-DD HH:MM:SS'), with no timezone information. TIMESTAMP also stores date + time but is stored in UTC and converted to the session timezone on retrieval — ideal for "created at / updated at" audit columns. YEAR stores a 4-digit year. Always use DATETIME or TIMESTAMP over storing dates as VARCHAR to enable date arithmetic and range queries.`,
      code: `CREATE TABLE events (
  id          INT        PRIMARY KEY AUTO_INCREMENT,
  title       VARCHAR(200) NOT NULL,
  event_date  DATE       NOT NULL,                         -- '2024-12-25'
  start_time  TIME,                                        -- '09:00:00'
  created_at  TIMESTAMP  DEFAULT CURRENT_TIMESTAMP,        -- auto-set on INSERT
  updated_at  TIMESTAMP  DEFAULT CURRENT_TIMESTAMP
                         ON UPDATE CURRENT_TIMESTAMP,      -- auto-set on UPDATE
  event_year  YEAR                                         -- 2024
);

-- Date arithmetic — employees hired in the last 90 days
SELECT name, hire_date
FROM employees
WHERE hire_date >= DATE_SUB(CURRENT_DATE, INTERVAL 90 DAY);`,
    },
    {
      step: 4,
      title: "Other Useful Types",
      explanation: `BOOLEAN (or BOOL) stores TRUE/FALSE — in MySQL it is an alias for TINYINT(1) where 1=true, 0=false. ENUM restricts a column to a predefined list of string values, saving space and preventing invalid entries. JSON (supported in MySQL 5.7+ and PostgreSQL) stores semi-structured data with native querying. BLOB stores binary data (images, files) — generally better to store files in object storage and only keep the URL in the database.`,
      code: `CREATE TABLE articles (
  id         INT          PRIMARY KEY AUTO_INCREMENT,
  title      VARCHAR(255) NOT NULL,
  is_published BOOLEAN    DEFAULT FALSE,
  status     ENUM('draft','review','published','archived') DEFAULT 'draft',
  tags       JSON,                       -- ["sql","tutorial","beginner"]
  thumbnail  VARCHAR(500)                -- URL to image, not the image itself
);

-- Query JSON field (MySQL 5.7+)
SELECT title
FROM articles
WHERE JSON_CONTAINS(tags, '"sql"');`,
    },
  ],
  keyTakeaways: [
    "Use DECIMAL(p,s) for monetary values — FLOAT and DOUBLE introduce rounding errors unsuitable for financial data.",
    "CHAR(n) is fixed-length (fast for short, fixed codes); VARCHAR(n) is variable-length (efficient for names and emails).",
    "DATE, DATETIME, and TIMESTAMP are purpose-built for temporal data — never store dates as strings.",
    "TIMESTAMP automatically converts to/from UTC making it ideal for 'created_at' / 'updated_at' audit columns.",
    "ENUM provides a validated pick-list that prevents invalid status values and saves storage compared to VARCHAR.",
  ],
  practiceQuestions: [
    mcq(
      "sql-dt-mcq-1",
      "Which data type should be used to store a product price that must show exactly two decimal places with no rounding errors?",
      ["FLOAT", "DOUBLE", "DECIMAL(10,2)", "INT"],
      2,
      "DECIMAL stores exact decimal values, making it correct for monetary amounts. FLOAT and DOUBLE use binary floating-point representation which can introduce rounding errors (e.g., 0.1 + 0.2 ≠ 0.3 exactly)."
    ),
    mcq(
      "sql-dt-mcq-2",
      "A column stores two-letter country codes like 'US', 'IN', 'GB'. Which data type is most appropriate?",
      ["VARCHAR(2)", "CHAR(2)", "TEXT", "SMALLINT"],
      1,
      "CHAR(n) is optimal for fixed-length strings. Country codes are always exactly 2 characters, so CHAR(2) wastes no space and is marginally faster to compare than VARCHAR(2)."
    ),
    coding(
      "sql-dt-coding-1",
      "Create an `orders` table with appropriate data types: `id` (auto-increment PK), `order_number` (fixed 10-char unique code), `customer_name` (up to 100 chars, required), `total_price` (exact decimal, 2dp), `status` (one of: pending, processing, shipped, delivered), `order_date` (date only), `created_at` (timestamp, auto-set on insert).",
      `CREATE TABLE orders (
  -- define each column with the most appropriate data type
);`,
      `-- Sample solution
CREATE TABLE orders (
  id            INT            PRIMARY KEY AUTO_INCREMENT,
  order_number  CHAR(10)       NOT NULL UNIQUE,
  customer_name VARCHAR(100)   NOT NULL,
  total_price   DECIMAL(10,2)  NOT NULL DEFAULT 0.00,
  status        ENUM('pending','processing','shipped','delivered') DEFAULT 'pending',
  order_date    DATE           NOT NULL,
  created_at    TIMESTAMP      DEFAULT CURRENT_TIMESTAMP
);`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 9. DDL Commands
// ─────────────────────────────────────────────────────────────────────────────
const TOPIC_DDL_COMMANDS = {
  id: "ddl-commands",
  title: "DDL Commands",
  courseId: "sql",
  section: "basics",
  prev: "sql-datatypes",
  next: "dml-commands",
  introduction: `DDL (Data Definition Language) commands shape the structure of your database — they create, modify, and delete the containers that hold your data. Unlike DML commands which operate on rows, DDL commands operate on schemas: databases, tables, columns, indexes, and views. Because most DDL statements auto-commit in popular RDBMS engines, they cannot be rolled back — executing DROP TABLE is permanent unless you have a backup. Understanding CREATE, ALTER, DROP, and TRUNCATE with precision protects your data and keeps your schema evolving cleanly.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Construction and Renovation",
    body: `DDL commands are the construction crew, not the tenants. CREATE TABLE is like building a new office room — you lay out walls (columns), set the room's purpose (data types), and install locks (constraints). ALTER TABLE is the renovation crew that knocks down a wall, adds a window, or renames a room without moving the furniture inside. DROP TABLE is the demolition team — once that building is down, everything in it is gone. TRUNCATE is a deep clean that removes all the furniture (data) but leaves the building (structure) intact for new occupants.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "CREATE DATABASE and CREATE TABLE",
      explanation: `CREATE DATABASE creates a new, empty database namespace on the server. CREATE TABLE defines a new table with its column names, types, and constraints. Column constraints (NOT NULL, UNIQUE, DEFAULT, CHECK) are defined inline or as separate CONSTRAINT clauses. Table-level constraints (composite primary keys, multi-column unique constraints, foreign keys) must appear as separate CONSTRAINT lines.`,
      code: `-- Create a database
CREATE DATABASE IF NOT EXISTS company_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE company_db;

-- Create a table with various constraints
CREATE TABLE employees (
  id         INT           NOT NULL AUTO_INCREMENT,
  name       VARCHAR(100)  NOT NULL,
  email      VARCHAR(150)  NOT NULL,
  salary     DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  hire_date  DATE          NOT NULL,
  dept_id    INT,
  CONSTRAINT pk_employees PRIMARY KEY (id),
  CONSTRAINT uq_email     UNIQUE (email),
  CONSTRAINT fk_dept      FOREIGN KEY (dept_id) REFERENCES departments(id)
);`,
    },
    {
      step: 2,
      title: "ALTER TABLE — ADD Column",
      explanation: `ALTER TABLE modifies an existing table's structure without affecting the data already in it. ADD COLUMN appends a new column to the table. The new column is NULL (or takes its DEFAULT value) for all existing rows unless you specify NOT NULL with a DEFAULT — otherwise the statement fails if there are existing rows and no default.`,
      code: `-- Add a single column
ALTER TABLE employees
ADD COLUMN phone VARCHAR(20);

-- Add a column with a default value (safe for tables with existing rows)
ALTER TABLE employees
ADD COLUMN is_active BOOLEAN NOT NULL DEFAULT TRUE;

-- Add a column at a specific position (MySQL only)
ALTER TABLE employees
ADD COLUMN middle_name VARCHAR(50) AFTER name;

-- Add multiple columns in one statement
ALTER TABLE employees
ADD COLUMN linkedin_url VARCHAR(255),
ADD COLUMN github_url   VARCHAR(255);`,
    },
    {
      step: 3,
      title: "ALTER TABLE — MODIFY and RENAME Column",
      explanation: `MODIFY COLUMN changes the data type or constraints of an existing column. RENAME COLUMN gives an existing column a new name without changing its data. Be careful when narrowing a data type (e.g., VARCHAR(200) to VARCHAR(50)) — existing data that is too long will cause the statement to fail or be truncated depending on SQL mode.`,
      code: `-- Change data type (widening is safe; narrowing may fail)
ALTER TABLE employees
MODIFY COLUMN phone VARCHAR(30);  -- was VARCHAR(20)

-- Add a NOT NULL constraint (fails if any row has NULL in that column)
ALTER TABLE employees
MODIFY COLUMN salary DECIMAL(12,2) NOT NULL DEFAULT 0.00;

-- Rename a column (MySQL 8.0+ / PostgreSQL)
ALTER TABLE employees
RENAME COLUMN phone TO phone_number;

-- Change column type AND rename in one step (MySQL)
ALTER TABLE employees
CHANGE COLUMN phone phone_number VARCHAR(30);`,
    },
    {
      step: 4,
      title: "ALTER TABLE — DROP Column and DROP TABLE",
      explanation: `DROP COLUMN permanently removes a column and all its data from every row. DROP TABLE permanently deletes the entire table — structure and data alike. Both operations auto-commit and cannot be rolled back. Always confirm with SELECT * FROM table LIMIT 5 before dropping to ensure you are targeting the right object. Use IF EXISTS to prevent errors when the object may not exist.`,
      code: `-- Drop a single column
ALTER TABLE employees
DROP COLUMN middle_name;

-- Drop a table permanently
DROP TABLE IF EXISTS temp_import_data;

-- Drop multiple tables
DROP TABLE IF EXISTS orders, order_items, shipping;

-- Drop a database (removes ALL tables inside it — extreme caution)
DROP DATABASE IF EXISTS old_project_db;`,
    },
    {
      step: 5,
      title: "TRUNCATE TABLE",
      explanation: `TRUNCATE TABLE removes all rows from a table instantly and resets any AUTO_INCREMENT counter back to 1. It is faster than DELETE FROM table (which removes rows one by one and logs each deletion) because TRUNCATE deallocates the data pages. TRUNCATE is a DDL command — it auto-commits, cannot be rolled back, and (in most databases) cannot be used on tables that have foreign key references from other tables.`,
      code: `-- TRUNCATE: remove all rows, reset auto-increment
TRUNCATE TABLE employees;

-- Compare with DELETE (slower, can be rolled back, does not reset counter)
BEGIN;
DELETE FROM employees;
ROLLBACK;  -- rows come back!

-- TRUNCATE vs DELETE performance
-- TRUNCATE: O(1) — deallocates pages immediately
-- DELETE without WHERE: O(n) — logs every row deletion

-- Check auto-increment was reset
INSERT INTO employees (name, email, salary, hire_date)
VALUES ('New Start', 'new@co.com', 50000, CURRENT_DATE);
SELECT id FROM employees;  -- id = 1 again after TRUNCATE`,
    },
  ],
  keyTakeaways: [
    "DDL commands (CREATE, ALTER, DROP, TRUNCATE) define schema structure and auto-commit — changes cannot be rolled back.",
    "ALTER TABLE ADD COLUMN is safe for existing data if the new column has a DEFAULT value or allows NULL.",
    "MODIFY COLUMN can narrow a data type, but this will fail if existing data does not fit the narrower type.",
    "DROP TABLE and DROP COLUMN are permanent — always verify the target with a SELECT before dropping in production.",
    "TRUNCATE is faster than DELETE for clearing all rows and resets the AUTO_INCREMENT counter, but cannot be rolled back.",
  ],
  practiceQuestions: [
    mcq(
      "ddl-mcq-1",
      "You need to add a `status` column with a default value of 'active' to an existing `users` table that has 10,000 rows. Which statement is correct and will not fail?",
      [
        "ALTER TABLE users ADD COLUMN status VARCHAR(20) NOT NULL;",
        "ALTER TABLE users ADD COLUMN status VARCHAR(20) NOT NULL DEFAULT 'active';",
        "ALTER TABLE users MODIFY COLUMN status VARCHAR(20) DEFAULT 'active';",
        "CREATE COLUMN status VARCHAR(20) IN users;",
      ],
      1,
      "Adding a NOT NULL column to a table with existing rows requires a DEFAULT value; otherwise the DBMS cannot determine what to put in that column for existing rows."
    ),
    mcq(
      "ddl-mcq-2",
      "What is the key difference between TRUNCATE TABLE and DELETE FROM table (without a WHERE clause)?",
      [
        "TRUNCATE removes the table structure; DELETE only removes rows",
        "TRUNCATE is a DDL command that auto-commits and resets AUTO_INCREMENT; DELETE is DML and can be rolled back",
        "DELETE is faster than TRUNCATE for large tables",
        "TRUNCATE can be used on tables with foreign key constraints",
      ],
      1,
      "TRUNCATE is DDL — it auto-commits, resets AUTO_INCREMENT, and cannot be rolled back. DELETE is DML — it participates in transactions and can be rolled back before COMMIT."
    ),
    coding(
      "ddl-coding-1",
      "The `employees` table currently has columns: id, name, email, salary, hire_date, dept_id. Write ALTER TABLE statements to: (1) add a `phone` VARCHAR(20) column, (2) rename `salary` to `annual_salary`, (3) drop the `phone` column you just added.",
      `-- 1. Add phone column
ALTER TABLE employees ___;

-- 2. Rename salary to annual_salary (MySQL 8.0+ syntax)
ALTER TABLE employees ___;

-- 3. Drop the phone column
ALTER TABLE employees ___;`,
      `-- Sample solution
-- 1. Add phone column
ALTER TABLE employees
ADD COLUMN phone VARCHAR(20);

-- 2. Rename salary to annual_salary
ALTER TABLE employees
RENAME COLUMN salary TO annual_salary;

-- 3. Drop the phone column
ALTER TABLE employees
DROP COLUMN phone;`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 10. DML Commands
// ─────────────────────────────────────────────────────────────────────────────
const TOPIC_DML_COMMANDS = {
  id: "dml-commands",
  title: "DML Commands",
  courseId: "sql",
  section: "basics",
  prev: "ddl-commands",
  next: "filtering-data",
  introduction: `DML (Data Manipulation Language) commands are the day-to-day workhorses of SQL — they insert new records, retrieve existing ones, update values, and delete rows. If DDL is about building the warehouse, DML is about stocking shelves, taking inventory, repricing goods, and removing discontinued items. Unlike DDL, DML participates in transactions, which means you can preview changes and roll them back before committing. Mastering INSERT, SELECT, UPDATE, and DELETE on real tables is the fastest path to becoming productive with SQL.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Hotel Front Desk",
    body: `A hotel's reservation system perfectly maps to DML commands. INSERT INTO is a new guest checking in — a new row is added to the reservations table. SELECT is the front-desk agent looking up a booking: "show me all guests arriving today". UPDATE is a guest requesting a room change — one row is modified. DELETE is a cancellation — that row is removed. The front desk would never cancel every reservation at once without a filter (DELETE without WHERE) — and neither should you.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "INSERT INTO",
      explanation: `INSERT INTO adds one or more new rows to a table. The column list (optional but strongly recommended) specifies which columns you are supplying values for — any omitted columns receive their DEFAULT value or NULL. Multi-row INSERT is far more efficient than running individual INSERT statements in a loop. INSERT ... SELECT copies rows from another table or query directly into the target.`,
      code: `USE learning_db;

-- Single row insert (explicit column list)
INSERT INTO employees (name, email, salary, hire_date, dept_id)
VALUES ('Grace Hopper', 'grace@co.com', 105000, '2020-01-10', 1);

-- Multi-row insert (one round trip to the server)
INSERT INTO employees (name, email, salary, hire_date, dept_id)
VALUES
  ('Henry Ford',  'henry@co.com', 78000, '2021-05-20', 2),
  ('Irene Adler', 'irene@co.com', 83000, '2022-03-15', 3);

-- INSERT ... SELECT: copy from another table
INSERT INTO employees_archive (name, email, salary, hire_date, dept_id)
SELECT name, email, salary, hire_date, dept_id
FROM employees
WHERE hire_date < '2020-01-01';`,
    },
    {
      step: 2,
      title: "SELECT",
      explanation: `SELECT is the most-used SQL command — it retrieves rows from one or more tables. The basic anatomy is: SELECT columns FROM table WHERE condition. The asterisk (*) selects all columns — fine for exploration but avoid in production code (schema changes can break applications). Column aliases (AS) rename output columns for readability. DISTINCT removes duplicate rows from the result.`,
      code: `-- Select all columns
SELECT * FROM employees;

-- Select specific columns
SELECT name, salary FROM employees;

-- Column alias
SELECT name AS employee_name, salary AS annual_pay
FROM employees;

-- DISTINCT: unique department IDs present in employees
SELECT DISTINCT dept_id FROM employees;

-- Calculated column
SELECT name, salary, salary / 12 AS monthly_salary
FROM employees;`,
    },
    {
      step: 3,
      title: "UPDATE SET",
      explanation: `UPDATE modifies column values in existing rows. Always include a WHERE clause — an UPDATE without WHERE changes every row in the table (sometimes intentional, but usually catastrophic). You can update multiple columns in one statement. Use a BEGIN/ROLLBACK pattern in development to preview the effect of an UPDATE before committing it.`,
      code: `-- Update one column for a specific row
UPDATE employees
SET salary = 100000
WHERE id = 1;

-- Update multiple columns at once
UPDATE employees
SET salary    = salary * 1.05,
    hire_date = hire_date   -- unchanged, just illustrating multi-column
WHERE dept_id = 1;  -- give Engineering a 5% raise

-- Safe UPDATE workflow: preview first
SELECT id, name, salary FROM employees WHERE dept_id = 1;
-- Confirm the rows, then run:
UPDATE employees SET salary = salary * 1.05 WHERE dept_id = 1;
COMMIT;`,
    },
    {
      step: 4,
      title: "DELETE FROM",
      explanation: `DELETE removes rows that match a WHERE condition. Without WHERE, every row is deleted (the table is emptied but the structure remains). Unlike TRUNCATE, DELETE is transactional and can be rolled back. DELETE also fires BEFORE DELETE and AFTER DELETE triggers, which can cascade side-effects. For large bulk deletes, consider batching (DELETE ... LIMIT 1000 in a loop) to avoid locking the table for extended periods.`,
      code: `-- Delete a specific row
DELETE FROM employees
WHERE id = 7;

-- Delete rows matching a condition
DELETE FROM employees
WHERE hire_date < '2018-01-01' AND dept_id = 3;

-- Preview before deleting (use SELECT with same WHERE)
SELECT * FROM employees
WHERE hire_date < '2018-01-01' AND dept_id = 3;
-- Satisfied? Now run:
DELETE FROM employees
WHERE hire_date < '2018-01-01' AND dept_id = 3;

-- Safe with transaction
BEGIN;
DELETE FROM employees WHERE dept_id = 4;
-- Check: SELECT * FROM employees;
ROLLBACK;  -- or COMMIT if correct`,
    },
    {
      step: 5,
      title: "Combining DML — A Practical Workflow",
      explanation: `Real applications combine all four DML commands. A typical "update employee record" workflow might: SELECT to confirm the employee exists, UPDATE to change the salary, then SELECT again to verify. A typical "process order" workflow: SELECT inventory to confirm stock, INSERT a new order row, UPDATE stock count, and COMMIT the whole transaction. Wrapping related DML in a transaction ensures atomicity.`,
      code: `-- Practical workflow: hire a new employee and assign to a department
BEGIN;

-- 1. Verify department exists
SELECT id, name FROM departments WHERE name = 'Engineering';
-- Returns: 1 | Engineering

-- 2. Insert new employee
INSERT INTO employees (name, email, salary, hire_date, dept_id)
VALUES ('Julia Roberts', 'julia@co.com', 90000, CURRENT_DATE, 1);

-- 3. Verify insert
SELECT * FROM employees WHERE email = 'julia@co.com';

-- 4. Commit
COMMIT;

-- Separate transaction: terminate an employee
BEGIN;
DELETE FROM employees WHERE email = 'julia@co.com';
COMMIT;`,
    },
  ],
  keyTakeaways: [
    "INSERT INTO adds rows; always specify the column list explicitly to protect against future schema changes.",
    "SELECT retrieves data; avoid SELECT * in production — list column names explicitly for clarity and safety.",
    "UPDATE without a WHERE clause modifies every row — always preview your target rows with SELECT first.",
    "DELETE is transactional and can be rolled back; TRUNCATE is DDL and cannot — choose accordingly.",
    "Wrap related DML operations in a transaction (BEGIN ... COMMIT) to ensure all-or-nothing execution.",
  ],
  practiceQuestions: [
    mcq(
      "dml-mcq-1",
      "What happens if you run UPDATE employees SET salary = 100000; without a WHERE clause?",
      [
        "Nothing happens — UPDATE requires a WHERE clause",
        "Only the first row is updated",
        "Every row in the employees table gets salary = 100000",
        "The statement throws a syntax error",
      ],
      2,
      "An UPDATE without WHERE applies the change to every row in the table. This is a common and potentially costly mistake — always include WHERE unless you truly intend to update all rows."
    ),
    mcq(
      "dml-mcq-2",
      "Which DML statement can be rolled back before a COMMIT?",
      ["TRUNCATE TABLE employees;", "DROP TABLE employees;", "DELETE FROM employees WHERE dept_id = 2;", "ALTER TABLE employees DROP COLUMN salary;"],
      2,
      "DELETE is a DML command that participates in transactions and can be rolled back. TRUNCATE, DROP, and ALTER are DDL commands that auto-commit."
    ),
    coding(
      "dml-coding-1",
      "Using the `employees` table (columns: id, name, email, salary, hire_date, dept_id), write SQL to: (1) insert a new employee named 'Sam Wilson' with email 'sam@co.com', salary 72000, hired today, in dept_id 2; (2) give all employees in dept_id 1 a 10% salary increase; (3) select the name and new salary of all dept_id 1 employees, ordered by salary descending.",
      `-- 1. Insert new employee
INSERT INTO employees (___)
VALUES (___);

-- 2. Give dept_id 1 employees a 10% raise
UPDATE employees
SET ___
WHERE ___;

-- 3. Select name and salary for dept_id 1, sorted by salary DESC
SELECT ___
FROM employees
WHERE ___
ORDER BY ___;`,
      `-- Sample solution
-- 1. Insert new employee
INSERT INTO employees (name, email, salary, hire_date, dept_id)
VALUES ('Sam Wilson', 'sam@co.com', 72000, CURRENT_DATE, 2);

-- 2. Give dept_id 1 employees a 10% raise
UPDATE employees
SET salary = salary * 1.10
WHERE dept_id = 1;

-- 3. Select name and salary for dept_id 1
SELECT name, salary
FROM employees
WHERE dept_id = 1
ORDER BY salary DESC;`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 11. Filtering Data
// ─────────────────────────────────────────────────────────────────────────────
const TOPIC_FILTERING_DATA = {
  id: "filtering-data",
  title: "Filtering Data",
  courseId: "sql",
  section: "basics",
  prev: "dml-commands",
  next: "sorting-limiting",
  introduction: `Retrieving all rows from a table is rarely useful in production — databases can have millions of rows, and applications need specific subsets. The WHERE clause is SQL's primary filtering mechanism, letting you express conditions that rows must satisfy to be included in the result. Mastering WHERE together with comparison operators, logical operators (AND, OR, NOT), range tests (BETWEEN), set membership (IN), and pattern matching (LIKE) gives you precise control over which rows your queries return.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Search Engine with Filters",
    body: `When you shop online and tick "Electronics", set a price range of $50–$200, and type "wireless" in the search box, you are expressing a WHERE clause: category = 'Electronics' AND price BETWEEN 50 AND 200 AND name LIKE '%wireless%'. The WHERE clause is the filter panel of your SQL queries — the more precisely you express your conditions, the fewer irrelevant rows you retrieve and the faster your queries run.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "WHERE Clause and Comparison Operators",
      explanation: `The WHERE clause filters rows based on a condition that evaluates to TRUE. Comparison operators: = (equal), != or <> (not equal), > (greater than), < (less than), >= (greater than or equal), <= (less than or equal). String comparisons with = are exact and case-sensitive depending on the collation. NULL is a special case: use IS NULL / IS NOT NULL — never = NULL.`,
      code: `-- Basic equality
SELECT * FROM employees WHERE dept_id = 1;

-- Not equal
SELECT name, salary FROM employees WHERE dept_id != 2;

-- Greater / less than
SELECT name, salary FROM employees WHERE salary > 80000;
SELECT name, hire_date FROM employees WHERE hire_date < '2020-01-01';

-- NULL check (never use = NULL)
SELECT name FROM employees WHERE dept_id IS NULL;
SELECT name FROM employees WHERE email IS NOT NULL;`,
    },
    {
      step: 2,
      title: "AND, OR, NOT",
      explanation: `Logical operators combine multiple conditions. AND returns TRUE only when both conditions are true. OR returns TRUE when at least one condition is true. NOT inverts a condition. Operator precedence: NOT evaluates first, then AND, then OR. Use parentheses to make complex conditions explicit and avoid subtle precedence bugs.`,
      code: `-- AND: both conditions must be true
SELECT name, salary, dept_id
FROM employees
WHERE dept_id = 1 AND salary > 85000;

-- OR: either condition true
SELECT name, dept_id
FROM employees
WHERE dept_id = 1 OR dept_id = 2;

-- NOT: invert condition
SELECT name FROM employees
WHERE NOT dept_id = 3;

-- Combine with parentheses (critical for correct precedence)
SELECT name, salary, dept_id
FROM employees
WHERE (dept_id = 1 OR dept_id = 2) AND salary > 75000;
-- Without parentheses: dept_id=1 OR (dept_id=2 AND salary>75000) — different!`,
    },
    {
      step: 3,
      title: "BETWEEN",
      explanation: `BETWEEN ... AND ... tests whether a value is within an inclusive range. It works on numbers, dates, and strings (alphabetical order). BETWEEN a AND b is equivalent to value >= a AND value <= b. NOT BETWEEN excludes the range. Using BETWEEN is more readable than two comparison operators and clearly signals "inclusive range" to anyone reading the query.`,
      code: `-- Numeric range
SELECT name, salary
FROM employees
WHERE salary BETWEEN 70000 AND 90000;
-- Equivalent: WHERE salary >= 70000 AND salary <= 90000

-- Date range
SELECT name, hire_date
FROM employees
WHERE hire_date BETWEEN '2020-01-01' AND '2022-12-31';

-- NOT BETWEEN: exclude a range
SELECT name, salary
FROM employees
WHERE salary NOT BETWEEN 60000 AND 75000;`,
    },
    {
      step: 4,
      title: "IN Operator",
      explanation: `The IN operator tests whether a value matches any value in a list (or a subquery). It is shorthand for multiple OR conditions and is more readable than chaining ORs. NOT IN excludes all values in the list. One important gotcha: if the list contains NULL, NOT IN returns no results because NULL comparisons are indeterminate — always filter NULLs out first when using NOT IN.`,
      code: `-- IN with a value list
SELECT name, dept_id
FROM employees
WHERE dept_id IN (1, 3);
-- Equivalent: WHERE dept_id = 1 OR dept_id = 3

-- IN with strings
SELECT name FROM employees
WHERE name IN ('Alice Johnson', 'Bob Smith', 'Eve Martinez');

-- NOT IN
SELECT name, dept_id FROM employees
WHERE dept_id NOT IN (2, 4);

-- IN with a subquery (returns employees in 'Engineering' or 'HR')
SELECT name FROM employees
WHERE dept_id IN (
  SELECT id FROM departments WHERE name IN ('Engineering', 'HR')
);`,
    },
    {
      step: 5,
      title: "LIKE and Pattern Matching",
      explanation: `LIKE performs pattern matching on string columns. Two wildcards: % matches zero or more of any character; _ matches exactly one character. LIKE is case-insensitive by default in MySQL (depending on collation). NOT LIKE excludes matches. For complex patterns, some databases offer REGEXP or SIMILAR TO. Avoid leading wildcards ('%keyword') on large tables — they prevent index usage and cause full table scans.`,
      code: `-- % wildcard: starts with 'Al'
SELECT name FROM employees WHERE name LIKE 'Al%';
-- Matches: Alice, Albert, Alicia...

-- % wildcard: contains 'son'
SELECT name FROM employees WHERE name LIKE '%son%';
-- Matches: Alice Johnson, Jackson...

-- _ wildcard: exactly 3 characters
SELECT name FROM employees WHERE name LIKE 'B__';
-- Matches: Bob, Ben, Bar...

-- Combine wildcards
SELECT email FROM employees WHERE email LIKE '%@co.com';

-- NOT LIKE
SELECT name FROM employees WHERE name NOT LIKE 'A%';

-- Escape literal % or _ with ESCAPE
SELECT * FROM products WHERE description LIKE '50\% off' ESCAPE '\';`,
    },
  ],
  keyTakeaways: [
    "The WHERE clause filters rows; every unindexed column in WHERE should be a candidate for indexing in production.",
    "Use parentheses when combining AND and OR — precedence bugs are silent and hard to spot.",
    "BETWEEN is inclusive on both ends; use it for numeric and date ranges for clarity.",
    "IN is cleaner than chained OR conditions; beware NOT IN when the list may contain NULLs.",
    "LIKE with a leading % wildcard ('%keyword') disables index usage — redesign the query or use full-text search for keyword searches.",
  ],
  practiceQuestions: [
    mcq(
      "filter-mcq-1",
      "Which query correctly retrieves employees hired between 2021 and 2023 (inclusive)?",
      [
        "SELECT * FROM employees WHERE hire_date > '2021-01-01' AND hire_date < '2023-12-31';",
        "SELECT * FROM employees WHERE hire_date BETWEEN '2021-01-01' AND '2023-12-31';",
        "SELECT * FROM employees WHERE hire_date IN ('2021', '2022', '2023');",
        "SELECT * FROM employees WHERE hire_date LIKE '202%';",
      ],
      1,
      "BETWEEN '2021-01-01' AND '2023-12-31' is inclusive on both ends and correctly captures all dates from Jan 1 2021 through Dec 31 2023. Option A uses > and < which would exclude the boundary dates."
    ),
    mcq(
      "filter-mcq-2",
      "What does the pattern LIKE '_a%' match?",
      [
        "Any string starting with 'a'",
        "Any string where the second character is 'a'",
        "Any string containing exactly one 'a'",
        "Any string ending with 'a'",
      ],
      1,
      "The _ matches exactly one character, so '_a%' matches strings where the second character is 'a', followed by any characters. Examples: 'name', 'table', 'Java'."
    ),
    coding(
      "filter-coding-1",
      "Using the `employees` table, write a query that returns the `name`, `salary`, and `dept_id` of employees who: are in dept_id 1 or 2, AND earn between 70,000 and 95,000 (inclusive), AND whose email ends with '@co.com'. Order by salary descending.",
      `SELECT name, salary, dept_id
FROM employees
WHERE ___         -- dept_id condition using IN
  AND ___         -- salary range using BETWEEN
  AND ___         -- email pattern using LIKE
ORDER BY ___;`,
      `-- Sample solution
SELECT name, salary, dept_id
FROM employees
WHERE dept_id IN (1, 2)
  AND salary BETWEEN 70000 AND 95000
  AND email LIKE '%@co.com'
ORDER BY salary DESC;`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 12. Sorting & Limiting
// ─────────────────────────────────────────────────────────────────────────────
const TOPIC_SORTING_LIMITING = {
  id: "sorting-limiting",
  title: "Sorting & Limiting",
  courseId: "sql",
  section: "basics",
  prev: "filtering-data",
  next: "sql-constraints",
  introduction: `Retrieving data in a meaningful order and controlling how many rows come back are two of the most practical SQL skills. Without ORDER BY, a relational database makes no guarantee about the order of returned rows — the order can change between identical queries depending on internal buffer state and execution plan. DISTINCT removes duplicate rows when only unique values matter. LIMIT (and its equivalents) is essential for pagination, top-N queries, and avoiding accidental retrieval of millions of rows.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Leaderboard and a Scoreboard",
    body: `Imagine a gaming leaderboard that shows the top 10 players. ORDER BY score DESC is how you sort everyone from highest to lowest. LIMIT 10 is the rule that cuts the list to only the top 10 — you do not need to load all 10 million player records to display the leaderboard. DISTINCT is like counting unique countries represented among all players — if 1000 players are from the US, you still count "US" only once. These three features together let you build every leaderboard, ranking, and paginated list in any application.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "ORDER BY ASC and DESC",
      explanation: `ORDER BY sorts the result set by one or more columns. ASC (ascending, default) goes from smallest to largest for numbers and earliest to latest for dates. DESC (descending) goes from largest to smallest. You can sort by multiple columns — the first column is the primary sort; ties are broken by the second column. Column aliases and positional references (ORDER BY 2) also work, though column names are preferred for readability.`,
      code: `-- Sort by salary, highest first
SELECT name, salary FROM employees
ORDER BY salary DESC;

-- Sort by department, then by salary within each department
SELECT name, dept_id, salary FROM employees
ORDER BY dept_id ASC, salary DESC;

-- Sort dates: newest hire first
SELECT name, hire_date FROM employees
ORDER BY hire_date DESC;

-- NULL values sort last in ASC, first in DESC (MySQL default)
-- Control with NULLS FIRST / NULLS LAST (PostgreSQL, Oracle)
SELECT name, dept_id FROM employees
ORDER BY dept_id ASC NULLS LAST;  -- PostgreSQL`,
    },
    {
      step: 2,
      title: "DISTINCT",
      explanation: `SELECT DISTINCT removes duplicate rows from the result set. It operates on the entire row — a row is a duplicate only if every selected column has the same value. Use DISTINCT to find unique values (e.g., what departments have employees, what countries customers come from). DISTINCT adds a sorting/hashing step, so avoid it when COUNT(*) or GROUP BY would be more appropriate.`,
      code: `-- All distinct department IDs that have employees
SELECT DISTINCT dept_id FROM employees;

-- Distinct combination of dept_id and hire_year
SELECT DISTINCT dept_id,
       YEAR(hire_date) AS hire_year
FROM employees
ORDER BY dept_id, hire_year;

-- Count unique departments
SELECT COUNT(DISTINCT dept_id) AS dept_count
FROM employees;

-- Without DISTINCT, duplicates appear
SELECT dept_id FROM employees;  -- 6 rows (one per employee)
SELECT DISTINCT dept_id FROM employees;  -- 3 rows (unique depts)`,
    },
    {
      step: 3,
      title: "LIMIT (MySQL / PostgreSQL)",
      explanation: `LIMIT n restricts the result set to the first n rows after sorting. LIMIT is essential for: top-N queries (the 5 highest-paid employees), pagination (page 1 = rows 1–10), and safety (capping accidental full-table reads in development). LIMIT is combined with OFFSET for pagination: LIMIT 10 OFFSET 20 skips the first 20 rows and returns the next 10 (page 3 of 10-row pages).`,
      code: `-- Top 3 highest-paid employees
SELECT name, salary
FROM employees
ORDER BY salary DESC
LIMIT 3;

-- Pagination: page 2 (rows 11–20, assuming 10 per page)
SELECT name, salary
FROM employees
ORDER BY salary ASC
LIMIT 10 OFFSET 10;

-- Shorthand in MySQL: LIMIT offset, count
SELECT name FROM employees ORDER BY id LIMIT 10, 10;  -- same as above

-- Lowest 2 salaries
SELECT name, salary
FROM employees
ORDER BY salary ASC
LIMIT 2;`,
    },
    {
      step: 4,
      title: "TOP (SQL Server) and FETCH FIRST (Standard SQL)",
      explanation: `Different databases implement row-limiting differently. SQL Server uses SELECT TOP n. Standard SQL (ISO/IEC) uses FETCH FIRST n ROWS ONLY with an optional OFFSET. PostgreSQL supports both LIMIT and the standard FETCH syntax. Knowing all three variants is useful when you work across multiple database platforms.`,
      code: `-- SQL Server: TOP
SELECT TOP 5 name, salary
FROM employees
ORDER BY salary DESC;

-- SQL Server: TOP with PERCENT
SELECT TOP 10 PERCENT name, salary
FROM employees
ORDER BY salary DESC;

-- Standard SQL (ISO) — works in PostgreSQL, Oracle 12c+, DB2
SELECT name, salary
FROM employees
ORDER BY salary DESC
OFFSET 0 ROWS
FETCH FIRST 5 ROWS ONLY;

-- With offset (skip first 5, take next 5)
SELECT name, salary
FROM employees
ORDER BY salary DESC
OFFSET 5 ROWS
FETCH NEXT 5 ROWS ONLY;`,
    },
    {
      step: 5,
      title: "Combining ORDER BY, DISTINCT, and LIMIT",
      explanation: `In a query, clauses execute in this logical order: FROM → WHERE → SELECT (DISTINCT) → ORDER BY → LIMIT. This means ORDER BY can reference column aliases created in SELECT (because it evaluates after SELECT), but WHERE cannot (it evaluates before SELECT). Combining all three features lets you answer practical questions like "what are the three unique job titles with the lowest average salary?".`,
      code: `-- Find the 3 most recently hired employees
SELECT name, hire_date
FROM employees
ORDER BY hire_date DESC
LIMIT 3;

-- Find unique department IDs sorted alphabetically, limit to first 2
SELECT DISTINCT dept_id
FROM employees
ORDER BY dept_id ASC
LIMIT 2;

-- Find employees NOT in dept 1, sorted by name, page 1 (5 per page)
SELECT name, salary, dept_id
FROM employees
WHERE dept_id != 1
ORDER BY name ASC
LIMIT 5 OFFSET 0;`,
    },
  ],
  keyTakeaways: [
    "Without ORDER BY, the database makes no guarantee about row order — always sort explicitly when order matters.",
    "Multi-column ORDER BY breaks ties: the first column is primary sort, subsequent columns resolve ties.",
    "DISTINCT deduplicates based on the entire selected row — not just one column.",
    "LIMIT (MySQL/PostgreSQL) and TOP (SQL Server) and FETCH FIRST (standard SQL) all cap result set size.",
    "Pagination with LIMIT + OFFSET is simple but degrades on large offsets — consider keyset pagination for production.",
  ],
  practiceQuestions: [
    mcq(
      "sort-mcq-1",
      "Which query returns the three employees with the lowest salaries?",
      [
        "SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 3;",
        "SELECT name, salary FROM employees ORDER BY salary ASC LIMIT 3;",
        "SELECT DISTINCT name, salary FROM employees LIMIT 3;",
        "SELECT name, salary FROM employees WHERE salary < 3;",
      ],
      1,
      "ORDER BY salary ASC sorts from lowest to highest, and LIMIT 3 takes the first three rows — those with the three lowest salaries."
    ),
    mcq(
      "sort-mcq-2",
      "A query uses `LIMIT 10 OFFSET 30`. Which rows does it return from an ordered result set?",
      [
        "Rows 1 to 10",
        "Rows 10 to 30",
        "Rows 31 to 40",
        "Rows 30 to 39",
      ],
      2,
      "OFFSET 30 skips the first 30 rows. LIMIT 10 then returns the next 10 rows — rows 31 through 40 (1-indexed). This is the 4th page when displaying 10 rows per page."
    ),
    coding(
      "sort-coding-1",
      "Write a query that returns a paginated list of employees sorted by hire_date (newest first). Show page 2, with 3 employees per page. Return only the `name` and `hire_date` columns.",
      `-- Page 2 means skip the first 3 rows, then take 3
SELECT ___
FROM employees
ORDER BY ___
LIMIT ___ OFFSET ___;`,
      `-- Sample solution
SELECT name, hire_date
FROM employees
ORDER BY hire_date DESC
LIMIT 3 OFFSET 3;
-- OFFSET 3 skips page 1 (rows 1-3); LIMIT 3 returns page 2 (rows 4-6)`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 13. SQL Constraints
// ─────────────────────────────────────────────────────────────────────────────
const TOPIC_SQL_CONSTRAINTS = {
  id: "sql-constraints",
  title: "SQL Constraints",
  courseId: "sql",
  section: "basics",
  prev: "sorting-limiting",
  next: null,
  introduction: `Constraints are the rules you declare on a column or table that the database engine enforces automatically on every INSERT and UPDATE. They are your first line of defence against bad data — without them, your application logic is the only barrier, and application logic can be bypassed, have bugs, or be invoked out of order. NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, and DEFAULT together can eliminate an entire class of data quality problems before a single row ever enters a table.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: An Online Registration Form with Validation",
    body: `When you fill out an online form, the browser blocks submission if you leave a required field empty (NOT NULL), tells you if your chosen username is taken (UNIQUE), refuses an age below 0 (CHECK), and pre-fills your country from your IP address (DEFAULT). If you somehow bypass the browser and submit a raw HTTP request, the server validates again. A database with proper constraints is that second validation layer — even if a buggy application sends invalid data, the database refuses it with a clear error rather than silently storing garbage.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "NOT NULL",
      explanation: `The NOT NULL constraint prevents a column from ever containing NULL. It is the most fundamental data quality constraint — you should apply it to every column that must always have a value. When you add NOT NULL to an existing column with no DEFAULT value, the statement will fail if any existing row has NULL in that column, so always check first. Every PRIMARY KEY column is implicitly NOT NULL.`,
      code: `-- NOT NULL at column definition
CREATE TABLE employees (
  id        INT          NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name      VARCHAR(100) NOT NULL,   -- required
  email     VARCHAR(150) NOT NULL,   -- required
  salary    DECIMAL(10,2) NOT NULL,  -- required
  phone     VARCHAR(20)              -- optional (nullable)
);

-- Attempt to insert with NULL name fails
INSERT INTO employees (name, email, salary) VALUES (NULL, 'a@b.com', 50000);
-- Error: Column 'name' cannot be null

-- Add NOT NULL to existing column (requires no existing NULLs)
ALTER TABLE employees MODIFY COLUMN phone VARCHAR(20) NOT NULL DEFAULT '';`,
    },
    {
      step: 2,
      title: "UNIQUE",
      explanation: `The UNIQUE constraint ensures all values in a column are distinct. Unlike the PRIMARY KEY, a UNIQUE column can contain NULL (and in most databases, multiple NULLs are allowed). A table can have multiple UNIQUE constraints. Composite UNIQUE constraints ensure that a combination of columns is unique, even if individual columns repeat. The DBMS creates an index automatically for UNIQUE columns, making lookups by that column fast.`,
      code: `CREATE TABLE users (
  id       INT          PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50)  NOT NULL UNIQUE,        -- single-column unique
  email    VARCHAR(150) NOT NULL UNIQUE,        -- second unique constraint
  phone    VARCHAR(20),                         -- nullable
  CONSTRAINT uq_phone UNIQUE (phone)           -- named constraint
);

-- Composite unique: combination of first + last name must be unique
CREATE TABLE authors (
  id         INT         PRIMARY KEY AUTO_INCREMENT,
  first_name VARCHAR(50) NOT NULL,
  last_name  VARCHAR(50) NOT NULL,
  CONSTRAINT uq_full_name UNIQUE (first_name, last_name)
);`,
    },
    {
      step: 3,
      title: "PRIMARY KEY",
      explanation: `The PRIMARY KEY constraint uniquely identifies each row, implies NOT NULL on all component columns, and creates a clustered index in most databases. A table can have only one PRIMARY KEY, but it may span multiple columns (composite). Primary keys should be stable (rarely or never change), compact (small data type), and meaningless as business data (a surrogate auto-increment integer is preferred over an email address as a PK).`,
      code: `-- Simple auto-increment primary key
CREATE TABLE products (
  id    INT          PRIMARY KEY AUTO_INCREMENT,
  sku   VARCHAR(20)  NOT NULL UNIQUE,
  name  VARCHAR(200) NOT NULL
);

-- Composite primary key (many-to-many junction table)
CREATE TABLE order_items (
  order_id   INT           NOT NULL,
  product_id INT           NOT NULL,
  quantity   INT           NOT NULL DEFAULT 1,
  unit_price DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (order_id, product_id),
  FOREIGN KEY (order_id)   REFERENCES orders(id)   ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT
);`,
    },
    {
      step: 4,
      title: "FOREIGN KEY with ON DELETE Options",
      explanation: `A FOREIGN KEY constraint ensures referential integrity — a child row cannot reference a parent row that does not exist. When the parent row is deleted, the DBMS takes an action determined by ON DELETE: RESTRICT (or NO ACTION) — block the delete if children exist. CASCADE — delete all child rows automatically. SET NULL — set the FK column to NULL in child rows. SET DEFAULT — set the FK column to its default value. Choose carefully based on business rules.`,
      code: `CREATE TABLE departments (
  id   INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL
);

-- CASCADE: delete employees when their department is deleted
CREATE TABLE employees (
  id      INT PRIMARY KEY AUTO_INCREMENT,
  name    VARCHAR(100) NOT NULL,
  dept_id INT,
  CONSTRAINT fk_emp_dept
    FOREIGN KEY (dept_id) REFERENCES departments(id)
    ON DELETE SET NULL    -- employee stays; dept_id becomes NULL
    ON UPDATE CASCADE     -- if dept id changes, propagate to employees
);

-- RESTRICT: cannot delete a department that has employees
ALTER TABLE employees
  DROP FOREIGN KEY fk_emp_dept,
  ADD CONSTRAINT fk_emp_dept
    FOREIGN KEY (dept_id) REFERENCES departments(id)
    ON DELETE RESTRICT;`,
    },
    {
      step: 5,
      title: "CHECK and DEFAULT",
      explanation: `The CHECK constraint validates column values against a boolean expression at INSERT/UPDATE time. It is database-enforced business logic — salary must be positive, rating must be 1–5, status must be a known value. DEFAULT specifies a value to use when no value is supplied in INSERT. DEFAULT can be a literal, an expression, or a function call (e.g., CURRENT_TIMESTAMP). DEFAULT does not override an explicit NULL; use NOT NULL alongside DEFAULT to prevent NULLs.`,
      code: `CREATE TABLE employees (
  id         INT           PRIMARY KEY AUTO_INCREMENT,
  name       VARCHAR(100)  NOT NULL,
  salary     DECIMAL(10,2) NOT NULL DEFAULT 0.00
               CHECK (salary >= 0),                        -- no negative salaries
  rating     TINYINT       DEFAULT 3
               CHECK (rating BETWEEN 1 AND 5),             -- valid ratings only
  status     VARCHAR(20)   NOT NULL DEFAULT 'active'
               CHECK (status IN ('active','on_leave','terminated')),
  hired_on   DATE          NOT NULL DEFAULT (CURRENT_DATE),
  created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- A CHECK constraint violation
INSERT INTO employees (name, salary) VALUES ('Tester', -5000);
-- Error: Check constraint 'employees_chk_1' is violated.`,
    },
  ],
  keyTakeaways: [
    "NOT NULL is the simplest and most important constraint — apply it to every column that must always have a value.",
    "UNIQUE allows NULLs (multiple NULLs are permitted in most databases) and creates an automatic index for fast lookups.",
    "Every table should have one PRIMARY KEY — prefer a surrogate auto-increment integer over natural business keys for stability.",
    "FOREIGN KEY ON DELETE behavior (CASCADE, SET NULL, RESTRICT) must match your business rules — choose deliberately.",
    "CHECK constraints enforce business rules at the database layer, rejecting invalid data even if application code has bugs.",
  ],
  practiceQuestions: [
    mcq(
      "constr-mcq-1",
      "A `products` table has `price DECIMAL(10,2) NOT NULL CHECK (price > 0)`. What happens when you run INSERT INTO products (name, price) VALUES ('Widget', -5.00)?",
      [
        "The row is inserted with price = 0 instead",
        "The insert fails with a CHECK constraint violation error",
        "The insert succeeds because -5 is not NULL",
        "The NOT NULL constraint fires and blocks the insert",
      ],
      1,
      "The CHECK constraint evaluates price > 0, which is FALSE for -5.00, so the DBMS rejects the INSERT with a constraint violation error. NOT NULL is satisfied (the value is not NULL), so it does not fire."
    ),
    mcq(
      "constr-mcq-2",
      "A department row has id=1 and 5 employees reference it via a foreign key with ON DELETE CASCADE. What happens when you DELETE FROM departments WHERE id=1?",
      [
        "The delete fails because child rows exist",
        "The department row is deleted and all 5 employee rows are also deleted automatically",
        "The department row is deleted; employee dept_id columns are set to NULL",
        "Nothing happens — CASCADE only works on UPDATE",
      ],
      1,
      "ON DELETE CASCADE automatically deletes all child rows (the 5 employees) when the parent row is deleted. ON DELETE RESTRICT would block the delete; ON DELETE SET NULL would null out the FK column."
    ),
    coding(
      "constr-coding-1",
      "Create an `orders` table with all six constraint types demonstrated: NOT NULL (on order_number and customer_name), UNIQUE (on order_number), PRIMARY KEY (id, auto-increment), FOREIGN KEY (customer_id references customers.id with ON DELETE SET NULL), CHECK (total_amount >= 0), and DEFAULT ('pending' for status column).",
      `-- Assume: CREATE TABLE customers (id INT PRIMARY KEY, name VARCHAR(100));

CREATE TABLE orders (
  -- id: auto-increment primary key
  -- order_number: unique, not null
  -- customer_name: not null
  -- customer_id: foreign key to customers with ON DELETE SET NULL
  -- total_amount: decimal, check >= 0
  -- status: default 'pending'
);`,
      `-- Sample solution
CREATE TABLE orders (
  id            INT           NOT NULL AUTO_INCREMENT,
  order_number  VARCHAR(20)   NOT NULL,
  customer_name VARCHAR(100)  NOT NULL,
  customer_id   INT,
  total_amount  DECIMAL(10,2) NOT NULL DEFAULT 0.00
                  CHECK (total_amount >= 0),
  status        VARCHAR(20)   NOT NULL DEFAULT 'pending',
  CONSTRAINT pk_orders         PRIMARY KEY (id),
  CONSTRAINT uq_order_number   UNIQUE (order_number),
  CONSTRAINT fk_order_customer FOREIGN KEY (customer_id)
    REFERENCES customers(id)
    ON DELETE SET NULL
);`
    ),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// Registry and Getter
// ─────────────────────────────────────────────────────────────────────────────

const SQL_BASICS_REGISTRY = {
  "sql::basics::intro-databases":  TOPIC_INTRO_DATABASES,
  "sql::basics::db-fundamentals":  TOPIC_DB_FUNDAMENTALS,
  "sql::basics::db-components":    TOPIC_DB_COMPONENTS,
  "sql::basics::sql-keys":         TOPIC_SQL_KEYS,
  "sql::basics::db-relationships": TOPIC_DB_RELATIONSHIPS,
  "sql::basics::sql-intro":        TOPIC_SQL_INTRO,
  "sql::basics::sql-setup":        TOPIC_SQL_SETUP,
  "sql::basics::sql-datatypes":    TOPIC_SQL_DATATYPES,
  "sql::basics::ddl-commands":     TOPIC_DDL_COMMANDS,
  "sql::basics::dml-commands":     TOPIC_DML_COMMANDS,
  "sql::basics::filtering-data":   TOPIC_FILTERING_DATA,
  "sql::basics::sorting-limiting": TOPIC_SORTING_LIMITING,
  "sql::basics::sql-constraints":  TOPIC_SQL_CONSTRAINTS,
};

export function getSQLBasicsContent(courseId, section, topicId) {
  return SQL_BASICS_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
