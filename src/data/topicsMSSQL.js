const mcq = (id, question, options, answer, explanation) => ({ type:"mcq", id, question, options, answer, explanation });
const coding = (id, question, starterCode, sampleSolution) => ({ type:"coding", id, question, starterCode, sampleSolution });

// ─── TOPIC 1: Introduction to SQL Server ───────────────────────────────────
const TOPIC_MSSQL_INTRO = {
  id: "mssql-intro",
  title: "Introduction to SQL Server",
  courseId: "mssql",
  section: "basics",
  prev: null,
  next: "mssql-objects",
  introduction: `Microsoft SQL Server is a relational database management system (RDBMS) developed by Microsoft. It uses T-SQL (Transact-SQL) — an extension of the SQL standard — as its query language. SQL Server is widely used in enterprise applications for storing, retrieving, and managing structured data. It provides high availability, security features, and tight integration with the Microsoft ecosystem (.NET, Azure, Power BI).`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Highly Organised Filing Cabinet System",
    body: `Imagine a large corporation's document management centre. SQL Server is the entire building — it houses thousands of filing cabinets (databases). Each cabinet has labelled drawers (tables) organised by department (schema). The building has security guards (SQL Server Authentication), a reception desk that directs visitors (Query Processor), and a fast-retrieval robot (Buffer Manager) that fetches frequently requested files from a quick-access shelf (Buffer Pool) instead of searching the entire cabinet every time.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "SQL Server Editions",
      explanation: `SQL Server comes in several editions tailored to different needs:\n• **Express** — Free, limited to 10 GB per database; ideal for learning and small apps.\n• **Developer** — Full Enterprise features but licensed only for development/testing.\n• **Standard** — Mid-tier for departmental databases; limited cores and RAM.\n• **Enterprise** — Full feature set: unlimited virtualisation, advanced HA, in-memory OLTP.\n• **Azure SQL** — Fully managed cloud PaaS version of SQL Server.`,
      code: `-- Check your current SQL Server edition and version
SELECT SERVERPROPERTY('Edition')   AS Edition,
       SERVERPROPERTY('ProductVersion') AS Version,
       SERVERPROPERTY('ProductLevel')   AS ServicePack;
GO`
    },
    {
      step: 2,
      title: "SQL Server Architecture",
      explanation: `SQL Server has three main layers:\n1. **Protocol Layer** — Accepts connections via TCP/IP, Named Pipes, or Shared Memory.\n2. **Relational Engine (Query Processor)** — Parses, optimises, and executes T-SQL. Includes the Parser, Algebrizer, Query Optimiser, and Query Executor.\n3. **Storage Engine** — Manages data pages (8 KB pages), the Buffer Pool (in-memory cache), transaction log, and disk I/O.\n\nThe **Buffer Manager** keeps recently used data pages in RAM, dramatically reducing physical reads.`,
      code: `-- See how much memory the Buffer Pool is using
SELECT physical_memory_in_use_kb / 1024 AS memory_used_MB
FROM   sys.dm_os_process_memory;
GO

-- Check active connections
SELECT session_id, login_name, status, host_name, program_name
FROM   sys.dm_exec_sessions
WHERE  is_user_process = 1;
GO`
    },
    {
      step: 3,
      title: "SQL Server Management Studio (SSMS)",
      explanation: `SSMS is the primary GUI tool for SQL Server. Key features:\n• **Object Explorer** — Browse databases, tables, stored procedures, and server objects.\n• **Query Editor** — Write and execute T-SQL with syntax highlighting and IntelliSense.\n• **Activity Monitor** — View live CPU, memory, I/O, and active queries.\n• **Import/Export Wizard** — Move data between sources.\n• **SQL Server Agent** — Schedule and manage automated jobs.\n\nAlways connect with the minimum required permissions — avoid using the \`sa\` account for daily work.`,
      code: `-- First T-SQL commands to run after connecting in SSMS

-- 1. List all databases on the server
SELECT name, state_desc, recovery_model_desc
FROM   sys.databases
ORDER  BY name;
GO

-- 2. Switch to a specific database
USE AdventureWorks2019;
GO

-- 3. Check current user and database
SELECT DB_NAME()   AS CurrentDatabase,
       SUSER_NAME() AS LoginName,
       USER_NAME()  AS DBUser;
GO`
    },
    {
      step: 4,
      title: "Creating Your First Database",
      explanation: `A SQL Server database consists of at least two files:\n• **.mdf** (Primary Data File) — Stores tables, indexes, and all user data.\n• **.ldf** (Log File) — Records every transaction for recovery purposes.\n\nYou can create databases via SSMS GUI or T-SQL. Specifying file sizes and growth settings upfront prevents frequent auto-grow events, which cause performance spikes.`,
      code: `-- Create a new database with explicit file settings
CREATE DATABASE LearningDB
ON PRIMARY
(
    NAME     = 'LearningDB_Data',
    FILENAME = 'C:\SQLData\LearningDB.mdf',
    SIZE     = 100MB,
    MAXSIZE  = 1GB,
    FILEGROWTH = 50MB
)
LOG ON
(
    NAME     = 'LearningDB_Log',
    FILENAME = 'C:\SQLData\LearningDB_log.ldf',
    SIZE     = 20MB,
    MAXSIZE  = 500MB,
    FILEGROWTH = 10MB
);
GO

-- Set recovery model (SIMPLE = no log backups needed for dev)
ALTER DATABASE LearningDB SET RECOVERY SIMPLE;
GO

USE LearningDB;
GO`
    },
    {
      step: 5,
      title: "T-SQL Basics — Batches and GO",
      explanation: `T-SQL scripts are divided into **batches** separated by the **GO** keyword. GO is not a T-SQL statement — it is an SSMS/sqlcmd directive that sends the preceding batch to the server. Key rules:\n• DDL statements (CREATE TABLE) must often be in their own batch.\n• Variables declared in one batch are not visible in another.\n• SET options apply per session/batch.\n\nUse **USE** to switch database context, and always end statements with a semicolon (required in some contexts, best practice everywhere).`,
      code: `-- Each GO creates a new batch
USE LearningDB;
GO

-- Declare a variable (only visible within this batch)
DECLARE @Greeting NVARCHAR(100) = N'Hello, SQL Server!';
PRINT @Greeting;
GO

-- This batch cannot see @Greeting from the previous batch
-- PRINT @Greeting;  -- would cause an error

-- Useful SET options
SET NOCOUNT ON;       -- suppresses "rows affected" messages in procs
SET ANSI_NULLS ON;    -- NULL comparisons follow ANSI standard
SET QUOTED_IDENTIFIER ON; -- double-quotes treated as identifiers
GO`
    }
  ],
  keyTakeaways: [
    "SQL Server uses T-SQL, a superset of standard SQL with procedural extensions like variables, loops, and error handling.",
    "The Developer edition is free and has all Enterprise features — use it for learning and development.",
    "The Buffer Manager caches data pages in RAM (Buffer Pool), making repeated reads much faster than disk I/O.",
    "GO is an SSMS/sqlcmd batch separator, not a T-SQL keyword — each batch runs independently on the server.",
    "Always create databases with explicit file sizes and growth settings to avoid performance-degrading auto-grow events."
  ],
  practiceQuestions: [
    mcq(
      "mssql-intro-q1",
      "Which SQL Server edition is free and includes all Enterprise features but is licensed for development use only?",
      ["Express", "Standard", "Developer", "Web"],
      2,
      "The Developer edition includes every Enterprise feature at no cost but the license prohibits production use. Express is free for production but has a 10 GB database size limit."
    ),
    mcq(
      "mssql-intro-q2",
      "What is the purpose of the GO keyword in a T-SQL script?",
      [
        "It commits the current transaction",
        "It separates T-SQL statements into batches sent to the server",
        "It ends a stored procedure definition",
        "It switches the current database context"
      ],
      1,
      "GO is a batch separator recognised by SSMS and sqlcmd. It signals the client tool to send all preceding statements as one batch to SQL Server. It is not a T-SQL keyword."
    ),
    coding(
      "mssql-intro-q3",
      "Write a T-SQL script that: (1) creates a database called 'ShopDB', (2) switches to it, and (3) queries sys.databases to display its name, state, and recovery model.",
      `-- Create database
CREATE DATABASE ShopDB;
GO

-- Switch to it
USE ShopDB;
GO

-- Query sys.databases
SELECT name, state_desc, recovery_model_desc
FROM   sys.databases
WHERE  name = /* your filter here */ '';
GO`,
      `CREATE DATABASE ShopDB;
GO

USE ShopDB;
GO

SELECT name, state_desc, recovery_model_desc
FROM   sys.databases
WHERE  name = 'ShopDB';
GO`
    )
  ]
};

// ─── TOPIC 2: SQL Server Database Objects ──────────────────────────────────
const TOPIC_MSSQL_OBJECTS = {
  id: "mssql-objects",
  title: "SQL Server Database Objects",
  courseId: "mssql",
  section: "basics",
  prev: "mssql-intro",
  next: "mssql-datatypes",
  introduction: `A SQL Server database is a container of objects — structures that store, organise, protect, and process data. Understanding each object type and when to use it is fundamental to designing robust database applications. The primary objects are Tables (data storage), Views (virtual tables), Indexes (fast lookups), Stored Procedures (compiled T-SQL logic), Functions (reusable expressions), Triggers (event-driven code), and Schemas (logical namespaces).`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A City's Infrastructure",
    body: `Think of a database as a city. **Tables** are the buildings — they store everything. **Schemas** are the city districts (Finance District, HR District) that group related buildings. **Views** are tourist maps — they show you a simplified, curated picture of the city without revealing every back alley. **Indexes** are the city's road signs — they help you navigate to a building instantly instead of walking every street. **Stored Procedures** are city services (like calling the fire department) — pre-defined workflows triggered by a phone call. **Triggers** are automatic alarms — they fire on their own when something happens (e.g., a door is opened).`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Schemas and Tables",
      explanation: `A **schema** is a logical namespace within a database that groups related objects and simplifies permission management. The default schema is **dbo** (database owner). Creating separate schemas (e.g., HR, Finance) lets you GRANT access to an entire schema without listing every table.\n\nA **table** is the fundamental storage unit. Each column has a fixed data type, and constraints (PRIMARY KEY, NOT NULL, UNIQUE, CHECK, FOREIGN KEY) enforce data integrity at the storage layer.`,
      code: `USE LearningDB;
GO

-- Create a schema
CREATE SCHEMA HR;
GO

CREATE SCHEMA Finance;
GO

-- Create a table in the HR schema
CREATE TABLE HR.Employees
(
    EmployeeId   INT           NOT NULL IDENTITY(1,1),
    FirstName    NVARCHAR(50)  NOT NULL,
    LastName     NVARCHAR(50)  NOT NULL,
    Email        NVARCHAR(100) NOT NULL UNIQUE,
    HireDate     DATE          NOT NULL DEFAULT GETDATE(),
    Salary       DECIMAL(12,2) NOT NULL CHECK (Salary > 0),
    DepartmentId INT           NULL,
    CONSTRAINT PK_Employees PRIMARY KEY (EmployeeId)
);
GO

-- Create a related table
CREATE TABLE HR.Departments
(
    DepartmentId   INT          NOT NULL IDENTITY(1,1),
    DepartmentName NVARCHAR(100) NOT NULL,
    CONSTRAINT PK_Departments PRIMARY KEY (DepartmentId)
);
GO

-- Add foreign key after both tables exist
ALTER TABLE HR.Employees
ADD CONSTRAINT FK_Employees_Department
    FOREIGN KEY (DepartmentId) REFERENCES HR.Departments(DepartmentId);
GO`
    },
    {
      step: 2,
      title: "Views",
      explanation: `A **view** is a saved SELECT query that behaves like a virtual table. Views:\n• Simplify complex queries — callers just SELECT from the view.\n• Provide security — hide sensitive columns (e.g., salary) from certain users.\n• Abstract schema changes — update the view definition instead of every query.\n\n**Indexed views** (also called materialised views) store the result set physically and can dramatically speed up aggregation queries. Mark a view WITH SCHEMABINDING first, then create a UNIQUE CLUSTERED INDEX on it.`,
      code: `-- Simple view hiding salary information
CREATE VIEW HR.vw_EmployeePublic
AS
    SELECT e.EmployeeId,
           e.FirstName + ' ' + e.LastName AS FullName,
           e.Email,
           e.HireDate,
           d.DepartmentName
    FROM   HR.Employees   e
    LEFT   JOIN HR.Departments d ON e.DepartmentId = d.DepartmentId;
GO

-- Query the view just like a table
SELECT * FROM HR.vw_EmployeePublic WHERE DepartmentName = 'Engineering';
GO

-- Indexed (materialised) view example
CREATE VIEW Finance.vw_MonthlySalaryTotal
WITH SCHEMABINDING
AS
    SELECT YEAR(HireDate) AS HireYear,
           COUNT_BIG(*)   AS EmployeeCount,
           SUM(Salary)    AS TotalSalary
    FROM   HR.Employees
    GROUP  BY YEAR(HireDate);
GO

CREATE UNIQUE CLUSTERED INDEX IX_MonthlySalaryTotal
    ON Finance.vw_MonthlySalaryTotal (HireYear);
GO`
    },
    {
      step: 3,
      title: "Stored Procedures and Functions",
      explanation: `A **stored procedure** is a named, compiled T-SQL block that can accept parameters, execute DML/DDL, handle errors, and return result sets or output values. Procedures are precompiled — the query plan is cached after the first execution.\n\nA **user-defined function (UDF)** is similar but must return a value and cannot have side effects (no INSERT/UPDATE/DELETE on base tables in scalar functions). Table-valued functions return a result set and can be used in FROM clauses.`,
      code: `-- Stored procedure with input/output parameters
CREATE PROCEDURE HR.usp_GetEmployeesByDept
    @DeptName  NVARCHAR(100),
    @EmpCount  INT OUTPUT
AS
BEGIN
    SET NOCOUNT ON;

    SELECT e.EmployeeId, e.FirstName, e.LastName, e.Salary
    FROM   HR.Employees   e
    JOIN   HR.Departments d ON e.DepartmentId = d.DepartmentId
    WHERE  d.DepartmentName = @DeptName;

    SET @EmpCount = @@ROWCOUNT;
END;
GO

-- Execute the procedure
DECLARE @Count INT;
EXEC HR.usp_GetEmployeesByDept @DeptName = 'Engineering', @EmpCount = @Count OUTPUT;
PRINT 'Employees found: ' + CAST(@Count AS NVARCHAR(10));
GO

-- Scalar function
CREATE FUNCTION HR.fn_GetFullName (@EmpId INT)
RETURNS NVARCHAR(101)
AS
BEGIN
    DECLARE @Name NVARCHAR(101);
    SELECT @Name = FirstName + ' ' + LastName
    FROM   HR.Employees
    WHERE  EmployeeId = @EmpId;
    RETURN @Name;
END;
GO

SELECT HR.fn_GetFullName(1) AS FullName;
GO`
    },
    {
      step: 4,
      title: "Triggers",
      explanation: `A **trigger** is T-SQL code that executes automatically in response to DML (INSERT/UPDATE/DELETE) or DDL events on a table. SQL Server provides two special virtual tables inside trigger bodies:\n• **INSERTED** — Contains the new (after) version of affected rows.\n• **DELETED** — Contains the old (before) version of affected rows.\n\nFor UPDATE triggers, both INSERTED and DELETED are populated. Use triggers for audit logging, enforcing complex business rules, or cascading actions that foreign keys cannot handle. Avoid triggers for performance-sensitive operations — they run synchronously inside the transaction.`,
      code: `-- Audit table to track employee salary changes
CREATE TABLE HR.SalaryAudit
(
    AuditId      INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    EmployeeId   INT           NOT NULL,
    OldSalary    DECIMAL(12,2) NOT NULL,
    NewSalary    DECIMAL(12,2) NOT NULL,
    ChangedBy    NVARCHAR(100) NOT NULL DEFAULT SUSER_NAME(),
    ChangedAt    DATETIME2     NOT NULL DEFAULT SYSDATETIME()
);
GO

-- AFTER UPDATE trigger on Employees
CREATE TRIGGER HR.trg_Employee_SalaryAudit
ON HR.Employees
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    -- Only fire when Salary column was actually changed
    IF UPDATE(Salary)
    BEGIN
        INSERT INTO HR.SalaryAudit (EmployeeId, OldSalary, NewSalary)
        SELECT d.EmployeeId, d.Salary, i.Salary
        FROM   DELETED d
        JOIN   INSERTED i ON d.EmployeeId = i.EmployeeId
        WHERE  d.Salary <> i.Salary;
    END;
END;
GO`
    },
    {
      step: 5,
      title: "Indexes Overview",
      explanation: `Indexes are on-disk structures that allow SQL Server to locate rows quickly without scanning the entire table.\n• **Clustered Index** — Physically sorts the table data. One per table (usually the PRIMARY KEY).\n• **Non-Clustered Index** — A separate structure with pointers back to the data rows. Up to 999 per table.\n• **Unique Index** — Enforces uniqueness, automatically created by UNIQUE constraints.\n\nIndexes speed up SELECT queries but add overhead to INSERT/UPDATE/DELETE. Detailed coverage is in the Indexing topic.`,
      code: `-- Non-clustered index on a frequently searched column
CREATE NONCLUSTERED INDEX IX_Employees_LastName
    ON HR.Employees (LastName ASC);
GO

-- Composite index for queries filtering by department + hire date
CREATE NONCLUSTERED INDEX IX_Employees_Dept_Hire
    ON HR.Employees (DepartmentId, HireDate DESC);
GO

-- List all indexes on a table
SELECT i.name          AS IndexName,
       i.type_desc     AS IndexType,
       i.is_unique,
       STRING_AGG(c.name, ', ') WITHIN GROUP (ORDER BY ic.key_ordinal) AS Columns
FROM   sys.indexes           i
JOIN   sys.index_columns     ic ON i.object_id = ic.object_id AND i.index_id = ic.index_id
JOIN   sys.columns           c  ON ic.object_id = c.object_id AND ic.column_id = c.column_id
WHERE  OBJECT_NAME(i.object_id) = 'Employees'
GROUP  BY i.name, i.type_desc, i.is_unique;
GO`
    }
  ],
  keyTakeaways: [
    "Schemas group related objects and simplify permission management — prefer named schemas (HR, Finance) over the default dbo for large databases.",
    "Views virtualise complex queries and can hide sensitive columns; indexed views physically materialise aggregations for query acceleration.",
    "Stored procedures cache their execution plans and support input/output parameters — they are the standard way to encapsulate business logic in SQL Server.",
    "Triggers use the virtual INSERTED and DELETED tables to access before/after row values; they run synchronously inside the DML transaction.",
    "Every table should have a clustered index (usually the primary key); non-clustered indexes speed up lookups but increase write overhead."
  ],
  practiceQuestions: [
    mcq(
      "mssql-objects-q1",
      "Which virtual table is available inside an UPDATE trigger and contains the rows BEFORE the update was applied?",
      ["INSERTED", "DELETED", "UPDATED", "CHANGED"],
      1,
      "DELETED holds the old (before) version of rows. INSERTED holds the new (after) version. For UPDATE triggers both tables are populated simultaneously."
    ),
    mcq(
      "mssql-objects-q2",
      "How many clustered indexes can a single SQL Server table have?",
      ["0", "1", "Up to 999", "Unlimited"],
      1,
      "A table can have exactly one clustered index because the clustered index IS the table's physical data storage order. Non-clustered indexes can number up to 999."
    ),
    coding(
      "mssql-objects-q3",
      "Create a schema called 'Sales', a table 'Sales.Orders' (OrderId INT PK IDENTITY, CustomerId INT NOT NULL, OrderDate DATE DEFAULT GETDATE(), TotalAmount DECIMAL(12,2)), and a view 'Sales.vw_RecentOrders' that returns orders from the last 30 days.",
      `-- Create schema
CREATE SCHEMA Sales;
GO

-- Create table
CREATE TABLE Sales.Orders
(
    -- add columns here
);
GO

-- Create view
CREATE VIEW Sales.vw_RecentOrders
AS
    SELECT -- columns
    FROM   Sales.Orders
    WHERE  -- last 30 days condition;
GO`,
      `CREATE SCHEMA Sales;
GO

CREATE TABLE Sales.Orders
(
    OrderId     INT           NOT NULL IDENTITY(1,1) CONSTRAINT PK_Orders PRIMARY KEY,
    CustomerId  INT           NOT NULL,
    OrderDate   DATE          NOT NULL DEFAULT GETDATE(),
    TotalAmount DECIMAL(12,2) NOT NULL
);
GO

CREATE VIEW Sales.vw_RecentOrders
AS
    SELECT OrderId, CustomerId, OrderDate, TotalAmount
    FROM   Sales.Orders
    WHERE  OrderDate >= CAST(DATEADD(DAY, -30, GETDATE()) AS DATE);
GO`
    )
  ]
};

