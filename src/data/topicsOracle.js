const mcq = (id, question, options, answer, explanation) => ({ type:"mcq", id, question, options, answer, explanation });
const coding = (id, question, starterCode, sampleSolution) => ({ type:"coding", id, question, starterCode, sampleSolution });

// ─── TOPIC 1: oracle-intro ───────────────────────────────────────────────────
const TOPIC_ORACLE_INTRO = {
  id: "oracle-intro",
  title: "Introduction to Oracle DB",
  courseId: "oracle",
  section: "basics",
  prev: null,
  next: "oracle-objects",
  introduction: `Oracle Database is the world's most widely used enterprise relational database management system (RDBMS), developed by Oracle Corporation. First released in 1979, it is renowned for its robustness, scalability, high availability, and comprehensive feature set. Oracle DB powers mission-critical applications across banking, healthcare, government, and telecommunications industries worldwide.\n\nOracle Database stores data in tables within schemas (each user has their own schema), and provides a rich SQL dialect along with PL/SQL — its procedural extension — for writing stored logic. Understanding Oracle's architecture is the foundation for writing performant queries and designing scalable applications.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Oracle as a Large Library",
    body: `Think of Oracle Database as a vast, highly organized library. The library building itself is the Oracle instance — it has staff (background processes like DBWR, LGWR), reading rooms (SGA memory areas like Buffer Cache and Shared Pool), and personal study rooms (PGA for each reader/session). The physical books and shelves represent the datafiles on disk. When you request a book (query data), the staff retrieves it from the shelves, caches it in the reading room for faster access, and records all changes in a logbook (Redo Log Buffer) so nothing is ever lost. The library manager (SMON/PMON) ensures everything stays tidy and recovers from any unexpected closures.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Oracle Editions",
      explanation: `Oracle Database comes in several editions tailored to different needs:\n\n- **Oracle XE (Express Edition):** Free, limited to 2 CPUs, 2 GB RAM, 12 GB user data. Ideal for learning and development.\n- **Oracle Standard Edition 2 (SE2):** Mid-range for smaller deployments, licensed per server socket.\n- **Oracle Enterprise Edition (EE):** Full feature set — partitioning, RAC, advanced security, in-memory, etc. Licensed per core.\n- **Oracle Autonomous Database:** Cloud-only, self-managing, self-securing, self-repairing.\n\nFor this course, Oracle XE or Oracle Cloud Free Tier is recommended.`,
      code: `-- Check Oracle version and edition
SELECT * FROM v$version;

-- Check current database name
SELECT name, db_unique_name FROM v$database;

-- Check instance name
SELECT instance_name, status FROM v$instance;`
    },
    {
      step: 2,
      title: "Oracle Architecture: SGA (System Global Area)",
      explanation: `The SGA is shared memory allocated when an Oracle instance starts. It has three key components:\n\n- **Shared Pool:** Caches parsed SQL statements and PL/SQL code (Library Cache) and data dictionary metadata (Dictionary Cache). Prevents re-parsing the same SQL.\n- **Database Buffer Cache:** Caches data blocks read from datafiles. "Dirty" (modified) blocks are written back by DBWR.\n- **Redo Log Buffer:** A circular buffer holding redo entries (records of all changes) before LGWR writes them to redo log files on disk. Crucial for crash recovery.`,
      code: `-- View SGA components and sizes
SELECT component, current_size/1024/1024 AS size_mb
FROM v$sga_dynamic_components
ORDER BY current_size DESC;

-- Check buffer cache hit ratio (should be > 95%)
SELECT ROUND(1 - (phyrds / (dbgtr + consistent_gets)), 4) * 100 AS hit_ratio_pct
FROM (
  SELECT SUM(physical_reads) phyrds,
         SUM(db_block_gets)  dbgtr,
         SUM(consistent_gets) consistent_gets
  FROM   v$buffer_pool_statistics
);`
    },
    {
      step: 3,
      title: "Oracle Architecture: PGA & Background Processes",
      explanation: `The **PGA (Program Global Area)** is private memory for each server process (session). It holds sort areas, hash join areas, and session-specific data. Unlike SGA it is not shared.\n\nKey background processes:\n- **DBWR (Database Writer):** Writes dirty blocks from Buffer Cache to datafiles.\n- **LGWR (Log Writer):** Writes redo entries from Redo Log Buffer to online redo log files — occurs on COMMIT, every 3 seconds, or when buffer is 1/3 full.\n- **SMON (System Monitor):** Performs instance recovery on startup; reclaims temp space.\n- **PMON (Process Monitor):** Cleans up failed user processes; releases locks and resources.\n- **CKPT (Checkpoint):** Updates datafile headers and control file with checkpoint SCN.`,
      code: `-- View background processes
SELECT pname, description
FROM   v$bgprocess
WHERE  paddr <> '00'
ORDER BY pname;

-- View active sessions and their programs
SELECT sid, serial#, username, program, status
FROM   v$session
WHERE  type = 'USER'
ORDER BY sid;`
    },
    {
      step: 4,
      title: "Oracle SQL Developer Setup & Connecting",
      explanation: `**Oracle SQL Developer** is the free, official GUI tool for Oracle Database. Download from oracle.com/tools/sqldeveloper.\n\nTo connect:\n1. Open SQL Developer → New Connection (green +)\n2. Enter: Connection Name, Username (e.g. HR or SYSTEM), Password\n3. Hostname: localhost (or DB server IP), Port: 1521\n4. SID: XE (for Express Edition) or Service Name: XEPDB1 (for pluggable DB)\n5. Click Test → Save → Connect\n\nAlternatively use SQL*Plus from the command line:`,
      code: `-- SQL*Plus connection (command line)
-- sqlplus username/password@hostname:port/service_name
-- Example:
-- sqlplus hr/hr@localhost:1521/XEPDB1

-- After connecting, verify with:
SELECT USER FROM dual;          -- shows current user
SELECT SYSDATE FROM dual;       -- shows current date/time
SHOW USER;                      -- SQL*Plus command

-- List all tables owned by current user
SELECT table_name FROM user_tables ORDER BY table_name;`
    },
    {
      step: 5,
      title: "First Oracle SQL Queries & DUAL Table",
      explanation: `Oracle requires every SELECT to have a FROM clause. For expressions not tied to a table, Oracle provides the **DUAL** table — a special single-row, single-column dummy table.\n\nDUAL is used to:\n- Evaluate expressions and functions\n- Get SYSDATE\n- Test sequences (NEXTVAL/CURRVAL)\n- Return computed values`,
      code: `-- DUAL table for expressions
SELECT 2 + 2              FROM dual;
SELECT UPPER('oracle db') FROM dual;
SELECT SYSDATE            FROM dual;   -- current date + time
SELECT SYSTIMESTAMP       FROM dual;   -- current timestamp with timezone

-- Basic table operations
CREATE TABLE employees (
  emp_id    NUMBER(6)     PRIMARY KEY,
  first_name VARCHAR2(50) NOT NULL,
  last_name  VARCHAR2(50) NOT NULL,
  hire_date  DATE         DEFAULT SYSDATE,
  salary     NUMBER(10,2)
);

-- Insert a row
INSERT INTO employees (emp_id, first_name, last_name, salary)
VALUES (1, 'John', 'Doe', 75000);

COMMIT;

SELECT * FROM employees;`
    }
  ],
  keyTakeaways: [
    "Oracle Database editions range from free XE to full Enterprise; XE is sufficient for learning.",
    "The SGA (Shared Pool, Buffer Cache, Redo Log Buffer) is shared memory for the entire instance; PGA is private per session.",
    "Background processes DBWR, LGWR, SMON, and PMON automate data persistence, recovery, and cleanup.",
    "The DUAL table is a special Oracle pseudo-table used to evaluate expressions and functions without referencing a real table.",
    "Oracle SQL Developer is the standard GUI; SQL*Plus is the CLI — both connect via hostname:port/service_name."
  ],
  practiceQuestions: [
    mcq("oracle-intro-1", "Which Oracle background process writes dirty blocks from the Buffer Cache to datafiles on disk?", ["LGWR","SMON","DBWR","PMON"], 2, "DBWR (Database Writer) is responsible for writing modified (dirty) blocks from the Database Buffer Cache to the datafiles. LGWR writes redo entries to redo log files."),
    mcq("oracle-intro-2", "What is the purpose of the DUAL table in Oracle?", ["It stores system configuration","It is a dummy one-row table used to evaluate expressions","It holds backup data","It stores user session data"], 1, "DUAL is a special single-row table Oracle provides so that SELECT statements (which require a FROM clause) can evaluate expressions, functions, and constants without referencing real data tables."),
    coding("oracle-intro-3", "Write a query that displays the current date, current user, and the result of 100 * 1.15 (with alias 'WITH_TAX') using the DUAL table.", `-- Write your query here
SELECT ...`, `SELECT SYSDATE           AS current_date,
       USER              AS current_user,
       100 * 1.15        AS with_tax
FROM   dual;`)
  ]
};

// ─── TOPIC 2: oracle-objects ─────────────────────────────────────────────────
const TOPIC_ORACLE_OBJECTS = {
  id: "oracle-objects",
  title: "Oracle Database Objects",
  courseId: "oracle",
  section: "basics",
  prev: "oracle-intro",
  next: "oracle-datatypes",
  introduction: `Oracle Database organises stored data and logic into a rich set of **schema objects**. A schema is a named collection of objects owned by a database user — when you create a user, Oracle automatically creates a schema with the same name. Understanding the major object types — tables, views, sequences, synonyms, indexes, materialized views, and database links — is essential for designing and querying an Oracle database effectively.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Objects as Office Infrastructure",
    body: `Think of a company's office. **Tables** are the filing cabinets holding actual documents (data). **Views** are summary reports — they show a filtered/formatted subset of the cabinet contents without copying the originals. **Sequences** are like an auto-incrementing ticket dispenser at a deli counter — every time someone pulls a ticket they get the next unique number. **Synonyms** are speed-dial shortcuts: instead of memorising a colleague's full extension you create an alias. **Indexes** are the tabs on a filing cabinet that let you jump directly to the right folder without scanning every page. **Materialized Views** are pre-printed snapshot reports stored in a drawer — fast to hand out but need periodic reprinting. **Database Links** are phone lines to a branch office — you can query their filing cabinets as if they were local.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Tables, Views, and Indexes",
      explanation: `**Tables** are the fundamental storage objects. Oracle tables support constraints (PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK, NOT NULL), and each table lives in a tablespace.\n\n**Views** are stored queries — they don't store data themselves but present data from one or more tables. They simplify complex queries, provide security (expose only certain columns/rows), and centralise business logic.\n\n**Indexes** speed up data retrieval. Oracle automatically creates a unique index for PRIMARY KEY and UNIQUE constraints. You create additional B-tree or bitmap indexes on frequently queried columns.`,
      code: `-- Create a table with constraints
CREATE TABLE departments (
  dept_id   NUMBER(4)    PRIMARY KEY,
  dept_name VARCHAR2(50) NOT NULL UNIQUE,
  location  VARCHAR2(100)
);

-- Create a view
CREATE OR REPLACE VIEW emp_dept_view AS
  SELECT e.emp_id, e.first_name || ' ' || e.last_name AS full_name,
         d.dept_name, e.salary
  FROM   employees e JOIN departments d ON e.dept_id = d.dept_id;

-- Create an index
CREATE INDEX idx_emp_lastname ON employees(last_name);

-- Query the view like a table
SELECT * FROM emp_dept_view WHERE dept_name = 'IT';`
    },
    {
      step: 2,
      title: "Sequences (CREATE SEQUENCE, NEXTVAL, CURRVAL)",
      explanation: `Oracle does not have an AUTO_INCREMENT column type. Instead, **sequences** are standalone objects that generate unique numeric values, typically used as primary key values.\n\n- **NEXTVAL** increments the sequence and returns the new value.\n- **CURRVAL** returns the current value (only valid after NEXTVAL has been called in the same session).\n- Sequences are non-transactional — rolled-back transactions do NOT give back sequence numbers, so gaps in IDs are normal and expected.`,
      code: `-- Create a sequence
CREATE SEQUENCE emp_seq
  START WITH   1000
  INCREMENT BY 1
  NOCACHE            -- don't pre-allocate values
  NOCYCLE;           -- stop at MAXVALUE, don't wrap

-- Use sequence to insert a row
INSERT INTO employees (emp_id, first_name, last_name, salary)
VALUES (emp_seq.NEXTVAL, 'Alice', 'Smith', 80000);

-- Get current sequence value (same session)
SELECT emp_seq.CURRVAL FROM dual;

-- View all sequences owned by current user
SELECT sequence_name, last_number, increment_by
FROM   user_sequences;

-- Drop a sequence
DROP SEQUENCE emp_seq;`
    },
    {
      step: 3,
      title: "Synonyms (CREATE SYNONYM)",
      explanation: `A **synonym** is an alias for another database object — a table, view, sequence, procedure, or even a database link. Synonyms are used to:\n\n1. **Simplify long object names** — instead of \`HR.EMPLOYEES\` just use \`EMPLOYEES\`.\n2. **Hide the real object location** — applications don't need to change if the underlying object moves.\n3. **Provide cross-schema access** — a public synonym lets all users reference an object without schema prefix.\n\nThere are two types: **private synonyms** (visible only to the owner) and **public synonyms** (visible to all users, requires CREATE PUBLIC SYNONYM privilege).`,
      code: `-- Create a private synonym
CREATE SYNONYM emp FOR hr.employees;

-- Now query using the synonym
SELECT * FROM emp WHERE salary > 50000;

-- Create a public synonym (needs privilege)
CREATE PUBLIC SYNONYM products FOR inventory.products;

-- Any user can now query:
SELECT * FROM products;

-- View synonyms
SELECT synonym_name, table_owner, table_name
FROM   user_synonyms;

-- Drop synonym
DROP SYNONYM emp;
DROP PUBLIC SYNONYM products;`
    },
    {
      step: 4,
      title: "Materialized Views & Database Links",
      explanation: `**Materialized Views (MVs)** store the result of a query physically on disk, unlike regular views. They are used for:\n- Pre-aggregating large datasets for fast reporting\n- Replicating data between databases\n- Caching expensive join results\n\nMVs can be refreshed COMPLETE (full re-query), FAST (only changes via materialized view logs), or ON COMMIT (automatically after each commit).\n\n**Database Links (DB Links)** allow one Oracle database to query objects in another Oracle database as if they were local, using the \`@dblink_name\` syntax.`,
      code: `-- Materialized View with complete refresh
CREATE MATERIALIZED VIEW mv_sales_summary
  BUILD IMMEDIATE
  REFRESH COMPLETE ON DEMAND
AS
  SELECT dept_id, SUM(salary) AS total_salary, COUNT(*) AS headcount
  FROM   employees
  GROUP BY dept_id;

-- Manually refresh the MV
EXEC DBMS_MVIEW.REFRESH('MV_SALES_SUMMARY', 'C');

-- Query the MV (fast — reads pre-computed data)
SELECT * FROM mv_sales_summary;

-- Database Link
CREATE DATABASE LINK remote_hr
  CONNECT TO hr IDENTIFIED BY hr_pass
  USING 'REMOTE_DB_SERVICE';

-- Query remote table via DB link
SELECT * FROM employees@remote_hr WHERE dept_id = 10;`
    }
  ],
  keyTakeaways: [
    "Each Oracle user owns a schema; schema objects include tables, views, sequences, synonyms, indexes, materialized views, and database links.",
    "Sequences replace AUTO_INCREMENT — use SEQ_NAME.NEXTVAL in INSERT statements; gaps in sequence values are normal.",
    "Synonyms create aliases for objects, enabling schema-independent code and simplified naming (public synonyms are database-wide).",
    "Materialized views physically store query results for fast reporting; they need periodic refreshing to stay current.",
    "Database links let you query remote Oracle databases transparently using the @link_name syntax."
  ],
  practiceQuestions: [
    mcq("oracle-objects-1", "Which keyword retrieves the next value from an Oracle sequence?", ["NEXTID","AUTO_INCREMENT","NEXTVAL","GENERATE"], 2, "NEXTVAL is the Oracle keyword used to retrieve the next value from a sequence, e.g., seq_name.NEXTVAL. CURRVAL retrieves the current (last fetched) value."),
    mcq("oracle-objects-2", "What is the main difference between a VIEW and a MATERIALIZED VIEW in Oracle?", ["Views are faster than materialized views","Materialized views store data physically; views do not","Views require a sequence; materialized views do not","Materialized views cannot be queried with SELECT"], 1, "A regular VIEW is just a stored query — it fetches data from base tables each time. A MATERIALIZED VIEW stores the query results physically on disk, making reads faster but requiring periodic refreshes."),
    coding("oracle-objects-3", "Create a sequence named ORDER_SEQ starting at 5000, incrementing by 5. Then write an INSERT into an ORDERS table (order_id, customer_id, order_date) using the sequence and SYSDATE.", `-- Create sequence
-- Insert using sequence`, `CREATE SEQUENCE order_seq
  START WITH   5000
  INCREMENT BY 5
  NOCYCLE;

INSERT INTO orders (order_id, customer_id, order_date)
VALUES (order_seq.NEXTVAL, 101, SYSDATE);

COMMIT;`)
  ]
};

