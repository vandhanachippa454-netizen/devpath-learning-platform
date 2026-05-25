const mcq = (id, question, options, answerIndex, explanation) => ({
  type: "mcq", id, question, options, answerIndex, explanation,
});
const coding = (id, question, starterCode, sampleSolution) => ({
  type: "coding", id, question, starterCode, sampleSolution,
});

const HIVE_REGISTRY = {

  // ─── BASICS ──────────────────────────────────────────────────────────────

  "hive::basics::intro-hive": {
    id: "intro-hive", title: "Introduction to Apache Hive", courseId: "hive",
    section: "basics", prev: null, next: "hive-architecture",
    introduction: "Apache Hive is a data warehouse infrastructure built on top of Hadoop that provides an SQL-like query language called HiveQL (HQL). It translates SQL queries into MapReduce/Tez/Spark jobs, making it easy to analyze large datasets stored in HDFS without writing Java MapReduce code.",
    realWorldAnalogy: {
      title: "Hive as a Virtual SQL Layer over HDFS",
      body: "Think of HDFS as a huge filing cabinet with millions of raw text files. Hive is a librarian who has catalogued every file — knowing exactly where each column lives, what the schema is, and how to answer your SQL query by scanning only the relevant files. You speak SQL; Hive translates it into filing-cabinet operations behind the scenes.",
    },
    conceptSteps: [
      { step: 1, title: "What Hive Solves", explanation: "Before Hive, analysts had to write Java MapReduce code to process HDFS data. Hive adds a SQL interface that data analysts already know, lowering the barrier dramatically.", code: `-- Without Hive: Java MapReduce (100+ lines)
-- With Hive:
SELECT department, COUNT(*) AS emp_count
FROM employees
GROUP BY department;` },
      { step: 2, title: "Hive vs Traditional RDBMS", explanation: "Hive is NOT a replacement for RDBMS. It is optimised for batch reads of massive datasets, not OLTP. Latency is seconds-to-minutes, not milliseconds.", code: `-- RDBMS: good for OLTP, small data, fast updates
-- Hive:   good for OLAP, massive data, batch reads

-- Hive does NOT support:
-- • Real-time row inserts (use HBase)
-- • Transactions (without ACID config)
-- • Sub-second latency` },
      { step: 3, title: "Execution Engines", explanation: "By default Hive used MapReduce. Modern Hive uses Tez (DAG-based, much faster) or Spark as the execution engine.", code: `-- Set execution engine per session
SET hive.execution.engine=tez;    -- recommended
SET hive.execution.engine=spark;  -- use Spark
SET hive.execution.engine=mr;     -- legacy MapReduce` },
      { step: 4, title: "HiveQL Basics", explanation: "HiveQL is mostly ANSI SQL with Hive-specific extensions. Most SELECT, GROUP BY, JOIN, WHERE, ORDER BY work as expected.", code: `-- Create a managed table
CREATE TABLE sales (
  id      INT,
  product STRING,
  amount  DOUBLE,
  sale_dt STRING
)
ROW FORMAT DELIMITED
FIELDS TERMINATED BY ','
STORED AS TEXTFILE;

-- Load data from HDFS
LOAD DATA INPATH '/data/sales.csv' INTO TABLE sales;

-- Query
SELECT product, SUM(amount) AS revenue
FROM   sales
GROUP  BY product
ORDER  BY revenue DESC
LIMIT  10;` },
      { step: 5, title: "Hive Metastore", explanation: "The Hive Metastore is a relational database (Derby by default, MySQL/PostgreSQL in production) that stores all table schemas, partition metadata, and location info. It is separate from the actual data.", code: `-- Metastore stores:
-- • Database/table/column definitions
-- • SerDe (serialisation/deserialisation) info
-- • Partition metadata
-- • Storage location (HDFS path)

-- Check table location
DESCRIBE FORMATTED sales;
-- → Location: hdfs://namenode:8020/user/hive/warehouse/sales` },
    ],
    keyTakeaways: [
      "Hive adds a SQL interface on top of HDFS/Hadoop",
      "HiveQL translates to MapReduce, Tez, or Spark jobs",
      "Best for batch analytics, NOT for OLTP or low-latency queries",
      "Metastore holds schema metadata; data lives in HDFS",
    ],
    practiceQuestions: [
      mcq("hive-intro-1", "Which execution engine gives the best performance in modern Hive?",
        ["MapReduce", "Tez", "Spark", "Both Tez and Spark (Tez default)"], 3,
        "Tez is the recommended default; Spark is also supported. Both are faster than MapReduce."),
      mcq("hive-intro-2", "Where does Hive store table schema metadata?",
        ["HDFS", "HBase", "Hive Metastore", "ZooKeeper"], 2,
        "The Hive Metastore (backed by Derby/MySQL/PostgreSQL) stores all schema, partition, and location metadata."),
    ],
  },

  "hive::basics::hive-architecture": {
    id: "hive-architecture", title: "Hive Architecture", courseId: "hive",
    section: "basics", prev: "intro-hive", next: "hiveql",
    introduction: "Hive's architecture consists of the Hive Client, Driver (compiler, optimizer, executor), Metastore, and the underlying execution layer (Hadoop/Tez/Spark). Understanding how a query flows through these components helps in debugging and optimising jobs.",
    realWorldAnalogy: {
      title: "Hive Architecture as a Restaurant Kitchen",
      body: "The Hive Client is the waiter taking your SQL order. The Driver/Compiler is the head chef translating the order into individual cooking steps (execution plan). The Metastore is the inventory system knowing where ingredients are stored. The execution engine (Tez/Spark) is the kitchen staff doing the actual cooking. HDFS is the pantry.",
    },
    conceptSteps: [
      { step: 1, title: "Hive Client Layer", explanation: "Clients submit queries via CLI, JDBC/ODBC (through HiveServer2), or Web UI. HiveServer2 is the thrift server that allows multiple concurrent clients.", code: `# Connect via Hive CLI
hive

# Connect via Beeline (preferred with HiveServer2)
beeline -u jdbc:hive2://localhost:10000 -n hive -p hive

# Connect via Python (PyHive)
from pyhive import hive
conn = hive.Connection(host='localhost', port=10000)
cursor = conn.cursor()
cursor.execute("SELECT COUNT(*) FROM sales")
print(cursor.fetchone())` },
      { step: 2, title: "Driver: Compiler, Optimizer, Executor", explanation: "The Driver receives the HiveQL query, parses it, performs semantic analysis against the Metastore, optimizes the logical plan, and generates the physical execution plan (DAG of tasks).", code: `-- Query flow:
-- 1. Parse: SQL → AST
-- 2. Semantic Analysis: validate table/column names via Metastore
-- 3. Logical Plan generation
-- 4. Optimization (predicate pushdown, partition pruning)
-- 5. Physical Plan → MapReduce/Tez/Spark DAG
-- 6. Execution

-- See execution plan
EXPLAIN SELECT product, SUM(amount) FROM sales GROUP BY product;
EXPLAIN EXTENDED ...; -- verbose plan` },
      { step: 3, title: "Hive Metastore", explanation: "A central repository for metadata. In production it runs as a standalone service (Metastore Server) backed by MySQL or PostgreSQL. All Hive clients share the same metastore.", code: `# hive-site.xml metastore config
<property>
  <name>javax.jdo.option.ConnectionURL</name>
  <value>jdbc:mysql://localhost/metastore</value>
</property>
<property>
  <name>javax.jdo.option.ConnectionDriverName</name>
  <value>com.mysql.jdbc.Driver</value>
</property>
<property>
  <name>hive.metastore.uris</name>
  <value>thrift://metastore-host:9083</value>
</property>` },
      { step: 4, title: "Managed vs External Tables", explanation: "Managed (internal) tables: Hive owns both metadata AND data; dropping the table deletes HDFS data. External tables: Hive owns only metadata; dropping the table leaves HDFS data intact.", code: `-- Managed table (Hive controls data lifecycle)
CREATE TABLE managed_sales (
  id INT, product STRING, amount DOUBLE
) STORED AS ORC;

-- External table (data already in HDFS)
CREATE EXTERNAL TABLE ext_logs (
  ts STRING, level STRING, msg STRING
)
ROW FORMAT DELIMITED FIELDS TERMINATED BY '\t'
LOCATION '/data/logs/';

-- Drop external table → metadata deleted, HDFS data remains
DROP TABLE ext_logs;` },
      { step: 5, title: "SerDe (Serializer/Deserializer)", explanation: "SerDe defines how Hive reads/writes data. Built-in SerDes handle CSV, JSON, RegEx, Avro, ORC, Parquet. Custom SerDes can be written for proprietary formats.", code: `-- JSON SerDe
CREATE TABLE json_events (
  event_id STRING,
  user_id  INT,
  action   STRING
)
ROW FORMAT SERDE 'org.apache.hive.hcatalog.data.JsonSerDe'
STORED AS TEXTFILE
LOCATION '/data/events/';

-- Avro SerDe
CREATE TABLE avro_table
STORED AS AVRO
TBLPROPERTIES ('avro.schema.url'='hdfs:///schemas/user.avsc');` },
    ],
    keyTakeaways: [
      "HiveServer2 + Beeline is the recommended client setup",
      "Driver compiles SQL into a DAG of tasks for the execution engine",
      "Metastore is the central schema/metadata service — back it up!",
      "Prefer EXTERNAL tables for shared datasets; MANAGED for Hive-owned data",
      "SerDe controls how raw bytes are mapped to rows and columns",
    ],
    practiceQuestions: [
      mcq("hive-arch-1", "What happens when you DROP a MANAGED table in Hive?",
        ["Only metadata is deleted", "Only HDFS data is deleted", "Both metadata and HDFS data are deleted", "Nothing is deleted"], 2,
        "Managed tables: Hive owns both metadata and data. DROP deletes both."),
      mcq("hive-arch-2", "Which component of Hive validates table/column names before execution?",
        ["Parser", "Semantic Analyzer", "Optimizer", "Executor"], 1,
        "The Semantic Analyzer checks table/column names against the Metastore and validates the query structure."),
    ],
  },

  "hive::basics::hiveql": {
    id: "hiveql", title: "HiveQL — DDL & DML", courseId: "hive",
    section: "basics", prev: "hive-architecture", next: "hive-tables",
    introduction: "HiveQL (HQL) is Hive's SQL dialect. DDL statements manage database/table structure; DML statements load, insert, and query data. Most standard SQL constructs are supported with some Hive-specific extensions.",
    realWorldAnalogy: {
      title: "HiveQL as a Bilingual Translator",
      body: "HiveQL is a bilingual translator: it speaks SQL (the analyst's language) on one side and Hadoop/Tez on the other. Most SQL you already know works directly; Hive-specific extensions like PARTITIONED BY, STORED AS ORC, and LOAD DATA handle the big-data specifics.",
    },
    conceptSteps: [
      { step: 1, title: "DDL — Databases and Tables", explanation: "Use CREATE/ALTER/DROP for databases and tables. Databases map to HDFS directories under the warehouse path.", code: `-- Create database
CREATE DATABASE IF NOT EXISTS analytics
LOCATION '/user/hive/analytics.db'
COMMENT 'Analytics warehouse';

USE analytics;

-- Create table
CREATE TABLE employees (
  emp_id   INT,
  name     STRING,
  dept     STRING,
  salary   DOUBLE,
  hire_dt  DATE
)
COMMENT 'Employee master data'
ROW FORMAT DELIMITED
FIELDS TERMINATED BY ','
LINES TERMINATED BY '\n'
STORED AS ORC
TBLPROPERTIES ('orc.compress'='SNAPPY');

-- Alter table
ALTER TABLE employees ADD COLUMNS (email STRING);
ALTER TABLE employees RENAME TO staff;

-- Drop
DROP TABLE IF EXISTS old_table;
DROP DATABASE analytics CASCADE;` },
      { step: 2, title: "DML — Loading Data", explanation: "Data is loaded from the local filesystem or HDFS. INSERT INTO appends rows; INSERT OVERWRITE replaces them.", code: `-- Load from local filesystem (copies file to HDFS)
LOAD DATA LOCAL INPATH '/home/user/emp.csv'
INTO TABLE employees;

-- Load from HDFS (moves file)
LOAD DATA INPATH '/staging/emp.csv'
OVERWRITE INTO TABLE employees;

-- Insert from another table
INSERT INTO TABLE employees
SELECT id, name, dept, sal, hire_date FROM legacy_emp;

-- Insert overwrite
INSERT OVERWRITE TABLE emp_backup
SELECT * FROM employees WHERE salary > 50000;

-- Multi-insert (single scan, multiple targets)
FROM employees
INSERT INTO high_sal SELECT * WHERE salary > 100000
INSERT INTO low_sal  SELECT * WHERE salary <= 100000;` },
      { step: 3, title: "SELECT Queries", explanation: "HiveQL supports most SQL SELECT constructs including JOINs, GROUP BY, HAVING, ORDER BY, LIMIT, and subqueries.", code: `-- Basic aggregation
SELECT dept, AVG(salary) AS avg_sal, COUNT(*) AS cnt
FROM   employees
WHERE  hire_dt >= '2020-01-01'
GROUP  BY dept
HAVING COUNT(*) > 5
ORDER  BY avg_sal DESC
LIMIT  10;

-- JOIN types
SELECT e.name, d.dept_name
FROM   employees e
JOIN   departments d ON e.dept = d.dept_id;   -- INNER

SELECT e.name, d.dept_name
FROM   employees e
LEFT OUTER JOIN departments d ON e.dept = d.dept_id;

-- Subquery
SELECT name, salary
FROM   employees
WHERE  salary > (SELECT AVG(salary) FROM employees);` },
      { step: 4, title: "Built-in Functions", explanation: "Hive provides hundreds of built-in functions: string, math, date/time, conditional, collection, and aggregate functions.", code: `-- String functions
SELECT UPPER(name), LENGTH(name), SUBSTR(name,1,3) FROM employees;
SELECT CONCAT(first_name,' ',last_name) AS full_name FROM employees;
SELECT REGEXP_REPLACE(phone,'[^0-9]','') AS clean_phone FROM contacts;

-- Date functions
SELECT CURRENT_DATE, YEAR(hire_dt), DATEDIFF(CURRENT_DATE, hire_dt) AS days_employed
FROM employees;

-- Conditional
SELECT name,
       CASE WHEN salary > 100000 THEN 'Senior'
            WHEN salary > 60000  THEN 'Mid'
            ELSE 'Junior' END AS grade
FROM employees;

-- Collection functions
SELECT COLLECT_SET(dept) AS unique_depts FROM employees;
SELECT EXPLODE(skills) AS skill FROM emp_skills;  -- array column` },
      { step: 5, title: "CTAS and Views", explanation: "Create Table As Select (CTAS) creates a new table from a query result. Views are logical (not materialised) — they are just stored queries.", code: `-- CTAS
CREATE TABLE dept_summary
STORED AS ORC AS
SELECT dept, COUNT(*) AS cnt, AVG(salary) AS avg_sal
FROM   employees
GROUP  BY dept;

-- Logical view
CREATE VIEW high_earners AS
SELECT * FROM employees WHERE salary > 100000;

-- Query the view
SELECT * FROM high_earners WHERE dept = 'Engineering';

-- Materialised view (Hive 3+)
CREATE MATERIALIZED VIEW mv_dept_stats AS
SELECT dept, COUNT(*) AS cnt FROM employees GROUP BY dept;` },
    ],
    keyTakeaways: [
      "LOAD DATA LOCAL copies from local FS; LOAD DATA (without LOCAL) moves from HDFS",
      "INSERT OVERWRITE replaces data; INSERT INTO appends",
      "Multi-insert FROM ... INSERT INTO ... INSERT INTO ... scans the source table only once",
      "CTAS is the fast way to create a derived table",
      "Views are logical (not materialised) by default",
    ],
    practiceQuestions: [
      mcq("hiveql-1", "Which HiveQL statement scans the source table only once while writing to multiple targets?",
        ["Multi-table INSERT", "CTAS", "INSERT OVERWRITE", "UNION ALL"], 0,
        "FROM src INSERT INTO t1 ... INSERT INTO t2 ... scans src exactly once."),
      coding("hiveql-2", "Write HiveQL to create an ORC table 'orders' with columns: order_id INT, customer STRING, total DOUBLE, order_date DATE. Then insert all rows from 'raw_orders' where total > 100.",
        `CREATE TABLE orders (
  -- your DDL here
)
STORED AS ORC;

INSERT INTO orders
SELECT ...;`,
        `CREATE TABLE orders (
  order_id   INT,
  customer   STRING,
  total      DOUBLE,
  order_date DATE
)
STORED AS ORC;

INSERT INTO orders
SELECT order_id, customer, total, order_date
FROM   raw_orders
WHERE  total > 100;`),
    ],
  },

  "hive::basics::hive-tables": {
    id: "hive-tables", title: "Hive Table Types & File Formats", courseId: "hive",
    section: "basics", prev: "hiveql", next: "hive-commands",
    introduction: "Hive supports multiple table types (managed, external, temporary) and several storage formats (TextFile, SequenceFile, ORC, Parquet, Avro). Choosing the right combination dramatically affects query performance and storage efficiency.",
    realWorldAnalogy: {
      title: "File Formats as Storage Containers",
      body: "TextFile is like a plain notebook — human-readable but slow to search. ORC is like a highly indexed filing system — compressed, columnar, lightning-fast for analytics. Parquet is similar to ORC but more portable across tools. Choose your container based on what you'll do with the data: raw ingest → TextFile/JSON; analytics → ORC; cross-platform → Parquet.",
    },
    conceptSteps: [
      { step: 1, title: "Managed vs External vs Temporary", explanation: "Three table types exist. Managed: Hive owns data lifecycle. External: data is in HDFS, Hive only manages metadata. Temporary: exists only for the session.", code: `-- Managed (default)
CREATE TABLE managed_t (id INT, val STRING) STORED AS ORC;

-- External
CREATE EXTERNAL TABLE ext_t (id INT, val STRING)
LOCATION '/data/ext/';

-- Temporary (session-scoped, not in Metastore)
CREATE TEMPORARY TABLE tmp_agg AS
SELECT dept, SUM(salary) FROM employees GROUP BY dept;

-- Identify table type
DESCRIBE FORMATTED managed_t;
-- Table Type: MANAGED_TABLE or EXTERNAL_TABLE` },
      { step: 2, title: "ORC Format", explanation: "Optimised Row Columnar (ORC) is Hive's native columnar format. It supports predicate pushdown, bloom filters, lightweight indexes, and ACID transactions. Strongly recommended for Hive workloads.", code: `CREATE TABLE orc_sales (
  id       INT,
  product  STRING,
  amount   DOUBLE,
  region   STRING
)
STORED AS ORC
TBLPROPERTIES (
  'orc.compress'             = 'SNAPPY',
  'orc.create.index'         = 'true',
  'orc.bloom.filter.columns' = 'product,region'
);

-- ORC advantages:
-- • Column pruning: only read queried columns
-- • Predicate pushdown: skip row groups that don't match WHERE
-- • 75% smaller than TextFile (with SNAPPY/ZLIB)
-- • Supports ACID (INSERT/UPDATE/DELETE)` },
      { step: 3, title: "Parquet Format", explanation: "Parquet is a columnar format popular across the Hadoop ecosystem (Spark, Impala, Drill). Use it when data must be shared across multiple tools.", code: `CREATE TABLE parquet_events (
  event_id STRING,
  user_id  INT,
  ts       BIGINT,
  action   STRING
)
STORED AS PARQUET
TBLPROPERTIES ('parquet.compression'='SNAPPY');

-- Convert TextFile table to Parquet
CREATE TABLE parquet_sales
STORED AS PARQUET AS
SELECT * FROM text_sales;` },
      { step: 4, title: "Avro and SequenceFile", explanation: "Avro is schema-based (schema stored alongside data), great for streaming/Kafka integration. SequenceFile is Hadoop's binary key-value format, useful for intermediate MapReduce data.", code: `-- Avro (schema evolution friendly)
CREATE TABLE avro_users
STORED AS AVRO
TBLPROPERTIES (
  'avro.schema.literal' = '{
    "type":"record","name":"User",
    "fields":[
      {"name":"id","type":"int"},
      {"name":"name","type":"string"}
    ]
  }'
);

-- SequenceFile
CREATE TABLE seq_data (k STRING, v STRING)
STORED AS SEQUENCEFILE;` },
      { step: 5, title: "Format Comparison", explanation: "Choose the right format based on your use case: TextFile for raw ingestion, ORC for Hive analytics, Parquet for multi-tool access.", code: `-- Format comparison (approximate):
-- Format      | Compression | Read Speed | Write Speed | Use Case
-- TextFile    | None        | Slow       | Fast        | Raw ingest
-- ORC         | 75%+        | Very Fast  | Medium      | Hive analytics
-- Parquet     | 70%+        | Fast       | Medium      | Multi-tool
-- Avro        | ~50%        | Medium     | Medium      | Schema evolution
-- SequenceFile| 40%+        | Medium     | Fast        | MR intermediate

-- Best practice: land data as TextFile/JSON, convert to ORC for analytics
INSERT OVERWRITE TABLE orc_sales
SELECT * FROM raw_text_sales;` },
    ],
    keyTakeaways: [
      "Use EXTERNAL tables for shared/raw data; MANAGED tables for Hive-owned analytics tables",
      "ORC is the best format for Hive-specific workloads (predicate pushdown, ACID)",
      "Parquet is ideal when data is shared with Spark, Impala, or other tools",
      "Always compress columnar formats with SNAPPY (fast) or ZLIB (smaller)",
    ],
    practiceQuestions: [
      mcq("hive-tables-1", "Which file format supports ACID transactions natively in Hive?",
        ["Parquet", "Avro", "ORC", "TextFile"], 2,
        "ORC is Hive's native format and the only one with built-in ACID transaction support."),
      mcq("hive-tables-2", "You have data shared between Hive, Spark, and Impala. Which format is most appropriate?",
        ["ORC", "Parquet", "SequenceFile", "Avro"], 1,
        "Parquet is the most widely supported columnar format across Hadoop ecosystem tools."),
    ],
  },

  "hive::basics::hive-commands": {
    id: "hive-commands", title: "Hive CLI & Beeline Commands", courseId: "hive",
    section: "basics", prev: "hive-tables", next: "partitioning",
    introduction: "Day-to-day Hive work happens via the CLI or Beeline. Mastering navigation commands, query execution, scripting, and configuration lets you work efficiently with Hive in both interactive and automated contexts.",
    realWorldAnalogy: {
      title: "Hive CLI as a SQL Shell with HDFS Superpowers",
      body: "The Hive CLI is like psql or mysql — a REPL where you type SQL and get results. But it has extra superpowers: you can run HDFS dfs commands, set configuration variables, run scripts from files, and control execution engines — all without leaving the shell.",
    },
    conceptSteps: [
      { step: 1, title: "Starting Hive and Beeline", explanation: "The legacy Hive CLI connects directly to the Metastore. Beeline uses JDBC to connect to HiveServer2 — it is multi-client safe and the recommended approach.", code: `# Legacy Hive CLI (single user)
hive

# Beeline with HiveServer2 (recommended)
beeline -u "jdbc:hive2://localhost:10000/default" -n hiveuser -p password

# Run a single query from shell
hive -e "SELECT COUNT(*) FROM employees"
beeline -u jdbc:hive2://localhost:10000 -e "SHOW TABLES"

# Run a script file
hive -f /home/user/my_queries.hql
beeline -u jdbc:hive2://localhost:10000 -f my_queries.hql

# Silent mode (suppress INFO logs)
hive -S -e "SELECT COUNT(*) FROM employees"` },
      { step: 2, title: "Database and Table Navigation", explanation: "Use SHOW, DESCRIBE, and USE to navigate and inspect databases and tables.", code: `-- List databases
SHOW DATABASES;
SHOW DATABASES LIKE 'anal*';

-- Switch database
USE analytics;

-- List tables
SHOW TABLES;
SHOW TABLES IN analytics LIKE 'emp*';

-- Describe table
DESCRIBE employees;             -- column names and types
DESCRIBE FORMATTED employees;   -- full details incl. location, SerDe, stats
DESCRIBE EXTENDED  employees;   -- raw JSON metadata

-- Show partitions
SHOW PARTITIONS sales;
SHOW PARTITIONS sales PARTITION (year=2024);

-- Show create statement
SHOW CREATE TABLE employees;` },
      { step: 3, title: "HDFS Commands from Hive CLI", explanation: "You can run HDFS dfs commands directly from the Hive CLI using the dfs prefix, without switching to a separate terminal.", code: `-- List HDFS directory from Hive CLI
dfs -ls /user/hive/warehouse/;
dfs -ls /user/hive/warehouse/employees/;

-- Check file size
dfs -du -h /user/hive/warehouse/sales/;

-- Copy file
dfs -cp /staging/data.csv /user/hive/warehouse/raw/;

-- Run shell commands (! prefix)
! ls /home/user;
! echo "Hello from Hive CLI";

-- These work in legacy hive CLI but NOT in Beeline` },
      { step: 4, title: "Configuration and Performance Settings", explanation: "Hive configuration can be changed at the session level with SET commands, letting you tune performance without modifying hive-site.xml.", code: `-- Change execution engine
SET hive.execution.engine=tez;

-- Enable dynamic partitioning
SET hive.exec.dynamic.partition=true;
SET hive.exec.dynamic.partition.mode=nonstrict;

-- Enable vectorisation (batch processing of rows)
SET hive.vectorized.execution.enabled=true;
SET hive.vectorized.execution.reduce.enabled=true;

-- Set map/reduce parallelism
SET mapreduce.job.reduces=50;
SET hive.auto.convert.join=true;          -- enable map-side join
SET hive.auto.convert.join.noconditionaltask.size=25000000;

-- Print current settings
SET hive.execution.engine;
SET -v;  -- all settings` },
      { step: 5, title: "Hive Scripting and Variables", explanation: "HiveQL scripts support variable substitution and shell escape, making them useful for parameterised batch jobs.", code: `-- Variable substitution (hivevar namespace)
-- my_query.hql:
-- SELECT * FROM \${hivevar:table_name} LIMIT \${hivevar:row_limit};

hive --hivevar table_name=employees --hivevar row_limit=100 -f my_query.hql

-- Define variable in script
SET hivevar:today=2024-01-15;
SELECT * FROM sales WHERE sale_dt = '\${hivevar:today}';

-- Hive-specific system variables
SET system:user.name;          -- OS user
SET hiveconf:hive.cli.print.header=true;  -- show column headers

-- Add JAR for UDF
ADD JAR /home/user/my_udf.jar;
CREATE TEMPORARY FUNCTION my_upper AS 'com.example.MyUpperUDF';
SELECT my_upper(name) FROM employees;` },
    ],
    keyTakeaways: [
      "Use Beeline over the legacy Hive CLI for all production work",
      "hive -e for one-off queries, hive -f for script files",
      "SET commands tune Hive behaviour per session without changing config files",
      "Variable substitution makes HQL scripts reusable and parameterisable",
    ],
    practiceQuestions: [
      mcq("hive-cmd-1", "Which command shows full table details including HDFS location and SerDe in Hive?",
        ["DESCRIBE employees", "DESCRIBE FORMATTED employees", "SHOW CREATE TABLE employees", "EXPLAIN employees"], 1,
        "DESCRIBE FORMATTED shows comprehensive metadata including location, SerDe, table type, and statistics."),
      mcq("hive-cmd-2", "How do you run a HiveQL script file from the command line?",
        ["hive --script file.hql", "hive -f file.hql", "hive -e file.hql", "hive < file.hql"], 1,
        "hive -f <file> executes a HiveQL script. -e is for inline SQL strings."),
    ],
  },

  // ─── CORE ────────────────────────────────────────────────────────────────

  "hive::core::partitioning": {
    id: "partitioning", title: "Hive Partitioning", courseId: "hive",
    section: "core", prev: "hive-commands", next: "bucketing",
    introduction: "Partitioning divides a Hive table into subdirectories based on the values of one or more columns (e.g., year, country). Queries that filter on partition columns skip irrelevant partitions entirely, dramatically reducing I/O and speeding up queries on large tables.",
    realWorldAnalogy: {
      title: "Partitioning as Filing by Year and Month",
      body: "Imagine you have 10 years of sales receipts piled in one room. Searching for 'all January 2024 receipts' means going through everything. But if receipts are organised into folders: 2024/01/, 2024/02/, …, you go directly to the right folder. Hive partitioning does exactly this on HDFS.",
    },
    conceptSteps: [
      { step: 1, title: "Creating a Partitioned Table", explanation: "Partition columns are listed in PARTITIONED BY and are NOT included in the main column list. They appear as virtual columns in queries.", code: `CREATE TABLE sales_partitioned (
  id       INT,
  product  STRING,
  amount   DOUBLE,
  customer STRING
)
PARTITIONED BY (year INT, month INT)
ROW FORMAT DELIMITED FIELDS TERMINATED BY ','
STORED AS ORC;

-- HDFS layout created:
-- /warehouse/sales_partitioned/year=2024/month=1/
-- /warehouse/sales_partitioned/year=2024/month=2/
-- /warehouse/sales_partitioned/year=2023/month=12/

-- Query using partition column (partition pruning)
SELECT product, SUM(amount)
FROM   sales_partitioned
WHERE  year = 2024 AND month = 1
GROUP  BY product;
-- → Only reads /year=2024/month=1/ directory` },
      { step: 2, title: "Static vs Dynamic Partitioning", explanation: "Static partitioning: you specify the partition value explicitly. Dynamic partitioning: Hive determines partition values from the data automatically.", code: `-- Static partition insert
INSERT INTO TABLE sales_partitioned PARTITION (year=2024, month=1)
SELECT id, product, amount, customer
FROM   raw_sales
WHERE  year=2024 AND month=1;

-- Dynamic partition insert (reads year/month from data)
SET hive.exec.dynamic.partition=true;
SET hive.exec.dynamic.partition.mode=nonstrict;

INSERT INTO TABLE sales_partitioned PARTITION (year, month)
SELECT id, product, amount, customer, year, month
FROM   raw_sales;
-- Dynamic partition columns MUST be last in SELECT` },
      { step: 3, title: "Managing Partitions", explanation: "Partitions can be added, dropped, and repaired manually. MSCK REPAIR TABLE discovers new HDFS partitions not yet registered in the Metastore.", code: `-- Add partition manually (if data already in HDFS)
ALTER TABLE sales_partitioned
ADD PARTITION (year=2025, month=3)
LOCATION '/data/sales/2025/03/';

-- Drop a partition (deletes metadata + data for managed tables)
ALTER TABLE sales_partitioned
DROP PARTITION (year=2020);

-- Repair table (discover partitions added directly to HDFS)
MSCK REPAIR TABLE sales_partitioned;

-- Show all partitions
SHOW PARTITIONS sales_partitioned;
SHOW PARTITIONS sales_partitioned PARTITION (year=2024);` },
      { step: 4, title: "Partition Best Practices", explanation: "Partition column cardinality matters. Too many partitions (millions) cause Metastore overload. Too few eliminates the benefit. Date-based partitions (year/month/day) are the most common pattern.", code: `-- Good partition column choices:
-- • date, year/month, country, region, category
-- → low-to-medium cardinality (10s–1000s of distinct values)

-- Bad partition column choices:
-- • user_id, transaction_id, email
-- → high cardinality → millions of tiny files → Metastore overload

-- Anti-pattern: partition on a column you never filter on
-- → adds overhead with no benefit

-- Check partition count
SELECT COUNT(*) FROM (SHOW PARTITIONS sales_partitioned) t;

-- Good: year + month (12 × N_years partitions)
PARTITIONED BY (year INT, month INT)

-- Bad: daily partitions for 10 years = 3650 partitions (borderline)
-- Very Bad: partitioned by user_id = millions of partitions` },
      { step: 5, title: "Partition Pruning Verification", explanation: "Use EXPLAIN to verify that Hive is pruning partitions. Without pruning, a query scans ALL partitions regardless of the WHERE clause.", code: `-- Verify partition pruning
EXPLAIN SELECT * FROM sales_partitioned WHERE year=2024;
-- Look for: "PrunedPartitionList" in the plan
-- → should list only year=2024 partitions

-- WATCH OUT: partition pruning does NOT work with:
-- • Functions on partition column: WHERE YEAR(sale_date)=2024
--   → use: WHERE year=2024 instead
-- • Dynamic filters from subqueries (in old Hive)

-- Correct (pruning works):
WHERE year = 2024

-- Incorrect (full scan!):
WHERE CAST(year AS STRING) = '2024'` },
    ],
    keyTakeaways: [
      "Partition columns become HDFS subdirectories — each distinct value is a folder",
      "Queries filtering on partition columns skip non-matching partitions (partition pruning)",
      "Dynamic partitioning requires SET hive.exec.dynamic.partition.mode=nonstrict",
      "MSCK REPAIR TABLE registers partitions added directly to HDFS",
      "Avoid partitioning on high-cardinality columns (user_id, transaction_id)",
    ],
    practiceQuestions: [
      mcq("hive-part-1", "What must you run after adding partition directories directly to HDFS (bypassing Hive)?",
        ["REFRESH TABLE", "MSCK REPAIR TABLE", "ALTER TABLE ADD PARTITION", "ANALYZE TABLE"], 1,
        "MSCK REPAIR TABLE scans HDFS for new partition directories and registers them in the Metastore."),
      mcq("hive-part-2", "Where do dynamic partition columns appear in the SELECT statement?",
        ["First", "Anywhere", "Last", "In the WHERE clause"], 2,
        "Dynamic partition columns must appear last in the SELECT list."),
    ],
  },

  "hive::core::bucketing": {
    id: "bucketing", title: "Hive Bucketing", courseId: "hive",
    section: "core", prev: "partitioning", next: "hive-optimization",
    introduction: "Bucketing (also called clustering) further divides Hive table data into a fixed number of buckets based on a hash of one or more columns. Unlike partitioning (which creates dynamic directory counts), bucketing creates a fixed number of files per partition, enabling efficient map-side joins and sampling.",
    realWorldAnalogy: {
      title: "Bucketing as Pigeonholes",
      body: "After filing receipts by month (partitioning), you further sort them into 32 pigeonholes by receipt number (bucketing). When joining with another set of receipts bucketed the same way, you only need to compare pigeonhole 1 from each set — not all 32 against all 32. That is the map-side join advantage.",
    },
    conceptSteps: [
      { step: 1, title: "Creating a Bucketed Table", explanation: "CLUSTERED BY specifies the bucketing column and SORTED BY (optional) sorts within each bucket. INTO N BUCKETS defines how many buckets (files) per partition.", code: `CREATE TABLE bucketed_orders (
  order_id   INT,
  customer   STRING,
  amount     DOUBLE,
  order_date DATE
)
CLUSTERED BY (customer) SORTED BY (order_date) INTO 32 BUCKETS
STORED AS ORC;

-- HDFS layout (no partitions):
-- /warehouse/bucketed_orders/000000_0   (bucket 0)
-- /warehouse/bucketed_orders/000001_0   (bucket 1)
-- ...
-- /warehouse/bucketed_orders/000031_0   (bucket 31)

-- Combined with partitioning:
CREATE TABLE orders_part_buck (
  order_id INT, customer STRING, amount DOUBLE
)
PARTITIONED BY (year INT)
CLUSTERED BY (customer) INTO 32 BUCKETS
STORED AS ORC;` },
      { step: 2, title: "Inserting into Bucketed Tables", explanation: "Must use INSERT ... SELECT (not LOAD DATA) for bucketed tables, and enforce bucketing is on.", code: `-- Enable bucket enforcement
SET hive.enforce.bucketing=true;
SET hive.enforce.sorting=true;

-- Insert data
INSERT OVERWRITE TABLE bucketed_orders
SELECT order_id, customer, amount, order_date
FROM   raw_orders;

-- Hive automatically hashes 'customer' value
-- and routes each row to the correct bucket file
-- hash(customer) % 32 → bucket number` },
      { step: 3, title: "Bucket Map Join", explanation: "When both tables are bucketed on the same column with the same number of buckets, Hive can do a map-side join — no shuffle needed, dramatically faster.", code: `-- Both tables bucketed by customer, 32 buckets
-- Hive pairs bucket 0 of orders with bucket 0 of customers, etc.

SET hive.optimize.bucketmapjoin=true;
SET hive.optimize.bucketmapjoin.sortedmerge=true;

SELECT o.order_id, o.amount, c.name, c.tier
FROM   bucketed_orders  o
JOIN   bucketed_customers c
ON     o.customer = c.customer;

-- Result: sort-merge bucket join (SMBJ)
-- → No data shuffle across the network
-- → Extremely fast for large tables` },
      { step: 4, title: "Sampling with TABLESAMPLE", explanation: "Bucketing enables efficient data sampling without scanning the full table. TABLESAMPLE reads only a subset of buckets.", code: `-- Sample bucket 3 out of 32
SELECT * FROM bucketed_orders
TABLESAMPLE(BUCKET 3 OUT OF 32 ON customer);

-- Sample 25% of data (8 of 32 buckets)
SELECT * FROM bucketed_orders
TABLESAMPLE(BUCKET 1 OUT OF 4 ON customer);

-- Random percentage sample (no bucketing required but slower)
SELECT * FROM orders
TABLESAMPLE(10 PERCENT);

-- Row sample
SELECT * FROM orders
TABLESAMPLE(1000 ROWS);` },
      { step: 5, title: "Bucketing vs Partitioning", explanation: "Partitioning and bucketing serve different purposes and are often used together.", code: `-- Comparison:
-- | Aspect        | Partitioning          | Bucketing
-- |---------------|-----------------------|-------------------------
-- | Granularity   | Directories           | Files within directory
-- | Column type   | Low cardinality       | Any (hash-based)
-- | # of splits   | Dynamic (data-driven) | Fixed (you decide)
-- | Best for      | Date/region filters   | Joins, sampling
-- | Implementation| PARTITIONED BY        | CLUSTERED BY ... INTO N

-- Together (most powerful):
CREATE TABLE sales_final (
  id INT, product STRING, amount DOUBLE
)
PARTITIONED BY (year INT, month INT)
CLUSTERED BY (product) INTO 16 BUCKETS
STORED AS ORC;` },
    ],
    keyTakeaways: [
      "Bucketing divides data into a fixed number of files based on hash of a column",
      "Enables extremely fast map-side (sort-merge bucket) joins between co-bucketed tables",
      "TABLESAMPLE(BUCKET N OUT OF M) efficiently samples bucketed data",
      "Must use INSERT ... SELECT (not LOAD DATA) for bucket enforcement",
      "Combine partitioning + bucketing for best partition-pruning + join performance",
    ],
    practiceQuestions: [
      mcq("hive-buck-1", "What is the key requirement for a sort-merge bucket join in Hive?",
        ["Both tables partitioned on the same column", "Both tables bucketed on the join column with same bucket count", "Both tables must use ORC format", "Both tables must be sorted"], 1,
        "Sort-merge bucket joins require both tables bucketed on the join column with the same number of buckets."),
      mcq("hive-buck-2", "Which statement is true about inserting into a bucketed table?",
        ["LOAD DATA works perfectly", "INSERT ... SELECT is required with hive.enforce.bucketing=true", "Any insert method works", "Bucketing is done post-insert automatically"], 1,
        "You must use INSERT ... SELECT with hive.enforce.bucketing=true for Hive to hash-distribute rows into correct buckets."),
    ],
  },

  "hive::core::hive-optimization": {
    id: "hive-optimization", title: "Hive Performance Optimization", courseId: "hive",
    section: "core", prev: "bucketing", next: "hive-ui",
    introduction: "Hive query performance depends on physical storage choices, partition/bucket design, join strategies, and engine configuration. Understanding vectorisation, Cost-Based Optimisation (CBO), map-side joins, and the small-files problem lets you transform multi-hour queries into minutes.",
    realWorldAnalogy: {
      title: "Optimizing a Hive Query Like a Delivery Route",
      body: "A naive delivery driver visits every address in the city for each delivery. An optimised one groups deliveries by neighbourhood (partition pruning), uses a bicycle for short hops (map-side join instead of shuffle), consolidates small packages (small-files merge), and chooses the shortest path (CBO). Each trick independently reduces work; together they compound.",
    },
    conceptSteps: [
      { step: 1, title: "Vectorised Execution", explanation: "Vectorisation processes a batch of rows (1024 by default) per CPU instruction instead of one row at a time, making ORC scans 5–30× faster.", code: `-- Enable vectorisation
SET hive.vectorized.execution.enabled=true;
SET hive.vectorized.execution.reduce.enabled=true;

-- Verify vectorisation is being used
EXPLAIN VECTORIZATION DETAIL
SELECT product, SUM(amount) FROM sales GROUP BY product;
-- Look for "Vectorized" in the plan

-- Vectorisation works best with:
-- • ORC tables
-- • Simple arithmetic, aggregations, filter predicates
-- • Does NOT help with complex UDFs or SORT BY` },
      { step: 2, title: "Cost-Based Optimisation (CBO)", explanation: "CBO uses table statistics to choose the optimal join order, join strategy, and execution plan. Without CBO, Hive uses heuristics that can be wildly suboptimal.", code: `-- Enable CBO
SET hive.cbo.enable=true;
SET hive.compute.query.using.stats=true;
SET hive.stats.fetch.column.stats=true;

-- Collect statistics (must be done after data load)
ANALYZE TABLE employees COMPUTE STATISTICS;
ANALYZE TABLE employees COMPUTE STATISTICS FOR COLUMNS;
ANALYZE TABLE sales_partitioned PARTITION (year=2024, month=1) COMPUTE STATISTICS;

-- CBO can then:
-- • Reorder joins to minimise intermediate data size
-- • Choose between map-side join, shuffle join, sort-merge join
-- • Push predicates as early as possible` },
      { step: 3, title: "Map-Side Join (Small Table)", explanation: "When one join table is small enough to fit in memory, Hive can broadcast it to each mapper, eliminating the shuffle entirely. This is the single biggest join optimization.", code: `-- Auto map-join (Hive decides based on size)
SET hive.auto.convert.join=true;
SET hive.auto.convert.join.noconditionaltask.size=25000000; -- 25MB threshold

-- Force map-join with hint
SELECT /*+ MAPJOIN(d) */ e.name, d.dept_name
FROM   employees e JOIN departments d ON e.dept_id = d.id;

-- Multi-way map join
SELECT /*+ MAPJOIN(d, r) */ e.name, d.name, r.name
FROM   employees e
JOIN   departments d ON e.dept_id = d.id
JOIN   regions r ON e.region_id = r.id;

-- Result: ALL work done in Map phase, no Reduce needed` },
      { step: 4, title: "Small Files Problem & Merge", explanation: "Thousands of small files in HDFS cause NameNode overload and slow queries because each file requires a separate HDFS open/close. Merging small files is critical after dynamic partition inserts.", code: `-- Merge small files after insert
SET hive.merge.mapfiles=true;         -- merge after map-only jobs
SET hive.merge.mapredfiles=true;      -- merge after map-reduce jobs
SET hive.merge.tezfiles=true;         -- merge after Tez jobs
SET hive.merge.smallfiles.avgsize=16777216;  -- target 16MB
SET hive.merge.size.per.task=268435456;      -- max 256MB merged file

-- Check for small files
dfs -du -h /user/hive/warehouse/sales/;
-- Many tiny files → run a compaction INSERT OVERWRITE:
INSERT OVERWRITE TABLE sales PARTITION (year=2024, month=1)
SELECT * FROM sales WHERE year=2024 AND month=1;` },
      { step: 5, title: "Tez and Spark Tuning", explanation: "Tez (DAG-based) and Spark engines avoid the read-write overhead of MapReduce. Container reuse and task parallelism are the main tuning levers.", code: `-- Tez settings
SET hive.execution.engine=tez;
SET tez.am.resource.memory.mb=2048;
SET hive.tez.container.size=2048;
SET hive.tez.java.opts=-Xmx1800m;
SET hive.tez.auto.reducer.parallelism=true;  -- auto-tune reduce tasks

-- Spark settings
SET hive.execution.engine=spark;
SET spark.executor.memory=4g;
SET spark.executor.cores=2;
SET spark.dynamicAllocation.enabled=true;

-- Parallelism
SET hive.exec.parallel=true;           -- run independent stages in parallel
SET hive.exec.parallel.thread.number=8;

-- Skew join optimisation
SET hive.optimize.skewjoin=true;
SET hive.skewjoin.key=100000;` },
    ],
    keyTakeaways: [
      "Enable vectorisation + ORC for the fastest column scans",
      "Run ANALYZE TABLE ... COMPUTE STATISTICS before enabling CBO",
      "Map-side joins eliminate shuffle — biggest single query speedup for star-schema joins",
      "Small files degrade NameNode and query performance; merge after bulk inserts",
      "Tez and Spark engines are dramatically faster than MapReduce for iterative queries",
    ],
    practiceQuestions: [
      mcq("hive-opt-1", "What must you run before Cost-Based Optimisation (CBO) can choose optimal join order?",
        ["SET hive.cbo.enable=true", "ANALYZE TABLE ... COMPUTE STATISTICS FOR COLUMNS", "SET hive.auto.convert.join=true", "MSCK REPAIR TABLE"], 1,
        "CBO needs accurate statistics to estimate data sizes. Run ANALYZE TABLE ... COMPUTE STATISTICS FOR COLUMNS first."),
      mcq("hive-opt-2", "Which optimisation eliminates the shuffle phase entirely for joins?",
        ["Vectorised execution", "Map-side join (MAPJOIN)", "CBO", "Partition pruning"], 1,
        "Map-side join broadcasts the small table to every mapper, removing the need for any shuffle/reduce phase."),
    ],
  },

  // ─── UI ──────────────────────────────────────────────────────────────────

  "hive::ui::hive-ui": {
    id: "hive-ui", title: "Hive Web UIs — HWI, Hue & Ambari", courseId: "hive",
    section: "ui", prev: "hive-optimization", next: null,
    introduction: "Several web UIs give visual access to Hive: Apache Hue (full SQL IDE), Cloudera/Hortonworks Ambari (cluster management + Hive view), Apache Zeppelin (notebook-style), and HiveServer2's built-in web UI for monitoring active queries. Together they make Hive accessible to analysts who prefer GUIs over the CLI.",
    realWorldAnalogy: {
      title: "Hive UIs as Different Car Dashboards",
      body: "The Hive CLI is like driving a car with no dashboard — pure control, zero visual feedback. Beeline adds a speedometer. Hue is the full-featured infotainment system: SQL editor, query history, results export, file browser, job browser — everything in one. Ambari is the fleet management console for the entire cluster. Zeppelin is a notebook for data exploration stories.",
    },
    conceptSteps: [
      { step: 1, title: "HiveServer2 Built-in Web UI", explanation: "HiveServer2 exposes a minimal web UI on port 10002 (default) showing active sessions, open queries, and Tez/Spark job status.", code: `# Access HiveServer2 web UI
http://hiveserver2-host:10002/

# What it shows:
# • Active sessions (connected clients)
# • Running queries with elapsed time
# • Query history (recent)
# • Link to YARN/Tez UI for each job

# Enable in hive-site.xml:
<property>
  <name>hive.server2.webui.port</name>
  <value>10002</value>
</property>
<property>
  <name>hive.server2.webui.max.threads</name>
  <value>50</value>
</property>` },
      { step: 2, title: "Apache Hue — SQL IDE for Hive", explanation: "Hue (Hadoop User Experience) is a full web-based SQL IDE that connects to HiveServer2. It provides a query editor with auto-complete, result visualisation, HDFS file browser, and job browser.", code: `# Hue connects to Hive via JDBC/HiveServer2
# Configuration in hue.ini:

[beeswax]
  hive_server_host=hiveserver2-host
  hive_server_port=10000
  hive_conf_dir=/etc/hive/conf

# Hue features for Hive:
# 1. SQL Editor: write HiveQL, see results inline
# 2. Auto-complete: table/column names
# 3. Query history & saved queries
# 4. Results: sortable table, CSV/Excel export, charts
# 5. HDFS File Browser: browse, upload, preview files
# 6. Metastore Browser: databases, tables, partitions
# 7. Job Browser: YARN jobs, Tez DAGs

# Access: http://hue-host:8888` },
      { step: 3, title: "Hue SQL Editor Walkthrough", explanation: "The Hue SQL editor provides an interactive environment to write, execute, and visualise Hive queries with no CLI needed.", code: `-- In Hue SQL Editor (http://hue-host:8888/hue/editor/?type=hive):

-- 1. Select database from left panel
-- 2. Auto-complete: type 'SEL' → TAB → SELECT
-- 3. Table auto-complete: FROM emp<TAB> → employees

-- Example: monthly revenue analysis
SELECT
    year, month,
    SUM(amount)                 AS total_revenue,
    COUNT(DISTINCT customer)    AS unique_customers,
    AVG(amount)                 AS avg_order_value
FROM sales_partitioned
WHERE year = 2024
GROUP BY year, month
ORDER BY month;

-- After running:
-- • Results appear in pane below
-- • Click "Chart" tab → bar/line/pie charts auto-generated
-- • Click "Download" → CSV export
-- • Click "Save" → saved query with name` },
      { step: 4, title: "Monitoring Hive Jobs via Tez UI", explanation: "When Hive uses Tez, every query creates a Tez Application. The Tez UI on YARN ResourceManager shows the DAG of tasks, timings, data flow, and failed task logs.", code: `# Tez Application Master UI
http://resourcemanager-host:8088/tez-ui/

# For each Hive query you can see:
# • DAG (Directed Acyclic Graph) visualisation
# • Each vertex (Map/Reduce/Join stage)
# • Tasks per vertex and their timing
# • Input/output records at each stage
# • Failed task attempt logs

# Also from HiveServer2 UI:
http://hiveserver2-host:10002/

# Click a query → "Counters" link → Task I/O stats

# Useful counters to watch:
# RECORDS_IN / RECORDS_OUT  → data skew detection
# SPILLED_RECORDS           → memory pressure → increase container size
# GC_TIME_MILLIS            → JVM GC overhead` },
      { step: 5, title: "Apache Zeppelin — Notebook Interface", explanation: "Apache Zeppelin provides a notebook interface (like Jupyter) where HiveQL, Spark, Python, and Shell commands can be mixed in a single document with inline visualisations.", code: `# Zeppelin notebook: Paragraph with %hive interpreter

%hive
SELECT year, month, SUM(amount) AS revenue
FROM   sales_partitioned
GROUP  BY year, month
ORDER  BY year, month;

-- Result: auto-rendered as sortable table
-- Click chart icon → bar, line, scatter, map charts

-- Mix with Spark:
%spark
val df = spark.sql("SELECT * FROM sales_partitioned WHERE year=2024")
df.describe().show()

-- Mix with shell:
%sh
hdfs dfs -ls /user/hive/warehouse/

# Access: http://zeppelin-host:8080
# Great for: interactive exploration, sharing analysis reports` },
    ],
    keyTakeaways: [
      "HiveServer2 web UI (port 10002) shows live sessions and query status",
      "Hue is the go-to SQL IDE: editor + auto-complete + file browser + job browser",
      "Tez UI shows the DAG of each Hive query for detailed performance analysis",
      "Zeppelin mixes HiveQL, Spark, Python, and Shell in one notebook with inline charts",
    ],
    practiceQuestions: [
      mcq("hive-ui-1", "On which default port does HiveServer2's built-in web monitoring UI run?",
        ["8088", "9870", "10002", "8888"], 2,
        "HiveServer2's web UI defaults to port 10002. YARN ResourceManager is 8088; HDFS NameNode is 9870; Hue is 8888."),
      mcq("hive-ui-2", "Which tool provides a notebook-style interface mixing HiveQL, Spark, and Python in one document?",
        ["Hue", "Ambari", "Apache Zeppelin", "HiveServer2 UI"], 2,
        "Apache Zeppelin is the notebook interface supporting multiple interpreters (Hive, Spark, Python, Shell) in a single document."),
    ],
  },
};

export function getHiveContent(courseId, section, topicId) {
  return HIVE_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