// ─── TOPIC 3: SQL Server Data Types ────────────────────────────────────────
const TOPIC_MSSQL_DATATYPES = {
  id: "mssql-datatypes",
  title: "SQL Server Data Types",
  courseId: "mssql",
  section: "basics",
  prev: "mssql-objects",
  next: "mssql-queries",
  introduction: `Choosing the correct data type for each column is one of the most important decisions in database design. The right type ensures data integrity, minimises storage, and enables efficient indexing. SQL Server provides a rich set of types: numeric (exact and approximate), character (Unicode and non-Unicode), date/time, binary, and special-purpose types like UNIQUEIDENTIFIER and XML. Understanding the differences between similar types (e.g., VARCHAR vs NVARCHAR, DATETIME vs DATETIME2) prevents subtle bugs and performance issues.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Choosing the Right Container",
    body: `Think of data types as different types of storage containers in a warehouse. You would not ship a single grain of rice in a shipping container (INT for a flag that only needs TINYINT), nor would you try to fit a car into a shoebox (VARCHAR(10) for a free-text description field). Choosing NVARCHAR instead of VARCHAR for a column that only stores ASCII digits is like buying insulated lunch boxes for dry goods — it works, but wastes space and money. Picking DATETIME2 over DATETIME is like upgrading from a wall clock to an atomic clock — more precision, more range, less storage.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Numeric Types",
      explanation: `SQL Server has two categories of numeric types:\n\n**Exact numerics** (store exactly what you specify):\n• TINYINT (0–255, 1 byte) → flags, age\n• SMALLINT (-32,768–32,767, 2 bytes) → small counters\n• INT (-2.1B–2.1B, 4 bytes) → standard IDs and counts\n• BIGINT (-9.2E18–9.2E18, 8 bytes) → row counts, transaction IDs\n• DECIMAL(p,s) / NUMERIC(p,s) → financial amounts (p = total digits, s = decimal places)\n• MONEY (4 decimal places, 8 bytes) / SMALLMONEY (4 bytes) → currency (use DECIMAL for modern code)\n\n**Approximate numerics** (IEEE 754 floating point — small rounding errors possible):\n• FLOAT(n) / REAL → scientific measurements; never use for money`,
      code: `CREATE TABLE NumericDemo
(
    TinyVal    TINYINT        NOT NULL,   -- 0 to 255
    SmallVal   SMALLINT       NOT NULL,   -- -32768 to 32767
    IntVal     INT            NOT NULL,   -- ~± 2.1 billion
    BigVal     BIGINT         NOT NULL,   -- ~± 9.2 quintillion
    ExactDec   DECIMAL(15,4)  NOT NULL,   -- 15 digits, 4 after decimal
    MoneyVal   MONEY          NOT NULL,   -- 4 decimal places
    FloatVal   FLOAT(53)      NOT NULL    -- double precision (~15 sig digits)
);
GO

-- Demonstration of DECIMAL precision vs FLOAT imprecision
DECLARE @d DECIMAL(18,10) = 0.1 + 0.2;
DECLARE @f FLOAT          = 0.1 + 0.2;

SELECT @d AS ExactDecimal,   -- 0.3000000000
       @f AS FloatResult;    -- 0.30000000000000004 (floating-point error)
GO`
    },
    {
      step: 2,
      title: "Character Types — Unicode vs Non-Unicode",
      explanation: `SQL Server has two families of string types:\n\n**Non-Unicode** (1 byte per character, limited character sets):\n• CHAR(n) — Fixed-length, always stores n bytes. Good for codes like country codes ('US', 'GB').\n• VARCHAR(n) — Variable-length up to n bytes. Max n = 8000 or VARCHAR(MAX) up to 2 GB.\n\n**Unicode** (2 bytes per char, stores any language):\n• NCHAR(n) — Fixed-length Unicode.\n• NVARCHAR(n) — Variable-length Unicode. Use for names, addresses, descriptions.\n• Prefix Unicode literals with N: N'héllo' not 'héllo'.\n\n**Rule of thumb:** Use NVARCHAR for user-visible text (names, descriptions). Use VARCHAR for codes, URLs, emails (ASCII-safe).`,
      code: `-- Demonstrating Unicode vs Non-Unicode
DECLARE @ascii  VARCHAR(20)  = 'Hello';
DECLARE @unicode NVARCHAR(20) = N'こんにちは';  -- Japanese "Hello"

SELECT LEN(@ascii)   AS AsciiLength,    -- 5
       DATALENGTH(@ascii)   AS AsciiBytes,     -- 5
       LEN(@unicode) AS UnicodeLength,  -- 5
       DATALENGTH(@unicode) AS UnicodeBytes;   -- 10 (2 bytes per char)
GO

-- Practical table with correct type choices
CREATE TABLE dbo.Contacts
(
    ContactId   INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    CountryCode CHAR(2)       NOT NULL,          -- Always 2 chars: 'US', 'GB'
    Email       VARCHAR(254)  NOT NULL UNIQUE,   -- ASCII only, standard max
    FullName    NVARCHAR(200) NOT NULL,           -- Unicode names
    Notes       NVARCHAR(MAX) NULL               -- Long Unicode text
);
GO`
    },
    {
      step: 3,
      title: "Date and Time Types",
      explanation: `SQL Server has evolved its date/time types over versions:\n\n| Type | Range | Accuracy | Storage |\n|------|-------|----------|---------|\n| DATE | 0001-01-01 to 9999-12-31 | 1 day | 3 bytes |\n| TIME(n) | 00:00:00 to 23:59:59.9999999 | 100ns | 3–5 bytes |\n| SMALLDATETIME | 1900-01-01 to 2079-06-06 | 1 minute | 4 bytes |\n| DATETIME | 1753-01-01 to 9999-12-31 | 3.33ms | 8 bytes |\n| DATETIME2(n) | 0001-01-01 to 9999-12-31 | 100ns | 6–8 bytes |\n| DATETIMEOFFSET | like DATETIME2 + timezone | 100ns | 8–10 bytes |\n\n**Best practice:** Use DATE for dates only, TIME for times only, DATETIME2(7) for timestamps, DATETIMEOFFSET for global apps. Avoid DATETIME and SMALLDATETIME in new code.`,
      code: `-- Comparing DATETIME vs DATETIME2
DECLARE @dt  DATETIME  = '2024-01-15 10:30:00.123';
DECLARE @dt2 DATETIME2 = '2024-01-15 10:30:00.1234567';

SELECT @dt  AS OldDatetime,   -- 2024-01-15 10:30:00.123
       @dt2 AS NewDatetime2;  -- 2024-01-15 10:30:00.1234567
GO

-- Useful date functions
SELECT GETDATE()       AS ServerNow_Legacy,   -- DATETIME
       SYSDATETIME()   AS ServerNow_Precise,  -- DATETIME2(7)
       SYSUTCDATETIME() AS ServerNow_UTC,
       SYSDATETIMEOFFSET() AS ServerNow_WithTZ,

       CAST(GETDATE() AS DATE)   AS TodayDate,
       CAST(GETDATE() AS TIME)   AS CurrentTime,

       DATEADD(DAY, 30, GETDATE())  AS ThirtyDaysLater,
       DATEDIFF(DAY, '2024-01-01', GETDATE()) AS DaysSinceNewYear,

       FORMAT(GETDATE(), 'dd-MMM-yyyy', 'en-GB') AS FormattedDate;
GO`
    },
    {
      step: 4,
      title: "Binary and Special Types",
      explanation: `**Binary types** store raw byte data:\n• BINARY(n) — Fixed-length binary.\n• VARBINARY(n) / VARBINARY(MAX) — Variable-length binary (up to 2 GB). Used for file storage, hashed passwords, encrypted data.\n• IMAGE — Deprecated; use VARBINARY(MAX).\n\n**Special types:**\n• UNIQUEIDENTIFIER — 16-byte GUID. Generated by NEWID() or NEWSEQUENTIALID(). Use as PK when merging data from multiple sources.\n• BIT — 1, 0, or NULL. Stored compactly (8 BIT columns share 1 byte).\n• XML — Stores well-formed XML with optional schema validation.\n• SQL_VARIANT — Can store values of different types (avoid unless necessary).\n• ROWVERSION / TIMESTAMP — Auto-incrementing binary stamp for optimistic concurrency.`,
      code: `-- UNIQUEIDENTIFIER as primary key
CREATE TABLE dbo.GlobalOrders
(
    OrderGuid    UNIQUEIDENTIFIER NOT NULL DEFAULT NEWSEQUENTIALID(),
    OrderNumber  VARCHAR(20)      NOT NULL,
    CreatedAt    DATETIME2(7)     NOT NULL DEFAULT SYSDATETIME(),
    IsActive     BIT              NOT NULL DEFAULT 1,
    FileData     VARBINARY(MAX)   NULL,    -- store small files
    Metadata     XML              NULL,    -- structured metadata
    CONSTRAINT PK_GlobalOrders PRIMARY KEY (OrderGuid)
);
GO

-- Hashing a password with VARBINARY (use HASHBYTES for demos only; use bcrypt in apps)
DECLARE @pwd NVARCHAR(100) = N'MySecureP@ssw0rd';
SELECT HASHBYTES('SHA2_256', @pwd) AS HashedPassword;
GO

-- XML data type with query
DECLARE @xml XML = '<order><id>1001</id><amount>250.00</amount></order>';
SELECT @xml.value('(/order/id)[1]',     'INT')          AS OrderId,
       @xml.value('(/order/amount)[1]', 'DECIMAL(10,2)') AS Amount;
GO`
    },
    {
      step: 5,
      title: "Type Conversion and Implicit Casting",
      explanation: `SQL Server automatically converts between compatible types (implicit conversion) but you should always use explicit conversion to avoid surprises and performance issues (implicit conversions on indexed columns prevent index seeks).\n\n**CAST** — ANSI standard: CAST(value AS type)\n**CONVERT** — SQL Server specific, allows style codes for date formatting: CONVERT(type, value, style)\n**TRY_CAST / TRY_CONVERT** — Return NULL instead of raising an error if conversion fails\n**PARSE / TRY_PARSE** — Convert string to date/number using culture-aware parsing`,
      code: `-- Explicit conversions
SELECT CAST(42 AS VARCHAR(10))          AS IntToString,    -- '42'
       CAST('3.14' AS DECIMAL(5,2))     AS StringToDecimal, -- 3.14
       CONVERT(VARCHAR(10), GETDATE(), 103) AS DateBritish, -- DD/MM/YYYY
       CONVERT(VARCHAR(10), GETDATE(), 120) AS DateISO;     -- YYYY-MM-DD
GO

-- Safe conversion — returns NULL instead of error
SELECT TRY_CAST('abc' AS INT)       AS SafeIntCast,  -- NULL
       TRY_CAST('123' AS INT)       AS GoodIntCast,  -- 123
       TRY_CONVERT(DATE, '32-13-2024', 103) AS BadDate; -- NULL
GO

-- Implicit conversion can break index seeks (avoid in WHERE clauses)
-- BAD:  WHERE IntColumn = '42'   -- SQL Server converts '42' to INT but can hide seek prevention
-- GOOD: WHERE IntColumn = 42

-- String to date with culture awareness
SELECT TRY_PARSE('15 janvier 2024' AS DATE USING 'fr-FR') AS FrenchDate;
GO`
    }
  ],
  keyTakeaways: [
    "Use DECIMAL(p,s) for monetary values — FLOAT and REAL are approximate and can introduce rounding errors in financial calculations.",
    "Prefix all Unicode string literals with N (e.g., N'text') and use NVARCHAR for any column that may store non-ASCII characters.",
    "Prefer DATETIME2(7) over DATETIME for new code — larger range, higher precision, and smaller storage.",
    "UNIQUEIDENTIFIER (GUID) is useful as a primary key when merging data from multiple databases; NEWSEQUENTIALID() avoids index fragmentation.",
    "Always use explicit CAST or CONVERT rather than relying on implicit conversion — implicit conversions on indexed columns can prevent index seeks."
  ],
  practiceQuestions: [
    mcq(
      "mssql-datatypes-q1",
      "Which data type should you use to store an employee's annual salary of up to $999,999,999.99 with exact precision?",
      ["FLOAT(53)", "MONEY", "DECIMAL(12,2)", "REAL"],
      2,
      "DECIMAL(12,2) stores exactly 12 total digits with 2 decimal places — perfect for currency. FLOAT and REAL are approximate and can introduce rounding errors. MONEY works but DECIMAL is preferred in modern code for its explicit precision."
    ),
    mcq(
      "mssql-datatypes-q2",
      "What is the key difference between VARCHAR(100) and NVARCHAR(100)?",
      [
        "VARCHAR stores up to 100 rows; NVARCHAR stores up to 100 characters",
        "VARCHAR uses 1 byte per character (non-Unicode); NVARCHAR uses 2 bytes per character (Unicode)",
        "VARCHAR is fixed-length; NVARCHAR is variable-length",
        "VARCHAR is faster for all queries; NVARCHAR should never be used"
      ],
      1,
      "NVARCHAR stores Unicode characters using 2 bytes each, allowing storage of any language. VARCHAR stores non-Unicode text using 1 byte per character. Both are variable-length (as opposed to CHAR/NCHAR which are fixed-length)."
    ),
    coding(
      "mssql-datatypes-q3",
      "Write a T-SQL snippet that demonstrates TRY_CAST by selecting three values: TRY_CAST of '123' as INT, TRY_CAST of 'abc' as INT, and TRY_CAST of '2024-13-01' as DATE. Show what each returns.",
      `SELECT TRY_CAST(/* value */ AS INT)  AS ValidInt,
       TRY_CAST(/* value */ AS INT)  AS InvalidInt,
       TRY_CAST(/* value */ AS DATE) AS InvalidDate;`,
      `SELECT TRY_CAST('123'        AS INT)  AS ValidInt,     -- Returns 123
       TRY_CAST('abc'        AS INT)  AS InvalidInt,   -- Returns NULL
       TRY_CAST('2024-13-01' AS DATE) AS InvalidDate;  -- Returns NULL (month 13 invalid)`
    )
  ]
};

// ─── TOPIC 4: T-SQL Queries (CRUD) ─────────────────────────────────────────
const TOPIC_MSSQL_QUERIES = {
  id: "mssql-queries",
  title: "T-SQL Queries (CRUD)",
  courseId: "mssql",
  section: "basics",
  prev: "mssql-datatypes",
  next: "mssql-joins",
  introduction: `CRUD — Create (INSERT), Read (SELECT), Update (UPDATE), Delete (DELETE) — are the four fundamental data manipulation operations in any database. T-SQL extends standard SQL with powerful variants: SELECT TOP instead of LIMIT, INSERT...SELECT for bulk inserts, UPDATE with JOIN for set-based updates, and the MERGE statement for atomic upsert (insert-or-update) operations. Mastering these operations with proper WHERE clauses and transaction awareness is essential for safe, performant data manipulation.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Librarian's Four Core Tasks",
    body: `A librarian performs four actions on books: (SELECT) Search the catalogue to find books matching criteria. (INSERT) Add new books to the catalogue and shelves. (UPDATE) Update a book's location or status when it moves. (DELETE) Remove decommissioned books from the catalogue. The MERGE statement is like a "smart intake process" — when a book arrives, if it's already in the catalogue update its details, otherwise add it as a new entry. All changes are recorded in a change log (transaction log) so they can be undone if a mistake is made.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "SELECT — Reading Data",
      explanation: `SELECT is the most used statement. T-SQL-specific features:\n• **TOP (n)** — Returns first n rows (optionally WITH TIES for tied values). Use ORDER BY to make it deterministic.\n• **TOP (n) PERCENT** — Returns top n% of rows.\n• **SELECT INTO** — Creates a new table from query results (useful for quick copies).\n• **DISTINCT** — Removes duplicate rows from the result.\n• **WHERE, GROUP BY, HAVING, ORDER BY** — Standard SQL clauses; ORDER BY is the only guarantee of row order.\n\nAlways specify an ORDER BY when using TOP, otherwise results are non-deterministic.`,
      code: `USE LearningDB;
GO

-- Setup: sample data
INSERT INTO HR.Departments (DepartmentName) VALUES ('Engineering'),('Finance'),('HR');
INSERT INTO HR.Employees (FirstName,LastName,Email,Salary,DepartmentId)
VALUES ('Alice','Smith','alice@corp.com',85000,1),
       ('Bob','Jones','bob@corp.com',92000,1),
       ('Carol','White','carol@corp.com',76000,2),
       ('Dave','Brown','dave@corp.com',68000,3),
       ('Eve','Davis','eve@corp.com',95000,1);
GO

-- TOP N rows ordered by salary
SELECT TOP 3 FirstName, LastName, Salary
FROM   HR.Employees
ORDER  BY Salary DESC;
GO

-- TOP WITH TIES — include all rows tied at the boundary
SELECT TOP 3 WITH TIES FirstName, Salary
FROM   HR.Employees
ORDER  BY Salary DESC;
GO

-- SELECT INTO — creates a backup table
SELECT * INTO HR.Employees_Backup_20240101
FROM   HR.Employees;
GO

-- Aggregation with GROUP BY and HAVING
SELECT   DepartmentId,
         COUNT(*)       AS HeadCount,
         AVG(Salary)    AS AvgSalary,
         MAX(Salary)    AS MaxSalary
FROM     HR.Employees
GROUP BY DepartmentId
HAVING   AVG(Salary) > 70000
ORDER BY AvgSalary DESC;
GO`
    },
    {
      step: 2,
      title: "INSERT — Adding Data",
      explanation: `T-SQL supports several INSERT forms:\n1. **Single-row** — INSERT INTO table (cols) VALUES (vals).\n2. **Multi-row** — One INSERT with multiple VALUE tuples (faster than many single inserts).\n3. **INSERT INTO...SELECT** — Insert results of a SELECT; no VALUES clause. Great for ETL/migration.\n4. **OUTPUT clause** — Returns the inserted rows, including IDENTITY-generated values.\n\nAlways list column names explicitly — omitting them makes your INSERT fragile to schema changes.`,
      code: `-- Single row insert
INSERT INTO HR.Departments (DepartmentName)
VALUES ('Marketing');
GO

-- Multi-row insert (single statement — one transaction, more efficient)
INSERT INTO HR.Employees (FirstName, LastName, Email, Salary, DepartmentId)
VALUES ('Frank', 'Miller', 'frank@corp.com', 72000, 4),
       ('Grace', 'Wilson', 'grace@corp.com', 88000, 4),
       ('Henry', 'Moore',  'henry@corp.com', 61000, 3);
GO

-- INSERT...SELECT (copy filtered rows to archive)
INSERT INTO HR.Employees_Backup_20240101 (FirstName, LastName, Email, Salary, DepartmentId, HireDate)
SELECT FirstName, LastName, Email, Salary, DepartmentId, HireDate
FROM   HR.Employees
WHERE  Salary > 80000;
GO

-- OUTPUT clause — capture generated IDENTITY values
INSERT INTO HR.Departments (DepartmentName)
OUTPUT INSERTED.DepartmentId, INSERTED.DepartmentName
VALUES ('Legal'), ('Operations');
GO`
    },
    {
      step: 3,
      title: "UPDATE — Modifying Data",
      explanation: `UPDATE modifies existing rows. T-SQL-specific enhancements:\n• **UPDATE with FROM/JOIN** — Join other tables to base the update on related data. Much cleaner than correlated subqueries.\n• **TOP in UPDATE** — Limits the number of rows updated per batch (useful for large table updates).\n• **OUTPUT clause** — Returns old and new values of updated rows (great for auditing).\n\nAlways include a WHERE clause unless you intentionally want to update every row. Use a SELECT with the same WHERE first to verify the target rows.`,
      code: `-- Basic UPDATE with WHERE
UPDATE HR.Employees
SET    Salary = Salary * 1.10   -- 10% raise
WHERE  DepartmentId = 1;        -- Engineering only
GO

-- UPDATE with JOIN — set salary based on department budget table
-- (demonstrates the FROM clause in UPDATE)
UPDATE e
SET    e.Salary = e.Salary * 1.05
FROM   HR.Employees   e
JOIN   HR.Departments d ON e.DepartmentId = d.DepartmentId
WHERE  d.DepartmentName = 'Finance';
GO

-- UPDATE with OUTPUT — capture what changed
UPDATE HR.Employees
SET    Salary = 75000
OUTPUT DELETED.EmployeeId,
       DELETED.Salary AS OldSalary,
       INSERTED.Salary AS NewSalary
WHERE  Email = 'carol@corp.com';
GO

-- Batched UPDATE to avoid long-running transactions on large tables
DECLARE @BatchSize INT = 1000;
DECLARE @Rows     INT = 1;

WHILE @Rows > 0
BEGIN
    UPDATE TOP (@BatchSize) HR.Employees
    SET    HireDate = CAST(HireDate AS DATE)  -- normalise
    WHERE  HireDate IS NOT NULL
      AND  CONVERT(TIME, HireDate) <> '00:00:00';

    SET @Rows = @@ROWCOUNT;
END;
GO`
    },
    {
      step: 4,
      title: "DELETE and TRUNCATE",
      explanation: `Two ways to remove rows:\n• **DELETE** — Removes rows one at a time, logs each deletion, fires triggers, respects FK constraints. Supports WHERE, TOP, JOIN, and OUTPUT.\n• **TRUNCATE TABLE** — Removes ALL rows in one operation, minimally logged, much faster. Cannot use WHERE, cannot be used when FKs reference the table, does not fire DML triggers.\n\nFor removing all rows from a large table, TRUNCATE is far faster. For removing specific rows or needing audit trails, use DELETE.`,
      code: `-- DELETE with WHERE — remove specific rows
DELETE FROM HR.Employees
WHERE  Salary < 60000;
GO

-- DELETE with OUTPUT — capture deleted rows before they're gone
DELETE FROM HR.Employees_Backup_20240101
OUTPUT DELETED.EmployeeId, DELETED.Email, DELETED.Salary
WHERE  EmployeeId NOT IN (SELECT EmployeeId FROM HR.Employees);
GO

-- DELETE with JOIN (remove employees in a deleted department)
DELETE e
FROM   HR.Employees e
JOIN   HR.Departments d ON e.DepartmentId = d.DepartmentId
WHERE  d.DepartmentName = 'Operations';
GO

-- TRUNCATE — fastest way to clear all rows
TRUNCATE TABLE HR.Employees_Backup_20240101;
GO

-- Verify: TRUNCATE resets IDENTITY if applicable (DELETE does not)
-- Note: TRUNCATE cannot be used if a FK references this table`
    },
    {
      step: 5,
      title: "MERGE — Upsert in One Statement",
      explanation: `MERGE performs INSERT, UPDATE, and DELETE in a single atomic statement based on whether a source row matches a target row. It is ideal for ETL processes and synchronising tables.\n\nSyntax:\n1. Specify the TARGET table.\n2. USING a source (table, subquery, or VALUES).\n3. ON — the match condition.\n4. WHEN MATCHED — what to do when source and target rows match (UPDATE or DELETE).\n5. WHEN NOT MATCHED BY TARGET — what to do when source row has no match (INSERT).\n6. WHEN NOT MATCHED BY SOURCE — what to do with target rows that have no match in source (DELETE).\n\nAlways end MERGE with a semicolon.`,
      code: `-- Staging table (incoming data from external system)
CREATE TABLE HR.EmployeeStaging
(
    EmployeeId INT          NOT NULL,
    FirstName  NVARCHAR(50) NOT NULL,
    LastName   NVARCHAR(50) NOT NULL,
    Salary     DECIMAL(12,2) NOT NULL
);
GO

INSERT INTO HR.EmployeeStaging VALUES
(1, 'Alice', 'Smith',  90000),  -- existing, salary changed
(2, 'Bob',   'Jones',  92000),  -- existing, unchanged
(99,'Ivan',  'Torres', 71000);  -- new employee
GO

-- MERGE: sync target from staging
MERGE HR.Employees AS target
USING HR.EmployeeStaging AS source
    ON target.EmployeeId = source.EmployeeId
WHEN MATCHED AND target.Salary <> source.Salary THEN
    UPDATE SET target.Salary    = source.Salary
WHEN NOT MATCHED BY TARGET THEN
    INSERT (FirstName, LastName, Email, Salary)
    VALUES (source.FirstName, source.LastName,
            LOWER(source.FirstName) + '@corp.com',
            source.Salary)
WHEN NOT MATCHED BY SOURCE THEN
    DELETE
OUTPUT $action AS MergeAction,
       COALESCE(INSERTED.EmployeeId, DELETED.EmployeeId) AS AffectedId;
GO`
    }
  ],
  keyTakeaways: [
    "Use SELECT TOP n WITH ORDER BY to get deterministic results; without ORDER BY, TOP returns an arbitrary set of rows.",
    "Multi-row INSERT (one statement, multiple VALUE tuples) is significantly faster than many individual INSERT statements.",
    "UPDATE...FROM with a JOIN is the preferred T-SQL pattern for updating rows based on related table data — cleaner and more efficient than correlated subqueries.",
    "TRUNCATE TABLE is much faster than DELETE for removing all rows, but it cannot target specific rows, does not fire DML triggers, and cannot be used when FK constraints reference the table.",
    "MERGE atomically handles INSERT/UPDATE/DELETE in one statement — ideal for ETL synchronisation, but always end with a semicolon and test WHEN NOT MATCHED BY SOURCE carefully to avoid accidental deletes."
  ],
  practiceQuestions: [
    mcq(
      "mssql-queries-q1",
      "What is the key difference between DELETE and TRUNCATE TABLE in SQL Server?",
      [
        "DELETE is faster; TRUNCATE logs every row",
        "TRUNCATE removes all rows with minimal logging and cannot use WHERE; DELETE logs each row and supports WHERE",
        "DELETE resets the IDENTITY counter; TRUNCATE does not",
        "TRUNCATE fires DML triggers; DELETE does not"
      ],
      1,
      "TRUNCATE TABLE is minimally logged (logs only page deallocations) making it much faster for full-table clears, but it does not support WHERE clauses and cannot fire DML triggers. DELETE logs each individual row deletion and supports WHERE, OUTPUT, and triggers. TRUNCATE (not DELETE) resets the IDENTITY counter."
    ),
    mcq(
      "mssql-queries-q2",
      "In a MERGE statement, which clause handles the case where a row exists in the TARGET but NOT in the SOURCE?",
      ["WHEN NOT MATCHED BY TARGET", "WHEN MATCHED", "WHEN NOT MATCHED BY SOURCE", "WHEN UNMATCHED"],
      2,
      "WHEN NOT MATCHED BY SOURCE handles target rows that have no corresponding row in the source — typically used to DELETE rows from the target that are no longer in the source. WHEN NOT MATCHED BY TARGET handles new rows in the source that don't exist in the target (INSERT)."
    ),
    coding(
      "mssql-queries-q3",
      "Write a T-SQL script that: (1) inserts three products into a Products table (ProductId INT IDENTITY PK, ProductName NVARCHAR(100), Price DECIMAL(10,2), Stock INT), (2) updates the price of 'Laptop' to 1299.99, and (3) selects the top 2 most expensive products.",
      `-- Create table first
CREATE TABLE dbo.Products
(
    ProductId   INT            NOT NULL IDENTITY(1,1) PRIMARY KEY,
    ProductName NVARCHAR(100)  NOT NULL,
    Price       DECIMAL(10,2)  NOT NULL,
    Stock       INT            NOT NULL DEFAULT 0
);
GO

-- Insert three products
INSERT INTO dbo.Products (ProductName, Price, Stock)
VALUES /* ... */;
GO

-- Update Laptop price
UPDATE dbo.Products
SET    Price = /* ... */
WHERE  ProductName = /* ... */;
GO

-- Top 2 most expensive
SELECT /* ... */;
GO`,
      `CREATE TABLE dbo.Products
(
    ProductId   INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    ProductName NVARCHAR(100) NOT NULL,
    Price       DECIMAL(10,2) NOT NULL,
    Stock       INT           NOT NULL DEFAULT 0
);
GO

INSERT INTO dbo.Products (ProductName, Price, Stock)
VALUES ('Laptop',   999.99, 50),
       ('Mouse',     29.99, 200),
       ('Monitor',  349.99, 75);
GO

UPDATE dbo.Products
SET    Price = 1299.99
WHERE  ProductName = 'Laptop';
GO

SELECT TOP 2 ProductId, ProductName, Price, Stock
FROM   dbo.Products
ORDER  BY Price DESC;
GO`
    )
  ]
};