// ─── TOPIC 3: oracle-datatypes ───────────────────────────────────────────────
const TOPIC_ORACLE_DATATYPES = {
  id: "oracle-datatypes",
  title: "Oracle Data Types",
  courseId: "oracle",
  section: "basics",
  prev: "oracle-objects",
  next: "oracle-queries",
  introduction: `Choosing the right data type is critical for data integrity, storage efficiency, and query performance. Oracle provides a comprehensive set of built-in data types covering numbers, text (both fixed-length and variable), dates and timestamps, binary large objects, row identifiers, and XML. Oracle's type system has several important differences from other databases — notably VARCHAR2 instead of VARCHAR, and DATE storing both date and time components.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Data Types as Container Sizes",
    body: `Think of data types as different types of storage containers in a warehouse. NUMBER(10,2) is like a precise measuring jar — it holds up to 10 digits, 2 after the decimal point, perfect for money. VARCHAR2 is a stretchy bag that uses only as much space as the content needs, while CHAR is a rigid fixed-size box — always the same size regardless of content. DATE is a combination padlock box that always records both the date AND the time (unlike what its name implies). BLOB is a giant barrel for storing raw binary cargo like images or videos. XMLTYPE is a specialised compartment with built-in validators ensuring every item conforms to XML structure before storing it.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Numeric Types: NUMBER, FLOAT, BINARY_FLOAT, BINARY_DOUBLE",
      explanation: `**NUMBER(p, s)** is Oracle's primary numeric type:\n- p = precision (total significant digits, 1–38)\n- s = scale (digits after decimal point)\n- NUMBER(10,2): up to 9,999,999.99 — use for currency\n- NUMBER(6): integer up to 999,999\n- NUMBER: unlimited precision\n\n**FLOAT(p)**: binary precision subtype of NUMBER (p = binary bits, max 126).\n\n**BINARY_FLOAT** and **BINARY_DOUBLE**: IEEE 754 single/double precision floating-point. Faster arithmetic but subject to rounding. Suffixed with F and D respectively in literals.`,
      code: `CREATE TABLE data_type_demo (
  id               NUMBER(6)         PRIMARY KEY,
  price            NUMBER(10,2),      -- e.g. 99999999.99
  quantity         NUMBER(8),         -- integer
  unlimited_num    NUMBER,            -- any precision
  float_col        FLOAT(24),         -- ~7 decimal digits precision
  bin_float_col    BINARY_FLOAT,      -- IEEE 754 single
  bin_double_col   BINARY_DOUBLE      -- IEEE 754 double
);

INSERT INTO data_type_demo (id, price, quantity, bin_float_col, bin_double_col)
VALUES (1, 1999.99, 500, 3.14F, 3.14159265358979D);

-- NUMBER arithmetic is exact; BINARY_FLOAT may have rounding
SELECT 0.1 + 0.2 FROM dual;              -- 0.3 (exact)
SELECT 0.1F + 0.2F FROM dual;            -- may show 0.3000000119...`
    },
    {
      step: 2,
      title: "Character Types: VARCHAR2, CHAR, NVARCHAR2, CLOB",
      explanation: `**VARCHAR2(n)** — Variable-length character string up to n bytes/characters (max 4000 bytes in SQL, 32767 in PL/SQL). This is Oracle's standard string type. **Always use VARCHAR2, not VARCHAR** — in Oracle, VARCHAR is reserved and may behave differently in future versions.\n\n**CHAR(n)** — Fixed-length string, always n characters, padded with spaces. Use for codes of known fixed length (e.g. country codes).\n\n**NCHAR / NVARCHAR2** — Unicode equivalents using the national character set (AL16UTF16 or UTF8).\n\n**CLOB (Character Large Object)** — Stores up to 4 GB of character data. Use for large text content like documents or JSON.`,
      code: `CREATE TABLE content_table (
  article_id   NUMBER(8)      PRIMARY KEY,
  title        VARCHAR2(200)  NOT NULL,    -- variable length, max 200
  country_code CHAR(2),                    -- always 2 chars, e.g. 'US'
  description  VARCHAR2(4000),
  body_text    CLOB,                       -- large text content
  title_uni    NVARCHAR2(200)              -- unicode title
);

-- VARCHAR2 vs CHAR comparison note:
-- CHAR pads with spaces, so CHAR(5) 'AB' is stored as 'AB   '
SELECT DUMP(CAST('AB' AS CHAR(5))) FROM dual;    -- shows trailing spaces
SELECT DUMP(CAST('AB' AS VARCHAR2(5))) FROM dual; -- no padding

-- CLOB operations
INSERT INTO content_table (article_id, title, body_text)
VALUES (1, 'Oracle Guide', TO_CLOB('This is a very long article...'));`
    },
    {
      step: 3,
      title: "Date & Time Types: DATE, TIMESTAMP, INTERVAL",
      explanation: `**DATE** in Oracle stores BOTH date AND time (year, month, day, hour, minute, second). This surprises developers from other databases where DATE is date-only.\n\n**TIMESTAMP(n)** extends DATE with fractional seconds (n = 0–9 digits, default 6). **TIMESTAMP WITH TIME ZONE** also stores the timezone offset.\n\n**INTERVAL YEAR TO MONTH** stores a duration in years and months.\n**INTERVAL DAY TO SECOND** stores a duration in days, hours, minutes, seconds — great for elapsed time calculations.`,
      code: `CREATE TABLE events (
  event_id       NUMBER(6)                    PRIMARY KEY,
  event_name     VARCHAR2(100),
  event_date     DATE,                         -- date + time
  precise_ts     TIMESTAMP(6),                 -- microsecond precision
  ts_with_tz     TIMESTAMP WITH TIME ZONE,
  duration_days  INTERVAL DAY(3) TO SECOND(0),
  tenure_years   INTERVAL YEAR TO MONTH
);

-- Insert with date literals
INSERT INTO events (event_id, event_name, event_date, precise_ts, duration_days)
VALUES (
  1, 'System Launch',
  TO_DATE('2024-06-15 09:30:00', 'YYYY-MM-DD HH24:MI:SS'),
  SYSTIMESTAMP,
  INTERVAL '2 12:30:00' DAY TO SECOND
);

-- Date arithmetic
SELECT SYSDATE,
       SYSDATE + 30          AS thirty_days_later,
       SYSDATE - 7           AS one_week_ago,
       SYSDATE + INTERVAL '3' MONTH AS three_months_later
FROM   dual;`
    },
    {
      step: 4,
      title: "Binary Types, ROWID, and XMLTYPE",
      explanation: `**BLOB (Binary Large Object):** Stores up to 4 GB of unstructured binary data — images, audio, video, PDFs, encrypted data.\n\n**RAW(n):** Variable-length raw binary data up to 2000 bytes. Used for small binary values like hash results or encrypted short strings.\n\n**LONG RAW:** Deprecated predecessor to BLOB; avoid in new code.\n\n**ROWID:** Oracle's physical address for each row — encodes the datafile, block, and row slot. Extremely fast for single-row access but not stable across exports/imports.\n\n**UROWID:** Universal ROWID supporting both physical and logical (index-organised table) addresses.\n\n**XMLTYPE:** Native XML storage with built-in XML functions, XPath/XQuery support, and optional XML Schema validation.`,
      code: `CREATE TABLE file_storage (
  file_id      NUMBER(8)      PRIMARY KEY,
  file_name    VARCHAR2(255),
  file_data    BLOB,                  -- binary file content
  checksum     RAW(32),               -- 256-bit hash
  metadata     XMLTYPE                -- XML metadata
);

-- Insert with ROWID example
INSERT INTO employees (emp_id, first_name, last_name, salary)
VALUES (emp_seq.NEXTVAL, 'Bob', 'Jones', 60000);

-- Capture ROWID for fastest re-access
DECLARE
  v_rowid ROWID;
BEGIN
  SELECT ROWID INTO v_rowid FROM employees WHERE last_name = 'Jones';
  -- Later: SELECT * FROM employees WHERE ROWID = v_rowid;  -- fastest!
END;
/

-- XMLTYPE usage
INSERT INTO file_storage (file_id, file_name, metadata)
VALUES (1, 'report.pdf',
  XMLTYPE('<metadata><author>Alice</author><pages>10</pages></metadata>'));

SELECT f.metadata.extract('/metadata/author/text()').getStringVal()
FROM   file_storage f WHERE file_id = 1;`
    }
  ],
  keyTakeaways: [
    "Always use VARCHAR2 (not VARCHAR) for variable-length strings in Oracle; VARCHAR is reserved for possible future use.",
    "Oracle DATE stores both date AND time components (year through second) — use TIMESTAMP for fractional seconds.",
    "NUMBER(p,s) provides exact decimal arithmetic; BINARY_FLOAT/BINARY_DOUBLE offer faster but potentially imprecise IEEE 754 arithmetic.",
    "BLOB stores binary data up to 4 GB; CLOB stores large character data; RAW is for small binary values like hashes.",
    "ROWID is Oracle's physical row address — the fastest way to access a single row, but not portable across database imports."
  ],
  practiceQuestions: [
    mcq("oracle-datatypes-1", "Which data type should you use for a variable-length text column in Oracle?", ["VARCHAR","VARCHAR2","TEXT","STRING"], 1, "Oracle recommends VARCHAR2 for variable-length strings. VARCHAR is reserved in Oracle and may have different comparison semantics in future releases. TEXT and STRING are not Oracle data types."),
    mcq("oracle-datatypes-2", "An Oracle DATE column stores which components?", ["Only the calendar date (year, month, day)","Date and time up to seconds","Date, time, and timezone","Date, time, and fractional seconds"], 1, "Oracle DATE stores year, month, day, hour, minute, and second. It does NOT store fractional seconds (use TIMESTAMP for that) or timezone information (use TIMESTAMP WITH TIME ZONE)."),
    coding("oracle-datatypes-3", "Create a table PRODUCTS with: product_id (NUMBER, PK), product_name (VARCHAR2, 100 chars), unit_price (NUMBER with 8 digits total, 2 decimal places), created_at (DATE, default SYSDATE), description (CLOB).", `-- Create the PRODUCTS table
CREATE TABLE products (
  -- add columns here
);`, `CREATE TABLE products (
  product_id   NUMBER(8)     PRIMARY KEY,
  product_name VARCHAR2(100) NOT NULL,
  unit_price   NUMBER(8,2),
  created_at   DATE          DEFAULT SYSDATE,
  description  CLOB
);`)
  ]
};

// ─── TOPIC 4: oracle-queries ─────────────────────────────────────────────────
const TOPIC_ORACLE_QUERIES = {
  id: "oracle-queries",
  title: "Oracle SQL Queries",
  courseId: "oracle",
  section: "basics",
  prev: "oracle-datatypes",
  next: "oracle-joins",
  introduction: `Oracle SQL is a rich, ANSI-standard SQL dialect with many Oracle-specific extensions. This topic covers the core DML operations (SELECT, INSERT, UPDATE, DELETE), Oracle's powerful MERGE statement for upsert logic, pagination with ROWNUM and FETCH FIRST, and key Oracle-specific functions that differ from other databases — NVL, NVL2, DECODE, TO_CHAR, TO_DATE, TO_NUMBER, and SYSDATE. Mastering these forms the backbone of everyday Oracle development.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: SQL as a Librarian's Request Form",
    body: `Imagine the database as a library and SQL as structured request forms. SELECT is a retrieval request: "Give me books about Oracle, sorted by title, first 10 only." ROWNUM is like numbering the books as the librarian pulls them off the shelf — you can only filter on low numbers efficiently before sorting. FETCH FIRST n ROWS ONLY is a newer, cleaner form of that same limit request. MERGE is a "smart shelving" instruction: "If this book is already on the shelf, update its location; if it's not there, add it." NVL is like a fallback policy: "If the return date is blank, show 'Not Returned'." DECODE is a lookup table the librarian consults to translate codes into readable labels.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "SELECT, ROWNUM, and FETCH FIRST",
      explanation: `Oracle SELECT follows ANSI SQL with important Oracle extensions:\n\n**ROWNUM** is a pseudo-column that assigns a sequential number to each row *as retrieved* (before ORDER BY), making it tricky for pagination — you must wrap in a subquery to combine ORDER BY with ROWNUM.\n\n**FETCH FIRST n ROWS ONLY** (Oracle 12c+) is the SQL:2008 standard approach and works correctly with ORDER BY. Prefer this in modern Oracle code.`,
      code: `-- Basic SELECT with Oracle functions
SELECT emp_id,
       first_name || ' ' || last_name  AS full_name,
       TO_CHAR(hire_date, 'DD-MON-YYYY') AS hire_date_fmt,
       TO_CHAR(salary, '$999,999.00')   AS salary_fmt
FROM   employees
WHERE  hire_date >= TO_DATE('2020-01-01', 'YYYY-MM-DD')
ORDER BY salary DESC;

-- ROWNUM pagination (classic — must use subquery)
SELECT * FROM (
  SELECT e.*, ROWNUM rn FROM (
    SELECT * FROM employees ORDER BY salary DESC
  ) e
  WHERE ROWNUM <= 20
)
WHERE rn > 10;   -- rows 11-20

-- FETCH FIRST (Oracle 12c+ — preferred)
SELECT * FROM employees
ORDER BY salary DESC
OFFSET 10 ROWS FETCH NEXT 10 ROWS ONLY;  -- rows 11-20

-- Top 5 salaries
SELECT * FROM employees
ORDER BY salary DESC
FETCH FIRST 5 ROWS ONLY;`
    },
    {
      step: 2,
      title: "INSERT, UPDATE, DELETE",
      explanation: `Oracle DML follows standard SQL with a few Oracle-specific points:\n- Always end DML with **COMMIT** (or ROLLBACK) — Oracle uses explicit transactions.\n- **Sequences** provide auto-increment values (SEQUENCE.NEXTVAL in INSERT).\n- **RETURNING INTO** clause captures values generated during DML (like the new PK) back into PL/SQL variables.\n- **Multi-row INSERT**: Oracle uses INSERT ALL for inserting multiple rows in one statement.`,
      code: `-- Single INSERT
INSERT INTO employees (emp_id, first_name, last_name, salary, hire_date)
VALUES (emp_seq.NEXTVAL, 'Jane', 'Doe', 90000, SYSDATE);

-- Multi-row INSERT (Oracle syntax)
INSERT ALL
  INTO employees VALUES (emp_seq.NEXTVAL, 'Tom',  'Brown', 70000, SYSDATE, NULL)
  INTO employees VALUES (emp_seq.NEXTVAL, 'Sara', 'White', 85000, SYSDATE, NULL)
SELECT * FROM dual;

-- UPDATE with subquery
UPDATE employees
SET    salary = salary * 1.1
WHERE  dept_id = (SELECT dept_id FROM departments WHERE dept_name = 'IT');

-- DELETE with condition
DELETE FROM employees
WHERE  hire_date < TO_DATE('2000-01-01', 'YYYY-MM-DD');

-- RETURNING INTO (PL/SQL)
DECLARE
  v_id employees.emp_id%TYPE;
BEGIN
  INSERT INTO employees (emp_id, first_name, last_name, salary)
  VALUES (emp_seq.NEXTVAL, 'New', 'Hire', 50000)
  RETURNING emp_id INTO v_id;
  DBMS_OUTPUT.PUT_LINE('New employee ID: ' || v_id);
END;
/
COMMIT;`
    },
    {
      step: 3,
      title: "MERGE Statement (Upsert)",
      explanation: `**MERGE** (sometimes called UPSERT) combines INSERT and UPDATE in a single atomic statement. It is ideal for synchronising a target table from a source, avoiding separate INSERT/UPDATE logic with existence checks.\n\nOracle's MERGE syntax:\n- USING: source table or subquery\n- ON: join condition matching source to target\n- WHEN MATCHED THEN UPDATE: update if row exists\n- WHEN NOT MATCHED THEN INSERT: insert if row doesn't exist\n- Optional DELETE clause in WHEN MATCHED`,
      code: `-- MERGE example: sync EMPLOYEES from a STAGING table
MERGE INTO employees tgt
USING staging_employees src
ON    (tgt.emp_id = src.emp_id)
WHEN MATCHED THEN
  UPDATE SET
    tgt.salary     = src.salary,
    tgt.first_name = src.first_name,
    tgt.last_name  = src.last_name
  WHERE tgt.salary <> src.salary  -- only update if changed
WHEN NOT MATCHED THEN
  INSERT (emp_id, first_name, last_name, salary, hire_date)
  VALUES (src.emp_id, src.first_name, src.last_name, src.salary, SYSDATE);

-- MERGE with DELETE (remove matched rows that are flagged inactive)
MERGE INTO employees tgt
USING staging_employees src
ON (tgt.emp_id = src.emp_id)
WHEN MATCHED THEN
  UPDATE SET tgt.salary = src.salary
  DELETE WHERE src.status = 'INACTIVE'
WHEN NOT MATCHED THEN
  INSERT (emp_id, first_name, last_name, salary)
  VALUES (src.emp_id, src.first_name, src.last_name, src.salary);

COMMIT;`
    },
    {
      step: 4,
      title: "Oracle-Specific Functions: NVL, NVL2, DECODE, TO_CHAR, TO_DATE",
      explanation: `Oracle provides powerful conversion and null-handling functions:\n\n- **NVL(expr, replacement):** Returns replacement if expr is NULL (like COALESCE with 2 args).\n- **NVL2(expr, not_null_val, null_val):** If expr is NOT NULL returns not_null_val, else null_val.\n- **DECODE(expr, search1, result1, search2, result2, ..., default):** Oracle's inline CASE expression — compact but less readable than CASE WHEN.\n- **TO_CHAR(date/number, format):** Converts date or number to formatted string.\n- **TO_DATE(string, format):** Parses a string into an Oracle DATE.\n- **TO_NUMBER(string, format):** Parses a string into a NUMBER.`,
      code: `-- NVL: substitute NULL with a default
SELECT emp_id,
       first_name,
       NVL(commission_pct, 0)           AS commission,
       NVL(dept_id, -1)                 AS dept_id
FROM   employees;

-- NVL2: branch on NULL/NOT NULL
SELECT emp_id,
       NVL2(commission_pct,
            'Has Commission',
            'No Commission')            AS commission_status
FROM   employees;

-- DECODE: Oracle's compact CASE
SELECT emp_id,
       DECODE(dept_id,
              10, 'Accounting',
              20, 'Research',
              30, 'Sales',
              'Other')                  AS dept_name
FROM   employees;

-- TO_CHAR: format dates and numbers
SELECT TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS') AS now_str,
       TO_CHAR(SYSDATE, 'Day, DD Month YYYY')     AS long_date,
       TO_CHAR(12345.6, '$99,999.00')              AS money
FROM   dual;

-- TO_DATE: parse strings to dates
SELECT TO_DATE('15-JUN-2024', 'DD-MON-YYYY')      AS parsed_date,
       TO_DATE('2024/06/15 14:30', 'YYYY/MM/DD HH24:MI') AS with_time
FROM   dual;

-- TO_NUMBER
SELECT TO_NUMBER('1,234.56', '9,999.99') AS num_val FROM dual;`
    },
    {
      step: 5,
      title: "SYSDATE, SYSTIMESTAMP, and Date Functions",
      explanation: `**SYSDATE** returns the database server's current date and time (without timezone) as an Oracle DATE type. **SYSTIMESTAMP** returns the current timestamp with fractional seconds and timezone.\n\nKey Oracle date functions:\n- **ADD_MONTHS(date, n):** Add n months to a date.\n- **MONTHS_BETWEEN(d1, d2):** Fractional months between two dates.\n- **LAST_DAY(date):** Last day of the month.\n- **NEXT_DAY(date, 'DAY'):** Next occurrence of a weekday.\n- **TRUNC(date, fmt):** Truncate to start of day/month/year.\n- **ROUND(date, fmt):** Round to nearest day/month/year.`,
      code: `-- SYSDATE operations
SELECT SYSDATE                                    AS now,
       TRUNC(SYSDATE)                            AS today_midnight,
       TRUNC(SYSDATE, 'MM')                      AS first_of_month,
       LAST_DAY(SYSDATE)                         AS end_of_month,
       ADD_MONTHS(SYSDATE, 3)                    AS three_months_out,
       MONTHS_BETWEEN(SYSDATE,
                      TO_DATE('2024-01-01','YYYY-MM-DD')) AS months_since
FROM   dual;

-- Find employees hired in the last 6 months
SELECT emp_id, first_name, last_name, hire_date
FROM   employees
WHERE  hire_date >= ADD_MONTHS(SYSDATE, -6)
ORDER BY hire_date DESC;

-- Age calculation
SELECT first_name, last_name,
       TRUNC(MONTHS_BETWEEN(SYSDATE, hire_date) / 12) AS years_employed
FROM   employees;`
    }
  ],
  keyTakeaways: [
    "Use FETCH FIRST n ROWS ONLY (Oracle 12c+) for clean pagination; ROWNUM requires a subquery to work correctly with ORDER BY.",
    "MERGE is Oracle's atomic upsert — it handles both INSERT and UPDATE in one statement, ideal for data synchronisation.",
    "NVL handles NULL substitution; NVL2 branches on NULL/not-null; DECODE is Oracle's compact inline CASE expression.",
    "Always use TO_DATE with explicit format masks when inserting date strings to avoid NLS-dependent errors.",
    "SYSDATE returns date+time; TRUNC(SYSDATE) strips the time component; ADD_MONTHS handles month-end edge cases correctly."
  ],
  practiceQuestions: [
    mcq("oracle-queries-1", "Which Oracle statement combines INSERT and UPDATE into a single atomic operation?", ["UPSERT","COMBINE","MERGE","INSERT OR UPDATE"], 2, "MERGE is Oracle's (and ANSI SQL) statement for performing conditional INSERT or UPDATE based on whether a matching row exists in the target table."),
    mcq("oracle-queries-2", "What does NVL2(commission_pct, salary * 0.1, 0) return when commission_pct IS NULL?", ["salary * 0.1","0","NULL","An error"], 1, "NVL2(expr, value_if_not_null, value_if_null). When commission_pct IS NULL, NVL2 returns the third argument, which is 0."),
    coding("oracle-queries-3", "Write a query that shows all employees' full name (first + last), salary, and a DECODE-based 'GRADE' column: salary >= 100000 is 'A', >= 70000 is 'B', otherwise 'C'. Order by salary descending, show top 5 only.", `-- Write your query
SELECT ...
FROM   employees
...`, `SELECT first_name || ' ' || last_name AS full_name,
       salary,
       DECODE(SIGN(salary - 100000), 1, 'A',
         DECODE(SIGN(salary - 70000), 1, 'B', 0, 'B', 'C')) AS grade
FROM   employees
ORDER BY salary DESC
FETCH FIRST 5 ROWS ONLY;

-- Alternative with CASE (more readable):
SELECT first_name || ' ' || last_name AS full_name,
       salary,
       CASE
         WHEN salary >= 100000 THEN 'A'
         WHEN salary >= 70000  THEN 'B'
         ELSE 'C'
       END AS grade
FROM   employees
ORDER BY salary DESC
FETCH FIRST 5 ROWS ONLY;`)
  ]
};