// ─── TOPIC 5: SQL Server Joins ─────────────────────────────────────────────
const TOPIC_MSSQL_JOINS = {
  id: "mssql-joins",
  title: "SQL Server Joins",
  courseId: "mssql",
  section: "core",
  prev: "mssql-queries",
  next: "mssql-advanced",
  introduction: `Joins combine rows from two or more tables based on a related column. SQL Server supports all standard join types (INNER, LEFT, RIGHT, FULL OUTER, CROSS, SELF) plus the powerful T-SQL-specific APPLY operator (CROSS APPLY and OUTER APPLY) which allows calling a table-valued function or subquery for each row of the outer table. Understanding join types, their NULL-handling behaviour, and performance implications is critical for writing correct and efficient queries.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Matching Records Across Filing Cabinets",
    body: `Imagine you have two filing cabinets: one with Customer files and one with Order files. INNER JOIN is a strict HR manager who only reports on customers who have placed at least one order — unmatched records from either side are ignored. LEFT JOIN is a customer-first report — every customer appears, even those with no orders (their order columns are blank). RIGHT JOIN flips it — every order appears even if the customer record is missing. FULL OUTER JOIN is an auditor's report — every record from both cabinets appears. CROSS JOIN is a "pair everyone with everyone" matrix used for generating combinations. SELF JOIN is comparing a filing cabinet to itself — finding employees who share the same manager.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "INNER JOIN and LEFT/RIGHT JOIN",
      explanation: `**INNER JOIN** returns only rows where the join condition matches in BOTH tables. Rows with no match are excluded.\n\n**LEFT JOIN (LEFT OUTER JOIN)** returns ALL rows from the left table, with matching rows from the right table. Where there is no match, right-side columns are NULL.\n\n**RIGHT JOIN** is the mirror of LEFT JOIN — all rows from the right table, NULLs for unmatched left-side columns.\n\nPrefer LEFT JOIN over RIGHT JOIN for readability — you can always rewrite a RIGHT JOIN as a LEFT JOIN by reversing the table order.`,
      code: `USE LearningDB;
GO

-- INNER JOIN: only employees who have a department
SELECT e.FirstName, e.LastName, d.DepartmentName
FROM   HR.Employees   e
INNER  JOIN HR.Departments d ON e.DepartmentId = d.DepartmentId
ORDER  BY d.DepartmentName, e.LastName;
GO

-- LEFT JOIN: all employees, even those without a department
SELECT e.FirstName, e.LastName,
       ISNULL(d.DepartmentName, 'No Department') AS Department
FROM   HR.Employees   e
LEFT   JOIN HR.Departments d ON e.DepartmentId = d.DepartmentId
ORDER  BY e.LastName;
GO

-- Find employees WITHOUT a department (unmatched rows pattern)
SELECT e.FirstName, e.LastName
FROM   HR.Employees   e
LEFT   JOIN HR.Departments d ON e.DepartmentId = d.DepartmentId
WHERE  d.DepartmentId IS NULL;
GO`
    },
    {
      step: 2,
      title: "FULL OUTER JOIN and CROSS JOIN",
      explanation: `**FULL OUTER JOIN** returns ALL rows from BOTH tables. Where there is no match on either side, the missing columns are NULL. Useful for finding unmatched records in either table during data reconciliation.\n\n**CROSS JOIN** returns the Cartesian product — every row from the left table paired with every row from the right table. With m left rows and n right rows, the result has m × n rows. Useful for generating test data, date/time grids, or combination matrices. Never use CROSS JOIN on large tables without a WHERE clause — the result set can be enormous.`,
      code: `-- FULL OUTER JOIN: all employees AND all departments
SELECT ISNULL(e.FirstName + ' ' + e.LastName, '(No Employee)') AS Employee,
       ISNULL(d.DepartmentName, '(No Department)')              AS Department
FROM   HR.Employees   e
FULL   OUTER JOIN HR.Departments d ON e.DepartmentId = d.DepartmentId
ORDER  BY Department, Employee;
GO

-- CROSS JOIN: generate a grid of all employees x all departments
SELECT e.FirstName, e.LastName, d.DepartmentName
FROM   HR.Employees   e
CROSS  JOIN HR.Departments d
ORDER  BY e.LastName, d.DepartmentName;
GO

-- Practical CROSS JOIN: generate a date series for the current year
WITH Numbers AS
(
    SELECT TOP 365 ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) - 1 AS N
    FROM   sys.all_columns
)
SELECT CAST(DATEADD(DAY, N, '2024-01-01') AS DATE) AS CalendarDate
FROM   Numbers;
GO`
    },
    {
      step: 3,
      title: "SELF JOIN",
      explanation: `A **SELF JOIN** joins a table to itself by aliasing it with two different names. Classic use cases:\n• Finding an employee's manager (both are rows in the same Employees table).\n• Comparing rows within the same table (e.g., find all pairs of employees in the same department).\n• Hierarchical data traversal (though recursive CTEs are often cleaner for deep hierarchies).\n\nAlways use meaningful aliases to distinguish the two instances of the same table.`,
      code: `-- Self-join: show each employee with their manager's name
SELECT e.FirstName + ' ' + e.LastName AS Employee,
       ISNULL(m.FirstName + ' ' + m.LastName, 'No Manager') AS Manager,
       e.Salary
FROM   HR.Employees e
LEFT   JOIN HR.Employees m ON e.ManagerId = m.EmployeeId
ORDER  BY Manager, Employee;
GO

-- Self-join: find pairs of employees with the same department
SELECT e1.FirstName + ' ' + e1.LastName AS Employee1,
       e2.FirstName + ' ' + e2.LastName AS Employee2,
       e1.DepartmentId
FROM   HR.Employees e1
JOIN   HR.Employees e2 ON e1.DepartmentId = e2.DepartmentId
                       AND e1.EmployeeId  < e2.EmployeeId
ORDER  BY e1.DepartmentId;
GO`
    },
    {
      step: 4,
      title: "CROSS APPLY and OUTER APPLY",
      explanation: `The **APPLY** operator is a T-SQL extension. It invokes a table-valued expression (subquery or TVF) **for each row** of the outer table — like a correlated subquery that returns multiple rows and columns.\n\n• **CROSS APPLY** — Like INNER JOIN: only returns outer rows where the right-side expression returns at least one row.\n• **OUTER APPLY** — Like LEFT JOIN: returns all outer rows; NULLs if the right side returns no rows.\n\nAPPLY is ideal for calling inline table-valued functions row-by-row or retrieving the top-N related rows per group efficiently.`,
      code: `-- CROSS APPLY: get the 2 highest-paid employees per department
SELECT d.DepartmentName, e.FirstName, e.LastName, e.Salary
FROM   HR.Departments d
CROSS  APPLY
(
    SELECT TOP 2 FirstName, LastName, Salary
    FROM   HR.Employees
    WHERE  DepartmentId = d.DepartmentId
    ORDER  BY Salary DESC
) e
ORDER  BY d.DepartmentName, e.Salary DESC;
GO

-- OUTER APPLY: same but includes departments with no employees (NULLs)
SELECT d.DepartmentName,
       ISNULL(e.FirstName, 'N/A') AS FirstName,
       e.Salary
FROM   HR.Departments d
OUTER  APPLY
(
    SELECT TOP 1 FirstName, Salary
    FROM   HR.Employees
    WHERE  DepartmentId = d.DepartmentId
    ORDER  BY Salary DESC
) e
ORDER  BY d.DepartmentName;
GO`
    },
    {
      step: 5,
      title: "Join Performance Tips",
      explanation: `Join performance depends heavily on indexes and statistics:\n1. **Index join columns** — The ON condition columns should be indexed.\n2. **SARGable predicates** — Avoid functions on join/filter columns (e.g., use HireDate >= '2024-01-01' AND HireDate < '2025-01-01' instead of YEAR(HireDate) = 2024).\n3. **Avoid SELECT *** — Fetching only needed columns reduces I/O and enables covering indexes.\n4. **Statistics** — Keep statistics up to date via UPDATE STATISTICS for accurate cardinality estimates.\n5. **Join type in plan** — Hash Join suits large unsorted sets; Nested Loops suits small inner sets; Merge Join suits pre-sorted inputs.`,
      code: `-- SARGable vs non-SARGable filter
-- NON-SARGable (function on column prevents index seek):
SELECT * FROM HR.Employees WHERE YEAR(HireDate) = 2024;

-- SARGable equivalent:
SELECT * FROM HR.Employees
WHERE  HireDate >= '2024-01-01' AND HireDate < '2025-01-01';
GO

-- Check execution plan join type
SELECT e.FirstName, e.LastName, d.DepartmentName
FROM   HR.Employees   e
JOIN   HR.Departments d ON e.DepartmentId = d.DepartmentId
OPTION (RECOMPILE);
GO

-- Update statistics
UPDATE STATISTICS HR.Employees;
UPDATE STATISTICS HR.Departments;
GO`
    }
  ],
  keyTakeaways: [
    "INNER JOIN returns only matched rows; LEFT JOIN returns all left-table rows with NULLs for unmatched right-side columns — use the NULL-check pattern (WHERE right.id IS NULL) to find unmatched rows.",
    "FULL OUTER JOIN is useful for data reconciliation when you need to see unmatched rows from both tables simultaneously.",
    "CROSS APPLY and OUTER APPLY are T-SQL extensions that invoke a table-valued expression per outer row — essential for top-N-per-group queries and calling table-valued functions.",
    "Avoid functions on join/filter columns (non-SARGable predicates) as they prevent index seeks and cause full scans.",
    "SQL Server's query optimiser automatically selects Nested Loops, Hash Join, or Merge Join based on row estimates; keeping statistics up to date ensures the best plan is chosen."
  ],
  practiceQuestions: [
    mcq(
      "mssql-joins-q1",
      "Which join type returns ALL rows from both tables, with NULLs where there is no match on either side?",
      ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "FULL OUTER JOIN"],
      3,
      "FULL OUTER JOIN combines the results of both LEFT and RIGHT joins, returning all rows from both tables and placing NULLs where no match exists on either side."
    ),
    mcq(
      "mssql-joins-q2",
      "What is the difference between CROSS APPLY and OUTER APPLY?",
      [
        "CROSS APPLY is faster; OUTER APPLY is more accurate",
        "CROSS APPLY excludes outer rows where the right-side returns no rows; OUTER APPLY includes them with NULLs",
        "CROSS APPLY works with views; OUTER APPLY works with functions only",
        "They are identical"
      ],
      1,
      "CROSS APPLY behaves like INNER JOIN — if the right-side expression returns no rows for an outer row, that outer row is excluded. OUTER APPLY behaves like LEFT JOIN — outer rows are always included, with NULLs if the right side returns nothing."
    ),
    coding(
      "mssql-joins-q3",
      "Write a query using LEFT JOIN to list all departments and the count of employees in each. Departments with no employees should show 0.",
      `SELECT d.DepartmentName,
       /* count employees */ AS EmployeeCount
FROM   HR.Departments d
/* join type */ HR.Employees e ON /* condition */
GROUP  BY d.DepartmentName
ORDER  BY EmployeeCount DESC;`,
      `SELECT d.DepartmentName,
       COUNT(e.EmployeeId) AS EmployeeCount
FROM   HR.Departments d
LEFT   JOIN HR.Employees e ON d.DepartmentId = e.DepartmentId
GROUP  BY d.DepartmentName
ORDER  BY EmployeeCount DESC;
GO`
    )
  ]
};

// ─── TOPIC 6: Advanced T-SQL Concepts ──────────────────────────────────────
const TOPIC_MSSQL_ADVANCED = {
  id: "mssql-advanced",
  title: "Advanced T-SQL Concepts",
  courseId: "mssql",
  section: "core",
  prev: "mssql-joins",
  next: "mssql-sprocs",
  introduction: `Beyond basic CRUD, T-SQL offers powerful constructs for complex data processing. Common Table Expressions (CTEs) make recursive and multi-step queries readable. Window Functions compute aggregates and rankings over a sliding frame without collapsing rows. Transactions ensure multi-statement operations are atomic. Table Partitioning splits large tables across filegroups for manageability. Execution Plans are the roadmap SQL Server follows to execute a query — reading them is the key to query optimisation.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Factory Production Line",
    body: `A CTE is like a temporary conveyor belt section in a factory — you set it up, work with it for one production run, then it disappears. Window Functions are quality control inspectors who evaluate each product on the belt without stopping the belt (they compute values per row without grouping). A transaction is the factory's all-or-nothing rule: either ALL steps of assembling a product complete successfully (COMMIT) or the half-built product is scrapped and the line resets (ROLLBACK). An execution plan is the factory's blueprints — it shows exactly which machines run in which order, helping engineers spot bottlenecks.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Common Table Expressions (CTEs)",
      explanation: `A **CTE** (WITH clause) is a named temporary result set that exists only for the duration of the query. Benefits:\n• Improves readability by breaking complex queries into named parts.\n• Enables **recursive queries** for hierarchical data like org charts.\n• Can be referenced multiple times within the same query.\n\nA recursive CTE has two parts: the **anchor member** (base case) and the **recursive member** (references the CTE by name). Use OPTION (MAXRECURSION n) to limit depth.`,
      code: `USE LearningDB;
GO

-- Multi-step CTE
WITH DeptSalary AS
(
    SELECT DepartmentId,
           AVG(Salary)   AS AvgSalary,
           COUNT(*)      AS HeadCount
    FROM   HR.Employees
    GROUP  BY DepartmentId
),
HighValueDepts AS
(
    SELECT ds.DepartmentId, ds.AvgSalary, ds.HeadCount, d.DepartmentName
    FROM   DeptSalary    ds
    JOIN   HR.Departments d ON ds.DepartmentId = d.DepartmentId
    WHERE  ds.AvgSalary > 75000
)
SELECT DepartmentName, AvgSalary, HeadCount
FROM   HighValueDepts
ORDER  BY AvgSalary DESC;
GO

-- Recursive CTE: employee hierarchy
WITH OrgChart AS
(
    SELECT EmployeeId, FirstName, ManagerId, 0 AS Level
    FROM   HR.Employees
    WHERE  ManagerId IS NULL   -- anchor: top-level
    UNION ALL
    SELECT e.EmployeeId, e.FirstName, e.ManagerId, oc.Level + 1
    FROM   HR.Employees e
    JOIN   OrgChart    oc ON e.ManagerId = oc.EmployeeId  -- recursive member
)
SELECT REPLICATE('  ', Level) + FirstName AS OrgStructure, Level
FROM   OrgChart
ORDER  BY Level, FirstName
OPTION (MAXRECURSION 10);
GO`
    },
    {
      step: 2,
      title: "Window Functions",
      explanation: `Window functions compute a value for each row based on a **window** (partition + ordering) without reducing the number of rows.\n\nKey functions:\n• **ROW_NUMBER()** — Unique sequential integer per partition.\n• **RANK()** — Rank with gaps on ties (1,1,3).\n• **DENSE_RANK()** — Rank without gaps on ties (1,1,2).\n• **NTILE(n)** — Divides rows into n buckets.\n• **LAG(col,n) / LEAD(col,n)** — Access values from rows before/after.\n• **SUM/AVG OVER (...)** — Running totals, moving averages.`,
      code: `-- Ranking employees by salary within each department
SELECT FirstName, LastName, DepartmentId, Salary,
       ROW_NUMBER()  OVER (PARTITION BY DepartmentId ORDER BY Salary DESC) AS RowNum,
       RANK()        OVER (PARTITION BY DepartmentId ORDER BY Salary DESC) AS Rank,
       DENSE_RANK()  OVER (PARTITION BY DepartmentId ORDER BY Salary DESC) AS DenseRank,
       NTILE(4)      OVER (ORDER BY Salary DESC)                           AS SalaryQuartile
FROM   HR.Employees
ORDER  BY DepartmentId, Salary DESC;
GO

-- LAG and LEAD: salary comparison
SELECT FirstName, Salary,
       LAG(Salary, 1, 0)  OVER (PARTITION BY DepartmentId ORDER BY Salary) AS PrevSalary,
       LEAD(Salary, 1, 0) OVER (PARTITION BY DepartmentId ORDER BY Salary) AS NextSalary,
       Salary - LAG(Salary, 1, 0) OVER (PARTITION BY DepartmentId ORDER BY Salary) AS Diff
FROM   HR.Employees
ORDER  BY DepartmentId, Salary;
GO

-- Running total
SELECT FirstName, Salary,
       SUM(Salary) OVER (ORDER BY EmployeeId
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS RunningTotal
FROM   HR.Employees;
GO`
    },
    {
      step: 3,
      title: "Transactions — BEGIN TRAN, COMMIT, ROLLBACK",
      explanation: `A **transaction** is a unit of work that is either fully completed (COMMIT) or fully undone (ROLLBACK). SQL Server transactions follow ACID properties:\n• **Atomicity** — All or nothing.\n• **Consistency** — Database moves between valid states.\n• **Isolation** — Uncommitted changes are not visible to other sessions.\n• **Durability** — Committed changes survive crashes.\n\nWrap multi-statement DML in explicit transactions with TRY/CATCH and always check XACT_STATE() before rolling back.`,
      code: `-- Explicit transaction with TRY/CATCH
BEGIN TRANSACTION;
BEGIN TRY
    UPDATE HR.Employees SET Salary = Salary - 5000 WHERE EmployeeId = 1;
    UPDATE HR.Employees SET Salary = Salary + 5000 WHERE EmployeeId = 2;

    IF EXISTS (SELECT 1 FROM HR.Employees WHERE Salary < 0)
        THROW 50001, 'Salary cannot be negative', 1;

    COMMIT TRANSACTION;
    PRINT 'Transaction committed.';
END TRY
BEGIN CATCH
    IF XACT_STATE() <> 0
        ROLLBACK TRANSACTION;
    PRINT 'Rolled back: ' + ERROR_MESSAGE();
END CATCH;
GO

-- SAVE TRANSACTION: partial rollback
BEGIN TRANSACTION;
    INSERT INTO HR.Departments (DepartmentName) VALUES ('Temp1');
    SAVE TRANSACTION SavePoint1;
    INSERT INTO HR.Departments (DepartmentName) VALUES ('Temp2');
    ROLLBACK TRANSACTION SavePoint1;  -- only Temp2 insert is undone
COMMIT TRANSACTION;
GO`
    },
    {
      step: 4,
      title: "Query Optimisation and Execution Plans",
      explanation: `The **execution plan** shows SQL Server's step-by-step instructions for a query. Two types:\n• **Estimated plan** (Ctrl+L) — No execution needed.\n• **Actual plan** (Ctrl+M then execute) — Real row counts vs estimates.\n\nKey operators:\n• **Index Seek** — Efficient B-tree navigation.\n• **Index/Table Scan** — Reads every row; flag for large tables.\n• **Key Lookup** — Non-clustered index used, then extra columns fetched from clustered index. Fix with INCLUDE.\n• **Hash Match** — Large unsorted joins; can spill to tempdb.\n• **Sort** — Expensive; match ORDER BY to an index.`,
      code: `SET STATISTICS IO ON;
SET STATISTICS TIME ON;
GO

SELECT e.FirstName, e.LastName, d.DepartmentName, e.Salary
FROM   HR.Employees   e
JOIN   HR.Departments d ON e.DepartmentId = d.DepartmentId
WHERE  e.Salary > 80000
ORDER  BY e.Salary DESC;
GO

SET STATISTICS IO OFF;
SET STATISTICS TIME OFF;
GO

-- Top expensive queries from plan cache
SELECT TOP 10
       qs.total_elapsed_time / qs.execution_count AS AvgElapsedUs,
       qs.execution_count,
       SUBSTRING(qt.text, 1, 120) AS QueryText
FROM   sys.dm_exec_query_stats   qs
CROSS  APPLY sys.dm_exec_sql_text(qs.sql_handle) qt
ORDER  BY AvgElapsedUs DESC;
GO`
    },
    {
      step: 5,
      title: "Table Partitioning",
      explanation: `**Table partitioning** splits a large table's data across filegroups based on a partition column (usually a date). Benefits:\n• **Manageability** — Bulk load and archive data partition-by-partition.\n• **Query performance** — Partition elimination skips irrelevant partitions.\n• **Maintenance** — Rebuild only the affected partition's indexes.\n\nSteps: create a PARTITION FUNCTION → PARTITION SCHEME → table ON the scheme.`,
      code: `-- Partition function: split by year
CREATE PARTITION FUNCTION pf_ByYear (INT)
AS RANGE RIGHT FOR VALUES (2021, 2022, 2023, 2024);
GO

-- Partition scheme: all to PRIMARY
CREATE PARTITION SCHEME ps_ByYear
AS PARTITION pf_ByYear ALL TO ([PRIMARY]);
GO

-- Partitioned table
CREATE TABLE dbo.SalesHistory
(
    SaleId   BIGINT        NOT NULL,
    SaleYear INT           NOT NULL,
    Amount   DECIMAL(12,2) NOT NULL,
    CONSTRAINT PK_SalesHistory PRIMARY KEY (SaleId, SaleYear)
) ON ps_ByYear (SaleYear);
GO

-- Check partition row counts
SELECT p.partition_number, p.rows
FROM   sys.partitions p
JOIN   sys.tables     t ON p.object_id = t.object_id
WHERE  t.name = 'SalesHistory'
ORDER  BY p.partition_number;
GO`
    }
  ],
  keyTakeaways: [
    "CTEs (WITH clause) improve readability and enable recursive queries; they exist only for the duration of the single query that follows them.",
    "Window functions (ROW_NUMBER, RANK, LAG, LEAD, running SUM) compute values per row within a partition without collapsing rows like GROUP BY does.",
    "Always wrap multi-statement DML in explicit transactions with TRY/CATCH and ROLLBACK in the CATCH block to maintain data integrity.",
    "Read execution plans to identify Index Scans, Key Lookups (resolve with covering indexes), and unexpected Sort operators.",
    "Table partitioning improves manageability and query performance for very large tables by allowing partition elimination in filtered queries."
  ],
  practiceQuestions: [
    mcq(
      "mssql-advanced-q1",
      "Which window function returns unique sequential integers per partition with no ties?",
      ["RANK()", "DENSE_RANK()", "ROW_NUMBER()", "NTILE(4)"],
      2,
      "ROW_NUMBER() always assigns a unique sequential integer — even when two rows have identical ORDER BY values, they get different numbers. RANK() assigns the same number to ties but leaves gaps, DENSE_RANK() assigns same numbers without gaps."
    ),
    mcq(
      "mssql-advanced-q2",
      "In a recursive CTE, what is the 'anchor member'?",
      [
        "The part of the CTE that references itself",
        "The base case SELECT that does NOT reference the CTE",
        "The OPTION (MAXRECURSION) clause",
        "The final SELECT outside the CTE"
      ],
      1,
      "The anchor member is the non-recursive part — it returns the initial set of rows. The recursive member then JOINs the CTE to itself to find the next level, repeating until no more rows are returned."
    ),
    coding(
      "mssql-advanced-q3",
      "Write a query using a CTE 'RankedEmployees' that ranks employees within each department by salary (highest = rank 1), then selects only the top-ranked employee per department.",
      `WITH RankedEmployees AS
(
    SELECT FirstName, LastName, DepartmentId, Salary,
           /* ranking */ AS SalaryRank
    FROM   HR.Employees
)
SELECT FirstName, LastName, DepartmentId, Salary
FROM   RankedEmployees
WHERE  /* rank 1 only */;`,
      `WITH RankedEmployees AS
(
    SELECT FirstName, LastName, DepartmentId, Salary,
           ROW_NUMBER() OVER (PARTITION BY DepartmentId ORDER BY Salary DESC) AS SalaryRank
    FROM   HR.Employees
)
SELECT FirstName, LastName, DepartmentId, Salary
FROM   RankedEmployees
WHERE  SalaryRank = 1
ORDER  BY DepartmentId;
GO`
    )
  ]
};

// ─── TOPIC 7: Stored Procedures & Functions ─────────────────────────────────
const TOPIC_MSSQL_SPROCS = {
  id: "mssql-sprocs",
  title: "Stored Procedures & Functions",
  courseId: "mssql",
  section: "core",
  prev: "mssql-advanced",
  next: "mssql-indexes",
  introduction: `Stored procedures and user-defined functions are the primary ways to encapsulate reusable T-SQL logic in SQL Server. Procedures support full DML, DDL, transactions, error handling, and output parameters. Functions are more restricted but can be used directly in SELECT statements. Together, they enable database-side business logic, parameterised queries (protecting against SQL injection), and plan caching (avoiding repeated compilation overhead).`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Restaurant Kitchen vs Ordering Counter",
    body: `A stored procedure is like a trained chef in a restaurant kitchen — you call the chef by name, hand them ingredients (parameters), and they perform a series of complex steps then hand back results. You do not need to know how the kitchen works. A scalar function is like a calculator on the counter — you hand it numbers, it immediately returns one answer. A table-valued function is like a salad bar — you request a specific configuration and it returns a whole tray of items. sp_executesql is like a standardised order form — parameterised, safe, and reusable.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Creating and Executing Stored Procedures",
      explanation: `Best practices for stored procedures:\n• Use schema prefix: CREATE PROCEDURE HR.usp_ProcName.\n• Always include SET NOCOUNT ON.\n• Use ALTER PROCEDURE (not DROP/CREATE) to preserve permissions.\n• Prefix with usp_ to distinguish from system procedures.\n\nProcedures support **input parameters**, **output parameters** (OUTPUT keyword), and **return codes** (RETURN n — 0 = success by convention).`,
      code: `USE LearningDB;
GO

CREATE PROCEDURE HR.usp_UpsertEmployee
    @EmployeeId  INT            = NULL OUTPUT,
    @FirstName   NVARCHAR(50),
    @LastName    NVARCHAR(50),
    @Email       NVARCHAR(100),
    @Salary      DECIMAL(12,2),
    @DeptName    NVARCHAR(100)  = NULL
AS
BEGIN
    SET NOCOUNT ON;

    DECLARE @DeptId INT;
    SELECT @DeptId = DepartmentId FROM HR.Departments
    WHERE  DepartmentName = @DeptName;

    IF @EmployeeId IS NULL
    BEGIN
        INSERT INTO HR.Employees (FirstName, LastName, Email, Salary, DepartmentId)
        VALUES (@FirstName, @LastName, @Email, @Salary, @DeptId);
        SET @EmployeeId = SCOPE_IDENTITY();
    END
    ELSE
    BEGIN
        UPDATE HR.Employees
        SET    FirstName = @FirstName, LastName = @LastName,
               Email = @Email, Salary = @Salary, DepartmentId = @DeptId
        WHERE  EmployeeId = @EmployeeId;
    END;
END;
GO

DECLARE @NewId INT;
EXEC HR.usp_UpsertEmployee
    @EmployeeId = @NewId OUTPUT,
    @FirstName  = 'Irene', @LastName = 'Ko',
    @Email      = 'irene@corp.com', @Salary = 83000,
    @DeptName   = 'Engineering';
PRINT 'New EmployeeId: ' + CAST(@NewId AS NVARCHAR(10));
GO`
    },
    {
      step: 2,
      title: "TRY/CATCH Error Handling in Procedures",
      explanation: `SQL Server's TRY/CATCH works like exception handling in C#. Error information functions inside CATCH:\n• **ERROR_NUMBER()** — SQL Server error number.\n• **ERROR_MESSAGE()** — Descriptive text.\n• **ERROR_SEVERITY()** — 0–25 severity.\n• **ERROR_LINE()** — Line where error occurred.\n\n**THROW** (SQL 2012+) re-raises or raises custom errors. Always re-throw or log errors in production procedures. Check XACT_STATE() before rolling back — a value of -1 means the transaction is uncommittable.`,
      code: `CREATE TABLE dbo.ErrorLog
(
    LogId        INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    ErrorNumber  INT           NOT NULL,
    ErrorMessage NVARCHAR(MAX) NOT NULL,
    ErrorLine    INT           NULL,
    OccurredAt   DATETIME2(7)  NOT NULL DEFAULT SYSDATETIME()
);
GO

CREATE PROCEDURE HR.usp_TransferEmployee
    @EmployeeId  INT,
    @NewDeptName NVARCHAR(100)
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRANSACTION;
    BEGIN TRY
        DECLARE @NewDeptId INT;
        SELECT @NewDeptId = DepartmentId FROM HR.Departments
        WHERE  DepartmentName = @NewDeptName;

        IF @NewDeptId IS NULL
            THROW 50010, 'Department not found.', 1;

        UPDATE HR.Employees SET DepartmentId = @NewDeptId
        WHERE  EmployeeId = @EmployeeId;

        IF @@ROWCOUNT = 0
            THROW 50011, 'Employee not found.', 1;

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;

        INSERT INTO dbo.ErrorLog (ErrorNumber, ErrorMessage, ErrorLine)
        VALUES (ERROR_NUMBER(), ERROR_MESSAGE(), ERROR_LINE());

        THROW;
    END CATCH;
END;
GO`
    },
    {
      step: 3,
      title: "Scalar and Table-Valued Functions",
      explanation: `**Scalar functions** return a single value and can be used in any expression. They are compiled per row and can hurt performance on large data sets when used in WHERE clauses.\n\n**Inline Table-Valued Functions (iTVF)** use RETURNS TABLE AS RETURN (single SELECT) — the optimiser inlines them like a view, enabling efficient plans.\n\n**Multi-statement TVFs (mTVF)** use BEGIN/END with a table variable — more flexible but block inlining. Prefer iTVF whenever possible.`,
      code: `-- Scalar function
CREATE FUNCTION HR.fn_YearsOfService (@EmployeeId INT)
RETURNS INT
AS
BEGIN
    DECLARE @Years INT;
    SELECT @Years = DATEDIFF(YEAR, HireDate, GETDATE())
    FROM   HR.Employees WHERE EmployeeId = @EmployeeId;
    RETURN ISNULL(@Years, 0);
END;
GO

SELECT EmployeeId, FirstName,
       HR.fn_YearsOfService(EmployeeId) AS YearsOfService
FROM   HR.Employees;
GO

-- Inline TVF (best performance)
CREATE FUNCTION HR.fn_GetDeptEmployees (@DeptName NVARCHAR(100))
RETURNS TABLE
AS
RETURN
(
    SELECT e.EmployeeId, e.FirstName, e.LastName, e.Salary
    FROM   HR.Employees   e
    JOIN   HR.Departments d ON e.DepartmentId = d.DepartmentId
    WHERE  d.DepartmentName = @DeptName
);
GO

SELECT * FROM HR.fn_GetDeptEmployees('Engineering') ORDER BY Salary DESC;
GO`
    },
    {
      step: 4,
      title: "EXEC vs sp_executesql — Dynamic SQL",
      explanation: `**EXEC (@sql)** — Executes a string. Simple but: values must be concatenated (SQL injection risk) and each execution compiles a new plan (no reuse).\n\n**sp_executesql** — Executes a string with a declared parameter list. Parameters prevent SQL injection and the parameterised query reuses its cached plan. Always use sp_executesql for dynamic SQL in production.`,
      code: `-- EXEC: simple but unsafe for user input
DECLARE @Sql NVARCHAR(500) = 'SELECT COUNT(*) FROM HR.Employees';
EXEC (@Sql);
GO

-- sp_executesql: safe and plan-cacheable
DECLARE @SqlSafe  NVARCHAR(500);
DECLARE @ParamDef NVARCHAR(200);
DECLARE @MinSal   DECIMAL(12,2) = 80000;
DECLARE @Cnt      INT;

SET @SqlSafe  = N'SELECT @cnt = COUNT(*) FROM HR.Employees WHERE Salary >= @MinSalary';
SET @ParamDef = N'@MinSalary DECIMAL(12,2), @cnt INT OUTPUT';

EXEC sp_executesql @SqlSafe, @ParamDef,
    @MinSalary = @MinSal, @cnt = @Cnt OUTPUT;

PRINT 'High earners: ' + CAST(@Cnt AS NVARCHAR(10));
GO

-- Dynamic table name (legitimate use case)
DECLARE @Table   NVARCHAR(128) = N'HR.Employees';
DECLARE @DynSql  NVARCHAR(500) = N'SELECT TOP 5 * FROM ' + QUOTENAME(@Table);
-- QUOTENAME prevents injection for object names
EXEC (@DynSql);
GO`
    },
    {
      step: 5,
      title: "Plan Caching and Parameter Sniffing",
      explanation: `When a procedure is first executed, SQL Server compiles and caches its plan. Subsequent calls reuse the cached plan. **Parameter sniffing** means the plan is compiled for the first set of parameter values — which may be suboptimal for different values later.\n\nSolutions:\n• **OPTION (RECOMPILE)** on the statement — Fresh plan each call.\n• **OPTIMIZE FOR (@param UNKNOWN)** — Plan based on average statistics.\n• **Local variable trick** — Assign parameters to local variables; SQL Server won't sniff locals.`,
      code: `CREATE PROCEDURE HR.usp_SearchEmployees
    @MinSalary DECIMAL(12,2) = 0,
    @DeptId    INT           = NULL
AS
BEGIN
    SET NOCOUNT ON;

    -- Local variables prevent parameter sniffing
    DECLARE @LocalMin DECIMAL(12,2) = @MinSalary;
    DECLARE @LocalDept INT          = @DeptId;

    SELECT EmployeeId, FirstName, LastName, Salary, DepartmentId
    FROM   HR.Employees
    WHERE  Salary >= @LocalMin
      AND  (@LocalDept IS NULL OR DepartmentId = @LocalDept);
END;
GO

-- Force recompile on specific statement when range varies widely
CREATE PROCEDURE HR.usp_DynamicSearch
    @MinSalary DECIMAL(12,2)
AS
BEGIN
    SET NOCOUNT ON;
    SELECT * FROM HR.Employees
    WHERE  Salary >= @MinSalary
    OPTION (RECOMPILE);
END;
GO

-- Force procedure to recompile on next execution
EXEC sp_recompile 'HR.usp_SearchEmployees';
GO`
    }
  ],
  keyTakeaways: [
    "Always use SET NOCOUNT ON at the start of stored procedures to suppress row-count messages that can interfere with ADO.NET row-count checks.",
    "Use TRY/CATCH with XACT_STATE() to safely roll back transactions on error; use THROW to re-raise the error to the caller after logging.",
    "Prefer inline table-valued functions (RETURNS TABLE AS RETURN SELECT...) over multi-statement TVFs — they can be inlined by the optimiser like a view.",
    "Always use sp_executesql instead of EXEC for dynamic SQL — it supports parameterisation (preventing SQL injection) and enables plan caching.",
    "Parameter sniffing can cause poor plan reuse; use OPTION(RECOMPILE) on specific statements or local variable reassignment when parameter ranges vary widely."
  ],
  practiceQuestions: [
    mcq(
      "mssql-sprocs-q1",
      "Which function inside a CATCH block returns the text of the error message that triggered the CATCH?",
      ["ERROR_NUMBER()", "ERROR_STATE()", "ERROR_MESSAGE()", "ERROR_SEVERITY()"],
      2,
      "ERROR_MESSAGE() returns the full descriptive text of the error. ERROR_NUMBER() returns the numeric code, ERROR_SEVERITY() returns the severity level, and ERROR_STATE() returns the state code."
    ),
    mcq(
      "mssql-sprocs-q2",
      "What is the main advantage of sp_executesql over EXEC for dynamic SQL?",
      [
        "sp_executesql runs faster because it uses parallel execution",
        "sp_executesql supports parameterisation, preventing SQL injection and enabling plan caching",
        "sp_executesql can execute DDL statements; EXEC cannot",
        "sp_executesql automatically logs all executions"
      ],
      1,
      "sp_executesql accepts a parameter list separate from the SQL string, so user-supplied values are never interpreted as SQL code. The parameterised query also gets a stable plan hash, enabling plan cache reuse."
    ),
    coding(
      "mssql-sprocs-q3",
      "Create an inline TVF 'HR.fn_HighEarners' that accepts a minimum salary and returns EmployeeId, FullName, and Salary for qualifying employees.",
      `CREATE FUNCTION HR.fn_HighEarners (@MinSalary DECIMAL(12,2))
RETURNS TABLE
AS
RETURN
(
    SELECT /* columns */
    FROM   HR.Employees
    WHERE  /* condition */
);
GO`,
      `CREATE FUNCTION HR.fn_HighEarners (@MinSalary DECIMAL(12,2))
RETURNS TABLE
AS
RETURN
(
    SELECT EmployeeId,
           FirstName + ' ' + LastName AS FullName,
           Salary
    FROM   HR.Employees
    WHERE  Salary >= @MinSalary
);
GO

SELECT * FROM HR.fn_HighEarners(80000) ORDER BY Salary DESC;
GO`
    )
  ]
};