// ─── TOPIC 5: oracle-joins ───────────────────────────────────────────────────
const TOPIC_ORACLE_JOINS = {
  id: "oracle-joins",
  title: "Joins & Subqueries",
  courseId: "oracle",
  section: "core",
  prev: "oracle-queries",
  next: "oracle-plsql",
  introduction: `Joining tables and writing subqueries are the heart of relational database querying. Oracle supports all ANSI SQL join types plus its own legacy (+) outer-join syntax. Beyond simple joins, Oracle offers powerful correlated subqueries, inline views, and the unique CONNECT BY / START WITH hierarchical query syntax for traversing tree-structured data — parent-child relationships like organisational charts or bill-of-materials structures.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Joins as Combining Filing Cabinets",
    body: `Imagine you have two filing cabinets: one for Employees and one for Departments. An INNER JOIN is like pulling only the files that have a matching folder in BOTH cabinets. A LEFT OUTER JOIN means you pull all employee files regardless, leaving the department section blank if no matching department exists. CONNECT BY is like following a family tree — starting from the CEO (START WITH) and traversing down to every descendant (CONNECT BY PRIOR emp_id = manager_id), where the LEVEL pseudocolumn tells you how many generations deep you are.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "INNER JOIN, LEFT/RIGHT/FULL OUTER JOIN, CROSS JOIN",
      explanation: `Oracle supports all ANSI join types:\n- **INNER JOIN:** Returns rows where the join condition matches in both tables.\n- **LEFT OUTER JOIN:** All rows from the left table; NULLs for non-matching right rows.\n- **RIGHT OUTER JOIN:** All rows from right; NULLs for non-matching left rows.\n- **FULL OUTER JOIN:** All rows from both; NULLs where no match on either side.\n- **CROSS JOIN:** Cartesian product — every row in A combined with every row in B.\n- **SELF JOIN:** Join a table to itself, typically for hierarchical data (manager-employee).`,
      code: `-- INNER JOIN
SELECT e.emp_id, e.first_name, d.dept_name
FROM   employees e
INNER JOIN departments d ON e.dept_id = d.dept_id;

-- LEFT OUTER JOIN (all employees, even those with no department)
SELECT e.first_name, d.dept_name
FROM   employees e
LEFT OUTER JOIN departments d ON e.dept_id = d.dept_id;

-- FULL OUTER JOIN
SELECT e.first_name, d.dept_name
FROM   employees e
FULL OUTER JOIN departments d ON e.dept_id = d.dept_id;

-- SELF JOIN: employee and their manager
SELECT e.first_name AS employee,
       m.first_name AS manager
FROM   employees e
LEFT JOIN employees m ON e.manager_id = m.emp_id;

-- CROSS JOIN (Cartesian -- use with care)
SELECT e.first_name, d.dept_name
FROM   employees e CROSS JOIN departments d;`
    },
    {
      step: 2,
      title: "Oracle Legacy (+) Outer Join Syntax",
      explanation: `Before ANSI join syntax, Oracle used the (+) operator to indicate the optional (nullable) side of an outer join. You will encounter this in legacy code:\n\n- WHERE a.col = b.col(+) is equivalent to a LEFT OUTER JOIN b ON a.col = b.col.\n- The (+) goes on the side that can have NULLs (the optional side).\n- Limitation: (+) cannot express FULL OUTER JOINs and has restrictions with OR conditions.\n\nBest practice: Use ANSI JOIN syntax in new code. Understand (+) to maintain legacy systems.`,
      code: `-- Legacy Oracle outer join syntax with (+)
-- Equivalent to: employees LEFT OUTER JOIN departments
SELECT e.emp_id, e.first_name, d.dept_name
FROM   employees e, departments d
WHERE  e.dept_id = d.dept_id(+);   -- (+) on the optional side (departments)

-- Legacy RIGHT outer join
SELECT e.emp_id, e.first_name, d.dept_name
FROM   employees e, departments d
WHERE  e.dept_id(+) = d.dept_id;   -- (+) on employees = left side optional

-- Multi-table legacy join
SELECT e.first_name, d.dept_name, l.city
FROM   employees e, departments d, locations l
WHERE  e.dept_id  = d.dept_id(+)
AND    d.location_id = l.location_id(+);

-- Modern ANSI equivalent (preferred):
SELECT e.first_name, d.dept_name, l.city
FROM   employees e
LEFT JOIN departments d ON e.dept_id = d.dept_id
LEFT JOIN locations   l ON d.location_id = l.location_id;`
    },
    {
      step: 3,
      title: "Subqueries: Correlated and Inline Views",
      explanation: `Subqueries are SELECT statements nested inside another SQL statement.\n\n- **Non-correlated subquery:** Executes once independently; its result is used by the outer query.\n- **Correlated subquery:** References columns from the outer query; executes once per row of the outer query.\n- **Inline view (derived table):** A subquery in the FROM clause, treated like a temporary table. Commonly used with ROWNUM pagination and analytic functions.`,
      code: `-- Non-correlated: employees earning above average salary
SELECT first_name, salary
FROM   employees
WHERE  salary > (SELECT AVG(salary) FROM employees);

-- Correlated subquery: employees earning more than their dept average
SELECT e.first_name, e.salary, e.dept_id
FROM   employees e
WHERE  e.salary > (
  SELECT AVG(e2.salary)
  FROM   employees e2
  WHERE  e2.dept_id = e.dept_id
);

-- EXISTS with correlated subquery: departments that have employees
SELECT d.dept_name
FROM   departments d
WHERE  EXISTS (
  SELECT 1 FROM employees e WHERE e.dept_id = d.dept_id
);

-- Inline view (subquery in FROM)
SELECT full_name, salary, dept_avg
FROM (
  SELECT e.first_name || ' ' || e.last_name AS full_name,
         e.salary,
         AVG(e.salary) OVER (PARTITION BY e.dept_id) AS dept_avg
  FROM   employees e
)
WHERE salary > dept_avg;`
    },
    {
      step: 4,
      title: "Hierarchical Queries: CONNECT BY, START WITH, LEVEL",
      explanation: `Oracle's CONNECT BY clause enables hierarchical (tree) traversal. Key elements:\n\n- **START WITH:** Identifies the root row(s) of the hierarchy.\n- **CONNECT BY PRIOR child_col = parent_col:** Traversal direction from parent to children.\n- **LEVEL:** Pseudocolumn indicating depth (1 = root, 2 = child, etc.).\n- **SYS_CONNECT_BY_PATH(col, '/'):** Returns the full path from root to current node.\n- **CONNECT_BY_ISLEAF:** 1 if the current node has no children.\n- **NOCYCLE:** Prevents infinite loop if data has circular references.`,
      code: `-- Employee hierarchy (org chart)
SELECT LEVEL,
       LPAD(' ', (LEVEL-1)*3) || first_name || ' ' || last_name AS name,
       emp_id,
       manager_id,
       SYS_CONNECT_BY_PATH(first_name, '/') AS path
FROM   employees
START WITH manager_id IS NULL
CONNECT BY PRIOR emp_id = manager_id
ORDER SIBLINGS BY last_name;

-- LEVEL filter: only show first 3 levels
SELECT LEVEL, emp_id, first_name, manager_id
FROM   employees
START WITH manager_id IS NULL
CONNECT BY PRIOR emp_id = manager_id
AND LEVEL <= 3;

-- Leaf nodes only (employees with no direct reports)
SELECT emp_id, first_name, last_name
FROM   employees
WHERE  CONNECT_BY_ISLEAF = 1
START WITH manager_id IS NULL
CONNECT BY PRIOR emp_id = manager_id;

-- Generate a sequence of numbers (handy utility)
SELECT LEVEL AS n FROM dual CONNECT BY LEVEL <= 10;`
    }
  ],
  keyTakeaways: [
    "Oracle supports all ANSI join types; use ANSI syntax (JOIN ... ON) in new code and understand (+) for legacy maintenance.",
    "Correlated subqueries reference the outer query and execute per row — powerful but potentially slow; consider analytic functions as alternatives.",
    "Inline views (subqueries in FROM) are the standard way to apply ROWNUM limits and use analytic function results in WHERE clauses.",
    "CONNECT BY / START WITH / LEVEL is Oracle's native hierarchical query mechanism — simpler than recursive CTEs for org charts.",
    "SYS_CONNECT_BY_PATH returns the full ancestor path; CONNECT_BY_ISLEAF identifies leaf nodes; NOCYCLE prevents infinite loops."
  ],
  practiceQuestions: [
    mcq("oracle-joins-1", "In Oracle's legacy outer join syntax, where does the (+) operator go?", ["On the driving (left) table's column","On the column of the table that can produce NULLs (optional side)","On both columns","After the WHERE keyword"], 1, "In Oracle's legacy syntax, (+) goes on the optional side — the table that may not have matching rows. For example, WHERE e.dept_id = d.dept_id(+) means departments is the optional (right outer) side."),
    mcq("oracle-joins-2", "What does the LEVEL pseudocolumn represent in a CONNECT BY query?", ["The number of rows processed","The depth of the current row in the hierarchy (1 = root)","The number of child nodes","The sort order"], 1, "LEVEL is a pseudocolumn in hierarchical queries that indicates the depth: 1 for root rows (START WITH), 2 for their direct children, and so on."),
    coding("oracle-joins-3", "Write a hierarchical query on EMPLOYEES showing LEVEL, indented employee full name, and manager_id, starting from the top-level manager.", `-- Hierarchical org chart query
SELECT ...
FROM   employees
START WITH ...
CONNECT BY ...`, `SELECT LEVEL,
       LPAD(' ', (LEVEL - 1) * 4) || first_name || ' ' || last_name AS employee_name,
       manager_id
FROM   employees
START WITH manager_id IS NULL
CONNECT BY PRIOR emp_id = manager_id
ORDER SIBLINGS BY last_name;`)
  ]
};