// ─── TOPIC 8: Indexing & Execution Plans ───────────────────────────────────
const TOPIC_MSSQL_INDEXES = {
  id: "mssql-indexes",
  title: "Indexing & Execution Plans",
  courseId: "mssql",
  section: "core",
  prev: "mssql-sprocs",
  next: "mssql-admin",
  introduction: `Indexes are the single most impactful tool for query performance in SQL Server. A well-designed index can reduce a query's execution time from minutes to milliseconds. Understanding the difference between clustered and non-clustered indexes, how covering indexes eliminate key lookups, how to read execution plans to diagnose performance problems, and how to maintain indexes (fragmentation, rebuild, reorganise) is essential knowledge for any SQL Server developer or DBA.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Book's Index and Table of Contents",
    body: `A SQL Server table without indexes is like a book with no index — to find a fact you must read every page (Full Table Scan). A clustered index is like the table of contents — the pages are physically organised in chapter order. A non-clustered index is like the back-index — it lists keywords alphabetically with page numbers. A covering index is like a back-index entry that includes the full sentence — no need to flip back to the page (no Key Lookup). Index fragmentation is like pages randomly re-inserted — the index exists but navigation is inefficient.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Clustered Index — The Table's Physical Order",
      explanation: `A **clustered index** determines the physical storage order of the table. SQL Server can have only ONE per table because the data IS the index.\n\nKey facts:\n• Automatically created by PRIMARY KEY (unless explicitly set as non-clustered).\n• Leaf nodes contain the actual data pages.\n• Range scans are very efficient (data already sorted).\n• A wide clustered key increases the size of every non-clustered index (they include the clustered key as their row locator).`,
      code: `USE LearningDB;
GO

CREATE TABLE dbo.Orders
(
    OrderId    INT           NOT NULL IDENTITY(1,1),
    CustomerId INT           NOT NULL,
    OrderDate  DATE          NOT NULL,
    TotalAmt   DECIMAL(12,2) NOT NULL,
    Status     VARCHAR(20)   NOT NULL DEFAULT 'Pending',
    CONSTRAINT PK_Orders PRIMARY KEY CLUSTERED (OrderId)
);
GO

-- Clustered index on date for range-query-heavy table
CREATE TABLE dbo.EventLog
(
    EventId   BIGINT       NOT NULL IDENTITY(1,1),
    EventTime DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    EventType VARCHAR(50)  NOT NULL,
    Details   NVARCHAR(MAX) NULL,
    CONSTRAINT PK_EventLog PRIMARY KEY NONCLUSTERED (EventId)
);
CREATE CLUSTERED INDEX CIX_EventLog_Time ON dbo.EventLog (EventTime);
GO

-- View clustered index info
SELECT i.name, i.type_desc, i.is_primary_key
FROM   sys.indexes i
WHERE  i.object_id = OBJECT_ID('dbo.Orders')
  AND  i.type_desc = 'CLUSTERED';
GO`
    },
    {
      step: 2,
      title: "Non-Clustered Indexes",
      explanation: `A **non-clustered index** is a separate B-tree where leaf nodes contain the index key columns plus a row locator (the clustered key). SQL Server can have up to 999 non-clustered indexes per table.\n\nWhen SQL Server uses a non-clustered index but needs additional columns, it performs a **Key Lookup** — an extra seek into the clustered index. This is expensive at scale.\n\nComposite index column order matters: the first column must appear in the WHERE clause for an efficient seek.`,
      code: `-- Single-column non-clustered index
CREATE NONCLUSTERED INDEX IX_Orders_CustomerId
    ON dbo.Orders (CustomerId);
GO

-- Composite index: most selective column first
CREATE NONCLUSTERED INDEX IX_Orders_Status_Date
    ON dbo.Orders (Status, OrderDate DESC);
GO

-- This query causes a Key Lookup (TotalAmt not in IX_Orders_CustomerId)
SELECT OrderId, CustomerId, TotalAmt
FROM   dbo.Orders
WHERE  CustomerId = 42;
GO

-- View all indexes with their key columns
SELECT i.name, i.type_desc,
       STRING_AGG(c.name, ', ') WITHIN GROUP (ORDER BY ic.key_ordinal) AS KeyColumns
FROM   sys.indexes       i
JOIN   sys.index_columns ic ON i.object_id = ic.object_id AND i.index_id = ic.index_id
JOIN   sys.columns       c  ON ic.object_id = c.object_id AND ic.column_id = c.column_id
WHERE  i.object_id = OBJECT_ID('dbo.Orders') AND ic.is_included_column = 0
GROUP  BY i.name, i.type_desc;
GO`
    },
    {
      step: 3,
      title: "Covering Indexes with INCLUDE",
      explanation: `A **covering index** contains all columns needed by a query — both filter columns (key) and additional SELECT columns (INCLUDE). When covered, SQL Server never needs a Key Lookup.\n\nThe INCLUDE clause adds columns at the leaf level only:\n• Not part of the sort key.\n• Do not count toward the 16-column key limit.\n• Can be any data type including NVARCHAR(MAX).`,
      code: `-- Covering index eliminates Key Lookup for this query:
-- SELECT OrderId, CustomerId, OrderDate, TotalAmt, Status
-- FROM dbo.Orders WHERE CustomerId = 42
CREATE NONCLUSTERED INDEX IX_Orders_CustomerCover
    ON dbo.Orders (CustomerId)
    INCLUDE (OrderDate, TotalAmt, Status);
GO

-- Missing index recommendations from SQL Server DMV
SELECT TOP 10
       mig.equality_columns,
       mig.inequality_columns,
       mig.included_columns,
       mid.statement AS TableName,
       ROUND(migs.avg_total_user_cost * migs.avg_user_impact *
             (migs.user_seeks + migs.user_scans), 2) AS EstBenefit
FROM   sys.dm_db_missing_index_groups       mig
JOIN   sys.dm_db_missing_index_group_stats  migs ON mig.index_group_handle = migs.group_handle
JOIN   sys.dm_db_missing_index_details      mid  ON mig.index_handle = mid.index_handle
ORDER  BY EstBenefit DESC;
GO`
    },
    {
      step: 4,
      title: "Reading Execution Plans",
      explanation: `Execution plans are read **right to left, top to bottom**. Each node shows cost %. Key operators:\n\n• **Index Seek** — B-tree navigation to a specific range. Efficient.\n• **Index/Table Scan** — Reads entire index/table. Flag for large tables.\n• **Key Lookup** — Extra fetch from clustered index. Resolve with INCLUDE.\n• **Hash Match** — Large unsorted data; can spill to tempdb.\n• **Sort** — Explicit sort; try to match an index ORDER.\n• **Fat arrows** — Thick connectors indicate large row estimates.`,
      code: `-- Enable actual plan in SSMS (Ctrl+M), then:
SET STATISTICS IO ON;
SET STATISTICS TIME ON;
GO

SELECT e.FirstName, e.LastName, d.DepartmentName, e.Salary
FROM   HR.Employees   e
JOIN   HR.Departments d ON e.DepartmentId = d.DepartmentId
WHERE  e.Salary > 80000
ORDER  BY e.Salary DESC;
GO

SET STATISTICS IO OFF;
SET STATISTICS TIME OFF;
GO

-- Force an index hint (testing only)
SELECT * FROM HR.Employees WITH (INDEX = IX_Employees_LastName)
WHERE  LastName = 'Smith';
GO

-- Recent index usage stats
SELECT i.name, ius.user_seeks, ius.user_scans, ius.user_lookups, ius.last_user_seek
FROM   sys.dm_db_index_usage_stats ius
JOIN   sys.indexes                  i ON ius.object_id = i.object_id AND ius.index_id = i.index_id
WHERE  ius.database_id = DB_ID()
  AND  OBJECT_NAME(ius.object_id) = 'Employees'
ORDER  BY ius.user_seeks DESC;
GO`
    },
    {
      step: 5,
      title: "Index Fragmentation — REBUILD vs REORGANIZE",
      explanation: `Index fragmentation occurs when INSERT/UPDATE/DELETE operations cause index pages to become out-of-order or partially filled, increasing I/O.\n\nRemedies based on avg_fragmentation_in_percent:\n• **< 5%** — No action needed.\n• **5–30%** — REORGANIZE (online, incremental, can be interrupted).\n• **> 30%** — REBUILD (recreates from scratch, updates statistics; can be ONLINE in Enterprise edition).\n\nSchedule nightly maintenance jobs via SQL Server Agent.`,
      code: `-- Check fragmentation for all indexes
SELECT OBJECT_NAME(ips.object_id) AS TableName,
       i.name  AS IndexName,
       ROUND(ips.avg_fragmentation_in_percent, 2) AS FragPct,
       ips.page_count
FROM   sys.dm_db_index_physical_stats(DB_ID(), NULL, NULL, NULL, 'LIMITED') ips
JOIN   sys.indexes i ON ips.object_id = i.object_id AND ips.index_id = i.index_id
WHERE  ips.page_count > 100
ORDER  BY FragPct DESC;
GO

-- REORGANIZE: online, for 5-30% fragmentation
ALTER INDEX IX_Employees_LastName ON HR.Employees REORGANIZE;
GO

-- REBUILD: full recreation for > 30% fragmentation
ALTER INDEX IX_Employees_LastName ON HR.Employees REBUILD;
GO

-- Rebuild ALL indexes on a table
ALTER INDEX ALL ON HR.Employees REBUILD WITH (FILLFACTOR = 80);
GO

-- Update statistics after REORGANIZE (REBUILD updates stats automatically)
UPDATE STATISTICS HR.Employees;
GO`
    }
  ],
  keyTakeaways: [
    "Every table should have a clustered index (typically the primary key) — a heap (table without a clustered index) is generally less efficient for most query patterns.",
    "Non-clustered indexes speed up lookups but each one adds overhead to INSERT/UPDATE/DELETE — index only frequently filtered, joined, or sorted columns.",
    "Use the INCLUDE clause to create covering indexes that eliminate Key Lookups by providing all columns needed by a query at the leaf level.",
    "Read execution plans from right to left; identify Table Scans, Key Lookups, and large Hash Match operations as primary optimisation targets.",
    "Schedule nightly index maintenance: REORGANIZE for fragmentation 5–30%, REBUILD for above 30%; REBUILD automatically updates statistics."
  ],
  practiceQuestions: [
    mcq(
      "mssql-indexes-q1",
      "What execution plan operator indicates a non-clustered index was used but extra columns had to be fetched from the clustered index?",
      ["Index Seek", "Index Scan", "Key Lookup", "Hash Match"],
      2,
      "A Key Lookup occurs when a non-clustered index points to the row but doesn't include all columns needed by the query. SQL Server performs an additional seek into the clustered index. Resolve by adding an INCLUDE clause to the non-clustered index."
    ),
    mcq(
      "mssql-indexes-q2",
      "When should you use ALTER INDEX ... REORGANIZE instead of REBUILD?",
      [
        "When fragmentation is above 30%",
        "When fragmentation is between 5% and 30% and you need an online, low-impact operation",
        "When you want to update statistics simultaneously",
        "When the index is on a heap table"
      ],
      1,
      "REORGANIZE is recommended for moderate fragmentation (5–30%). It is always online, uses less log space, and can be interrupted. REBUILD is for fragmentation above 30% and also updates statistics automatically."
    ),
    coding(
      "mssql-indexes-q3",
      "Create a covering non-clustered index on dbo.Orders for queries filtering by CustomerId that need OrderDate, TotalAmt, and Status without a Key Lookup.",
      `CREATE NONCLUSTERED INDEX IX_Orders_CustomerCover
    ON dbo.Orders (/* key */)
    INCLUDE (/* included columns */);`,
      `CREATE NONCLUSTERED INDEX IX_Orders_CustomerCover
    ON dbo.Orders (CustomerId)
    INCLUDE (OrderDate, TotalAmt, Status);
GO
-- Covers: SELECT OrderId, CustomerId, OrderDate, TotalAmt, Status
-- FROM dbo.Orders WHERE CustomerId = @Id  (no Key Lookup)`
    )
  ]
};

// ─── TOPIC 9: SQL Server Administration ────────────────────────────────────
const TOPIC_MSSQL_ADMIN = {
  id: "mssql-admin",
  title: "SQL Server Administration",
  courseId: "mssql",
  section: "advanced",
  prev: "mssql-indexes",
  next: "mssql-security",
  introduction: `SQL Server administration covers the operational aspects of keeping a SQL Server instance healthy, automated, and observable. Key areas include SQL Server Agent (job scheduling and alerting), Database Mail (email notifications from SQL Server), Linked Servers (querying remote databases), Monitoring with Dynamic Management Views (DMVs), and Maintenance Plans (automated backup, integrity check, and index maintenance jobs). A well-administered SQL Server instance requires minimal manual intervention through automation.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Smart Building Management System",
    body: `SQL Server administration is like managing a smart office building. The **SQL Server Agent** is the building's automation controller — it schedules routine tasks (HVAC on at 7am, lights off at 10pm) and triggers alarms. **Database Mail** is the building's intercom system — it sends alerts to facilities staff when something needs attention (pipe burst, power outage). **Linked Servers** are like phone lines to other buildings — you can request information from them without physically going there. **Activity Monitor and DMVs** are the building's sensor dashboard — real-time readings of temperature (CPU), water flow (I/O), and occupancy (connections). **Maintenance Plans** are the scheduled cleaning and inspection crews that run every night.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "SQL Server Agent — Jobs and Scheduling",
      explanation: `**SQL Server Agent** is a Windows service that runs scheduled jobs, responds to alerts, and executes notifications. Key concepts:\n• **Job** — A named unit of work consisting of one or more steps.\n• **Job Step** — Individual executable unit: T-SQL script, SSIS package, PowerShell, or OS command.\n• **Schedule** — When the job runs: once, recurring (daily/weekly), or on SQL Server startup.\n• **Alert** — Fires when a specific error number or performance condition is met.\n• **Operator** — A person or group to notify (via Database Mail).\n\nSQL Server Agent must be running (Windows service: SQLSERVERAGENT) for scheduled jobs to execute.`,
      code: `USE msdb;
GO

-- Create a SQL Server Agent job
EXEC sp_add_job
    @job_name = 'NightlyIndexMaintenance',
    @description = 'Rebuild fragmented indexes across all user databases';
GO

-- Add a T-SQL job step
EXEC sp_add_jobstep
    @job_name       = 'NightlyIndexMaintenance',
    @step_name      = 'RebuildIndexes',
    @subsystem      = 'TSQL',
    @database_name  = 'LearningDB',
    @command        = N'
        DECLARE @Sql NVARCHAR(MAX) = '''';
        SELECT @Sql += ''ALTER INDEX ALL ON '' + SCHEMA_NAME(t.schema_id) + ''.'' + t.name + '' REBUILD;'' + CHAR(13)
        FROM   sys.tables t
        WHERE  t.is_ms_shipped = 0;
        EXEC sp_executesql @Sql;',
    @on_success_action = 1,  -- 1 = quit reporting success
    @on_fail_action    = 2;  -- 2 = quit reporting failure
GO

-- Add a schedule: run at 2:00 AM every day
EXEC sp_add_schedule
    @schedule_name      = 'Nightly2AM',
    @freq_type          = 4,   -- Daily
    @freq_interval      = 1,
    @active_start_time  = 020000;  -- 02:00:00
GO

EXEC sp_attach_schedule @job_name = 'NightlyIndexMaintenance', @schedule_name = 'Nightly2AM';
GO
EXEC sp_add_jobserver @job_name = 'NightlyIndexMaintenance';
GO

-- Manually start the job to test
EXEC sp_start_job @job_name = 'NightlyIndexMaintenance';
GO

-- Check job history
SELECT j.name, jh.step_name, jh.run_status,
       jh.run_date, jh.run_time, jh.message
FROM   msdb.dbo.sysjobs        j
JOIN   msdb.dbo.sysjobhistory  jh ON j.job_id = jh.job_id
WHERE  j.name = 'NightlyIndexMaintenance'
ORDER  BY jh.run_date DESC, jh.run_time DESC;
GO`
    },
    {
      step: 2,
      title: "Database Mail",
      explanation: `**Database Mail** allows SQL Server to send email from T-SQL using SMTP. Common uses:\n• Alert DBAs when a job fails.\n• Send reports on schedule.\n• Notify operators of errors via SQL Server Agent alerts.\n\nSetup steps:\n1. Enable Database Mail via sp_configure or Surface Area Configuration.\n2. Create a Database Mail profile and account (SMTP server details).\n3. Associate the account with the profile.\n4. Grant the profile to SQL Server Agent.\n5. Send mail via sp_send_dbmail.`,
      code: `USE msdb;
GO

-- Step 1: Enable Database Mail feature
EXEC sp_configure 'show advanced options', 1; RECONFIGURE;
EXEC sp_configure 'Database Mail XPs', 1;    RECONFIGURE;
GO

-- Step 2: Create a mail account
EXEC sysmail_add_account_sp
    @account_name            = 'SQLAlerts',
    @description             = 'SQL Server alert account',
    @email_address           = 'sqlalerts@company.com',
    @display_name            = 'SQL Server Alerts',
    @mailserver_name         = 'smtp.company.com',
    @port                    = 587,
    @enable_ssl              = 1,
    @username                = 'sqlalerts@company.com',
    @password                = 'SmtpPassword123';
GO

-- Step 3: Create a profile
EXEC sysmail_add_profile_sp
    @profile_name = 'DBAAlertProfile',
    @description  = 'Default DBA alert profile';
GO

-- Step 4: Associate account with profile
EXEC sysmail_add_profileaccount_sp
    @profile_name  = 'DBAAlertProfile',
    @account_name  = 'SQLAlerts',
    @sequence_number = 1;
GO

-- Step 5: Send a test email
EXEC sp_send_dbmail
    @profile_name = 'DBAAlertProfile',
    @recipients   = 'dba@company.com',
    @subject      = 'SQL Server Test Email',
    @body         = 'Database Mail is configured and working.',
    @body_format  = 'TEXT';
GO

-- Send HTML report
EXEC sp_send_dbmail
    @profile_name = 'DBAAlertProfile',
    @recipients   = 'dba@company.com',
    @subject      = 'Daily Employee Count Report',
    @body         = '<h2>Employee Count by Department</h2><p>See attached.</p>',
    @body_format  = 'HTML';
GO`
    },
    {
      step: 3,
      title: "Linked Servers",
      explanation: `**Linked Servers** enable distributed queries — querying tables on remote SQL Server instances, Oracle, or other OLE DB/ODBC sources from a single T-SQL statement. The four-part naming syntax is: [LinkedServerName].[DatabaseName].[SchemaName].[TableName].\n\nAlternatively, use OPENQUERY() to push a query to the remote server for execution (better performance — reduces data transferred over the network).\n\nLinked servers require proper credentials configured (usually a login mapping). Use sparingly in production — they create tight coupling between systems and can be a performance and security concern.`,
      code: `-- Create a linked server to another SQL Server instance
EXEC sp_addlinkedserver
    @server     = 'RemoteSQL',           -- alias
    @srvproduct = '',
    @provider   = 'SQLNCLI',
    @datasrc    = 'RemoteServer\Instance';  -- actual server\instance name
GO

-- Set login mapping (use SQL authentication on remote)
EXEC sp_addlinkedsrvlogin
    @rmtsrvname  = 'RemoteSQL',
    @useself     = 'FALSE',
    @rmtuser     = 'RemoteLogin',
    @rmtpassword = 'RemotePassword';
GO

-- Four-part name query
SELECT TOP 100 *
FROM   [RemoteSQL].[AdventureWorks2019].[Person].[Person];
GO

-- OPENQUERY: execute on remote server (more efficient)
SELECT *
FROM   OPENQUERY([RemoteSQL],
    'SELECT BusinessEntityID, FirstName, LastName
     FROM   AdventureWorks2019.Person.Person
     WHERE  LastName = ''Smith''');
GO

-- List configured linked servers
SELECT name, product, provider, data_source
FROM   sys.servers
WHERE  is_linked = 1;
GO

-- Drop a linked server
-- EXEC sp_dropserver 'RemoteSQL', 'droplogins';`
    },
    {
      step: 4,
      title: "Monitoring with DMVs and Activity Monitor",
      explanation: `SQL Server exposes real-time operational data through **Dynamic Management Views (DMVs)** prefixed with sys.dm_. Key DMVs for monitoring:\n\n• **sys.dm_exec_sessions** — Active connections and their state.\n• **sys.dm_exec_requests** — Currently executing queries with CPU, I/O, and wait stats.\n• **sys.dm_exec_sql_text** — Retrieves T-SQL text for a given SQL handle.\n• **sys.dm_os_wait_stats** — Cumulative wait statistics (what SQL Server waits for most).\n• **sys.dm_io_virtual_file_stats** — I/O statistics per database file.\n• **sys.dm_db_index_usage_stats** — How often each index is used.\n\n**Activity Monitor** in SSMS provides a GUI over these DMVs with live charts for CPU, waits, I/O, and expensive queries.`,
      code: `-- Find currently running queries with CPU and wait info
SELECT r.session_id,
       r.status,
       r.cpu_time,
       r.total_elapsed_time / 1000 AS elapsed_ms,
       r.logical_reads,
       r.wait_type,
       SUBSTRING(qt.text, (r.statement_start_offset/2)+1, 200) AS CurrentStatement,
       s.login_name,
       s.host_name,
       s.program_name
FROM   sys.dm_exec_requests r
JOIN   sys.dm_exec_sessions  s ON r.session_id = s.session_id
CROSS  APPLY sys.dm_exec_sql_text(r.sql_handle) qt
WHERE  r.session_id <> @@SPID   -- exclude this query
ORDER  BY r.cpu_time DESC;
GO

-- Top wait types (reset on service restart)
SELECT TOP 10
       wait_type,
       wait_time_ms / 1000.0        AS wait_sec,
       waiting_tasks_count,
       ROUND(100.0 * wait_time_ms /
           SUM(wait_time_ms) OVER (), 2) AS wait_pct
FROM   sys.dm_os_wait_stats
WHERE  wait_type NOT IN  -- filter benign waits
       ('SLEEP_TASK','BROKER_TO_FLUSH','HADR_WORK_QUEUE',
        'CLR_AUTO_EVENT','DISPATCHER_QUEUE_SEMAPHORE',
        'REQUEST_FOR_DEADLOCK_SEARCH','LOGMGR_QUEUE','SQLTRACE_BUFFER_FLUSH')
ORDER  BY wait_time_ms DESC;
GO

-- Database file I/O stats
SELECT DB_NAME(vfs.database_id) AS DatabaseName,
       mf.physical_name,
       vfs.io_stall_read_ms,
       vfs.io_stall_write_ms,
       vfs.num_of_reads,
       vfs.num_of_writes
FROM   sys.dm_io_virtual_file_stats(NULL, NULL) vfs
JOIN   sys.master_files mf ON vfs.database_id = mf.database_id
                           AND vfs.file_id = mf.file_id
ORDER  BY vfs.io_stall_read_ms + vfs.io_stall_write_ms DESC;
GO`
    },
    {
      step: 5,
      title: "Maintenance Plans and DBCC Commands",
      explanation: `SQL Server provides built-in maintenance operations:\n\n• **DBCC CHECKDB** — Checks the integrity of all pages and structures in a database. Run weekly on all databases.\n• **DBCC SHRINKFILE** — Shrinks a data or log file. Use rarely — shrinking causes fragmentation and usually indicates an underlying space management issue.\n• **UPDATE STATISTICS** — Refreshes column statistics used by the query optimiser. Auto-stats handles most cases, but run manually after bulk loads.\n• **sp_updatestats** — Updates all out-of-date statistics in the current database.\n\nMaintenance Plans (GUI in SSMS) wrap these into scheduled SQL Agent jobs. For large environments, the **Ola Hallengren SQL Server Maintenance Solution** (open-source) provides more granular control.`,
      code: `-- Check database integrity (run on a test/dev copy first for large DBs)
DBCC CHECKDB ('LearningDB') WITH NO_INFOMSGS, ALL_ERRORMSGS;
GO

-- Check a single table
DBCC CHECKTABLE ('HR.Employees') WITH NO_INFOMSGS;
GO

-- Update statistics on a specific table
UPDATE STATISTICS HR.Employees WITH FULLSCAN;  -- scan all rows (slower, more accurate)
UPDATE STATISTICS HR.Employees WITH SAMPLE 30 PERCENT;  -- sample 30% (faster)
GO

-- Update all out-of-date statistics in database
USE LearningDB;
EXEC sp_updatestats;
GO

-- Check database file sizes and free space
SELECT name, type_desc,
       CAST(size * 8.0 / 1024 AS DECIMAL(10,2)) AS SizeMB,
       CAST(FILEPROPERTY(name, 'SpaceUsed') * 8.0 / 1024 AS DECIMAL(10,2)) AS UsedMB
FROM   sys.database_files;
GO

-- Shrink log file to minimum (use only after log backup in FULL recovery)
-- DBCC SHRINKFILE ('LearningDB_log', 1);  -- shrink to 1 MB minimum`
    }
  ],
  keyTakeaways: [
    "SQL Server Agent automates routine operations via scheduled jobs with T-SQL, SSIS, or OS command steps — it must be running as a Windows service for jobs to execute.",
    "Database Mail enables SQL Server to send SMTP email notifications; configure it through profile/account setup then call sp_send_dbmail.",
    "Linked Servers enable distributed queries across remote data sources using four-part names; use OPENQUERY() to push execution to the remote server for better performance.",
    "DMVs (sys.dm_exec_requests, sys.dm_os_wait_stats, sys.dm_io_virtual_file_stats) provide real-time visibility into query performance, waits, and I/O — the foundation of proactive monitoring.",
    "Run DBCC CHECKDB weekly on all databases to detect corruption early; keep statistics current with sp_updatestats or UPDATE STATISTICS after bulk loads."
  ],
  practiceQuestions: [
    mcq(
      "mssql-admin-q1",
      "Which SQL Server Agent component defines WHEN a job runs (e.g., daily at 2 AM)?",
      ["Job Step", "Alert", "Schedule", "Operator"],
      2,
      "A Schedule defines when a SQL Server Agent job runs — on a one-time basis, recurring interval (daily, weekly, monthly), or on SQL Server startup. Job Steps define what the job does, Alerts define conditions that trigger notifications, and Operators are the people to notify."
    ),
    mcq(
      "mssql-admin-q2",
      "What is the advantage of using OPENQUERY over a four-part linked server name?",
      [
        "OPENQUERY supports more data sources",
        "OPENQUERY pushes query execution to the remote server, reducing data transferred over the network",
        "OPENQUERY bypasses linked server security",
        "OPENQUERY caches results locally for 24 hours"
      ],
      1,
      "OPENQUERY sends the entire query to the remote server for execution, returning only the filtered result. A four-part name may cause SQL Server to retrieve more data and filter locally, increasing network traffic."
    ),
    coding(
      "mssql-admin-q3",
      "Write a query using DMVs to find all currently executing queries (excluding your own session), showing session_id, login_name, elapsed time in milliseconds, and the first 100 characters of the SQL text.",
      `SELECT r.session_id,
       s.login_name,
       /* elapsed time */ AS elapsed_ms,
       /* sql text */ AS CurrentSQL
FROM   sys.dm_exec_requests r
JOIN   sys.dm_exec_sessions  s ON /* join condition */
CROSS  APPLY /* sql text function */
WHERE  r.session_id <> @@SPID;`,
      `SELECT r.session_id,
       s.login_name,
       r.total_elapsed_time AS elapsed_ms,
       SUBSTRING(qt.text, (r.statement_start_offset/2)+1, 100) AS CurrentSQL
FROM   sys.dm_exec_requests  r
JOIN   sys.dm_exec_sessions   s ON r.session_id = s.session_id
CROSS  APPLY sys.dm_exec_sql_text(r.sql_handle) qt
WHERE  r.session_id <> @@SPID
ORDER  BY r.total_elapsed_time DESC;
GO`
    )
  ]
};