// ─── TOPIC 6: oracle-plsql ───────────────────────────────────────────────────
const TOPIC_ORACLE_PLSQL = {
  id: "oracle-plsql",
  title: "Oracle PL/SQL Basics",
  courseId: "oracle",
  section: "core",
  prev: "oracle-joins",
  next: "oracle-cursors",
  introduction: `PL/SQL (Procedural Language/SQL) is Oracle's proprietary procedural extension to SQL. It seamlessly integrates SQL statements within a procedural programming framework — loops, conditionals, variables, exception handling — making it ideal for complex business logic. PL/SQL code executes inside the Oracle engine, reducing network round-trips and enabling atomic, high-performance data processing. It is the foundation for stored procedures, functions, packages, and triggers.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: PL/SQL as a Recipe vs a Single Ingredient Request",
    body: `Plain SQL is like asking for a single item: "Give me the milk from the fridge." PL/SQL is a full recipe: it declares ingredients (variables), conditionally chooses a method (IF you have eggs, THEN make omelette, ELSE make toast), loops through steps (FOR each vegetable, chop and add), and handles disasters (EXCEPTION: IF the stove is broken, THEN use the microwave). Everything happens inside the kitchen (Oracle engine) — the waiter (application) hands over the recipe card once and gets back the finished dish.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "PL/SQL Block Structure: DECLARE / BEGIN / EXCEPTION / END",
      explanation: `Every PL/SQL program is a block with up to four sections:\n\n1. **DECLARE** (optional): Variable and constant declarations.\n2. **BEGIN** (mandatory): Executable statements.\n3. **EXCEPTION** (optional): Error handlers.\n4. **END;** (mandatory): Closes the block, followed by / on a new line to execute.\n\nBlocks can be nested. Anonymous blocks execute immediately; named blocks become stored procedures/functions/packages.`,
      code: `-- Basic anonymous PL/SQL block
DECLARE
  v_name    VARCHAR2(100);
  v_salary  NUMBER(10,2);
  v_bonus   NUMBER(10,2) := 0;
  c_tax     CONSTANT NUMBER := 0.2;
BEGIN
  SELECT first_name || ' ' || last_name, salary
  INTO   v_name, v_salary
  FROM   employees
  WHERE  emp_id = 1001;

  v_bonus := v_salary * 0.1;

  DBMS_OUTPUT.PUT_LINE('Employee: ' || v_name);
  DBMS_OUTPUT.PUT_LINE('Salary: '   || v_salary);
  DBMS_OUTPUT.PUT_LINE('Bonus: '    || v_bonus);
END;
/

-- Enable output (run once per session)
SET SERVEROUTPUT ON;`
    },
    {
      step: 2,
      title: "Variables, %TYPE, and %ROWTYPE",
      explanation: `- **%TYPE:** Anchors a variable's type to a specific table column — automatically inherits length and type. If the column changes, the variable adapts.\n- **%ROWTYPE:** Declares a record variable mirroring the entire row structure of a table or cursor. Access fields with dot notation: rec.column_name.\n\nBest practice: always use %TYPE and %ROWTYPE for variables that hold database values.`,
      code: `DECLARE
  v_salary    employees.salary%TYPE;       -- anchored to column type
  v_emp_name  employees.first_name%TYPE;

  v_emp_row   employees%ROWTYPE;           -- full row structure
  v_dept_row  departments%ROWTYPE;
BEGIN
  SELECT salary, first_name
  INTO   v_salary, v_emp_name
  FROM   employees WHERE emp_id = 1001;

  SELECT * INTO v_emp_row
  FROM   employees WHERE emp_id = 1001;

  DBMS_OUTPUT.PUT_LINE(v_emp_row.first_name || ' earns ' || v_emp_row.salary);

  SELECT * INTO v_dept_row FROM departments WHERE dept_id = 10;
  DBMS_OUTPUT.PUT_LINE('Dept: ' || v_dept_row.dept_name);
END;
/`
    },
    {
      step: 3,
      title: "Conditionals: IF/ELSIF/ELSE and CASE",
      explanation: `PL/SQL provides standard conditional logic:\n\n- **IF/ELSIF/ELSE/END IF:** Multi-branch conditional. Oracle uses ELSIF (not ELSEIF).\n- **Simple CASE:** Compares a single expression against multiple values.\n- **Searched CASE:** Each WHEN has its own boolean condition.\n\nBoth IF and CASE can appear as statements (imperative) or expressions (returning values).`,
      code: `DECLARE
  v_salary  employees.salary%TYPE := 85000;
  v_grade   VARCHAR2(1);
  v_message VARCHAR2(200);
BEGIN
  IF    v_salary >= 100000 THEN
    v_grade := 'A';
    v_message := 'Senior level';
  ELSIF v_salary >= 70000 THEN
    v_grade := 'B';
    v_message := 'Mid level';
  ELSIF v_salary >= 50000 THEN
    v_grade := 'C';
    v_message := 'Junior level';
  ELSE
    v_grade := 'D';
    v_message := 'Entry level';
  END IF;
  DBMS_OUTPUT.PUT_LINE('Grade: ' || v_grade || ' - ' || v_message);

  v_message := CASE
    WHEN v_salary >= 100000 THEN 'Top earner'
    WHEN v_salary >= 70000  THEN 'Above average'
    ELSE 'Below average'
  END;
  DBMS_OUTPUT.PUT_LINE(v_message);
END;
/`
    },
    {
      step: 4,
      title: "Loops: LOOP, WHILE, FOR",
      explanation: `PL/SQL has three loop types:\n\n- **Basic LOOP:** Unconditional — must use EXIT or EXIT WHEN to terminate.\n- **WHILE LOOP:** Checks condition before each iteration.\n- **Numeric FOR LOOP:** Auto-declares the counter; iterates from low to high (or REVERSE).\n- **Cursor FOR LOOP:** Iterates over query results automatically (covered in the Cursors topic).\n\nAll loops end with END LOOP;`,
      code: `DECLARE
  v_counter NUMBER := 1;
  v_total   NUMBER := 0;
BEGIN
  -- Basic LOOP with EXIT WHEN
  LOOP
    v_total := v_total + v_counter;
    EXIT WHEN v_counter >= 5;
    v_counter := v_counter + 1;
  END LOOP;
  DBMS_OUTPUT.PUT_LINE('Basic loop total: ' || v_total);

  -- WHILE LOOP
  v_counter := 1; v_total := 0;
  WHILE v_counter <= 5 LOOP
    v_total   := v_total + v_counter;
    v_counter := v_counter + 1;
  END LOOP;
  DBMS_OUTPUT.PUT_LINE('While loop total: ' || v_total);

  -- FOR LOOP (counter auto-declared)
  v_total := 0;
  FOR i IN 1..5 LOOP
    v_total := v_total + i;
  END LOOP;
  DBMS_OUTPUT.PUT_LINE('For loop total: ' || v_total);  -- 15

  FOR i IN REVERSE 1..5 LOOP
    DBMS_OUTPUT.PUT_LINE('Countdown: ' || i);
  END LOOP;
END;
/`
    },
    {
      step: 5,
      title: "Exception Handling: WHEN OTHERS, RAISE, User-Defined Exceptions",
      explanation: `PL/SQL exception handling isolates errors in the EXCEPTION section. Oracle has predefined exceptions (NO_DATA_FOUND, TOO_MANY_ROWS, ZERO_DIVIDE, DUP_VAL_ON_INDEX) and allows user-defined exceptions.\n\n- **WHEN exception_name THEN:** Catches a specific exception.\n- **WHEN OTHERS THEN:** Catches any unhandled exception (use SQLCODE and SQLERRM to inspect).\n- **RAISE:** Re-raises the current exception or raises a user-defined one.\n- **RAISE_APPLICATION_ERROR(num, msg):** Raises a custom error (numbers -20001 to -20999).`,
      code: `DECLARE
  e_salary_too_low EXCEPTION;
  PRAGMA EXCEPTION_INIT(e_salary_too_low, -20001);

  v_emp_row  employees%ROWTYPE;
  v_min_sal  CONSTANT NUMBER := 30000;
BEGIN
  BEGIN
    SELECT * INTO v_emp_row FROM employees WHERE emp_id = 9999;
  EXCEPTION
    WHEN NO_DATA_FOUND THEN
      DBMS_OUTPUT.PUT_LINE('Employee 9999 not found.');
      RETURN;
  END;

  IF v_emp_row.salary < v_min_sal THEN
    RAISE_APPLICATION_ERROR(-20001,
      'Salary ' || v_emp_row.salary || ' is below minimum ' || v_min_sal);
  END IF;

EXCEPTION
  WHEN e_salary_too_low THEN
    DBMS_OUTPUT.PUT_LINE('Error: ' || SQLERRM);
  WHEN TOO_MANY_ROWS THEN
    DBMS_OUTPUT.PUT_LINE('Query returned multiple rows');
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE('Unexpected error: ' || SQLCODE || ' - ' || SQLERRM);
    RAISE;
END;
/`
    }
  ],
  keyTakeaways: [
    "Every PL/SQL block has DECLARE / BEGIN / EXCEPTION / END; the forward slash (/) on its own line executes the block.",
    "Use %TYPE and %ROWTYPE to anchor variable types to database columns/rows — code adapts automatically to schema changes.",
    "Oracle uses ELSIF (not ELSEIF) for multi-branch conditionals; CASE expressions are more readable for value-returning conditions.",
    "The numeric FOR loop auto-declares its counter; WHILE and basic LOOP require explicit termination logic.",
    "RAISE_APPLICATION_ERROR(-20001 to -20999, message) creates custom errors; WHEN OTHERS with SQLCODE/SQLERRM provides a catch-all."
  ],
  practiceQuestions: [
    mcq("oracle-plsql-1", "Which PL/SQL declaration syntax anchors a variable's type to a specific table column?", ["v_sal NUMBER LIKE employees.salary","v_sal employees.salary%TYPE","v_sal TYPEOF(employees.salary)","v_sal SAME AS employees.salary"], 1, "%TYPE anchors the variable type to a table column. If the column's type or length changes, the PL/SQL variable automatically picks up the new type."),
    mcq("oracle-plsql-2", "What is the valid range for user-defined error numbers in RAISE_APPLICATION_ERROR?", ["-10000 to -19999","-20000 to -20999","-20001 to -20999","1 to 20000"], 2, "Oracle reserves -20001 to -20999 for user-defined application errors. -20000 itself is not available."),
    coding("oracle-plsql-3", "Write a PL/SQL anonymous block that loops through numbers 1 to 10, printing 'Even: N' for even numbers and 'Odd: N' for odd numbers using MOD().", `DECLARE
BEGIN
  -- your loop
END;
/`, `BEGIN
  FOR i IN 1..10 LOOP
    IF MOD(i, 2) = 0 THEN
      DBMS_OUTPUT.PUT_LINE('Even: ' || i);
    ELSE
      DBMS_OUTPUT.PUT_LINE('Odd: ' || i);
    END IF;
  END LOOP;
END;
/`)
  ]
};

// ─── TOPIC 7: oracle-cursors ─────────────────────────────────────────────────
const TOPIC_ORACLE_CURSORS = {
  id: "oracle-cursors",
  title: "Cursors & Procedures",
  courseId: "oracle",
  section: "core",
  prev: "oracle-plsql",
  next: "oracle-packages",
  introduction: `Cursors are the mechanism by which PL/SQL programs process query result sets row by row. Oracle automatically creates an implicit cursor for every SQL statement; explicit cursors give fine-grained control over multi-row query processing. Stored procedures and functions encapsulate reusable PL/SQL logic in the database, accepting parameters, performing operations, and optionally returning values — the building blocks of Oracle application development.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Cursors as a Checkout Line",
    body: `An implicit cursor is a self-checkout kiosk — it handles a single-item scan automatically. An explicit cursor is a staffed checkout line for a full cart: you open the lane (OPEN cursor), pick up one item at a time (FETCH), check if there are more items (cursor%FOUND), and close the lane when done (CLOSE). The cursor FOR LOOP is like a conveyor belt that automatically moves each item to you and stops when empty. A stored procedure is the trained cashier: you send them your cart (parameters) and they execute the entire checkout process, returning you the receipt (OUT parameter or RETURN value).`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Implicit Cursors and SQL%Attributes",
      explanation: `Every DML statement and single-row SELECT INTO uses an implicit cursor managed by Oracle. After execution, these attributes are available:\n\n- **SQL%FOUND:** TRUE if the last DML/SELECT affected at least one row.\n- **SQL%NOTFOUND:** TRUE if no rows were affected.\n- **SQL%ROWCOUNT:** Number of rows affected by the last DML statement.\n- **SQL%ISOPEN:** Always FALSE for implicit cursors.`,
      code: `BEGIN
  UPDATE employees
  SET    salary = salary * 1.05
  WHERE  dept_id = 20;

  IF SQL%FOUND THEN
    DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' employees received a raise.');
  ELSE
    DBMS_OUTPUT.PUT_LINE('No employees found in department 20.');
  END IF;

  DELETE FROM employees WHERE emp_id = 9999;

  IF SQL%NOTFOUND THEN
    DBMS_OUTPUT.PUT_LINE('Employee 9999 did not exist.');
  ELSE
    DBMS_OUTPUT.PUT_LINE('Deleted ' || SQL%ROWCOUNT || ' row(s).');
  END IF;

  COMMIT;
END;
/`
    },
    {
      step: 2,
      title: "Explicit Cursors: DECLARE, OPEN, FETCH, CLOSE",
      explanation: `Explicit cursors give full control over multi-row SELECT processing:\n\n1. DECLARE CURSOR name IS select_statement;\n2. OPEN cursor_name; — execute the query.\n3. FETCH cursor_name INTO variables; — retrieve the next row.\n4. Check cursor%NOTFOUND after FETCH to know when to exit.\n5. CLOSE cursor_name; — release resources (always close when done).`,
      code: `DECLARE
  CURSOR c_high_earners IS
    SELECT emp_id, first_name, last_name, salary
    FROM   employees
    WHERE  salary > 80000
    ORDER BY salary DESC;

  v_emp_id  employees.emp_id%TYPE;
  v_fname   employees.first_name%TYPE;
  v_lname   employees.last_name%TYPE;
  v_salary  employees.salary%TYPE;
BEGIN
  OPEN c_high_earners;

  LOOP
    FETCH c_high_earners INTO v_emp_id, v_fname, v_lname, v_salary;
    EXIT WHEN c_high_earners%NOTFOUND;
    DBMS_OUTPUT.PUT_LINE(v_fname || ' ' || v_lname || ' - $' || v_salary);
  END LOOP;

  DBMS_OUTPUT.PUT_LINE('Total: ' || c_high_earners%ROWCOUNT);
  CLOSE c_high_earners;

EXCEPTION
  WHEN OTHERS THEN
    IF c_high_earners%ISOPEN THEN CLOSE c_high_earners; END IF;
    RAISE;
END;
/`
    },
    {
      step: 3,
      title: "Cursor FOR LOOP (Preferred Pattern)",
      explanation: `The cursor FOR LOOP is Oracle's most elegant cursor pattern. It implicitly opens the cursor, fetches one row per iteration into a %ROWTYPE record, automatically exits when no more rows remain, and automatically closes the cursor — even on exceptions.\n\nYou can also use an inline SELECT directly in the FOR LOOP without declaring a named cursor — the most concise form.`,
      code: `-- Named cursor FOR LOOP
DECLARE
  CURSOR c_employees IS
    SELECT emp_id, first_name, last_name, salary, dept_id
    FROM   employees
    WHERE  hire_date > TO_DATE('2020-01-01','YYYY-MM-DD');
BEGIN
  FOR emp_rec IN c_employees LOOP
    DBMS_OUTPUT.PUT_LINE(
      emp_rec.first_name || ' ' || emp_rec.last_name ||
      ' | Dept: ' || NVL(TO_CHAR(emp_rec.dept_id), 'N/A') ||
      ' | Salary: $' || emp_rec.salary
    );
  END LOOP;
END;
/

-- Inline query FOR LOOP (no separate DECLARE needed)
BEGIN
  FOR emp_rec IN (
    SELECT emp_id, salary FROM employees WHERE salary > 70000
  ) LOOP
    UPDATE employees
    SET    salary = emp_rec.salary * 1.02
    WHERE  emp_id = emp_rec.emp_id;
  END LOOP;
  COMMIT;
END;
/`
    },
    {
      step: 4,
      title: "CREATE PROCEDURE and CREATE FUNCTION",
      explanation: `Stored procedures encapsulate PL/SQL logic with named parameters:\n- **IN:** Input (read-only inside procedure).\n- **OUT:** Output — procedure sets a value the caller reads.\n- **IN OUT:** Both input and output.\n\nStored functions return a single value using RETURN. They can be called from SQL statements (if they do not perform DML).`,
      code: `-- CREATE PROCEDURE with IN/OUT parameters
CREATE OR REPLACE PROCEDURE update_salary (
  p_emp_id  IN  employees.emp_id%TYPE,
  p_pct     IN  NUMBER,
  p_new_sal OUT employees.salary%TYPE
)
IS
  v_current_sal employees.salary%TYPE;
BEGIN
  SELECT salary INTO v_current_sal
  FROM   employees WHERE emp_id = p_emp_id;

  p_new_sal := v_current_sal * (1 + p_pct / 100);

  UPDATE employees SET salary = p_new_sal WHERE emp_id = p_emp_id;
  COMMIT;
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    RAISE_APPLICATION_ERROR(-20010, 'Employee ' || p_emp_id || ' not found');
END update_salary;
/

-- CREATE FUNCTION
CREATE OR REPLACE FUNCTION get_annual_salary (
  p_emp_id IN employees.emp_id%TYPE
) RETURN NUMBER
IS
  v_sal employees.salary%TYPE;
BEGIN
  SELECT salary INTO v_sal FROM employees WHERE emp_id = p_emp_id;
  RETURN v_sal * 12;
EXCEPTION
  WHEN NO_DATA_FOUND THEN RETURN NULL;
END get_annual_salary;
/

-- Execute procedure
DECLARE v_new_sal NUMBER;
BEGIN
  update_salary(1001, 10, v_new_sal);
  DBMS_OUTPUT.PUT_LINE('New salary: ' || v_new_sal);
END;
/

-- Call function in SQL
SELECT emp_id, first_name, get_annual_salary(emp_id) AS annual_sal
FROM   employees WHERE dept_id = 10;`
    }
  ],
  keyTakeaways: [
    "SQL%FOUND, SQL%NOTFOUND, and SQL%ROWCOUNT inspect the implicit cursor after every DML statement.",
    "Explicit cursors require OPEN / FETCH / CLOSE and EXIT WHEN cursor%NOTFOUND — always close cursors in EXCEPTION blocks.",
    "The cursor FOR LOOP is the preferred pattern — it auto-opens, fetches into a %ROWTYPE record, and auto-closes on exit or exception.",
    "Stored procedures use IN/OUT/IN OUT parameters; functions use RETURN — functions can be called from SQL, procedures cannot.",
    "CREATE OR REPLACE allows updating a procedure/function without dropping it first, preserving grants."
  ],
  practiceQuestions: [
    mcq("oracle-cursors-1", "Which cursor attribute tells you the number of rows affected by the most recent DML statement?", ["SQL%FOUND","SQL%NOTFOUND","SQL%ROWCOUNT","SQL%ISOPEN"], 2, "SQL%ROWCOUNT returns the number of rows processed by the most recent INSERT, UPDATE, DELETE, or single-row SELECT INTO."),
    mcq("oracle-cursors-2", "Which PL/SQL loop type automatically opens, fetches, and closes an explicit cursor?", ["WHILE LOOP","Basic LOOP with FETCH","Cursor FOR LOOP","LOOP ... UNTIL"], 2, "The cursor FOR LOOP automatically handles OPEN, iterative FETCH into an implicit %ROWTYPE record, EXIT when done, and CLOSE."),
    coding("oracle-cursors-3", "Create a stored procedure GIVE_DEPT_RAISE accepting a department ID and raise percentage, raising salary for all employees in that department and printing how many were updated.", `CREATE OR REPLACE PROCEDURE give_dept_raise (
  p_dept_id IN departments.dept_id%TYPE,
  p_pct     IN NUMBER
)
IS
BEGIN
  -- your logic
END give_dept_raise;
/`, `CREATE OR REPLACE PROCEDURE give_dept_raise (
  p_dept_id IN departments.dept_id%TYPE,
  p_pct     IN NUMBER
)
IS
BEGIN
  UPDATE employees
  SET    salary = salary * (1 + p_pct / 100)
  WHERE  dept_id = p_dept_id;

  DBMS_OUTPUT.PUT_LINE(
    SQL%ROWCOUNT || ' employee(s) in dept ' || p_dept_id ||
    ' received a ' || p_pct || '% raise.'
  );
  COMMIT;
EXCEPTION
  WHEN OTHERS THEN
    ROLLBACK;
    RAISE;
END give_dept_raise;
/`)
  ]
};