// ─── TOPIC 10: Security & Roles ─────────────────────────────────────────────
const TOPIC_MSSQL_SECURITY = {
  id: "mssql-security",
  title: "Security & Roles",
  courseId: "mssql",
  section: "advanced",
  prev: "mssql-admin",
  next: "mssql-backup",
  introduction: `SQL Server security operates at two levels: the **server level** (logins, server roles) and the **database level** (users, database roles, object permissions). Understanding how these two levels interact — and how GRANT, DENY, and REVOKE flow through the permission hierarchy — is essential for implementing the principle of least privilege. Modern SQL Server also supports Row-Level Security (RLS) for fine-grained access control and Dynamic Data Masking (DDM) to obscure sensitive data from unauthorised users.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: A Corporate Office Building Security System",
    body: `Think of SQL Server security as a multi-layer office building access system. A **Login** is your building key card — it gets you through the front door (SQL Server instance). A **User** is your office-floor badge — you need a separate badge for each floor (database) you're authorised to visit. **Server Roles** are master key categories (Security Guard can access all floors; Receptionist only the lobby). **Database Roles** are department access levels (Finance staff can access Finance cabinets; Marketing staff cannot). **GRANT** gives a specific permission. **DENY** overrides all other permissions and explicitly blocks. **REVOKE** removes a previously granted/denied permission. Row-Level Security is like a partition in an open-plan office — two people in the same room only see their own section.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Logins vs Users — Server vs Database Level",
      explanation: `SQL Server security has two layers:\n\n**Server Level (Logins)** — An identity that can connect to the SQL Server instance.\n• SQL Login — Username + password stored in SQL Server.\n• Windows Login — Active Directory user or group (preferred in corporate environments — no password to manage in SQL Server).\n\n**Database Level (Users)** — A database-specific identity mapped to a login.\n• Each database independently grants or denies access.\n• A login can be mapped to different users in different databases.\n• The special user **dbo** owns all objects created without a schema prefix.\n• **guest** user allows logins without a database user to connect (disabled by default in user databases).`,
      code: `USE master;
GO

-- Create a SQL Server login
CREATE LOGIN AppUser WITH PASSWORD = 'SecureP@ssw0rd123',
    DEFAULT_DATABASE = LearningDB,
    CHECK_POLICY = ON,          -- enforce Windows password policy
    CHECK_EXPIRATION = OFF;     -- no forced expiration (set ON for interactive logins)
GO

-- Create a Windows login (Active Directory)
-- CREATE LOGIN [DOMAIN\ServiceAccount] FROM WINDOWS;

-- Check existing logins
SELECT name, type_desc, is_disabled, default_database_name
FROM   sys.server_principals
WHERE  type IN ('S','U','G')   -- SQL, Windows user, Windows group
ORDER  BY name;
GO

USE LearningDB;
GO

-- Create a database user mapped to the login
CREATE USER AppUser FOR LOGIN AppUser
    WITH DEFAULT_SCHEMA = dbo;
GO

-- Create a user without a login (contained database user — SQL 2012+)
-- CREATE USER ContainedUser WITH PASSWORD = 'Pass123!';

-- List database users
SELECT name, type_desc, default_schema_name, create_date
FROM   sys.database_principals
WHERE  type IN ('S','U') AND name NOT IN ('guest','sys','INFORMATION_SCHEMA')
ORDER  BY name;
GO`
    },
    {
      step: 2,
      title: "Server Roles and Database Roles",
      explanation: `**Fixed Server Roles** are predefined groups of server-level permissions:\n• **sysadmin** — Full control over the entire SQL Server instance (superuser).\n• **serveradmin** — Configure server-wide settings.\n• **securityadmin** — Manage logins and their permissions.\n• **dbcreator** — Create, alter, and drop databases.\n• **diskadmin** — Manage disk files.\n• **public** — Every login is implicitly a member; has minimal permissions.\n\n**Fixed Database Roles** are predefined groups of database-level permissions:\n• **db_owner** — Full control of the database.\n• **db_datareader** — SELECT on all tables/views.\n• **db_datawriter** — INSERT, UPDATE, DELETE on all tables.\n• **db_ddladmin** — Run DDL (CREATE/ALTER/DROP objects).\n• **db_securityadmin** — Manage roles and permissions within the database.\n• **db_denydatareader** — Explicitly denied SELECT (overrides datareader).`,
      code: `-- Add login to a server role
ALTER SERVER ROLE dbcreator ADD MEMBER AppUser;
GO

-- Remove from server role
ALTER SERVER ROLE dbcreator DROP MEMBER AppUser;
GO

-- Add database user to a fixed database role
USE LearningDB;
GO

ALTER ROLE db_datareader ADD MEMBER AppUser;
ALTER ROLE db_datawriter ADD MEMBER AppUser;
GO

-- Create a custom database role (group of users with the same permissions)
CREATE ROLE HRReadOnly;
GO

-- Grant SELECT on HR schema to the role
GRANT SELECT ON SCHEMA::HR TO HRReadOnly;
GO

-- Add users to the custom role
ALTER ROLE HRReadOnly ADD MEMBER AppUser;
GO

-- List role memberships
SELECT r.name AS RoleName, m.name AS MemberName
FROM   sys.database_role_members rm
JOIN   sys.database_principals   r ON rm.role_principal_id = r.principal_id
JOIN   sys.database_principals   m ON rm.member_principal_id = m.principal_id
ORDER  BY RoleName, MemberName;
GO`
    },
    {
      step: 3,
      title: "GRANT, DENY, and REVOKE",
      explanation: `SQL Server uses three permission statements:\n• **GRANT** — Allows a permission.\n• **DENY** — Explicitly blocks a permission. DENY overrides GRANT (even if the user has GRANT through a role).\n• **REVOKE** — Removes a previously granted or denied permission (neutral state — access then depends on other grants).\n\nPermissions can be granted on: databases, schemas, tables, views, procedures, functions, columns, and more. Best practice: grant permissions to **roles**, then add users to roles — never grant directly to individual users at scale.`,
      code: `USE LearningDB;
GO

-- Grant specific object permissions to a user
GRANT SELECT ON HR.Employees TO AppUser;
GRANT EXECUTE ON HR.usp_GetEmployeesByDept TO AppUser;
GO

-- Grant all SELECT on a schema to a role
GRANT SELECT ON SCHEMA::HR TO HRReadOnly;
GO

-- Grant with GRANT OPTION: user can also grant this to others
GRANT SELECT ON HR.Departments TO AppUser WITH GRANT OPTION;
GO

-- DENY overrides any GRANT (even through roles)
DENY SELECT ON HR.SalaryAudit TO AppUser;  -- AppUser cannot query salary audit
GO

-- REVOKE: remove the denial (returns to neutral — other role grants still apply)
REVOKE SELECT ON HR.SalaryAudit FROM AppUser;
GO

-- Effective permissions for a user (what they can actually do)
EXECUTE AS USER = 'AppUser';
    SELECT * FROM fn_my_permissions('HR.Employees', 'OBJECT') ORDER BY permission_name;
REVERT;
GO

-- View all explicit permissions on database objects
SELECT USER_NAME(grantee_principal_id) AS Grantee,
       permission_name, state_desc, OBJECT_NAME(major_id) AS ObjectName
FROM   sys.database_permissions
WHERE  class = 1   -- object-level
ORDER  BY ObjectName, permission_name;
GO`
    },
    {
      step: 4,
      title: "Row-Level Security (RLS)",
      explanation: `**Row-Level Security (RLS)** restricts which rows a user can query or modify based on their identity, without changing application queries. It uses a **Security Policy** that references a **Table-Valued Function** (the predicate) to filter rows.\n\nTwo predicate types:\n• **FILTER predicate** — Silently filters rows from SELECT, UPDATE, DELETE (user sees only their rows).\n• **BLOCK predicate** — Prevents INSERT or UPDATE of rows that violate the predicate.\n\nThe predicate function typically checks SESSION_CONTEXT() or USER_NAME() against a value in the row.`,
      code: `USE LearningDB;
GO

-- Suppose employees should only see their own record
-- Create the security predicate function
CREATE FUNCTION dbo.fn_EmployeeRLS (@EmployeeId INT)
RETURNS TABLE
WITH SCHEMABINDING
AS
RETURN
(
    SELECT 1 AS AccessAllowed
    WHERE  USER_NAME() = 'dbo'  -- admins see all
       OR  EXISTS
           (
               SELECT 1 FROM HR.Employees
               WHERE  EmployeeId = @EmployeeId
                 AND  Email = USER_NAME() + '@corp.com'
           )
);
GO

-- Create the security policy using the predicate
CREATE SECURITY POLICY HR.EmployeeVisibilityPolicy
    ADD FILTER PREDICATE dbo.fn_EmployeeRLS(EmployeeId)
    ON HR.Employees
    WITH (STATE = ON);
GO

-- Now a user 'alice@corp.com' logging in as 'alice' only sees her own row
-- Admin (dbo) sees all rows

-- Disable policy for testing
ALTER SECURITY POLICY HR.EmployeeVisibilityPolicy WITH (STATE = OFF);
GO

-- Dynamic Data Masking (DDM): mask sensitive columns from non-privileged users
ALTER TABLE HR.Employees
    ALTER COLUMN Email ADD MASKED WITH (FUNCTION = 'email()');
-- Users without UNMASK permission see: aXXX@XXXX.com
GO`
    },
    {
      step: 5,
      title: "SQL Injection Prevention and Security Best Practices",
      explanation: `Security best practices for SQL Server:\n1. **Use parameterised queries** — Never concatenate user input into SQL strings (use sp_executesql or application-side parameterisation).\n2. **Principle of Least Privilege** — Grant only required permissions. Application accounts should not have db_owner.\n3. **Disable sa login** — Change the sa password and disable it if possible; use named accounts.\n4. **Encrypt connections** — Force TLS/SSL in SQL Server Configuration Manager.\n5. **Audit logins and access** — Use SQL Server Audit to log login events, permission changes, and sensitive table access.\n6. **Avoid xp_cmdshell** — If enabled, it allows OS command execution from T-SQL. Disable unless absolutely necessary.`,
      code: `-- SQL Server Audit: log SELECT on sensitive table
USE master;
GO

-- Create a server audit (writes to Windows Event Log)
CREATE SERVER AUDIT HRDataAudit
TO APPLICATION_LOG
WITH (ON_FAILURE = CONTINUE);
GO

ALTER SERVER AUDIT HRDataAudit WITH (STATE = ON);
GO

USE LearningDB;
GO

-- Create database audit specification
CREATE DATABASE AUDIT SPECIFICATION AuditSalaryAccess
FOR SERVER AUDIT HRDataAudit
    ADD (SELECT ON HR.Employees BY PUBLIC),
    ADD (UPDATE ON HR.Employees BY PUBLIC)
WITH (STATE = ON);
GO

-- Check audit logs
SELECT event_time, action_id, succeeded, server_principal_name,
       database_name, object_name, statement
FROM   sys.fn_get_audit_file('\\*', DEFAULT, DEFAULT)
WHERE  object_name = 'Employees'
ORDER  BY event_time DESC;
GO

-- Disable xp_cmdshell (security hardening)
EXEC sp_configure 'show advanced options', 1; RECONFIGURE;
EXEC sp_configure 'xp_cmdshell', 0;          RECONFIGURE;
GO`
    }
  ],
  keyTakeaways: [
    "SQL Server has two security layers: server-level Logins (connect to the instance) and database-level Users (access within a specific database) — a login must be mapped to a user in each database it needs to access.",
    "DENY always overrides GRANT — even if a user inherits SELECT via a role, an explicit DENY on their account or another role blocks access completely.",
    "Grant permissions to roles rather than individual users — this makes permission management scalable and auditable.",
    "Row-Level Security (RLS) transparently filters rows based on user identity without requiring changes to application queries.",
    "Use parameterised queries (sp_executesql), enforce least privilege, disable unused features (sa login, xp_cmdshell), and enable SQL Server Audit on sensitive tables."
  ],
  practiceQuestions: [
    mcq(
      "mssql-security-q1",
      "If a user has been granted SELECT on a table via a role, and you then execute DENY SELECT on that table for the user directly, what happens?",
      [
        "The GRANT via the role takes priority — the user can still SELECT",
        "DENY overrides all GRANTs — the user cannot SELECT regardless of role membership",
        "The result depends on which was applied first",
        "You must REVOKE the role membership before DENY takes effect"
      ],
      1,
      "DENY always overrides GRANT in SQL Server's permission hierarchy. Even if a user has a SELECT permission via a role, a direct DENY on their account (or on any role they belong to) will block access."
    ),
    mcq(
      "mssql-security-q2",
      "What is the difference between REVOKE and DENY?",
      [
        "They are identical — both remove permissions",
        "REVOKE removes a previously granted/denied permission (neutral); DENY explicitly blocks access regardless of grants",
        "DENY removes permissions; REVOKE blocks access",
        "REVOKE only works on server roles; DENY works on database objects"
      ],
      1,
      "REVOKE returns a permission to a neutral state — the user's effective access then depends on other grants (e.g., through roles). DENY explicitly blocks access and overrides any GRANTs the user has, including those inherited from roles."
    ),
    coding(
      "mssql-security-q3",
      "Create a login 'ReportUser' with a password, create a database user for it in LearningDB, add it to db_datareader, and then DENY it SELECT on HR.SalaryAudit specifically.",
      `-- Create login
CREATE LOGIN ReportUser WITH PASSWORD = '/* strong password */';
GO

USE LearningDB;
GO

-- Create database user
CREATE USER /* ... */ FOR LOGIN /* ... */;
GO

-- Add to db_datareader
ALTER ROLE /* role */ ADD MEMBER ReportUser;
GO

-- Deny access to SalaryAudit
DENY SELECT ON /* table */ TO ReportUser;
GO`,
      `CREATE LOGIN ReportUser WITH PASSWORD = 'R3portP@ssw0rd!', CHECK_POLICY = ON;
GO

USE LearningDB;
GO

CREATE USER ReportUser FOR LOGIN ReportUser WITH DEFAULT_SCHEMA = dbo;
GO

ALTER ROLE db_datareader ADD MEMBER ReportUser;
GO

DENY SELECT ON HR.SalaryAudit TO ReportUser;
GO
-- ReportUser can SELECT from all tables (via db_datareader)
-- EXCEPT HR.SalaryAudit (DENY overrides the role grant)`
    )
  ]
};