// ─── TOPIC 8: oracle-packages ────────────────────────────────────────────────
const TOPIC_ORACLE_PACKAGES = {
  id: "oracle-packages",
  title: "Packages & Triggers",
  courseId: "oracle",
  section: "core",
  prev: "oracle-cursors",
  next: "oracle-advanced",
  introduction: `Oracle Packages group related procedures, functions, variables, types, and cursors into a single named unit — the standard way to organise large PL/SQL codebases. Packages have a public specification (interface) and a private body (implementation), enabling encapsulation and information hiding. Triggers are special PL/SQL blocks that automatically fire in response to DML events (INSERT, UPDATE, DELETE), implementing business rules, auditing, and constraint enforcement at the database level.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Packages as Toolboxes, Triggers as Motion Sensors",
    body: `A package is like a professional toolbox — the lid (specification) lists what tools (public procedures/functions) are available, while the inside organisation (body) is up to the toolmaker. You use the tools without knowing how they are internally arranged. A trigger is like a motion-sensor light — you do not call it directly. It fires automatically the moment someone enters the room (inserts/updates/deletes a row). A BEFORE trigger is the light turning on as you walk in; an AFTER trigger is the log note written after you leave. INSTEAD OF triggers on views are like a receptionist who intercepts your request and handles it differently.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "CREATE PACKAGE (Specification)",
      explanation: `The package specification is the public interface — it declares what is visible to callers:\n- Public procedures (signature only)\n- Public functions (signature + RETURN type)\n- Public variables, constants, types, and exceptions\n\nThe spec is the contract; the body provides the implementation. Package-level variables persist for the life of a session.`,
      code: `CREATE OR REPLACE PACKAGE emp_pkg AS

  c_min_salary CONSTANT NUMBER := 20000;

  TYPE emp_salary_rec IS RECORD (
    emp_id    employees.emp_id%TYPE,
    full_name VARCHAR2(101),
    salary    employees.salary%TYPE
  );

  PROCEDURE raise_salary   (p_emp_id IN NUMBER, p_pct IN NUMBER);
  PROCEDURE transfer_emp   (p_emp_id IN NUMBER, p_new_dept IN NUMBER);

  FUNCTION  get_annual_sal (p_emp_id IN NUMBER) RETURN NUMBER;
  FUNCTION  dept_headcount (p_dept_id IN NUMBER) RETURN NUMBER;

END emp_pkg;
/`
    },
    {
      step: 2,
      title: "CREATE PACKAGE BODY (Implementation)",
      explanation: `The package body provides implementations for everything declared in the spec, plus can contain private subprograms invisible to callers.\n\nThe body can also have an initialization section (BEGIN ... END at the bottom) that runs once the first time the package is invoked in a session — useful for loading configuration data.`,
      code: `CREATE OR REPLACE PACKAGE BODY emp_pkg AS

  -- Private helper (not in spec)
  FUNCTION format_name (p_first IN VARCHAR2, p_last IN VARCHAR2)
    RETURN VARCHAR2 IS
  BEGIN
    RETURN INITCAP(p_first) || ' ' || INITCAP(p_last);
  END format_name;

  PROCEDURE raise_salary (p_emp_id IN NUMBER, p_pct IN NUMBER) IS
    v_sal employees.salary%TYPE;
  BEGIN
    SELECT salary INTO v_sal FROM employees WHERE emp_id = p_emp_id;
    IF v_sal * (1 + p_pct/100) < c_min_salary THEN
      RAISE_APPLICATION_ERROR(-20020, 'Raise falls below minimum salary');
    END IF;
    UPDATE employees SET salary = salary * (1 + p_pct/100)
    WHERE  emp_id = p_emp_id;
    COMMIT;
  END raise_salary;

  PROCEDURE transfer_emp (p_emp_id IN NUMBER, p_new_dept IN NUMBER) IS
  BEGIN
    UPDATE employees SET dept_id = p_new_dept WHERE emp_id = p_emp_id;
    COMMIT;
  END transfer_emp;

  FUNCTION get_annual_sal (p_emp_id IN NUMBER) RETURN NUMBER IS
    v_sal NUMBER;
  BEGIN
    SELECT salary * 12 INTO v_sal FROM employees WHERE emp_id = p_emp_id;
    RETURN v_sal;
  EXCEPTION
    WHEN NO_DATA_FOUND THEN RETURN NULL;
  END get_annual_sal;

  FUNCTION dept_headcount (p_dept_id IN NUMBER) RETURN NUMBER IS
    v_count NUMBER;
  BEGIN
    SELECT COUNT(*) INTO v_count FROM employees WHERE dept_id = p_dept_id;
    RETURN v_count;
  END dept_headcount;

BEGIN
  -- Initialization section
  NULL;  -- runs once on first package access per session
END emp_pkg;
/

-- Calling package subprograms
BEGIN
  emp_pkg.raise_salary(1001, 10);
  DBMS_OUTPUT.PUT_LINE('Headcount: ' || emp_pkg.dept_headcount(20));
  DBMS_OUTPUT.PUT_LINE('Annual: '    || emp_pkg.get_annual_sal(1001));
END;
/`
    },
    {
      step: 3,
      title: "BEFORE and AFTER Triggers with :NEW and :OLD",
      explanation: `Triggers automatically fire on DML events.\n\nSyntax: CREATE OR REPLACE TRIGGER name BEFORE|AFTER INSERT|UPDATE|DELETE ON table FOR EACH ROW BEGIN ... END;\n\n- **BEFORE trigger:** Fires before the DML — can modify :NEW values.\n- **AFTER trigger:** Fires after the DML — good for auditing.\n- **:NEW** — new row values (INSERT and UPDATE).\n- **:OLD** — previous row values (UPDATE and DELETE).\n- **FOR EACH ROW:** Row-level trigger; omit for statement-level (fires once per DML).`,
      code: `-- BEFORE INSERT: auto-populate emp_id from sequence
CREATE OR REPLACE TRIGGER trg_emp_before_insert
BEFORE INSERT ON employees
FOR EACH ROW
BEGIN
  IF :NEW.emp_id IS NULL THEN
    SELECT emp_seq.NEXTVAL INTO :NEW.emp_id FROM dual;
  END IF;
  :NEW.hire_date := NVL(:NEW.hire_date, SYSDATE);
END;
/

-- AFTER UPDATE: audit salary changes
CREATE TABLE salary_audit (
  audit_id   NUMBER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  emp_id     NUMBER,
  old_salary NUMBER,
  new_salary NUMBER,
  changed_by VARCHAR2(50),
  changed_at DATE
);

CREATE OR REPLACE TRIGGER trg_salary_audit
AFTER UPDATE OF salary ON employees
FOR EACH ROW
WHEN (NEW.salary <> OLD.salary)
BEGIN
  INSERT INTO salary_audit (emp_id, old_salary, new_salary, changed_by, changed_at)
  VALUES (:OLD.emp_id, :OLD.salary, :NEW.salary, USER, SYSDATE);
END;
/

-- Disable / enable triggers
ALTER TRIGGER trg_salary_audit DISABLE;
ALTER TRIGGER trg_salary_audit ENABLE;
ALTER TABLE employees DISABLE ALL TRIGGERS;`
    },
    {
      step: 4,
      title: "INSTEAD OF Triggers on Views",
      explanation: `Regular views are often not directly updatable when they involve JOINs, aggregates, or DISTINCT. INSTEAD OF triggers intercept DML on a view and replace the operation with custom logic against the underlying base tables.\n\nThis allows applications to INSERT/UPDATE/DELETE on a complex view as if it were a simple table.`,
      code: `CREATE OR REPLACE VIEW emp_dept_view AS
  SELECT e.emp_id, e.first_name, e.last_name,
         e.salary, d.dept_name, d.dept_id
  FROM   employees   e
  JOIN   departments d ON e.dept_id = d.dept_id;

CREATE OR REPLACE TRIGGER trg_emp_dept_view_insert
INSTEAD OF INSERT ON emp_dept_view
FOR EACH ROW
DECLARE
  v_dept_id departments.dept_id%TYPE;
BEGIN
  BEGIN
    SELECT dept_id INTO v_dept_id
    FROM   departments WHERE dept_name = :NEW.dept_name;
  EXCEPTION
    WHEN NO_DATA_FOUND THEN
      INSERT INTO departments (dept_id, dept_name)
      VALUES (dept_seq.NEXTVAL, :NEW.dept_name)
      RETURNING dept_id INTO v_dept_id;
  END;

  INSERT INTO employees (emp_id, first_name, last_name, salary, dept_id)
  VALUES (emp_seq.NEXTVAL, :NEW.first_name, :NEW.last_name,
          :NEW.salary, v_dept_id);
END;
/

-- Now INSERT on the view works transparently
INSERT INTO emp_dept_view (first_name, last_name, salary, dept_name)
VALUES ('Mark', 'Taylor', 72000, 'Engineering');
COMMIT;`
    }
  ],
  keyTakeaways: [
    "Packages separate interface (specification) from implementation (body) — the spec is the public contract; the body can contain private helpers.",
    "Package-level variables retain their values for the duration of a session; the initialization section runs once on first access.",
    "BEFORE triggers can modify :NEW values before they are written; AFTER triggers are best for auditing after the DML completes.",
    ":NEW holds incoming values for INSERT/UPDATE; :OLD holds previous values for UPDATE/DELETE.",
    "INSTEAD OF triggers enable DML on complex non-updatable views by routing operations to the appropriate base tables."
  ],
  practiceQuestions: [
    mcq("oracle-packages-1", "Where are private procedures (not callable by external code) declared in an Oracle package?", ["In the package specification only","In both spec and body","In the package body only","In a separate private package"], 2, "Private procedures are declared and implemented only in the package BODY. Anything in the specification is public."),
    mcq("oracle-packages-2", "Which pseudorecord contains the values BEFORE a DELETE operation fires in a row-level trigger?", [":NEW",":OLD",":DELETED",":BEFORE"], 1, ":OLD contains the row values as they existed before the DML. For DELETE, :OLD has all the column values of the row being deleted. :NEW is not populated for DELETE."),
    coding("oracle-packages-3", "Create a BEFORE INSERT trigger on EMPLOYEES that sets hire_date to SYSDATE if null, and raises an error if salary is less than 15000.", `CREATE OR REPLACE TRIGGER trg_emp_validate
BEFORE INSERT ON employees
FOR EACH ROW
BEGIN
  -- your logic
END;
/`, `CREATE OR REPLACE TRIGGER trg_emp_validate
BEFORE INSERT ON employees
FOR EACH ROW
BEGIN
  IF :NEW.hire_date IS NULL THEN
    :NEW.hire_date := SYSDATE;
  END IF;

  IF :NEW.salary < 15000 THEN
    RAISE_APPLICATION_ERROR(-20030,
      'Salary ' || :NEW.salary || ' is below the minimum of 15000.');
  END IF;
END;
/`)
  ]
};

// ─── TOPIC 9: oracle-advanced ────────────────────────────────────────────────
const TOPIC_ORACLE_ADVANCED = {
  id: "oracle-advanced",
  title: "Advanced Oracle Features",
  courseId: "oracle",
  section: "advanced",
  prev: "oracle-packages",
  next: "oracle-partitioning",
  introduction: `Oracle Enterprise features separate it from other databases: Materialized Views with on-commit refresh for near-real-time aggregates, the Optimizer with EXPLAIN PLAN and hints for query tuning, Flashback Technology for querying historical data without restoring backups, and Analytic (Window) Functions for sophisticated reporting calculations. Mastering these features enables you to build high-performance, resilient Oracle applications and troubleshoot performance issues systematically.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Advanced Features as Power Tools",
    body: `If basic SQL is a hand saw, advanced Oracle features are power tools. Materialized Views are a photocopier that stores pre-made copies of reports — you hand out copies instead of reprinting each time. EXPLAIN PLAN is like a GPS route preview — it shows exactly which roads (indexes, full scans) the query will travel before you drive. Optimizer Hints are like telling the GPS "avoid highways" — you override the automatic route with your own knowledge. Flashback is a time machine — you can view your database as it looked at any past timestamp without a restore. Analytic Functions are spreadsheet pivot formulas that compute running totals, ranks, and comparisons across groups directly in SQL.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Materialized Views: REFRESH FAST/COMPLETE/ON COMMIT",
      explanation: `Materialized Views (MVs) physically store query results. Refresh strategies:\n\n- **REFRESH COMPLETE:** Truncates and re-executes the full query — always accurate but slow for large data.\n- **REFRESH FAST:** Applies only changes via a Materialized View Log (mlog$) on the base table — fast but requires the log and certain query restrictions.\n- **REFRESH ON COMMIT:** Automatically refreshes after each COMMIT on base tables — real-time but adds overhead.\n- **REFRESH ON DEMAND:** Manual refresh via DBMS_MVIEW.REFRESH.`,
      code: `-- Materialized View Log (required for FAST refresh)
CREATE MATERIALIZED VIEW LOG ON employees
WITH ROWID, PRIMARY KEY (salary, dept_id)
INCLUDING NEW VALUES;

-- Fast-refresh MV
CREATE MATERIALIZED VIEW mv_dept_salary
  BUILD IMMEDIATE
  REFRESH FAST ON COMMIT
AS
  SELECT dept_id,
         COUNT(*)       AS headcount,
         SUM(salary)    AS total_salary,
         AVG(salary)    AS avg_salary
  FROM   employees
  GROUP BY dept_id;

-- On-demand complete refresh MV
CREATE MATERIALIZED VIEW mv_annual_report
  BUILD DEFERRED
  REFRESH COMPLETE ON DEMAND
AS
  SELECT d.dept_name,
         COUNT(e.emp_id)  AS headcount,
         SUM(e.salary)    AS payroll
  FROM   departments d
  LEFT JOIN employees e ON d.dept_id = e.dept_id
  GROUP BY d.dept_name;

-- Manually refresh
EXEC DBMS_MVIEW.REFRESH('MV_ANNUAL_REPORT', 'C');  -- C = Complete

-- Query the MV
SELECT * FROM mv_dept_salary ORDER BY total_salary DESC;`
    },
    {
      step: 2,
      title: "Query Optimization: EXPLAIN PLAN and DBMS_XPLAN",
      explanation: `EXPLAIN PLAN shows how Oracle's Cost-Based Optimizer (CBO) plans to execute a query — without actually running it. This reveals full table scans, index usage, join methods, and estimated costs.\n\nKey operations to look for:\n- **TABLE ACCESS FULL:** Full table scan — expensive on large tables.\n- **INDEX RANGE SCAN / INDEX UNIQUE SCAN:** Good — using an index.\n- **HASH JOIN / NESTED LOOPS / MERGE JOIN:** Different join methods with different cost profiles.\n\nDBMS_XPLAN.DISPLAY formats the plan into a readable tree.`,
      code: `-- Generate execution plan
EXPLAIN PLAN FOR
  SELECT e.first_name, e.last_name, d.dept_name
  FROM   employees e
  JOIN   departments d ON e.dept_id = d.dept_id
  WHERE  e.salary > 70000
  ORDER BY e.salary DESC;

-- Display the plan
SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);

-- Display with statistics (after running the query with /*+ gather_plan_statistics */)
SELECT /*+ gather_plan_statistics */
       e.first_name, e.salary
FROM   employees e
WHERE  e.dept_id = 20;

SELECT * FROM TABLE(
  DBMS_XPLAN.DISPLAY_CURSOR(FORMAT => 'ALLSTATS LAST')
);

-- V$SQL and V$SQL_PLAN for historical plans
SELECT sql_text, elapsed_time, buffer_gets
FROM   v$sql
WHERE  sql_text LIKE '%employees%'
ORDER BY elapsed_time DESC
FETCH FIRST 10 ROWS ONLY;`
    },
    {
      step: 3,
      title: "Optimizer Hints",
      explanation: `Hints are directives embedded in SQL comments that override the optimizer's automatic choices. They are a last resort when the optimizer makes a poor decision — first try gathering fresh statistics with DBMS_STATS.\n\nCommon hints:\n- **/*+ FULL(table) */**: Force a full table scan.\n- **/*+ INDEX(table index_name) */**: Force use of a specific index.\n- **/*+ USE_NL(table) */**: Force nested-loops join.\n- **/*+ USE_HASH(table) */**: Force hash join.\n- **/*+ PARALLEL(table, degree) */**: Enable parallel query.\n- **/*+ NO_MERGE */**: Prevent view merging.`,
      code: `-- Force index usage
SELECT /*+ INDEX(e idx_emp_lastname) */
       e.emp_id, e.first_name, e.salary
FROM   employees e
WHERE  e.last_name = 'Smith';

-- Force full scan (sometimes faster for large percentage of rows)
SELECT /*+ FULL(e) */
       emp_id, first_name, salary
FROM   employees e
WHERE  salary > 20000;

-- Force nested loops join
SELECT /*+ USE_NL(e d) */
       e.first_name, d.dept_name
FROM   employees e, departments d
WHERE  e.dept_id = d.dept_id;

-- Parallel query
SELECT /*+ PARALLEL(e, 4) */
       dept_id, SUM(salary)
FROM   employees e
GROUP BY dept_id;

-- Gather fresh optimizer statistics
EXEC DBMS_STATS.GATHER_TABLE_STATS('HR', 'EMPLOYEES', cascade => TRUE);`
    },
    {
      step: 4,
      title: "Flashback Technology",
      explanation: `Oracle Flashback lets you query or recover data from the past without a full database restore, using the Undo tablespace (for short durations, seconds to hours) or Flashback Data Archive (for long-term retention).\n\n- **Flashback Query (AS OF TIMESTAMP / AS OF SCN):** SELECT historical data.\n- **FLASHBACK TABLE:** Restore a table to a past state (requires ENABLE ROW MOVEMENT).\n- **Flashback Drop:** Recover a dropped table from the Recycle Bin (FLASHBACK TABLE ... TO BEFORE DROP).`,
      code: `-- Flashback Query: see data as it was 30 minutes ago
SELECT * FROM employees
AS OF TIMESTAMP (SYSTIMESTAMP - INTERVAL '30' MINUTE)
WHERE  dept_id = 20;

-- Flashback Query using SCN (System Change Number)
SELECT current_scn FROM v$database;  -- get current SCN

SELECT * FROM employees
AS OF SCN 5678901
WHERE emp_id = 1001;

-- Enable row movement (required for FLASHBACK TABLE)
ALTER TABLE employees ENABLE ROW MOVEMENT;

-- Restore table to 1 hour ago
FLASHBACK TABLE employees
TO TIMESTAMP (SYSTIMESTAMP - INTERVAL '1' HOUR);

-- Flashback Drop: recover from recycle bin
DROP TABLE temp_data;

SELECT object_name, original_name FROM recyclebin;

FLASHBACK TABLE temp_data TO BEFORE DROP;

-- Purge recycle bin
PURGE RECYCLEBIN;`
    },
    {
      step: 5,
      title: "Analytic (Window) Functions",
      explanation: `Analytic functions compute values across a set of rows related to the current row (a "window"), without collapsing them into groups like aggregate functions do.\n\nSyntax: function() OVER ([PARTITION BY cols] [ORDER BY cols] [ROWS/RANGE ...])\n\nKey functions:\n- **ROW_NUMBER():** Unique sequential number per partition.\n- **RANK() / DENSE_RANK():** Rank with / without gaps for ties.\n- **LEAD(col, n) / LAG(col, n):** Access n rows ahead/behind.\n- **SUM/AVG/COUNT OVER:** Running totals and moving averages.`,
      code: `-- ROW_NUMBER, RANK, DENSE_RANK
SELECT emp_id, first_name, dept_id, salary,
       ROW_NUMBER()  OVER (PARTITION BY dept_id ORDER BY salary DESC) AS row_num,
       RANK()        OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rank,
       DENSE_RANK()  OVER (PARTITION BY dept_id ORDER BY salary DESC) AS dense_rank
FROM   employees;

-- LEAD and LAG: compare to previous/next row
SELECT emp_id, first_name, salary,
       LAG(salary,  1, 0) OVER (ORDER BY hire_date) AS prev_hire_salary,
       LEAD(salary, 1, 0) OVER (ORDER BY hire_date) AS next_hire_salary,
       salary - LAG(salary, 1, salary) OVER (ORDER BY hire_date) AS salary_diff
FROM   employees;

-- Running total and moving average
SELECT emp_id, hire_date, salary,
       SUM(salary) OVER (ORDER BY hire_date
                         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total,
       AVG(salary) OVER (ORDER BY hire_date
                         ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS moving_avg_3
FROM   employees
ORDER BY hire_date;

-- Percent of partition total
SELECT emp_id, dept_id, salary,
       ROUND(salary / SUM(salary) OVER (PARTITION BY dept_id) * 100, 2)
         AS pct_of_dept
FROM   employees;`
    }
  ],
  keyTakeaways: [
    "Materialized Views store query results physically; use FAST refresh with MV logs for near-real-time updates, COMPLETE for simplicity.",
    "EXPLAIN PLAN + DBMS_XPLAN.DISPLAY reveals the optimizer's execution plan — look for TABLE ACCESS FULL on large tables as a tuning signal.",
    "Optimizer hints override the CBO; gather fresh statistics with DBMS_STATS first before resorting to hints.",
    "Flashback Query (AS OF TIMESTAMP) lets you view historical data from Undo without any backup restore — invaluable for accidental deletes.",
    "Analytic functions (OVER PARTITION BY) compute rankings, running totals, and lead/lag comparisons without collapsing rows like GROUP BY does."
  ],
  practiceQuestions: [
    mcq("oracle-advanced-1", "Which Materialized View refresh type applies only incremental changes using a MV log?", ["COMPLETE","ON DEMAND","FAST","FORCE"], 2, "REFRESH FAST applies only the changes recorded in the Materialized View Log since the last refresh, making it much faster than COMPLETE for large tables."),
    mcq("oracle-advanced-2", "Which analytic function assigns unique sequential numbers within each partition ordered by a column, with no gaps or ties?", ["RANK()","DENSE_RANK()","ROW_NUMBER()","NTILE()"], 2, "ROW_NUMBER() always assigns a unique sequential integer (no ties, no gaps) within each partition. RANK() leaves gaps for ties; DENSE_RANK() does not leave gaps but allows the same rank for ties."),
    coding("oracle-advanced-3", "Write a query using analytic functions to show each employee's name, salary, their rank within their department by salary (highest first), and the department's total salary.", `-- Analytic function query
SELECT ...
FROM   employees;`, `SELECT first_name || ' ' || last_name AS full_name,
       dept_id,
       salary,
       RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS dept_rank,
       SUM(salary) OVER (PARTITION BY dept_id)                 AS dept_total
FROM   employees
ORDER BY dept_id, dept_rank;`)
  ]
};