// ─── TOPIC 11: Backup & Restore ─────────────────────────────────────────────
const TOPIC_MSSQL_BACKUP = {
  id: "mssql-backup",
  title: "Backup & Restore",
  courseId: "mssql",
  section: "advanced",
  prev: "mssql-security",
  next: "mssql-projects",
  introduction: `Backup and restore is the most critical operational skill for any SQL Server DBA. A database that cannot be recovered from backup is not really backed up. SQL Server supports three backup types (Full, Differential, Transaction Log) that work together as a recovery chain. The recovery model of the database determines what types of backups are available and how much data can be lost in a failure (RPO). Modern SQL Server also supports backup to Azure Blob Storage for offsite protection and SQL Server replication for high-availability scenarios.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Insurance and Checkpoints",
    body: `Think of backups as layers of insurance. A **Full Backup** is like taking a complete photograph of your entire house every Sunday — it captures everything. A **Differential Backup** is like photographing only the rooms that changed since Sunday — much faster than a full photo. A **Transaction Log Backup** is like a security camera recording — it captures every individual action (every door opened, every item moved) between photos, enabling point-in-time recovery to any moment. If the house burns down (database failure), you restore the Sunday photo (full backup), apply Wednesday's diff photo (differential), then replay the security recording up to the exact moment before the fire (log restore to point-in-time). Backup to Azure is like storing the photos offsite so they survive even if the whole building is destroyed.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Recovery Models and Backup Types",
      explanation: `The **recovery model** controls what is logged and what backup options are available:\n• **SIMPLE** — Minimal logging. Full + Differential backups only. Log is automatically truncated after each checkpoint. Cannot recover to a point-in-time. Use for dev/test.\n• **FULL** — All changes are fully logged. Full + Differential + Log backups. Point-in-time recovery is possible. Use for production databases.\n• **BULK_LOGGED** — Like FULL but bulk operations (SELECT INTO, BULK INSERT, bcp) are minimally logged. Reduces log growth during bulk loads.\n\nThe three backup types:\n• **Full** — Complete copy of the database.\n• **Differential** — All pages changed since the last full backup.\n• **Transaction Log** — All log records since the last log backup. Only available in FULL or BULK_LOGGED recovery.`,
      code: `USE master;
GO

-- Check current recovery model
SELECT name, recovery_model_desc
FROM   sys.databases
WHERE  name = 'LearningDB';
GO

-- Set to FULL recovery for production
ALTER DATABASE LearningDB SET RECOVERY FULL;
GO

-- Full backup to disk
BACKUP DATABASE LearningDB
TO DISK = 'C:\SQLBackups\LearningDB_Full.bak'
WITH
    NAME        = 'LearningDB Full Backup',
    DESCRIPTION = 'Weekly full backup',
    COMPRESSION,            -- compress the backup file
    CHECKSUM,               -- verify backup integrity
    STATS = 10;             -- show progress every 10%
GO

-- Differential backup (only what changed since last full)
BACKUP DATABASE LearningDB
TO DISK = 'C:\SQLBackups\LearningDB_Diff.bak'
WITH DIFFERENTIAL, COMPRESSION, CHECKSUM, STATS = 10;
GO

-- Transaction log backup (only in FULL or BULK_LOGGED recovery)
BACKUP LOG LearningDB
TO DISK = 'C:\SQLBackups\LearningDB_Log_20240115_1400.bak'
WITH COMPRESSION, CHECKSUM, STATS = 10;
GO`
    },
    {
      step: 2,
      title: "RESTORE DATABASE",
      explanation: `Restoring is the reverse of backup — and requires restoring the chain in the correct order:\n1. RESTORE DATABASE ... WITH NORECOVERY (puts DB in restoring state, allows more restores)\n2. RESTORE DATABASE ... WITH NORECOVERY (apply differential if it exists)\n3. RESTORE LOG ... WITH NORECOVERY (apply each log backup in sequence)\n4. Final: RESTORE DATABASE ... WITH RECOVERY (brings DB online — no more restores possible)\n\nFor a point-in-time restore (e.g., recover to the moment before a DELETE), use STOPAT with the target timestamp on the final log restore.\n\nAlways test your restore procedure — an untested backup strategy is not a backup strategy.`,
      code: `USE master;
GO

-- Step 1: Restore full backup (NORECOVERY = keep restoring)
RESTORE DATABASE LearningDB
FROM DISK = 'C:\SQLBackups\LearningDB_Full.bak'
WITH
    NORECOVERY,
    REPLACE,   -- overwrite existing database
    MOVE 'LearningDB_Data' TO 'C:\SQLData\LearningDB.mdf',
    MOVE 'LearningDB_Log'  TO 'C:\SQLData\LearningDB_log.ldf',
    STATS = 10;
GO

-- Step 2: Apply differential backup (if exists)
RESTORE DATABASE LearningDB
FROM DISK = 'C:\SQLBackups\LearningDB_Diff.bak'
WITH NORECOVERY, STATS = 10;
GO

-- Step 3: Apply log backups in sequence
RESTORE LOG LearningDB
FROM DISK = 'C:\SQLBackups\LearningDB_Log_20240115_1400.bak'
WITH NORECOVERY, STATS = 10;
GO

-- Step 4: Final log restore with point-in-time (RECOVERY = bring DB online)
RESTORE LOG LearningDB
FROM DISK = 'C:\SQLBackups\LearningDB_Log_20240115_1600.bak'
WITH RECOVERY,
     STOPAT = '2024-01-15 15:45:00',  -- recover to 3:45 PM
     STATS = 10;
GO

-- Verify backup file contents before restoring
RESTORE HEADERONLY FROM DISK = 'C:\SQLBackups\LearningDB_Full.bak';
RESTORE FILELISTONLY FROM DISK = 'C:\SQLBackups\LearningDB_Full.bak';
GO`
    },
    {
      step: 3,
      title: "Backup to Azure Blob Storage",
      explanation: `SQL Server 2012 SP1+ supports backing up directly to **Azure Blob Storage** — eliminating the need for local disk or tape management. This is the default for SQL Server on Azure VMs and enables geo-redundant backup storage.\n\nSetup requires:\n1. An Azure Storage Account with a container.\n2. A **SQL Server Credential** storing the Azure storage account name and SAS token (Shared Access Signature).\n\nThe URL format is: https://[account].blob.core.windows.net/[container]/[filename].bak`,
      code: `-- Step 1: Create a SQL Server credential for Azure Blob Storage
CREATE CREDENTIAL AzureBackupCredential
    WITH IDENTITY   = 'myazurestorageaccount',
         SECRET     = 'sv=2023-01-01&ss=b&srt=sco&sp=rwdlacupiytfx&se=2025-12-31T00:00:00Z&st=2024-01-01T00:00:00Z&spr=https&sig=XXXXX';
-- (Replace with your actual SAS token from Azure portal)
GO

-- Step 2: Backup to Azure Blob
BACKUP DATABASE LearningDB
TO URL = 'https://myazurestorageaccount.blob.core.windows.net/sqlbackups/LearningDB_Full.bak'
WITH
    CREDENTIAL  = 'AzureBackupCredential',
    COMPRESSION,
    CHECKSUM,
    STATS = 10;
GO

-- Restore from Azure Blob
RESTORE DATABASE LearningDB
FROM URL = 'https://myazurestorageaccount.blob.core.windows.net/sqlbackups/LearningDB_Full.bak'
WITH
    CREDENTIAL = 'AzureBackupCredential',
    NORECOVERY,
    REPLACE,
    STATS = 10;
GO

-- List backups in Azure using backup history
SELECT database_name, backup_start_date, backup_finish_date,
       type, backup_size / 1024 / 1024 AS SizeMB, server_name
FROM   msdb.dbo.backupset
WHERE  database_name = 'LearningDB'
ORDER  BY backup_finish_date DESC;
GO`
    },
    {
      step: 4,
      title: "SQL Server Replication Basics",
      explanation: `**Replication** distributes data from one database (Publisher) to one or more databases (Subscribers) to support read scaling, reporting offload, or disaster recovery.\n\nThree main types:\n• **Snapshot Replication** — Copies the entire published dataset periodically. Simple but not real-time; suitable for mostly static reference data.\n• **Transactional Replication** — The Distribution Agent reads the Publisher's transaction log and applies changes to Subscribers in near real-time. Most common for OLTP data distribution.\n• **Merge Replication** — Changes can originate at both Publisher and Subscriber; conflicts are resolved via configurable rules. Used for disconnected or mobile scenarios.\n\nComponents: Publisher → Distributor (holds distribution database) → Subscriber.`,
      code: `-- Transactional replication setup overview (high-level T-SQL)
-- Step 1: Configure distribution (usually on the publisher or a dedicated server)
USE master;
EXEC sp_adddistributor @distributor = @@SERVERNAME;
EXEC sp_adddistributiondb @database = 'distribution';
GO

-- Step 2: Add publisher
EXEC sp_adddistpublisher
    @publisher      = @@SERVERNAME,
    @distribution_db = 'distribution',
    @working_directory = '\\SharedFolder\Replication';
GO

-- Step 3: Enable publication database
USE LearningDB;
EXEC sp_replicationdboption
    @dbname = 'LearningDB',
    @optname = 'publish',
    @value   = 'true';
GO

-- Step 4: Create publication
EXEC sp_addpublication
    @publication = 'EmployeesPub',
    @status      = 'active',
    @repl_freq   = 'continuous';   -- transactional
GO

-- Step 5: Add article (table to replicate)
EXEC sp_addarticle
    @publication = 'EmployeesPub',
    @article     = 'Employees',
    @source_object = 'Employees',
    @source_owner  = 'HR';
GO

-- View replication status
SELECT publication, subscriber_db, status, last_updated_by
FROM   distribution.dbo.MSsubscriptions;
GO`
    },
    {
      step: 5,
      title: "Backup Strategy and Testing",
      explanation: `A complete backup strategy answers:\n• **RPO (Recovery Point Objective)** — Maximum acceptable data loss. Full+Log backups every 15 minutes = max 15 min loss.\n• **RTO (Recovery Time Objective)** — Maximum acceptable downtime. Determines how fast you can restore.\n\nRecommended strategy for production:\n• **Sunday 10 PM** — Full backup.\n• **Mon–Sat every 6h** — Differential backup.\n• **Every 15–30 minutes** — Transaction log backup.\n\nStore backups in at least two locations (local + offsite/cloud). Automate with SQL Agent jobs. Test restores monthly in a non-production environment — an untested restore is not a backup strategy.`,
      code: `-- Script to verify backup completeness
SELECT database_name,
       MAX(CASE WHEN type = 'D' THEN backup_finish_date END) AS LastFull,
       MAX(CASE WHEN type = 'I' THEN backup_finish_date END) AS LastDiff,
       MAX(CASE WHEN type = 'L' THEN backup_finish_date END) AS LastLog
FROM   msdb.dbo.backupset
WHERE  database_name NOT IN ('master','model','msdb','tempdb')
GROUP  BY database_name
ORDER  BY LastFull DESC;
GO

-- Alert if a full backup is older than 7 days
SELECT database_name,
       MAX(backup_finish_date) AS LastFull,
       DATEDIFF(DAY, MAX(backup_finish_date), GETDATE()) AS DaysSinceFullBackup
FROM   msdb.dbo.backupset
WHERE  type = 'D'
GROUP  BY database_name
HAVING DATEDIFF(DAY, MAX(backup_finish_date), GETDATE()) > 7
ORDER  BY DaysSinceFullBackup DESC;
GO

-- Verify backup integrity (reads the backup and verifies checksums)
RESTORE VERIFYONLY
FROM DISK = 'C:\SQLBackups\LearningDB_Full.bak'
WITH CHECKSUM;
GO`
    }
  ],
  keyTakeaways: [
    "Use FULL recovery model in production to enable transaction log backups and point-in-time recovery; SIMPLE recovery model cannot recover to a specific moment in time.",
    "Always restore in the correct sequence: Full → Differential → Log backups, using WITH NORECOVERY on all but the last step, then WITH RECOVERY to bring the database online.",
    "Use WITH STOPAT on the final log restore to recover to a specific point in time — essential for recovering from accidental data loss.",
    "Back up to at least two locations (local disk + Azure Blob Storage); automate backups via SQL Server Agent jobs and verify completion with backupset DMV queries.",
    "Test your restore procedure monthly in a non-production environment — an untested backup strategy provides false confidence."
  ],
  practiceQuestions: [
    mcq(
      "mssql-backup-q1",
      "Which SQL Server recovery model enables transaction log backups and point-in-time recovery?",
      ["SIMPLE", "FULL", "BULK_LOGGED", "MINIMAL"],
      1,
      "FULL recovery model fully logs all transactions and supports Full, Differential, and Transaction Log backups, enabling point-in-time recovery. SIMPLE recovery model only supports Full and Differential backups and automatically reclaims log space, making log backups and point-in-time recovery impossible."
    ),
    mcq(
      "mssql-backup-q2",
      "In a restore sequence (Full → Differential → Log backups), what does WITH NORECOVERY do?",
      [
        "It skips recovery validation and restores faster",
        "It keeps the database in a restoring state so additional backups can be applied",
        "It recovers the database without a transaction log",
        "It creates a no-recovery checkpoint for rollback purposes"
      ],
      1,
      "WITH NORECOVERY leaves the database in a 'Restoring' state so that additional differential or log backups can be applied. The final step uses WITH RECOVERY to bring the database online. Applying WITH RECOVERY too early prevents any further restores."
    ),
    coding(
      "mssql-backup-q3",
      "Write the T-SQL to take a full backup of LearningDB to disk with compression and checksum enabled, then take a transaction log backup to a different file.",
      `-- Full backup
BACKUP DATABASE LearningDB
TO DISK = '/* path */'
WITH /* options */;
GO

-- Log backup
BACKUP LOG LearningDB
TO DISK = '/* path */'
WITH /* options */;
GO`,
      `BACKUP DATABASE LearningDB
TO DISK = 'C:\SQLBackups\LearningDB_Full.bak'
WITH
    NAME        = 'LearningDB Full Backup',
    COMPRESSION,
    CHECKSUM,
    STATS = 10;
GO

BACKUP LOG LearningDB
TO DISK = 'C:\SQLBackups\LearningDB_Log_' +
          REPLACE(CONVERT(VARCHAR(16), GETDATE(), 120), ':', '') + '.bak'
WITH COMPRESSION, CHECKSUM, STATS = 10;
GO`
    )
  ]
};