// ─── TOPIC 10: oracle-partitioning ───────────────────────────────────────────
const TOPIC_ORACLE_PARTITIONING = {
  id: "oracle-partitioning",
  title: "Partitioning & Optimization",
  courseId: "oracle",
  section: "advanced",
  prev: "oracle-advanced",
  next: "oracle-dba",
  introduction: `Table partitioning is one of Oracle's most powerful Enterprise Edition features for managing and querying very large tables (VLTs). Partitioning divides a table's data into smaller, manageable physical pieces (partitions) while presenting a single logical table to applications. The Oracle optimizer can skip irrelevant partitions entirely (partition pruning), dramatically reducing I/O. Oracle supports Range, List, Hash, and Composite partitioning strategies, each suited to different data distribution patterns.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Partitioning as Organised Filing Drawers",
    body: `Imagine a massive filing cabinet storing ten years of invoices. Without partitioning, every search scans all ten years of folders. With RANGE partitioning (by year), each drawer holds one year — searching for 2024 invoices opens only the 2024 drawer. LIST partitioning is like having separate drawers per region (NORTH, SOUTH, EAST, WEST). HASH partitioning is like distributing files evenly across drawers by hashing the invoice number — ensuring no drawer gets overloaded. Partition pruning is the clerk knowing exactly which drawer to open based on your search criteria, ignoring all others. Partition exchange is like swapping an entire drawer's contents with a pre-loaded staging drawer in seconds.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "RANGE and LIST Partitioning",
      explanation: `**RANGE partitioning** divides rows based on a column's value range — ideal for dates, numbers, or any monotonically growing key. Each PARTITION has a LESS THAN boundary.\n\n**LIST partitioning** assigns rows to partitions based on explicit discrete values — ideal for region codes, status flags, or category codes.\n\nBoth support a DEFAULT / MAXVALUE partition to catch values not matching any explicit partition.`,
      code: `-- RANGE partitioning by year (sales data)
CREATE TABLE sales (
  sale_id     NUMBER(10)    PRIMARY KEY,
  sale_date   DATE          NOT NULL,
  amount      NUMBER(12,2),
  region      VARCHAR2(20)
)
PARTITION BY RANGE (sale_date) (
  PARTITION p_2022 VALUES LESS THAN (TO_DATE('2023-01-01','YYYY-MM-DD')),
  PARTITION p_2023 VALUES LESS THAN (TO_DATE('2024-01-01','YYYY-MM-DD')),
  PARTITION p_2024 VALUES LESS THAN (TO_DATE('2025-01-01','YYYY-MM-DD')),
  PARTITION p_future VALUES LESS THAN (MAXVALUE)
);

-- LIST partitioning by region
CREATE TABLE orders (
  order_id  NUMBER(10) PRIMARY KEY,
  region    VARCHAR2(20) NOT NULL,
  amount    NUMBER(12,2),
  order_dt  DATE
)
PARTITION BY LIST (region) (
  PARTITION p_north  VALUES ('NORTH', 'NORTHEAST'),
  PARTITION p_south  VALUES ('SOUTH', 'SOUTHEAST'),
  PARTITION p_west   VALUES ('WEST',  'NORTHWEST'),
  PARTITION p_other  VALUES (DEFAULT)
);

-- Query with automatic partition pruning
SELECT SUM(amount) FROM sales
WHERE sale_date BETWEEN TO_DATE('2024-01-01','YYYY-MM-DD')
                    AND TO_DATE('2024-12-31','YYYY-MM-DD');
-- Oracle accesses ONLY p_2024 partition!`
    },
    {
      step: 2,
      title: "HASH Partitioning and Composite Partitioning",
      explanation: `**HASH partitioning** distributes rows evenly across a specified number of partitions using Oracle's internal hash function on a key column. Ideal when data has no natural range/list distribution and you want even I/O distribution.\n\n**Composite partitioning** combines two strategies:\n- **RANGE-HASH:** Range at the top level, hash sub-partitions for even distribution within each range.\n- **RANGE-LIST:** Range at the top level, list sub-partitions for discrete value categorisation.\n- **RANGE-RANGE:** Two levels of range (e.g., year then month).`,
      code: `-- HASH partitioning (evenly distributed by customer_id)
CREATE TABLE customers (
  customer_id  NUMBER(10) PRIMARY KEY,
  name         VARCHAR2(100),
  email        VARCHAR2(200),
  signup_date  DATE
)
PARTITION BY HASH (customer_id)
PARTITIONS 8;   -- 8 equal partitions; use powers of 2

-- Composite RANGE-HASH partitioning
CREATE TABLE transactions (
  txn_id    NUMBER(12) PRIMARY KEY,
  txn_date  DATE        NOT NULL,
  acct_id   NUMBER(10),
  amount    NUMBER(15,2)
)
PARTITION BY RANGE (txn_date)
SUBPARTITION BY HASH (acct_id) SUBPARTITIONS 4
(
  PARTITION p_q1_2024 VALUES LESS THAN (TO_DATE('2024-04-01','YYYY-MM-DD')),
  PARTITION p_q2_2024 VALUES LESS THAN (TO_DATE('2024-07-01','YYYY-MM-DD')),
  PARTITION p_q3_2024 VALUES LESS THAN (TO_DATE('2024-10-01','YYYY-MM-DD')),
  PARTITION p_q4_2024 VALUES LESS THAN (TO_DATE('2025-01-01','YYYY-MM-DD'))
);

-- Add a new partition (range)
ALTER TABLE sales ADD PARTITION p_2025
  VALUES LESS THAN (TO_DATE('2026-01-01','YYYY-MM-DD'));`
    },
    {
      step: 3,
      title: "Partition Pruning, Exchange, and Index Partitioning",
      explanation: `**Partition pruning** is the optimizer skipping partitions irrelevant to a query's WHERE clause — the primary performance benefit. Verify pruning with EXPLAIN PLAN.\n\n**Partition exchange** replaces a partition's data with a non-partitioned table in a single DDL operation (metadata change only) — extremely fast data loading for ETL/data warehouse.\n\n**Index partitioning:**\n- **LOCAL index:** Partitioned the same way as the table — each index partition covers one table partition. Best for partition-wise operations.\n- **GLOBAL index:** Spans all partitions — better for unique constraints and non-partition-key range queries.`,
      code: `-- Verify partition pruning with EXPLAIN PLAN
EXPLAIN PLAN FOR
  SELECT * FROM sales
  WHERE sale_date >= TO_DATE('2024-01-01','YYYY-MM-DD');

SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);
-- Look for: Pstart=3, Pstop=4 (only 2024 and future partitions accessed)

-- LOCAL partitioned index
CREATE INDEX idx_sales_region
ON sales (region)
LOCAL;   -- one index segment per partition

-- GLOBAL partitioned index on a different key
CREATE INDEX idx_sales_amount
ON sales (amount)
GLOBAL PARTITION BY RANGE (amount) (
  PARTITION p_small  VALUES LESS THAN (1000),
  PARTITION p_medium VALUES LESS THAN (10000),
  PARTITION p_large  VALUES LESS THAN (MAXVALUE)
);

-- Partition Exchange (fast ETL load)
CREATE TABLE sales_2025_staging AS SELECT * FROM sales WHERE 1=0;
-- ... load staging table with bulk insert ...
ALTER TABLE sales
  EXCHANGE PARTITION p_2025 WITH TABLE sales_2025_staging;

-- View partition information
SELECT partition_name, num_rows, blocks, last_analyzed
FROM   user_tab_partitions
WHERE  table_name = 'SALES'
ORDER BY partition_position;`
    }
  ],
  keyTakeaways: [
    "RANGE partitioning is ideal for time-series data; LIST for discrete categorical columns; HASH for even distribution with no natural key.",
    "Composite partitioning (RANGE-HASH, RANGE-LIST) provides two-level data organisation combining the benefits of both strategies.",
    "Partition pruning is the key performance benefit — the optimizer skips irrelevant partitions entirely, reducing I/O dramatically.",
    "Partition exchange swaps a table's data into a partition as a fast metadata-only DDL operation, enabling near-zero-downtime data loading.",
    "LOCAL indexes are co-partitioned with the table for partition-wise queries; GLOBAL indexes span all partitions for non-partition-key access."
  ],
  practiceQuestions: [
    mcq("oracle-partitioning-1", "Which partitioning strategy distributes rows evenly across partitions using an internal hash function?", ["RANGE","LIST","HASH","COMPOSITE"], 2, "HASH partitioning uses Oracle's internal hash function on the partition key to distribute rows evenly across a specified number of partitions, preventing hot spots when data has no natural range or list distribution."),
    mcq("oracle-partitioning-2", "What is the primary performance benefit of table partitioning in Oracle?", ["Compression of data blocks","Partition pruning — the optimizer skips irrelevant partitions","Automatic index creation on partition keys","Faster INSERT operations"], 1, "Partition pruning is the main benefit: the Oracle optimizer determines which partitions contain relevant data and accesses only those, dramatically reducing I/O for queries with WHERE clauses on the partition key."),
    coding("oracle-partitioning-3", "Create a RANGE-partitioned table EMPLOYEE_HISTORY partitioned by year (hire_date), with partitions for 2020, 2021, 2022, 2023, and a catch-all future partition.", `-- Create range-partitioned table
CREATE TABLE employee_history (
  hist_id    NUMBER PRIMARY KEY,
  emp_id     NUMBER,
  hire_date  DATE,
  salary     NUMBER(10,2)
)
PARTITION BY RANGE (...) ( ... );`, `CREATE TABLE employee_history (
  hist_id    NUMBER(10)   PRIMARY KEY,
  emp_id     NUMBER(6),
  hire_date  DATE         NOT NULL,
  salary     NUMBER(10,2)
)
PARTITION BY RANGE (hire_date) (
  PARTITION p_2020 VALUES LESS THAN (TO_DATE('2021-01-01','YYYY-MM-DD')),
  PARTITION p_2021 VALUES LESS THAN (TO_DATE('2022-01-01','YYYY-MM-DD')),
  PARTITION p_2022 VALUES LESS THAN (TO_DATE('2023-01-01','YYYY-MM-DD')),
  PARTITION p_2023 VALUES LESS THAN (TO_DATE('2024-01-01','YYYY-MM-DD')),
  PARTITION p_future VALUES LESS THAN (MAXVALUE)
);`)
  ]
};

// ─── TOPIC 11: oracle-dba ────────────────────────────────────────────────────
const TOPIC_ORACLE_DBA = {
  id: "oracle-dba",
  title: "Oracle DBA Basics",
  courseId: "oracle",
  section: "advanced",
  prev: "oracle-partitioning",
  next: "oracle-security",
  introduction: `Oracle Database Administration (DBA) covers the operational tasks that keep a database running reliably: creating and managing users and schemas, managing tablespaces and datafiles, controlling the database lifecycle (startup/shutdown), querying the Data Dictionary for metadata, and using Oracle's Data Pump utility for export and import. Developers benefit from understanding DBA basics to troubleshoot issues, understand storage implications, and communicate effectively with DBAs.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: DBA as Building Manager",
    body: `Think of the Oracle DBA as the manager of a large office building. Creating users is like issuing access cards with defined floor privileges. Tablespaces are the floors of the building — each floor (tablespace) has offices (segments) storing documents (rows). Datafiles are the physical file cabinets on each floor. STARTUP/SHUTDOWN are opening and closing the building for the day. The Data Dictionary (DBA_*/ALL_*/USER_* views) is the building's master directory — a map of every room, occupant, and key. Data Pump (expdp/impdp) is like a professional moving company that can pack up entire floors (schemas) into boxes (dump files) and unpack them elsewhere.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Users and Schemas",
      explanation: `In Oracle, every user has an associated schema with the same name. The schema contains all objects owned by that user.\n\n- **CREATE USER:** Creates a user with a password and optionally default/temporary tablespace assignments.\n- **ALTER USER:** Modifies password, account status, tablespace quotas.\n- **DROP USER CASCADE:** Drops the user and all their owned objects.\n- **QUOTA:** Limits how much space a user's objects can consume in a tablespace. UNLIMITED TABLESPACE privilege removes all quotas.`,
      code: `-- Create a new user/schema
CREATE USER app_user
  IDENTIFIED BY "SecurePass123#"
  DEFAULT TABLESPACE users
  TEMPORARY TABLESPACE temp
  QUOTA 500M ON users
  QUOTA UNLIMITED ON data_ts;

-- Grant connect privilege so user can log in
GRANT CREATE SESSION TO app_user;

-- Modify user password and unlock account
ALTER USER app_user IDENTIFIED BY "NewPass456#" ACCOUNT UNLOCK;

-- Set quota
ALTER USER app_user QUOTA 1G ON users;

-- Drop user and all their objects
DROP USER app_user CASCADE;

-- View all database users
SELECT username, account_status, default_tablespace,
       created, expiry_date
FROM   dba_users
ORDER BY created DESC;`
    },
    {
      step: 2,
      title: "Tablespaces and Datafiles",
      explanation: `A **tablespace** is a logical storage container; one or more **datafiles** are the physical OS files that actually store the data.\n\nCommon tablespaces in a fresh Oracle install:\n- **SYSTEM:** Core data dictionary tables.\n- **SYSAUX:** Auxiliary dictionary components (AWR, etc.).\n- **USERS:** Default user data.\n- **TEMP:** Temporary space for sorts and joins.\n- **UNDO:** Undo segments for transaction rollback.\n\nOracle 12c+ supports **Autoextend** (AUTOEXTEND ON NEXT 50M MAXSIZE 2G) so datafiles grow automatically.`,
      code: `-- Create a tablespace with autoextend
CREATE TABLESPACE app_data
  DATAFILE '/u01/app/oracle/oradata/ORCL/app_data01.dbf'
    SIZE 100M AUTOEXTEND ON NEXT 50M MAXSIZE 2G
  EXTENT MANAGEMENT LOCAL
  SEGMENT SPACE MANAGEMENT AUTO;

-- Add a second datafile to an existing tablespace
ALTER TABLESPACE app_data
  ADD DATAFILE '/u01/app/oracle/oradata/ORCL/app_data02.dbf'
    SIZE 200M AUTOEXTEND ON NEXT 100M MAXSIZE 4G;

-- Resize a datafile
ALTER DATABASE DATAFILE '/u01/app/oracle/oradata/ORCL/app_data01.dbf'
  RESIZE 500M;

-- View tablespace usage
SELECT t.tablespace_name,
       ROUND(t.bytes/1024/1024, 1)      AS total_mb,
       ROUND(f.free_bytes/1024/1024, 1) AS free_mb,
       ROUND((1 - f.free_bytes/t.bytes)*100, 1) AS pct_used
FROM (SELECT tablespace_name, SUM(bytes) bytes FROM dba_data_files GROUP BY tablespace_name) t
JOIN (SELECT tablespace_name, SUM(bytes) free_bytes FROM dba_free_space GROUP BY tablespace_name) f
  ON t.tablespace_name = f.tablespace_name
ORDER BY pct_used DESC;`
    },
    {
      step: 3,
      title: "STARTUP/SHUTDOWN Modes and Database Lifecycle",
      explanation: `Oracle has multiple startup and shutdown modes for different scenarios:\n\n**STARTUP modes:**\n- **NOMOUNT:** Reads init parameter file, starts background processes, allocates SGA — no control file or datafiles opened. Used for control file recreation.\n- **MOUNT:** Opens control file — used for recovery, rename datafiles.\n- **OPEN (default):** Fully open and accessible.\n- **RESTRICT:** Open but only users with RESTRICTED SESSION privilege can connect.\n\n**SHUTDOWN modes:**\n- **NORMAL:** Waits for all users to disconnect.\n- **IMMEDIATE:** Rolls back active transactions, disconnects users, performs clean shutdown.\n- **ABORT:** Immediate halt — requires instance recovery on next startup (like pulling the power).`,
      code: `-- Startup commands (run in SQL*Plus as SYSDBA)
-- sqlplus / as sysdba

STARTUP;                -- normal full open
STARTUP MOUNT;          -- mount only
STARTUP NOMOUNT;        -- no mount (for restore scenarios)
STARTUP RESTRICT;       -- open but restricted access

-- Transition states
ALTER DATABASE MOUNT;           -- NOMOUNT -> MOUNT
ALTER DATABASE OPEN;            -- MOUNT -> OPEN
ALTER DATABASE OPEN READ ONLY;  -- for standby/reporting

-- Shutdown commands
SHUTDOWN NORMAL;     -- wait for users to disconnect
SHUTDOWN IMMEDIATE;  -- rollback active txns, clean close
SHUTDOWN ABORT;      -- immediate stop (emergency)

-- View current status
SELECT status, database_status FROM v$instance;
SELECT open_mode FROM v$database;

-- Force a log switch (useful for recovery testing)
ALTER SYSTEM SWITCH LOGFILE;`
    },
    {
      step: 4,
      title: "Data Dictionary Views and V$ Views",
      explanation: `Oracle's Data Dictionary is a set of read-only views providing metadata about the database. They come in three prefixes:\n\n- **USER_***: Objects owned by the current user.\n- **ALL_***: Objects accessible to the current user (owned + granted).\n- **DBA_***: All objects in the database (requires DBA privilege).\n\n**V$ views** (dynamic performance views): real-time information about the running instance — sessions, SQL, memory, I/O. They are not persistent across restarts. Examples: V$SESSION, V$SQL, V$DATABASE, V$TABLESPACE.`,
      code: `-- Data dictionary queries
-- All tables accessible to current user
SELECT owner, table_name, num_rows, last_analyzed
FROM   all_tables
WHERE  owner = 'HR'
ORDER BY table_name;

-- All columns in a table
SELECT column_name, data_type, data_length, nullable
FROM   all_tab_columns
WHERE  owner = 'HR' AND table_name = 'EMPLOYEES'
ORDER BY column_id;

-- All indexes
SELECT index_name, table_name, uniqueness, status
FROM   user_indexes
ORDER BY table_name;

-- All constraints
SELECT constraint_name, constraint_type, table_name, status
FROM   user_constraints
WHERE  table_name = 'EMPLOYEES';

-- V$ views for performance
SELECT sid, serial#, username, status, event, seconds_in_wait
FROM   v$session
WHERE  username IS NOT NULL
ORDER BY seconds_in_wait DESC;

-- Top SQL by buffer gets
SELECT SUBSTR(sql_text, 1, 80) AS sql_text,
       buffer_gets, executions,
       ROUND(buffer_gets/NULLIF(executions,0)) AS gets_per_exec
FROM   v$sql
ORDER BY buffer_gets DESC
FETCH FIRST 10 ROWS ONLY;`
    },
    {
      step: 5,
      title: "Data Pump: expdp and impdp",
      explanation: `Oracle Data Pump (expdp/impdp) is the modern, high-performance utility for exporting and importing data, replacing the older exp/imp tools. It writes server-side dump files to Oracle Directory objects.\n\nKey features:\n- **Parallel processing** for large exports/imports.\n- **Fine-grained control:** full database, schema, table, or tablespace level.\n- **REMAP_SCHEMA / REMAP_TABLESPACE:** Redirect objects to a different schema or tablespace on import.\n- **INCLUDE/EXCLUDE filters:** Export only specific object types.\n- **NETWORK_LINK:** Import directly from a live database via DB link.`,
      code: `-- Step 1: Create an Oracle Directory object (DBA task)
CREATE OR REPLACE DIRECTORY dp_dir AS '/u01/app/oracle/exports';
GRANT READ, WRITE ON DIRECTORY dp_dir TO hr;

-- Export full schema (run from OS command line as oracle user)
-- expdp hr/hr@localhost:1521/XEPDB1 \
--   schemas=HR \
--   directory=DP_DIR \
--   dumpfile=hr_export_%U.dmp \
--   logfile=hr_export.log \
--   parallel=4

-- Export specific tables
-- expdp hr/hr@localhost:1521/XEPDB1 \
--   tables=HR.EMPLOYEES,HR.DEPARTMENTS \
--   directory=DP_DIR \
--   dumpfile=emp_dept.dmp

-- Import schema into a different schema
-- impdp system/password@localhost:1521/XEPDB1 \
--   schemas=HR \
--   remap_schema=HR:APP_USER \
--   remap_tablespace=USERS:APP_DATA \
--   directory=DP_DIR \
--   dumpfile=hr_export_01.dmp \
--   logfile=hr_import.log

-- Monitor Data Pump job in SQL
SELECT job_name, operation, state, percent_done
FROM   dba_datapump_jobs
WHERE  state = 'EXECUTING';`
    }
  ],
  keyTakeaways: [
    "Oracle users and schemas are synonymous — every user owns a schema; DROP USER CASCADE removes the user and all their objects.",
    "Tablespaces are logical containers; datafiles are the physical OS files — one tablespace can span multiple datafiles.",
    "SHUTDOWN IMMEDIATE is the preferred clean shutdown; STARTUP RESTRICT limits access to privileged users for maintenance.",
    "USER_/ALL_/DBA_ views provide object metadata; V$ dynamic performance views provide real-time instance statistics.",
    "Data Pump (expdp/impdp) is the modern export/import utility — use REMAP_SCHEMA and REMAP_TABLESPACE for cross-environment migrations."
  ],
  practiceQuestions: [
    mcq("oracle-dba-1", "Which Data Dictionary view prefix shows ALL objects in the database (requires DBA privilege)?", ["USER_","ALL_","DBA_","SYS_"], 2, "DBA_ views show all objects across all schemas in the database and require DBA privilege. USER_ shows only the current user's objects; ALL_ shows objects the current user can access (owned + granted)."),
    mcq("oracle-dba-2", "Which SHUTDOWN mode waits for all current users to disconnect before closing the database?", ["SHUTDOWN ABORT","SHUTDOWN IMMEDIATE","SHUTDOWN NORMAL","SHUTDOWN TRANSACTIONAL"], 2, "SHUTDOWN NORMAL waits for all connected users to disconnect before proceeding with the shutdown. IMMEDIATE rolls back active transactions and disconnects users immediately; ABORT is an emergency halt."),
    coding("oracle-dba-3", "Write SQL to: 1) create a user REPORT_USER with password 'Report123#', default tablespace USERS, and 200MB quota; 2) grant CREATE SESSION privilege.", `-- Create user and grant privileges
CREATE USER ...
GRANT ...`, `CREATE USER report_user
  IDENTIFIED BY "Report123#"
  DEFAULT TABLESPACE users
  TEMPORARY TABLESPACE temp
  QUOTA 200M ON users;

GRANT CREATE SESSION TO report_user;`)
  ]
};

// ─── TOPIC 12: oracle-security ───────────────────────────────────────────────
const TOPIC_ORACLE_SECURITY = {
  id: "oracle-security",
  title: "Security & User Management",
  courseId: "oracle",
  section: "advanced",
  prev: "oracle-dba",
  next: "oracle-projects",
  introduction: `Oracle Database provides a comprehensive, multi-layered security model: authentication (who you are), authorisation (what you can do via privileges and roles), enforcement of password policies via Profiles, and auditing (what was done and when). Oracle's Virtual Private Database (VPD) takes security further by transparently adding WHERE clauses to queries based on the calling user's context — row-level security without changing application code.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Oracle Security as a Government Building",
    body: `Think of Oracle security like a government building. **Authentication** is showing your ID at the entrance — proving who you are. **System privileges** are building-wide permissions: "authorised personnel may access all floors." **Object privileges** are room-specific keys: "you have the key to Room 305 (the EMPLOYEES table)." **Roles** are security clearance badges: a DBA badge grants all system privileges; a CONNECT badge grants basic entry. **Profiles** are the HR rulebook — passwords must be 8+ characters, expire every 90 days, lock after 3 failed attempts. **Auditing** is the building's CCTV system — recording who accessed what room and when. **VPD** is like tinted glass that automatically filters what each visitor sees in a room based on their clearance, without the visitor knowing the filter exists.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "System Privileges vs Object Privileges",
      explanation: `Oracle has two privilege types:\n\n**System privileges** govern database-wide operations:\n- CREATE SESSION (log in), CREATE TABLE, CREATE PROCEDURE, ALTER ANY TABLE, DROP ANY TABLE, CREATE ANY TRIGGER.\n- The ANY qualifier grants the privilege on any schema.\n\n**Object privileges** govern access to specific objects:\n- SELECT, INSERT, UPDATE, DELETE on tables/views.\n- EXECUTE on procedures/functions/packages.\n- ALTER on tables, sequences.\n- REFERENCES on tables (for FK constraints).\n\nPrivileges are granted with GRANT and revoked with REVOKE.`,
      code: `-- Grant system privileges
GRANT CREATE SESSION   TO app_user;
GRANT CREATE TABLE     TO app_user;
GRANT CREATE PROCEDURE TO app_user;
GRANT SELECT ANY TABLE TO app_user;  -- can SELECT from any table (powerful!)

-- Grant object privileges
GRANT SELECT ON hr.employees TO app_user;
GRANT SELECT, INSERT, UPDATE ON hr.departments TO app_user;
GRANT EXECUTE ON hr.emp_pkg TO app_user;

-- Grant with GRANT OPTION (grantee can re-grant to others)
GRANT SELECT ON hr.employees TO manager_user WITH GRANT OPTION;

-- Revoke privileges
REVOKE SELECT ON hr.employees FROM app_user;
REVOKE CREATE TABLE FROM app_user;

-- View granted privileges
SELECT * FROM user_sys_privs;         -- system privs on current user
SELECT * FROM user_tab_privs_recd;    -- object privs granted TO current user
SELECT * FROM user_tab_privs_made;    -- object privs granted BY current user`
    },
    {
      step: 2,
      title: "Roles: CREATE ROLE and Predefined Roles",
      explanation: `**Roles** are named collections of privileges. Grant privileges to a role, then grant the role to users — simplifies privilege management for groups of users.\n\nPredefined Oracle roles:\n- **CONNECT:** CREATE SESSION (basic login) — minimal.\n- **RESOURCE:** CREATE TABLE, SEQUENCE, PROCEDURE, TRIGGER, TYPE, etc.\n- **DBA:** Almost all system privileges — highly privileged; restrict carefully.\n- **SELECT_CATALOG_ROLE:** Read access to Data Dictionary views.\n- **EXECUTE_CATALOG_ROLE:** Execute access to system packages.\n\nBest practice: create custom roles matching job functions; avoid granting DBA or RESOURCE to application schemas.`,
      code: `-- Create a custom role
CREATE ROLE app_readonly;
CREATE ROLE app_readwrite;

-- Grant privileges to roles
GRANT SELECT ON hr.employees    TO app_readonly;
GRANT SELECT ON hr.departments  TO app_readonly;
GRANT SELECT ON hr.employees    TO app_readwrite;
GRANT INSERT, UPDATE ON hr.employees TO app_readwrite;
GRANT DELETE ON hr.employees    TO app_readwrite;
GRANT EXECUTE ON hr.emp_pkg     TO app_readwrite;

-- Grant roles to users
GRANT app_readonly  TO report_user;
GRANT app_readwrite TO app_user;

-- Grant predefined roles
GRANT CONNECT  TO new_user;    -- basic login
GRANT RESOURCE TO dev_user;    -- create objects

-- View roles and their privileges
SELECT role FROM dba_roles ORDER BY role;
SELECT role, privilege FROM role_sys_privs WHERE role = 'APP_READWRITE';
SELECT role, owner, table_name, privilege FROM role_tab_privs WHERE role = 'APP_READWRITE';

-- Drop a role
DROP ROLE app_readonly;`
    },
    {
      step: 3,
      title: "Profiles: Password Policies",
      explanation: `**Profiles** enforce password and resource usage policies. Each user is assigned one profile (DEFAULT if not specified).\n\nKey password parameters:\n- **FAILED_LOGIN_ATTEMPTS:** Lock account after N failures.\n- **PASSWORD_LOCK_TIME:** How long the account stays locked (in days; 1/24 = 1 hour).\n- **PASSWORD_LIFE_TIME:** Days until password expires.\n- **PASSWORD_REUSE_TIME / PASSWORD_REUSE_MAX:** Prevent reusing recent passwords.\n- **PASSWORD_VERIFY_FUNCTION:** Custom PL/SQL function to enforce complexity rules.\n\nResource parameters (require RESOURCE_LIMIT=TRUE init parameter): CPU_PER_SESSION, SESSIONS_PER_USER, IDLE_TIME.`,
      code: `-- Create a strict security profile
CREATE PROFILE app_profile LIMIT
  FAILED_LOGIN_ATTEMPTS     5
  PASSWORD_LOCK_TIME        1/24    -- lock for 1 hour
  PASSWORD_LIFE_TIME        90      -- expire after 90 days
  PASSWORD_GRACE_TIME       7       -- 7-day warning period
  PASSWORD_REUSE_TIME       365     -- cannot reuse for 365 days
  PASSWORD_REUSE_MAX        12      -- cannot reuse last 12 passwords
  SESSIONS_PER_USER         3       -- max 3 concurrent sessions
  IDLE_TIME                 30      -- disconnect after 30 min idle
  CONNECT_TIME              480;    -- max 8-hour session

-- Assign profile to user
ALTER USER app_user PROFILE app_profile;

-- View profile settings
SELECT profile, resource_name, limit
FROM   dba_profiles
WHERE  profile = 'APP_PROFILE'
ORDER BY resource_name;

-- Unlock a locked account
ALTER USER app_user ACCOUNT UNLOCK;

-- Force password change on next login
ALTER USER app_user PASSWORD EXPIRE;`
    },
    {
      step: 4,
      title: "Auditing and Virtual Private Database (VPD)",
      explanation: `**Oracle Auditing** records database activities for compliance and security monitoring.\n\n- **Standard Auditing:** AUDIT statement ON object records SQL operations into AUD$ (database) or the OS audit file.\n- **Fine-Grained Auditing (FGA):** DBMS_FGA package audits specific table access conditions.\n- **Unified Auditing (12c+):** Single audit trail in UNIFIED_AUDIT_TRAIL.\n\n**Virtual Private Database (VPD)** (also called Row-Level Security / RLS) transparently appends a WHERE clause policy to every query against a table — different users see only their data without application changes.`,
      code: `-- Standard auditing: audit all SELECT on employees
AUDIT SELECT ON hr.employees BY ACCESS;  -- BY ACCESS = log each access
AUDIT INSERT, UPDATE, DELETE ON hr.employees BY SESSION;  -- once per session

-- View audit records
SELECT db_user, action_name, obj_name, timestamp
FROM   dba_audit_trail
WHERE  obj_name = 'EMPLOYEES'
ORDER BY timestamp DESC;

-- Fine-Grained Auditing (audit only when salary column accessed)
BEGIN
  DBMS_FGA.ADD_POLICY(
    object_schema  => 'HR',
    object_name    => 'EMPLOYEES',
    policy_name    => 'AUD_SALARY',
    audit_column   => 'SALARY',
    statement_types => 'SELECT'
  );
END;
/

-- Virtual Private Database (VPD) -- row-level security
-- Policy function: returns a WHERE clause predicate
CREATE OR REPLACE FUNCTION emp_security_policy (
  schema_name IN VARCHAR2,
  table_name  IN VARCHAR2
) RETURN VARCHAR2
IS
BEGIN
  -- Each user sees only their own department
  RETURN 'dept_id = (SELECT dept_id FROM employees WHERE username = USER)';
END;
/

-- Attach the policy to the table
BEGIN
  DBMS_RLS.ADD_POLICY(
    object_schema  => 'HR',
    object_name    => 'EMPLOYEES',
    policy_name    => 'EMP_DEPT_POLICY',
    function_schema => 'HR',
    policy_function => 'EMP_SECURITY_POLICY',
    statement_types => 'SELECT, INSERT, UPDATE, DELETE'
  );
END;
/`
    }
  ],
  keyTakeaways: [
    "System privileges govern database-wide operations; object privileges govern access to specific tables, views, and procedures.",
    "Roles bundle privileges for easy management — create custom roles matching job functions rather than granting directly to users.",
    "Profiles enforce password policies (expiry, complexity, lockout) and resource limits per user — always assign a non-DEFAULT profile to application accounts.",
    "Standard auditing records DML/DDL activity into AUD$; Fine-Grained Auditing uses DBMS_FGA for column-level and condition-based audit policies.",
    "VPD (DBMS_RLS.ADD_POLICY) implements transparent row-level security by appending dynamic WHERE clauses to queries — no application code changes needed."
  ],
  practiceQuestions: [
    mcq("oracle-security-1", "Which Oracle predefined role grants almost all system privileges and should be assigned very carefully?", ["CONNECT","RESOURCE","DBA","SELECT_CATALOG_ROLE"], 2, "The DBA role grants almost all system privileges in Oracle. It should be restricted to database administrators only and never assigned to application schemas or regular users."),
    mcq("oracle-security-2", "Which Oracle feature transparently appends WHERE clause conditions to user queries based on their identity, without changing application code?", ["Fine-Grained Auditing","Database Vault","Virtual Private Database (VPD)","Transparent Data Encryption"], 2, "Virtual Private Database (VPD), also known as Row Level Security (RLS), uses DBMS_RLS.ADD_POLICY to attach a policy function to a table. Oracle automatically appends the function's return value as a WHERE predicate to every qualifying statement."),
    coding("oracle-security-3", "Write SQL to: 1) create a role APP_VIEWER; 2) grant SELECT on HR.EMPLOYEES and HR.DEPARTMENTS to it; 3) grant the role to user REPORT_USER.", `-- Create role and grant privileges
CREATE ROLE ...
GRANT ...
GRANT ...`, `CREATE ROLE app_viewer;

GRANT SELECT ON hr.employees   TO app_viewer;
GRANT SELECT ON hr.departments TO app_viewer;

GRANT app_viewer TO report_user;`)
  ]
};