// ─── TOPIC 12: MSSQL Real-Time Projects ─────────────────────────────────────
const TOPIC_MSSQL_PROJECTS = {
  id: "mssql-projects",
  title: "MSSQL Real-Time Projects",
  courseId: "mssql",
  section: "advanced",
  prev: "mssql-backup",
  next: null,
  introduction: `This topic brings together everything learned in this course through four real-world database schemas: a Banking System, a Payroll Management System, an Inventory System, and an HR System. Each project includes a complete T-SQL schema (CREATE TABLE statements with constraints), sample data, and representative business queries. These schemas reflect the kinds of databases you will encounter or build in enterprise environments and serve as a portfolio-ready demonstration of SQL Server skills.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Building a House vs Furnishing It",
    body: `Learning SQL Server syntax is like learning carpentry — you know how to use each tool. Building a real project schema is like designing and constructing an actual house. The schema design (tables, relationships, constraints) is the architectural blueprint. The sample data is the furniture. The business queries are the daily activities the house supports — cooking (payroll runs), security checks (account balance validations), inventory of supplies (stock queries), and HR processes (performance reviews). A poorly designed schema is like a house with no corridors — you cannot get from one room to another without tearing walls down.`
  },
  conceptSteps: [
    {
      step: 1,
      title: "Project 1: Banking Database",
      explanation: `The Banking Database manages customer accounts and transactions. Key design decisions:\n• **Customers** → **Accounts** is one-to-many (a customer can have multiple accounts).\n• **Transactions** stores all credits and debits with a TransactionType column. Balance is derived, not stored (computed from transactions or a cached summary).\n• **AccountBalance** is a computed summary table updated by a trigger on Transactions to avoid recomputing balance from all transactions on every query.\n• Indexes on AccountNumber (unique), CustomerId (FK), and TransactionDate (range queries).`,
      code: `CREATE DATABASE BankingDB;
GO
USE BankingDB;
GO

CREATE TABLE Customers
(
    CustomerId   INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    FirstName    NVARCHAR(50)  NOT NULL,
    LastName     NVARCHAR(50)  NOT NULL,
    Email        NVARCHAR(100) NOT NULL UNIQUE,
    Phone        VARCHAR(20)   NULL,
    DateOfBirth  DATE          NOT NULL,
    CreatedAt    DATETIME2(7)  NOT NULL DEFAULT SYSDATETIME()
);
GO

CREATE TABLE Accounts
(
    AccountId     INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    AccountNumber VARCHAR(20)   NOT NULL UNIQUE,
    CustomerId    INT           NOT NULL REFERENCES Customers(CustomerId),
    AccountType   VARCHAR(20)   NOT NULL CHECK (AccountType IN ('Savings','Checking','Loan')),
    Balance       DECIMAL(18,2) NOT NULL DEFAULT 0 CHECK (Balance >= 0),
    IsActive      BIT           NOT NULL DEFAULT 1,
    OpenedDate    DATE          NOT NULL DEFAULT GETDATE()
);
GO

CREATE TABLE Transactions
(
    TransactionId   BIGINT        NOT NULL IDENTITY(1,1) PRIMARY KEY,
    AccountId       INT           NOT NULL REFERENCES Accounts(AccountId),
    TransactionType VARCHAR(10)   NOT NULL CHECK (TransactionType IN ('CREDIT','DEBIT')),
    Amount          DECIMAL(18,2) NOT NULL CHECK (Amount > 0),
    Description     NVARCHAR(200) NULL,
    TransactionDate DATETIME2(7)  NOT NULL DEFAULT SYSDATETIME(),
    ReferenceNo     VARCHAR(50)   NULL
);
GO

CREATE INDEX IX_Transactions_AccountId   ON Transactions (AccountId, TransactionDate DESC);
CREATE INDEX IX_Transactions_Date        ON Transactions (TransactionDate);
GO

-- Sample data
INSERT INTO Customers (FirstName, LastName, Email, Phone, DateOfBirth) VALUES
('Alice', 'Smith', 'alice@bank.com', '555-0101', '1985-03-15'),
('Bob',   'Jones', 'bob@bank.com',   '555-0102', '1990-07-22');
GO

INSERT INTO Accounts (AccountNumber, CustomerId, AccountType, Balance) VALUES
('ACC-001', 1, 'Savings',  5000.00),
('ACC-002', 1, 'Checking', 1500.00),
('ACC-003', 2, 'Savings',  8000.00);
GO

INSERT INTO Transactions (AccountId, TransactionType, Amount, Description) VALUES
(1, 'CREDIT', 1000.00, 'Salary deposit'),
(1, 'DEBIT',   200.00, 'ATM withdrawal'),
(2, 'DEBIT',   350.00, 'Rent payment'),
(3, 'CREDIT', 2500.00, 'Transfer in');
GO

-- Business queries
-- Account statement: all transactions for an account
SELECT t.TransactionId, t.TransactionDate, t.TransactionType,
       t.Amount, t.Description,
       SUM(CASE WHEN t.TransactionType = 'CREDIT' THEN t.Amount
                ELSE -t.Amount END)
           OVER (PARTITION BY t.AccountId ORDER BY t.TransactionDate
                 ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS RunningBalance
FROM   Transactions t
WHERE  t.AccountId = 1
ORDER  BY t.TransactionDate;
GO

-- Total balance per customer across all accounts
SELECT c.FirstName + ' ' + c.LastName AS Customer,
       COUNT(a.AccountId)             AS AccountCount,
       SUM(a.Balance)                 AS TotalBalance
FROM   Customers c
JOIN   Accounts  a ON c.CustomerId = a.CustomerId
WHERE  a.IsActive = 1
GROUP  BY c.CustomerId, c.FirstName, c.LastName
ORDER  BY TotalBalance DESC;
GO`
    },
    {
      step: 2,
      title: "Project 2: Payroll Management System",
      explanation: `The Payroll System manages employee compensation, deductions, and pay runs. Key entities:\n• **Employees** → **Payroll** is one-to-many (multiple pay periods per employee).\n• **Deductions** stores variable deductions (tax, insurance, pension) per payroll run.\n• A **stored procedure** runs the monthly payroll: calculates gross pay, applies deductions, inserts payroll records.\n• **PayrollSummary** view provides a consolidated view per employee per period.`,
      code: `CREATE DATABASE PayrollDB;
GO
USE PayrollDB;
GO

CREATE TABLE Employees
(
    EmployeeId    INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    FirstName     NVARCHAR(50)  NOT NULL,
    LastName      NVARCHAR(50)  NOT NULL,
    Department    NVARCHAR(50)  NOT NULL,
    Position      NVARCHAR(100) NOT NULL,
    BaseSalary    DECIMAL(12,2) NOT NULL CHECK (BaseSalary > 0),
    JoinDate      DATE          NOT NULL,
    IsActive      BIT           NOT NULL DEFAULT 1
);
GO

CREATE TABLE PayrollRun
(
    PayrollRunId  INT          NOT NULL IDENTITY(1,1) PRIMARY KEY,
    PayPeriodStart DATE        NOT NULL,
    PayPeriodEnd   DATE        NOT NULL,
    RunDate        DATETIME2   NOT NULL DEFAULT SYSDATETIME(),
    ProcessedBy    NVARCHAR(100) NOT NULL DEFAULT SUSER_NAME()
);
GO

CREATE TABLE Payroll
(
    PayrollId     BIGINT        NOT NULL IDENTITY(1,1) PRIMARY KEY,
    EmployeeId    INT           NOT NULL REFERENCES Employees(EmployeeId),
    PayrollRunId  INT           NOT NULL REFERENCES PayrollRun(PayrollRunId),
    GrossPay      DECIMAL(12,2) NOT NULL,
    TaxDeduction  DECIMAL(12,2) NOT NULL,
    InsuranceDed  DECIMAL(12,2) NOT NULL DEFAULT 0,
    PensionDed    DECIMAL(12,2) NOT NULL DEFAULT 0,
    NetPay        DECIMAL(12,2) NOT NULL,
    PaymentDate   DATE          NOT NULL,
    CONSTRAINT UQ_Payroll_EmpRun UNIQUE (EmployeeId, PayrollRunId)
);
GO

-- Payroll run stored procedure
CREATE PROCEDURE usp_RunMonthlyPayroll
    @PayPeriodStart DATE,
    @PayPeriodEnd   DATE
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRANSACTION;
    BEGIN TRY
        -- Create payroll run record
        INSERT INTO PayrollRun (PayPeriodStart, PayPeriodEnd)
        VALUES (@PayPeriodStart, @PayPeriodEnd);

        DECLARE @RunId INT = SCOPE_IDENTITY();

        -- Calculate and insert payroll for all active employees
        INSERT INTO Payroll (EmployeeId, PayrollRunId, GrossPay,
                             TaxDeduction, InsuranceDed, PensionDed, NetPay, PaymentDate)
        SELECT EmployeeId,
               @RunId,
               BaseSalary                                    AS GrossPay,
               ROUND(BaseSalary * 0.20, 2)                  AS TaxDeduction,    -- 20% tax
               ROUND(BaseSalary * 0.03, 2)                  AS InsuranceDed,    -- 3% insurance
               ROUND(BaseSalary * 0.05, 2)                  AS PensionDed,      -- 5% pension
               ROUND(BaseSalary * (1 - 0.20 - 0.03 - 0.05), 2) AS NetPay,
               EOMONTH(@PayPeriodEnd)                        AS PaymentDate
        FROM   Employees
        WHERE  IsActive = 1;

        COMMIT TRANSACTION;
        PRINT 'Payroll run completed. RunId: ' + CAST(@RunId AS NVARCHAR(10));
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION;
        THROW;
    END CATCH;
END;
GO

-- Sample data and execute
INSERT INTO Employees (FirstName,LastName,Department,Position,BaseSalary,JoinDate) VALUES
('Alice','Smith','Engineering','Senior Dev',90000,'2020-01-15'),
('Bob','Jones','Finance','Analyst',75000,'2021-03-01');
GO

EXEC usp_RunMonthlyPayroll '2024-01-01', '2024-01-31';
GO

SELECT e.FirstName, e.LastName, p.GrossPay, p.TaxDeduction,
       p.InsuranceDed, p.PensionDed, p.NetPay, p.PaymentDate
FROM   Payroll   p
JOIN   Employees e ON p.EmployeeId = e.EmployeeId
ORDER  BY p.NetPay DESC;
GO`
    },
    {
      step: 3,
      title: "Project 3: Inventory Management System",
      explanation: `The Inventory System tracks products, stock levels, and purchase/sales orders. Key design:\n• **Products** → **StockMovements** tracks all inventory changes (IN from suppliers, OUT from sales).\n• Current stock is a computed aggregate from StockMovements (or a cached balance updated by trigger).\n• **Orders** and **OrderItems** handle customer purchase orders.\n• Business rules: stock cannot go negative (checked by trigger or procedure); reorder alerts when stock falls below ReorderLevel.`,
      code: `CREATE DATABASE InventoryDB;
GO
USE InventoryDB;
GO

CREATE TABLE Categories
(
    CategoryId   INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    CategoryName NVARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE Products
(
    ProductId    INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    ProductCode  VARCHAR(20)   NOT NULL UNIQUE,
    ProductName  NVARCHAR(100) NOT NULL,
    CategoryId   INT           NOT NULL REFERENCES Categories(CategoryId),
    UnitPrice    DECIMAL(10,2) NOT NULL CHECK (UnitPrice > 0),
    CurrentStock INT           NOT NULL DEFAULT 0,
    ReorderLevel INT           NOT NULL DEFAULT 10,
    IsActive     BIT           NOT NULL DEFAULT 1
);

CREATE TABLE Suppliers
(
    SupplierId   INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    SupplierName NVARCHAR(100) NOT NULL,
    ContactEmail NVARCHAR(100) NULL
);

CREATE TABLE StockMovements
(
    MovementId   BIGINT        NOT NULL IDENTITY(1,1) PRIMARY KEY,
    ProductId    INT           NOT NULL REFERENCES Products(ProductId),
    MovementType VARCHAR(10)   NOT NULL CHECK (MovementType IN ('IN','OUT','ADJUST')),
    Quantity     INT           NOT NULL CHECK (Quantity <> 0),
    SupplierId   INT           NULL REFERENCES Suppliers(SupplierId),
    Reference    VARCHAR(50)   NULL,
    MovedAt      DATETIME2(7)  NOT NULL DEFAULT SYSDATETIME()
);

CREATE TABLE Orders
(
    OrderId      INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    CustomerName NVARCHAR(100) NOT NULL,
    OrderDate    DATE          NOT NULL DEFAULT GETDATE(),
    Status       VARCHAR(20)   NOT NULL DEFAULT 'Pending'
);

CREATE TABLE OrderItems
(
    OrderItemId  INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    OrderId      INT           NOT NULL REFERENCES Orders(OrderId),
    ProductId    INT           NOT NULL REFERENCES Products(ProductId),
    Quantity     INT           NOT NULL CHECK (Quantity > 0),
    UnitPrice    DECIMAL(10,2) NOT NULL
);
GO

-- Trigger: update CurrentStock on StockMovements insert
CREATE TRIGGER trg_UpdateStock ON StockMovements AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE p
    SET    p.CurrentStock = p.CurrentStock +
           CASE i.MovementType WHEN 'IN' THEN i.Quantity
                               WHEN 'OUT' THEN -i.Quantity
                               ELSE i.Quantity END
    FROM   Products p
    JOIN   INSERTED i ON p.ProductId = i.ProductId;

    -- Check for negative stock
    IF EXISTS (SELECT 1 FROM Products WHERE CurrentStock < 0)
    BEGIN
        ROLLBACK;
        THROW 50020, 'Insufficient stock for one or more products.', 1;
    END;
END;
GO

-- Sample data and business queries
INSERT INTO Categories VALUES ('Electronics'),('Office Supplies');
INSERT INTO Products (ProductCode,ProductName,CategoryId,UnitPrice,ReorderLevel)
VALUES ('ELEC-001','Laptop',1,999.99,5),
       ('ELEC-002','Mouse',1,29.99,20),
       ('OFF-001','Notebook',2,4.99,50);
INSERT INTO Suppliers VALUES ('TechCorp','tech@corp.com');
INSERT INTO StockMovements (ProductId,MovementType,Quantity,SupplierId)
VALUES (1,'IN',100,1),(2,'IN',500,1),(3,'IN',1000,1);
GO

-- Products below reorder level
SELECT ProductCode, ProductName, CurrentStock, ReorderLevel,
       ReorderLevel - CurrentStock AS ShortfallQty
FROM   Products
WHERE  CurrentStock <= ReorderLevel AND IsActive = 1
ORDER  BY ShortfallQty DESC;
GO

-- Top selling products (by total OUT movements)
SELECT p.ProductName,
       SUM(ABS(sm.Quantity)) AS UnitsSold
FROM   StockMovements sm
JOIN   Products        p  ON sm.ProductId = p.ProductId
WHERE  sm.MovementType = 'OUT'
GROUP  BY p.ProductId, p.ProductName
ORDER  BY UnitsSold DESC;
GO`
    },
    {
      step: 4,
      title: "Project 4: HR System",
      explanation: `The HR System manages the complete employee lifecycle: hiring, departments, job history, performance reviews, and leave management. Key design decisions:\n• **JobHistory** tracks role changes with start/end dates — a slowly-changing-dimension pattern.\n• **PerformanceReviews** stores annual ratings per employee.\n• **LeaveRequests** manages leave balances and approvals.\n• Complex queries: org chart (recursive CTE), headcount by department, average tenure, and leave balance calculations.`,
      code: `CREATE DATABASE HRDB;
GO
USE HRDB;
GO

CREATE TABLE Departments
(
    DepartmentId   INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    DepartmentName NVARCHAR(100) NOT NULL,
    ManagerId      INT           NULL   -- self-reference added after Employees
);

CREATE TABLE Employees
(
    EmployeeId   INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    EmployeeCode VARCHAR(20)   NOT NULL UNIQUE,
    FirstName    NVARCHAR(50)  NOT NULL,
    LastName     NVARCHAR(50)  NOT NULL,
    Email        NVARCHAR(100) NOT NULL UNIQUE,
    DepartmentId INT           NOT NULL REFERENCES Departments(DepartmentId),
    ManagerId    INT           NULL     REFERENCES Employees(EmployeeId),
    HireDate     DATE          NOT NULL,
    TerminationDate DATE       NULL,
    IsActive     BIT           NOT NULL DEFAULT 1
);

ALTER TABLE Departments
    ADD CONSTRAINT FK_Dept_Manager FOREIGN KEY (ManagerId) REFERENCES Employees(EmployeeId);
GO

CREATE TABLE JobHistory
(
    JobHistoryId INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    EmployeeId   INT           NOT NULL REFERENCES Employees(EmployeeId),
    JobTitle     NVARCHAR(100) NOT NULL,
    Salary       DECIMAL(12,2) NOT NULL,
    StartDate    DATE          NOT NULL,
    EndDate      DATE          NULL,   -- NULL = current role
    CONSTRAINT CHK_JobDates CHECK (EndDate IS NULL OR EndDate > StartDate)
);

CREATE TABLE PerformanceReviews
(
    ReviewId     INT           NOT NULL IDENTITY(1,1) PRIMARY KEY,
    EmployeeId   INT           NOT NULL REFERENCES Employees(EmployeeId),
    ReviewYear   INT           NOT NULL,
    Rating       TINYINT       NOT NULL CHECK (Rating BETWEEN 1 AND 5),
    Comments     NVARCHAR(MAX) NULL,
    ReviewedBy   INT           NOT NULL REFERENCES Employees(EmployeeId),
    ReviewDate   DATE          NOT NULL DEFAULT GETDATE()
);

CREATE TABLE LeaveRequests
(
    LeaveId      INT          NOT NULL IDENTITY(1,1) PRIMARY KEY,
    EmployeeId   INT          NOT NULL REFERENCES Employees(EmployeeId),
    LeaveType    VARCHAR(20)  NOT NULL CHECK (LeaveType IN ('Annual','Sick','Maternity','Unpaid')),
    StartDate    DATE         NOT NULL,
    EndDate      DATE         NOT NULL,
    DaysRequested AS DATEDIFF(DAY, StartDate, EndDate) + 1 PERSISTED,
    Status       VARCHAR(20)  NOT NULL DEFAULT 'Pending',
    ApprovedBy   INT          NULL REFERENCES Employees(EmployeeId)
);
GO

-- Sample data
INSERT INTO Departments (DepartmentName) VALUES ('Engineering'),('Finance'),('HR');
INSERT INTO Employees (EmployeeCode,FirstName,LastName,Email,DepartmentId,HireDate)
VALUES ('EMP001','Alice','Smith','alice@hr.com',1,'2018-01-15'),
       ('EMP002','Bob','Jones','bob@hr.com',1,'2020-06-01'),
       ('EMP003','Carol','White','carol@hr.com',2,'2019-03-20');
GO

INSERT INTO JobHistory (EmployeeId,JobTitle,Salary,StartDate) VALUES
(1,'Senior Engineer',90000,'2018-01-15'),
(2,'Junior Engineer',65000,'2020-06-01'),
(3,'Finance Analyst',72000,'2019-03-20');
GO

INSERT INTO PerformanceReviews (EmployeeId,ReviewYear,Rating,ReviewedBy) VALUES
(2,2023,4,1),(3,2023,5,1);
GO

-- Business queries
-- Employee tenure and current role
SELECT e.FirstName + ' ' + e.LastName AS Employee,
       jh.JobTitle,
       jh.Salary,
       DATEDIFF(YEAR, e.HireDate, GETDATE()) AS TenureYears,
       d.DepartmentName
FROM   Employees   e
JOIN   JobHistory  jh ON e.EmployeeId = jh.EmployeeId AND jh.EndDate IS NULL
JOIN   Departments d  ON e.DepartmentId = d.DepartmentId
WHERE  e.IsActive = 1
ORDER  BY TenureYears DESC;
GO

-- Headcount and average salary by department
SELECT d.DepartmentName,
       COUNT(e.EmployeeId)    AS Headcount,
       AVG(jh.Salary)         AS AvgSalary,
       MIN(e.HireDate)        AS OldestHire
FROM   Departments d
LEFT   JOIN Employees  e  ON d.DepartmentId = e.DepartmentId AND e.IsActive = 1
LEFT   JOIN JobHistory jh ON e.EmployeeId = jh.EmployeeId AND jh.EndDate IS NULL
GROUP  BY d.DepartmentId, d.DepartmentName
ORDER  BY Headcount DESC;
GO

-- Performance rating distribution
SELECT Rating,
       COUNT(*)                                       AS ReviewCount,
       ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER(), 1) AS Percentage
FROM   PerformanceReviews
WHERE  ReviewYear = 2023
GROUP  BY Rating
ORDER  BY Rating;
GO`
    },
    {
      step: 5,
      title: "Cross-Project Patterns and Best Practices",
      explanation: `Looking across all four projects, common patterns emerge that apply to any enterprise SQL Server database:\n\n1. **Identity + Natural Key** — IDENTITY(1,1) for the surrogate PK, a VARCHAR business key (AccountNumber, ProductCode, EmployeeCode) with UNIQUE constraint.\n2. **Audit Columns** — CreatedAt DATETIME2 DEFAULT SYSDATETIME(), CreatedBy DEFAULT SUSER_NAME() on all tables.\n3. **Soft Delete** — IsActive BIT rather than hard DELETE — preserve history and allow easy undelete.\n4. **Computed Columns** — DaysRequested AS DATEDIFF(DAY, StartDate, EndDate) + 1 PERSISTED — value computed and stored.\n5. **CHECK Constraints** — Define valid values in the schema, not just in application code.\n6. **Stored Procedures for Business Logic** — All multi-step operations (payroll run, stock update) wrapped in transactions.`,
      code: `-- Template: enterprise table with all best-practice columns
CREATE TABLE dbo.EntityTemplate
(
    -- Surrogate key
    EntityId       INT           NOT NULL IDENTITY(1,1) CONSTRAINT PK_Entity PRIMARY KEY,

    -- Natural/business key
    EntityCode     VARCHAR(20)   NOT NULL CONSTRAINT UQ_EntityCode UNIQUE,

    -- Business columns
    EntityName     NVARCHAR(100) NOT NULL,
    EntityType     VARCHAR(30)   NOT NULL CONSTRAINT CHK_EntityType CHECK (EntityType IN ('A','B','C')),
    Amount         DECIMAL(12,2) NOT NULL CONSTRAINT CHK_Amount CHECK (Amount >= 0),

    -- Soft delete
    IsActive       BIT           NOT NULL CONSTRAINT DF_IsActive DEFAULT 1,

    -- Audit columns
    CreatedAt      DATETIME2(7)  NOT NULL CONSTRAINT DF_CreatedAt  DEFAULT SYSDATETIME(),
    CreatedBy      NVARCHAR(100) NOT NULL CONSTRAINT DF_CreatedBy  DEFAULT SUSER_NAME(),
    ModifiedAt     DATETIME2(7)  NULL,
    ModifiedBy     NVARCHAR(100) NULL,

    -- Optimistic concurrency
    RowVersion     ROWVERSION    NOT NULL
);
GO

-- Standard indexes on the template
CREATE NONCLUSTERED INDEX IX_Entity_Code   ON dbo.EntityTemplate (EntityCode) WHERE IsActive = 1;
CREATE NONCLUSTERED INDEX IX_Entity_Type   ON dbo.EntityTemplate (EntityType, CreatedAt DESC);
GO

-- Summary: query to inspect all user tables and their row counts
SELECT t.name AS TableName,
       s.name AS SchemaName,
       p.rows  AS ApproxRowCount
FROM   sys.tables    t
JOIN   sys.schemas   s ON t.schema_id = s.schema_id
JOIN   sys.partitions p ON t.object_id = p.object_id AND p.index_id IN (0,1)
WHERE  t.is_ms_shipped = 0
ORDER  BY p.rows DESC;
GO`
    }
  ],
  keyTakeaways: [
    "Use a surrogate IDENTITY primary key for joins and a separate VARCHAR natural/business key with a UNIQUE constraint for human-readable references.",
    "Soft deletes (IsActive BIT) preserve historical data and referential integrity — filter with WHERE IsActive = 1 in queries and views.",
    "Wrap all multi-step business operations (payroll runs, order processing, stock transfers) in stored procedures with explicit transactions and TRY/CATCH error handling.",
    "Audit columns (CreatedAt, CreatedBy, ModifiedAt, ModifiedBy) with DEFAULT values provide a baseline audit trail without requiring additional trigger logic.",
    "Validate business rules at the database level using CHECK constraints — do not rely solely on application validation, which can be bypassed by direct database access."
  ],
  practiceQuestions: [
    mcq(
      "mssql-projects-q1",
      "In the Banking Database, why is it better to compute a running balance using a window function rather than storing a balance column on each transaction row?",
      [
        "Window functions are faster than stored columns",
        "Storing balance per row creates update anomalies and data inconsistency when rows are corrected",
        "SQL Server does not support storing DECIMAL in transaction tables",
        "Running totals require less disk space"
      ],
      1,
      "Storing a derived value (balance) on each row creates update anomalies — if a historical transaction is corrected, every subsequent balance row must also be updated. Computing balance via a window function (running SUM OVER) always derives a consistent value from the source data."
    ),
    mcq(
      "mssql-projects-q2",
      "In the Inventory System, a trigger updates CurrentStock after each StockMovement insert. What is the benefit of this approach over computing stock from all movements on every query?",
      [
        "Triggers are always faster than GROUP BY queries",
        "The cached CurrentStock value avoids re-aggregating potentially millions of movement rows on every stock query",
        "SQL Server cannot GROUP BY on large tables",
        "Triggers prevent duplicate inventory entries"
      ],
      1,
      "Aggregating all StockMovements every time a stock level is checked becomes expensive as the movements table grows. Maintaining a cached CurrentStock via a trigger means the stock check is a simple column read (O(1)) rather than an aggregate over potentially millions of rows."
    ),
    coding(
      "mssql-projects-q3",
      "Write a query for the HR System that uses a recursive CTE to show the management hierarchy — each employee with their manager, starting from the top-level (no manager) and indenting by level.",
      `WITH OrgHierarchy AS
(
    -- Anchor: top-level employees
    SELECT EmployeeId, FirstName, LastName, ManagerId, 0 AS Level
    FROM   Employees
    WHERE  /* no manager */

    UNION ALL

    -- Recursive: next level down
    SELECT e.EmployeeId, e.FirstName, e.LastName, e.ManagerId, oh.Level + 1
    FROM   Employees e
    JOIN   /* recursive join */
)
SELECT /* indented name */, Level
FROM   OrgHierarchy
ORDER  BY Level, LastName;`,
      `WITH OrgHierarchy AS
(
    SELECT EmployeeId, FirstName, LastName, ManagerId, 0 AS Level
    FROM   Employees
    WHERE  ManagerId IS NULL   -- top-level: no manager

    UNION ALL

    SELECT e.EmployeeId, e.FirstName, e.LastName, e.ManagerId, oh.Level + 1
    FROM   Employees   e
    JOIN   OrgHierarchy oh ON e.ManagerId = oh.EmployeeId
)
SELECT REPLICATE('  ', Level) + FirstName + ' ' + LastName AS EmployeeHierarchy,
       Level
FROM   OrgHierarchy
ORDER  BY Level, LastName
OPTION (MAXRECURSION 20);
GO`
    )
  ]
};

// ─── Registry and Getter ────────────────────────────────────────────────────
const MSSQL_REGISTRY = {
  "mssql::basics::mssql-intro":      TOPIC_MSSQL_INTRO,
  "mssql::basics::mssql-objects":    TOPIC_MSSQL_OBJECTS,
  "mssql::basics::mssql-datatypes":  TOPIC_MSSQL_DATATYPES,
  "mssql::basics::mssql-queries":    TOPIC_MSSQL_QUERIES,
  "mssql::core::mssql-joins":        TOPIC_MSSQL_JOINS,
  "mssql::core::mssql-advanced":     TOPIC_MSSQL_ADVANCED,
  "mssql::core::mssql-sprocs":       TOPIC_MSSQL_SPROCS,
  "mssql::core::mssql-indexes":      TOPIC_MSSQL_INDEXES,
  "mssql::advanced::mssql-admin":    TOPIC_MSSQL_ADMIN,
  "mssql::advanced::mssql-security": TOPIC_MSSQL_SECURITY,
  "mssql::advanced::mssql-backup":   TOPIC_MSSQL_BACKUP,
  "mssql::advanced::mssql-projects": TOPIC_MSSQL_PROJECTS,
};

export function getMSSQLContent(courseId, section, topicId) {
  return MSSQL_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