// ─── TOPIC 13: oracle-projects ───────────────────────────────────────────────
const TOPIC_ORACLE_PROJECTS = {
  id: "oracle-projects",
  title: "Oracle Real-Time Projects",
  courseId: "oracle",
  section: "advanced",
  prev: "oracle-security",
  next: null,
  introduction: `This capstone topic applies everything learned across the course to three real-world Oracle projects: a Hospital Management System using Oracle-specific data types and constraints, a Banking System with transactional integrity enforced by triggers, and an HR Management System with a full PL/SQL payroll processing package. Each project demonstrates production-quality Oracle SQL and PL/SQL patterns: sequences for PKs, VARCHAR2 everywhere, SYSDATE for timestamps, triggers for auditing, and packages for business logic encapsulation.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Projects as Building a Real House",
    body: `Throughout this course you have learned individual skills: laying bricks (SQL basics), plumbing (PL/SQL), electrical work (triggers), and architectural blueprints (packages). These three projects are like building three complete houses — you apply all skills together. The Hospital project is a clinic: patients, doctors, and appointment scheduling. The Banking project is a vault: accounts, transactions, and balance enforcement via triggers. The HR project is a corporate office: employees, departments, and automated payroll calculation via a PL/SQL package. Each project tests your ability to integrate all Oracle features into a coherent, production-ready schema.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Project 1: Hospital Management System",
      explanation: `Design and implement a Hospital Management System schema with patients, doctors, appointments, and prescriptions. Key Oracle features used:\n- Sequences for all PKs\n- VARCHAR2 for all string columns\n- DATE with SYSDATE defaults\n- CHECK constraints for valid status values\n- BEFORE INSERT trigger for auto-PKs\n- View for active appointments with doctor and patient info`,
      code: `-- Sequences
CREATE SEQUENCE patient_seq  START WITH 1000 INCREMENT BY 1 NOCACHE NOCYCLE;
CREATE SEQUENCE doctor_seq   START WITH 100  INCREMENT BY 1 NOCACHE NOCYCLE;
CREATE SEQUENCE appt_seq     START WITH 5000 INCREMENT BY 1 NOCACHE NOCYCLE;
CREATE SEQUENCE rx_seq       START WITH 1    INCREMENT BY 1 NOCACHE NOCYCLE;

-- Patients table
CREATE TABLE patients (
  patient_id   NUMBER(8)     PRIMARY KEY,
  first_name   VARCHAR2(50)  NOT NULL,
  last_name    VARCHAR2(50)  NOT NULL,
  dob          DATE          NOT NULL,
  gender       CHAR(1)       CHECK (gender IN ('M','F','O')),
  phone        VARCHAR2(20),
  email        VARCHAR2(100),
  blood_group  VARCHAR2(5),
  registered   DATE          DEFAULT SYSDATE
);

-- Doctors table
CREATE TABLE doctors (
  doctor_id    NUMBER(6)     PRIMARY KEY,
  first_name   VARCHAR2(50)  NOT NULL,
  last_name    VARCHAR2(50)  NOT NULL,
  speciality   VARCHAR2(100) NOT NULL,
  license_no   VARCHAR2(30)  UNIQUE NOT NULL,
  phone        VARCHAR2(20),
  active_flag  CHAR(1)       DEFAULT 'Y' CHECK (active_flag IN ('Y','N'))
);

-- Appointments
CREATE TABLE appointments (
  appt_id      NUMBER(10)    PRIMARY KEY,
  patient_id   NUMBER(8)     NOT NULL REFERENCES patients(patient_id),
  doctor_id    NUMBER(6)     NOT NULL REFERENCES doctors(doctor_id),
  appt_date    DATE          NOT NULL,
  status       VARCHAR2(20)  DEFAULT 'SCHEDULED'
               CHECK (status IN ('SCHEDULED','COMPLETED','CANCELLED','NO_SHOW')),
  notes        VARCHAR2(4000),
  created_at   DATE          DEFAULT SYSDATE
);

-- Prescriptions
CREATE TABLE prescriptions (
  rx_id        NUMBER(10)    PRIMARY KEY,
  appt_id      NUMBER(10)    NOT NULL REFERENCES appointments(appt_id),
  medication   VARCHAR2(200) NOT NULL,
  dosage       VARCHAR2(100),
  duration_days NUMBER(3),
  prescribed_on DATE         DEFAULT SYSDATE
);

-- Auto-PK triggers
CREATE OR REPLACE TRIGGER trg_patient_pk BEFORE INSERT ON patients
FOR EACH ROW BEGIN IF :NEW.patient_id IS NULL THEN
  SELECT patient_seq.NEXTVAL INTO :NEW.patient_id FROM dual; END IF; END;
/
CREATE OR REPLACE TRIGGER trg_doctor_pk BEFORE INSERT ON doctors
FOR EACH ROW BEGIN IF :NEW.doctor_id IS NULL THEN
  SELECT doctor_seq.NEXTVAL INTO :NEW.doctor_id FROM dual; END IF; END;
/
CREATE OR REPLACE TRIGGER trg_appt_pk BEFORE INSERT ON appointments
FOR EACH ROW BEGIN IF :NEW.appt_id IS NULL THEN
  SELECT appt_seq.NEXTVAL INTO :NEW.appt_id FROM dual; END IF; END;
/

-- Active appointments view
CREATE OR REPLACE VIEW v_active_appointments AS
  SELECT a.appt_id, a.appt_date, a.status,
         p.first_name || ' ' || p.last_name AS patient_name,
         d.first_name || ' ' || d.last_name AS doctor_name,
         d.speciality
  FROM   appointments a
  JOIN   patients p ON a.patient_id = p.patient_id
  JOIN   doctors  d ON a.doctor_id  = d.doctor_id
  WHERE  a.status = 'SCHEDULED' AND a.appt_date >= TRUNC(SYSDATE)
  ORDER BY a.appt_date;`
    },
    {
      step: 2,
      title: "Project 2: Banking System with Triggers",
      explanation: `A Banking System demonstrating Oracle's transactional triggers for balance enforcement and audit trails. Key patterns:\n- BEFORE INSERT trigger on transactions to debit/credit account balances\n- Check for insufficient funds with RAISE_APPLICATION_ERROR\n- AFTER INSERT trigger for transaction audit log\n- Function to get current balance`,
      code: `CREATE SEQUENCE acct_seq  START WITH 10000001 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE txn_seq   START WITH 1        INCREMENT BY 1 NOCACHE;

CREATE TABLE accounts (
  account_id     NUMBER(10)    PRIMARY KEY,
  owner_name     VARCHAR2(100) NOT NULL,
  account_type   VARCHAR2(20)  DEFAULT 'SAVINGS'
                 CHECK (account_type IN ('SAVINGS','CURRENT','LOAN')),
  balance        NUMBER(15,2)  DEFAULT 0 NOT NULL,
  opened_date    DATE          DEFAULT SYSDATE,
  status         VARCHAR2(10)  DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','CLOSED','FROZEN'))
);

CREATE TABLE transactions (
  txn_id         NUMBER(12)    PRIMARY KEY,
  account_id     NUMBER(10)    NOT NULL REFERENCES accounts(account_id),
  txn_type       VARCHAR2(10)  NOT NULL CHECK (txn_type IN ('CREDIT','DEBIT','TRANSFER')),
  amount         NUMBER(15,2)  NOT NULL CHECK (amount > 0),
  description    VARCHAR2(200),
  txn_date       DATE          DEFAULT SYSDATE,
  ref_account_id NUMBER(10)    REFERENCES accounts(account_id)  -- for transfers
);

-- BEFORE INSERT: update account balance, check funds
CREATE OR REPLACE TRIGGER trg_process_transaction
BEFORE INSERT ON transactions
FOR EACH ROW
DECLARE
  v_balance  accounts.balance%TYPE;
  v_status   accounts.status%TYPE;
BEGIN
  SELECT balance, status INTO v_balance, v_status
  FROM   accounts WHERE account_id = :NEW.account_id
  FOR UPDATE;  -- lock the row

  IF v_status != 'ACTIVE' THEN
    RAISE_APPLICATION_ERROR(-20100, 'Account ' || :NEW.account_id || ' is ' || v_status);
  END IF;

  IF :NEW.txn_type IN ('DEBIT','TRANSFER') THEN
    IF v_balance < :NEW.amount THEN
      RAISE_APPLICATION_ERROR(-20101,
        'Insufficient funds. Balance: ' || v_balance || ', Required: ' || :NEW.amount);
    END IF;
    UPDATE accounts SET balance = balance - :NEW.amount
    WHERE account_id = :NEW.account_id;
    -- Credit destination for transfers
    IF :NEW.txn_type = 'TRANSFER' AND :NEW.ref_account_id IS NOT NULL THEN
      UPDATE accounts SET balance = balance + :NEW.amount
      WHERE account_id = :NEW.ref_account_id;
    END IF;
  ELSE  -- CREDIT
    UPDATE accounts SET balance = balance + :NEW.amount
    WHERE account_id = :NEW.account_id;
  END IF;

  SELECT txn_seq.NEXTVAL INTO :NEW.txn_id FROM dual;
END;
/

-- Function: get current balance
CREATE OR REPLACE FUNCTION get_balance (p_acct_id IN NUMBER)
RETURN NUMBER IS v_bal NUMBER;
BEGIN
  SELECT balance INTO v_bal FROM accounts WHERE account_id = p_acct_id;
  RETURN v_bal;
EXCEPTION WHEN NO_DATA_FOUND THEN RETURN NULL;
END;
/

-- Test: create accounts and perform transactions
INSERT INTO accounts (account_id, owner_name, account_type, balance)
VALUES (acct_seq.NEXTVAL, 'Alice Johnson', 'SAVINGS', 5000);
INSERT INTO accounts (account_id, owner_name, account_type, balance)
VALUES (acct_seq.NEXTVAL, 'Bob Smith',    'CURRENT', 2000);
COMMIT;

INSERT INTO transactions (account_id, txn_type, amount, description)
VALUES (10000001, 'CREDIT', 1000, 'Salary deposit');
INSERT INTO transactions (account_id, txn_type, amount, description)
VALUES (10000001, 'DEBIT', 200, 'ATM withdrawal');
COMMIT;

SELECT account_id, owner_name, balance FROM accounts;`
    },
    {
      step: 3,
      title: "Project 3: HR Management System with PL/SQL Package",
      explanation: `A complete HR Management System with employees, departments, salary grades, and a PL/SQL payroll package that calculates net pay after tax deductions, processes monthly payroll for a department, and generates a payroll summary report.`,
      code: `CREATE SEQUENCE dept_seq START WITH 1 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE emp_hr_seq START WITH 1001 INCREMENT BY 1 NOCACHE;

CREATE TABLE hr_departments (
  dept_id    NUMBER(6)    PRIMARY KEY,
  dept_name  VARCHAR2(100) NOT NULL UNIQUE,
  budget     NUMBER(15,2),
  manager_id NUMBER(8)
);

CREATE TABLE hr_employees (
  emp_id       NUMBER(8)     PRIMARY KEY,
  first_name   VARCHAR2(50)  NOT NULL,
  last_name    VARCHAR2(50)  NOT NULL,
  dept_id      NUMBER(6)     REFERENCES hr_departments(dept_id),
  job_title    VARCHAR2(100),
  base_salary  NUMBER(10,2)  NOT NULL,
  hire_date    DATE          DEFAULT SYSDATE,
  status       VARCHAR2(10)  DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','INACTIVE'))
);

CREATE TABLE payroll_history (
  payroll_id    NUMBER(10)    PRIMARY KEY,
  emp_id        NUMBER(8)     REFERENCES hr_employees(emp_id),
  pay_month     VARCHAR2(7),  -- 'YYYY-MM'
  gross_pay     NUMBER(10,2),
  tax_amount    NUMBER(10,2),
  net_pay       NUMBER(10,2),
  processed_at  DATE          DEFAULT SYSDATE
);
CREATE SEQUENCE payroll_seq START WITH 1 INCREMENT BY 1 NOCACHE;

-- HR Payroll Package
CREATE OR REPLACE PACKAGE hr_payroll_pkg AS
  FUNCTION  calc_tax        (p_gross IN NUMBER)   RETURN NUMBER;
  PROCEDURE process_payroll (p_dept_id IN NUMBER, p_month IN VARCHAR2);
  PROCEDURE dept_payroll_summary (p_dept_id IN NUMBER, p_month IN VARCHAR2);
END hr_payroll_pkg;
/

CREATE OR REPLACE PACKAGE BODY hr_payroll_pkg AS

  -- Progressive tax function
  FUNCTION calc_tax (p_gross IN NUMBER) RETURN NUMBER IS
    v_tax NUMBER := 0;
  BEGIN
    IF    p_gross > 150000 THEN v_tax := p_gross * 0.30;
    ELSIF p_gross > 100000 THEN v_tax := p_gross * 0.25;
    ELSIF p_gross > 50000  THEN v_tax := p_gross * 0.20;
    ELSIF p_gross > 25000  THEN v_tax := p_gross * 0.10;
    ELSE                        v_tax := 0;
    END IF;
    RETURN ROUND(v_tax, 2);
  END calc_tax;

  -- Process monthly payroll for a department
  PROCEDURE process_payroll (p_dept_id IN NUMBER, p_month IN VARCHAR2) IS
    v_tax  NUMBER;
    v_net  NUMBER;
    v_cnt  NUMBER := 0;
  BEGIN
    FOR emp IN (
      SELECT emp_id, base_salary
      FROM   hr_employees
      WHERE  dept_id = p_dept_id AND status = 'ACTIVE'
    ) LOOP
      v_tax := calc_tax(emp.base_salary);
      v_net := emp.base_salary - v_tax;

      INSERT INTO payroll_history
        (payroll_id, emp_id, pay_month, gross_pay, tax_amount, net_pay)
      VALUES
        (payroll_seq.NEXTVAL, emp.emp_id, p_month, emp.base_salary, v_tax, v_net);

      v_cnt := v_cnt + 1;
    END LOOP;

    COMMIT;
    DBMS_OUTPUT.PUT_LINE('Payroll processed for dept ' || p_dept_id ||
      ': ' || v_cnt || ' employee(s) for ' || p_month);
  END process_payroll;

  -- Summary report
  PROCEDURE dept_payroll_summary (p_dept_id IN NUMBER, p_month IN VARCHAR2) IS
  BEGIN
    DBMS_OUTPUT.PUT_LINE('=== Payroll Summary: Dept ' || p_dept_id ||
                         '  Month: ' || p_month || ' ===');
    FOR r IN (
      SELECT e.first_name || ' ' || e.last_name AS emp_name,
             p.gross_pay, p.tax_amount, p.net_pay
      FROM   payroll_history p
      JOIN   hr_employees e ON p.emp_id = e.emp_id
      WHERE  e.dept_id = p_dept_id AND p.pay_month = p_month
      ORDER BY p.net_pay DESC
    ) LOOP
      DBMS_OUTPUT.PUT_LINE(
        RPAD(r.emp_name, 30) || ' Gross: ' || LPAD(r.gross_pay,10) ||
        '  Tax: ' || LPAD(r.tax_amount,8) ||
        '  Net: '  || LPAD(r.net_pay, 10)
      );
    END LOOP;
  END dept_payroll_summary;

END hr_payroll_pkg;
/

-- Sample usage
BEGIN
  INSERT INTO hr_departments VALUES (dept_seq.NEXTVAL, 'Engineering', 5000000, NULL);
  INSERT INTO hr_employees (emp_id, first_name, last_name, dept_id, job_title, base_salary)
  VALUES (emp_hr_seq.NEXTVAL, 'Priya', 'Sharma', 1, 'Senior Engineer', 120000);
  INSERT INTO hr_employees (emp_id, first_name, last_name, dept_id, job_title, base_salary)
  VALUES (emp_hr_seq.NEXTVAL, 'Raj', 'Kumar', 1, 'Junior Engineer', 60000);
  COMMIT;

  hr_payroll_pkg.process_payroll(1, '2025-05');
  hr_payroll_pkg.dept_payroll_summary(1, '2025-05');
END;
/`
    }
  ],
  keyTakeaways: [
    "Real-world Oracle schemas use sequences for PKs, VARCHAR2 for all strings, DATE DEFAULT SYSDATE for timestamps, and CHECK constraints for value validation.",
    "BEFORE INSERT triggers on transaction tables enable atomic balance updates and business-rule enforcement within the database layer.",
    "PL/SQL packages (spec + body) are the standard pattern for grouping business logic — use cursor FOR loops for set-based processing inside procedures.",
    "Row-level locking (SELECT ... FOR UPDATE) in triggers prevents race conditions on shared resources like account balances.",
    "Progressive tax and payroll calculations are well-suited to PL/SQL packages where calculation logic, data access, and reporting are encapsulated together."
  ],
  practiceQuestions: [
    mcq("oracle-projects-1", "In the Banking System project, which Oracle feature prevents race conditions when multiple sessions update the same account balance simultaneously?", ["UNIQUE constraint","BEFORE INSERT trigger","SELECT ... FOR UPDATE (row-level lock)","SERIALIZABLE isolation"], 2, "SELECT ... FOR UPDATE in the BEFORE INSERT trigger acquires a row-level lock on the account row before reading the balance, ensuring that concurrent transactions cannot simultaneously read the same balance and both proceed with an update, which would cause a lost update anomaly."),
    mcq("oracle-projects-2", "What Oracle feature is used in the HR project to automatically assign primary key values to new employee rows without requiring the calling code to specify them?", ["IDENTITY column","BEFORE INSERT trigger with sequence.NEXTVAL","DEFAULT ROWNUM","AUTO_INCREMENT"], 1, "A BEFORE INSERT trigger that calls sequence.NEXTVAL and assigns it to :NEW.emp_id (when emp_id is NULL) automatically provides primary key values transparently to any INSERT that doesn't specify an ID."),
    coding("oracle-projects-3", "Write a PL/SQL anonymous block that calls hr_payroll_pkg.process_payroll for department 1 for the month '2025-06', then calls dept_payroll_summary to print the results.", `-- Call payroll package for dept 1, month 2025-06
BEGIN
  -- process payroll
  -- print summary
END;
/`, `BEGIN
  hr_payroll_pkg.process_payroll(1, '2025-06');
  hr_payroll_pkg.dept_payroll_summary(1, '2025-06');
END;
/`)
  ]
};

// ─── REGISTRY & EXPORT ───────────────────────────────────────────────────────
const ORACLE_REGISTRY = {
  "oracle::basics::oracle-intro":          TOPIC_ORACLE_INTRO,
  "oracle::basics::oracle-objects":        TOPIC_ORACLE_OBJECTS,
  "oracle::basics::oracle-datatypes":      TOPIC_ORACLE_DATATYPES,
  "oracle::basics::oracle-queries":        TOPIC_ORACLE_QUERIES,
  "oracle::core::oracle-joins":            TOPIC_ORACLE_JOINS,
  "oracle::core::oracle-plsql":            TOPIC_ORACLE_PLSQL,
  "oracle::core::oracle-cursors":          TOPIC_ORACLE_CURSORS,
  "oracle::core::oracle-packages":         TOPIC_ORACLE_PACKAGES,
  "oracle::advanced::oracle-advanced":     TOPIC_ORACLE_ADVANCED,
  "oracle::advanced::oracle-partitioning": TOPIC_ORACLE_PARTITIONING,
  "oracle::advanced::oracle-dba":          TOPIC_ORACLE_DBA,
  "oracle::advanced::oracle-security":     TOPIC_ORACLE_SECURITY,
  "oracle::advanced::oracle-projects":     TOPIC_ORACLE_PROJECTS,
};

export function getOracleContent(courseId, section, topicId) {
  return ORACLE_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
