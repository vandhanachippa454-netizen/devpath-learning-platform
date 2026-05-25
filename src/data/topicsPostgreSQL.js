const mcq = (id, question, options, answer, explanation) => ({ type: "mcq", id, question, options, answer, explanation });
const coding = (id, question, starterCode, sampleSolution) => ({ type: "coding", id, question, starterCode, sampleSolution });

// ─── 1. Introduction to PostgreSQL ───────────────────────────────────────────
const TOPIC_PSQL_INTRO = {
  id: "psql-intro",
  title: "Introduction to PostgreSQL",
  courseId: "postgresql",
  section: "basics",
  prev: null,
  next: "psql-concepts",
  introduction: `PostgreSQL (often called "Postgres") is a powerful, open-source object-relational database system with over 35 years of active development. It is renowned for strict ACID compliance, extensibility, and close adherence to the SQL standard. Unlike many databases, PostgreSQL allows you to define your own data types, operators, and even index methods, making it the preferred choice for complex enterprise workloads, geospatial applications, and modern JSON-heavy APIs.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: PostgreSQL as a Swiss-Army Bank Vault",
    body: `Think of MySQL as a standard safe-deposit box — it stores your valuables reliably and quickly. PostgreSQL is more like a Swiss-army bank vault: it stores everything MySQL does, but also supports complex locking protocols (MVCC), multiple compartment layouts (schemas), custom combination locks (extensions), an audit log that survives a power cut (WAL), and a team of background workers who clean and reorganise overnight (autovacuum, background writers). You pay a little more in setup complexity, but you get capabilities that a plain safe-deposit box simply cannot offer.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "PostgreSQL vs MySQL — Key Differences",
      explanation: `PostgreSQL offers true ACID compliance at every level, supports more SQL standard features (e.g. full outer joins, window functions, CTEs), provides richer data types (JSONB, arrays, ranges, hstore), and is fully extensible. MySQL/MariaDB is often faster for simple read-heavy workloads but historically lagged on standards compliance and advanced query features.`,
      code: `-- Check PostgreSQL version
SELECT version();

-- Show all databases
\\l

-- Connect to a database
\\c mydb

-- List tables in current schema
\\dt

-- Describe a table
\\d employees`,
    },
    {
      step: 2,
      title: "PostgreSQL Architecture Overview",
      explanation: `The PostgreSQL server process (postmaster) spawns one backend process per client connection. Key architectural components: Shared Buffers (in-memory page cache), WAL (Write-Ahead Log for crash recovery), Background Writer (flushes dirty pages), Autovacuum (reclaims dead row versions), Checkpointer (syncs WAL to data files), and Stats Collector.`,
      code: `-- View current connections
SELECT pid, usename, application_name, state, query
FROM pg_stat_activity
WHERE state = 'active';

-- Show shared_buffers and other key settings
SHOW shared_buffers;
SHOW work_mem;
SHOW max_connections;`,
    },
    {
      step: 3,
      title: "psql CLI Basics",
      explanation: `psql is the official command-line client. Backslash commands (meta-commands) control the session; SQL statements end with a semicolon. You can run script files with \\i, export results with \\copy, and toggle formatting with \\x (expanded mode).`,
      code: `-- Start psql (terminal)
-- psql -U postgres -d mydb -h localhost -p 5432

-- Inside psql:
\\? -- help on backslash commands
\\h SELECT -- SQL help
\\timing -- show query execution time
\\x -- toggle expanded display
\\i /path/to/script.sql -- run a file
\\q -- quit`,
    },
    {
      step: 4,
      title: "Creating Your First Database and Table",
      explanation: `Use CREATE DATABASE to create a new database. Inside it, CREATE TABLE defines the schema. PostgreSQL enforces data integrity through constraints and uses sequences (or SERIAL shorthand) for auto-incrementing primary keys.`,
      code: `-- Create a database
CREATE DATABASE learning_db;

-- Connect to it (psql)
\\c learning_db

-- Create a simple table
CREATE TABLE students (
  id        SERIAL PRIMARY KEY,
  name      VARCHAR(100) NOT NULL,
  email     TEXT UNIQUE NOT NULL,
  enrolled  DATE DEFAULT CURRENT_DATE,
  active    BOOLEAN DEFAULT TRUE
);

-- Confirm structure
\\d students`,
    },
    {
      step: 5,
      title: "pgAdmin — GUI Tool",
      explanation: `pgAdmin is the official browser-based GUI for PostgreSQL. It provides an ERD-style object browser, a query tool with syntax highlighting, an EXPLAIN visualiser, and a backup/restore wizard. For quick inspection and administration it complements the psql CLI well.`,
      code: `-- After installing pgAdmin, connect with:
-- Host: localhost  Port: 5432  User: postgres
-- Then open Query Tool and run:

SELECT table_name, table_type
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;`,
    },
  ],
  keyTakeaways: [
    "PostgreSQL is fully ACID-compliant and standards-adherent, making it suitable for complex enterprise applications.",
    "Its architecture (shared buffers, WAL, autovacuum, background workers) ensures durability and performance.",
    "psql meta-commands (\\d, \\l, \\c, \\x) are essential for day-to-day administration.",
    "PostgreSQL's extensibility — custom types, operators, index methods, and extensions — sets it apart from other open-source databases.",
    "pgAdmin provides a visual interface for schema design, query execution, and server monitoring.",
  ],
  practiceQuestions: [
    mcq(
      "psql-intro-1",
      "Which PostgreSQL background process is responsible for reclaiming storage from dead row versions?",
      ["Background Writer", "Checkpointer", "Autovacuum", "WAL Writer"],
      2,
      "Autovacuum runs VACUUM and ANALYZE automatically to reclaim storage from dead tuples created by UPDATE/DELETE operations (MVCC)."
    ),
    mcq(
      "psql-intro-2",
      "Which psql meta-command displays the structure (columns, types, constraints) of a table?",
      ["\\l", "\\dt", "\\d tablename", "\\x"],
      2,
      "\\d tablename (e.g. \\d employees) shows the full column list, types, constraints, and indexes for that table."
    ),
    coding(
      "psql-intro-3",
      "Create a database called 'school_db' and inside it create a table called 'teachers' with columns: id (auto-increment PK), full_name (VARCHAR 150, NOT NULL), subject (TEXT), hire_date (DATE defaulting to today), and is_active (BOOLEAN default TRUE).",
      `-- Create the database
CREATE DATABASE school_db;

-- Connect (in psql: \\c school_db)
-- Create the table
CREATE TABLE teachers (
  -- add columns here
);`,
      `CREATE DATABASE school_db;

-- \\c school_db

CREATE TABLE teachers (
  id        SERIAL PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  subject   TEXT,
  hire_date DATE DEFAULT CURRENT_DATE,
  is_active BOOLEAN DEFAULT TRUE
);`
    ),
  ],
};

// ─── 2. Database Concepts ─────────────────────────────────────────────────────
const TOPIC_PSQL_CONCEPTS = {
  id: "psql-concepts",
  title: "Database Concepts",
  courseId: "postgresql",
  section: "basics",
  prev: "psql-intro",
  next: "psql-datatypes",
  introduction: `PostgreSQL organises objects inside a database into schemas, provides tablespaces for physical storage placement, uses sequences for unique value generation, and enforces data integrity through a rich constraint system. Understanding these building blocks is essential before designing production schemas.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Schemas as Office Floors",
    body: `Imagine a skyscraper (the database). Each floor is a schema — HR is on floor 2, Finance on floor 5, and the public lobby is the 'public' schema. Every floor has its own set of rooms (tables) and filing cabinets (sequences). You can give staff a key-card (search_path) that lets them wander between floors without saying which floor they're on. Tablespaces are like choosing which physical building wing the furniture lives in — useful when you have fast SSDs for hot data and cheap HDDs for archives.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Schemas and search_path",
      explanation: `A schema is a namespace within a database. The default schema is 'public'. CREATE SCHEMA creates a new namespace; search_path controls which schemas are searched when an unqualified name is used — similar to PATH in a shell.`,
      code: `-- Create schemas
CREATE SCHEMA hr;
CREATE SCHEMA finance;

-- Create a table in a specific schema
CREATE TABLE hr.employees (
  id   SERIAL PRIMARY KEY,
  name TEXT NOT NULL
);

-- Set search_path for the session
SET search_path TO hr, public;

-- Now 'employees' resolves to hr.employees
SELECT * FROM employees;

-- Set permanently for a user
ALTER ROLE myuser SET search_path TO hr, public;`,
    },
    {
      step: 2,
      title: "Sequences",
      explanation: `A sequence is a database object that generates unique integer values. SERIAL is syntactic sugar that creates a sequence and links it to a column. NEXTVAL advances the sequence; CURRVAL returns the last value fetched in the current session.`,
      code: `-- Create a standalone sequence
CREATE SEQUENCE order_seq
  START WITH 1000
  INCREMENT BY 1
  NO MAXVALUE
  CACHE 10;

-- Use in a table
CREATE TABLE orders (
  id   INTEGER DEFAULT NEXTVAL('order_seq') PRIMARY KEY,
  item TEXT
);

-- Advance and inspect
SELECT NEXTVAL('order_seq');
SELECT CURRVAL('order_seq');
SELECT LASTVAL();           -- last value from ANY sequence this session

-- Reset
ALTER SEQUENCE order_seq RESTART WITH 1;`,
    },
    {
      step: 3,
      title: "SERIAL vs GENERATED ALWAYS AS IDENTITY",
      explanation: `SERIAL is a legacy shorthand that creates a sequence under the hood. The SQL-standard alternative introduced in PostgreSQL 10 is GENERATED ALWAYS AS IDENTITY (or GENERATED BY DEFAULT AS IDENTITY). IDENTITY columns cannot be overridden by INSERT unless you use OVERRIDING SYSTEM VALUE.`,
      code: `-- Legacy SERIAL approach
CREATE TABLE a (id SERIAL PRIMARY KEY);

-- Modern IDENTITY approach (preferred)
CREATE TABLE b (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  val TEXT
);

-- Insert normally — id is auto-assigned
INSERT INTO b (val) VALUES ('hello') RETURNING id;

-- Override (requires OVERRIDING SYSTEM VALUE)
INSERT INTO b (id, val)
OVERRIDING SYSTEM VALUE
VALUES (999, 'manual') RETURNING id;`,
    },
    {
      step: 4,
      title: "Constraints — CHECK, UNIQUE, EXCLUDE",
      explanation: `CHECK validates column values against an expression. UNIQUE ensures no two rows share the same value. EXCLUDE is a PostgreSQL-specific constraint that generalises UNIQUE to arbitrary operators — most commonly used with range types to prevent overlapping periods.`,
      code: `CREATE TABLE bookings (
  id         SERIAL PRIMARY KEY,
  room_no    INTEGER NOT NULL,
  guest      TEXT NOT NULL,
  price      NUMERIC CHECK (price > 0),
  check_in   DATE NOT NULL,
  check_out  DATE NOT NULL,
  CONSTRAINT no_overlap EXCLUDE USING gist (
    room_no WITH =,
    daterange(check_in, check_out) WITH &&
  ),
  CONSTRAINT valid_dates CHECK (check_out > check_in)
);

-- The EXCLUDE constraint requires the btree_gist extension:
CREATE EXTENSION IF NOT EXISTS btree_gist;`,
    },
    {
      step: 5,
      title: "Tablespaces",
      explanation: `A tablespace maps a PostgreSQL logical name to a filesystem directory. You can place hot tables on fast NVMe storage and cold archive tables on cheaper HDDs, all within the same database cluster.`,
      code: `-- Create a tablespace pointing to a directory
-- (directory must exist and be owned by postgres OS user)
CREATE TABLESPACE fast_ssd LOCATION '/mnt/nvme/pgdata';

-- Create a table in that tablespace
CREATE TABLE events (
  id         BIGSERIAL PRIMARY KEY,
  occurred   TIMESTAMPTZ DEFAULT now(),
  payload    JSONB
) TABLESPACE fast_ssd;

-- Move an existing table
ALTER TABLE events SET TABLESPACE pg_default;

-- List tablespaces
SELECT spcname, pg_tablespace_location(oid) FROM pg_tablespace;`,
    },
  ],
  keyTakeaways: [
    "Schemas provide logical namespacing within a database; search_path controls name resolution order.",
    "Sequences generate unique integers; SERIAL is shorthand while GENERATED AS IDENTITY is the modern SQL-standard approach.",
    "CHECK constraints validate values; EXCLUDE constraints (with GiST) prevent overlapping ranges.",
    "Tablespaces let you place objects on specific filesystem paths for I/O tiering.",
    "Always use GENERATED ALWAYS AS IDENTITY for new tables — it prevents accidental manual ID inserts.",
  ],
  practiceQuestions: [
    mcq(
      "psql-concepts-1",
      "What PostgreSQL-specific constraint type prevents two rows from having overlapping date ranges in the same room?",
      ["CHECK", "UNIQUE", "EXCLUDE", "FOREIGN KEY"],
      2,
      "EXCLUDE USING gist generalises uniqueness to arbitrary operators, including the && (overlaps) operator on range types, preventing overlapping bookings."
    ),
    mcq(
      "psql-concepts-2",
      "Which SQL-standard syntax (introduced in PostgreSQL 10) replaces the legacy SERIAL pseudo-type?",
      ["AUTO_INCREMENT", "GENERATED ALWAYS AS IDENTITY", "DEFAULT SEQUENCE", "AUTOINCREMENT"],
      1,
      "GENERATED ALWAYS AS IDENTITY (or GENERATED BY DEFAULT AS IDENTITY) is the SQL:2003-standard approach that supersedes SERIAL."
    ),
    coding(
      "psql-concepts-3",
      "Create a schema called 'inventory', then inside it create a table 'products' with: id (GENERATED ALWAYS AS IDENTITY PK), sku (TEXT UNIQUE NOT NULL), price (NUMERIC with a CHECK that price >= 0), and stock (INTEGER DEFAULT 0). Set search_path to inventory.",
      `-- Create schema
CREATE SCHEMA inventory;

-- Set search path
SET search_path TO inventory, public;

-- Create products table
CREATE TABLE products (
  -- your columns here
);`,
      `CREATE SCHEMA inventory;

SET search_path TO inventory, public;

CREATE TABLE inventory.products (
  id    INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sku   TEXT UNIQUE NOT NULL,
  price NUMERIC CHECK (price >= 0),
  stock INTEGER DEFAULT 0
);`
    ),
  ],
};

// ─── 3. PostgreSQL Data Types ─────────────────────────────────────────────────
const TOPIC_PSQL_DATATYPES = {
  id: "psql-datatypes",
  title: "PostgreSQL Data Types",
  courseId: "postgresql",
  section: "basics",
  prev: "psql-concepts",
  next: "psql-queries",
  introduction: `PostgreSQL provides one of the richest type systems of any relational database. Beyond the standard SQL types, it offers native JSON/JSONB, arrays, UUID, network address types, geometric types, range types, and the ability to define entirely new types. Choosing the right data type is the single most impactful schema decision you can make for correctness, storage efficiency, and query performance.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Data Types as Specialised Filing Folders",
    body: `Think of data types as specialised filing folders in a cabinet. A plain cardboard folder (TEXT) holds any paper. A tab-indexed date folder (TIMESTAMPTZ) keeps documents sorted by time and knows about time zones. A network-address folder (INET) validates that the paper contains a proper IP address before filing it. A JSON accordion folder (JSONB) lets you store structured sub-documents and still search inside them with an index. Choosing the right folder means you can find, sort, and validate content without manual checking later.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Numeric Types",
      explanation: `PostgreSQL numeric types range from 2-byte SMALLINT to arbitrary-precision NUMERIC. Use INTEGER for most IDs, BIGINT for large counters, NUMERIC/DECIMAL for money (no floating-point rounding), and REAL/DOUBLE PRECISION for scientific data where approximate values are acceptable.`,
      code: `CREATE TABLE numeric_demo (
  small_val    SMALLINT,           -- -32768 to 32767 (2 bytes)
  int_val      INTEGER,            -- ~±2 billion (4 bytes)
  big_val      BIGINT,             -- ~±9.2 × 10^18 (8 bytes)
  exact_money  NUMERIC(12, 2),     -- exact decimal, 12 digits, 2 decimal places
  approx_real  REAL,               -- 6 decimal digits precision (4 bytes)
  approx_dbl   DOUBLE PRECISION,   -- 15 decimal digits (8 bytes)
  auto_id      SERIAL,             -- INTEGER + auto sequence
  big_auto_id  BIGSERIAL           -- BIGINT + auto sequence
);

-- NUMERIC is exact; REAL/DOUBLE can have rounding issues
SELECT 0.1::REAL + 0.2::REAL;           -- may not equal 0.3
SELECT 0.1::NUMERIC + 0.2::NUMERIC;     -- exactly 0.3`,
    },
    {
      step: 2,
      title: "Character and Boolean Types",
      explanation: `TEXT is the preferred character type in PostgreSQL — it has no length overhead and performs identically to VARCHAR. CHAR(n) pads with spaces. Use BOOLEAN (TRUE/FALSE/NULL) for binary flags; it accepts 'yes','no','on','off','t','f','1','0' as input literals.`,
      code: `CREATE TABLE type_demo (
  fixed_code  CHAR(5),        -- always 5 chars, right-padded with spaces
  limited     VARCHAR(255),   -- up to 255 chars (no performance benefit over TEXT)
  unlimited   TEXT,           -- preferred: no length limit, same storage
  flag        BOOLEAN DEFAULT FALSE
);

INSERT INTO type_demo VALUES ('AB', 'hello', 'any length text', TRUE);
INSERT INTO type_demo VALUES ('AB', 'hello', 'any length text', 'yes');  -- 'yes' = TRUE
INSERT INTO type_demo VALUES ('AB', 'hello', 'any length text', '0');    -- '0'  = FALSE

-- CHAR pads: 'AB' stored as 'AB   '
SELECT length(fixed_code), fixed_code FROM type_demo LIMIT 1;`,
    },
    {
      step: 3,
      title: "Date/Time Types",
      explanation: `PostgreSQL has the most complete date/time support of any open-source database. TIMESTAMPTZ (timestamp with time zone) stores UTC internally and converts on display — always prefer it over TIMESTAMP for application data. INTERVAL stores a duration. Use AT TIME ZONE for conversions.`,
      code: `CREATE TABLE events (
  id          SERIAL PRIMARY KEY,
  title       TEXT,
  starts_at   TIMESTAMPTZ NOT NULL,   -- stored as UTC
  ends_at     TIMESTAMPTZ,
  duration    INTERVAL,               -- e.g. '2 hours 30 minutes'
  event_date  DATE,
  event_time  TIME
);

INSERT INTO events (title, starts_at, duration)
VALUES (
  'Conference',
  '2025-06-15 09:00:00+05:30',       -- IST input, stored as UTC
  INTERVAL '8 hours'
);

-- Convert to a time zone
SELECT starts_at AT TIME ZONE 'America/New_York' FROM events;

-- Arithmetic
SELECT now() + INTERVAL '7 days' AS next_week;
SELECT AGE('2025-06-15'::DATE, now()::DATE) AS days_until;`,
    },
    {
      step: 4,
      title: "UUID and Array Types",
      explanation: `UUID is ideal for distributed primary keys — it requires the uuid-ossp or pgcrypto extension to generate values. ARRAY columns store ordered lists of a base type. Arrays are useful but should be used with care; if you need to query individual elements often, consider a separate child table instead.`,
      code: `CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE documents (
  id       UUID PRIMARY KEY DEFAULT gen_random_uuid(), -- pgcrypto
  title    TEXT,
  tags     TEXT[],                  -- array of text
  scores   INTEGER[]
);

INSERT INTO documents (title, tags, scores)
VALUES ('PostgreSQL Guide', ARRAY['database','sql','postgres'], ARRAY[95, 87, 92]);

-- Array operators
SELECT * FROM documents WHERE 'sql' = ANY(tags);
SELECT tags[1] FROM documents;                -- 1-based indexing!
SELECT array_length(tags, 1) FROM documents;
SELECT unnest(tags) FROM documents;           -- expand to rows`,
    },
    {
      step: 5,
      title: "Network and Binary Types",
      explanation: `INET stores IPv4/IPv6 host addresses with an optional subnet mask. CIDR stores network addresses (host bits must be zero). MACADDR stores MAC addresses. These types validate input automatically and support network-specific operators. BYTEA stores raw binary data as a hex-escaped byte sequence.`,
      code: `CREATE TABLE network_devices (
  id       SERIAL PRIMARY KEY,
  ip_addr  INET NOT NULL,       -- e.g. '192.168.1.100' or '192.168.1.100/24'
  network  CIDR,                -- e.g. '192.168.1.0/24'
  mac      MACADDR,             -- e.g. '08:00:2b:01:02:03'
  cert_pem BYTEA                -- raw binary / PEM certificate bytes
);

INSERT INTO network_devices (ip_addr, network, mac)
VALUES ('10.0.0.5/24', '10.0.0.0/24', '00:11:22:33:44:55');

-- Network operators
SELECT * FROM network_devices WHERE ip_addr << '10.0.0.0/8';  -- is subnet of
SELECT host(ip_addr), masklen(ip_addr) FROM network_devices;

-- BYTEA: store binary
UPDATE network_devices SET cert_pem = '\\xDEADBEEF'::BYTEA WHERE id = 1;`,
    },
  ],
  keyTakeaways: [
    "Prefer TEXT over VARCHAR(n) — there is no performance difference and TEXT avoids arbitrary length limits.",
    "Always use TIMESTAMPTZ (not TIMESTAMP) to store datetimes; it handles time-zone conversions correctly.",
    "NUMERIC/DECIMAL is exact — use it for money; avoid REAL/DOUBLE PRECISION for financial calculations.",
    "UUID (with gen_random_uuid()) is the best choice for distributed or exposed primary keys.",
    "Network types (INET, CIDR, MACADDR) validate input and support subnet operators natively.",
  ],
  practiceQuestions: [
    mcq(
      "psql-datatypes-1",
      "Which PostgreSQL type should you use to store monetary amounts without floating-point rounding errors?",
      ["REAL", "DOUBLE PRECISION", "NUMERIC", "FLOAT"],
      2,
      "NUMERIC (alias DECIMAL) stores exact arbitrary-precision numbers, making it the correct choice for monetary values where rounding errors are unacceptable."
    ),
    mcq(
      "psql-datatypes-2",
      "What is the key advantage of TIMESTAMPTZ over TIMESTAMP in PostgreSQL?",
      [
        "It uses less storage space",
        "It stores the time zone name alongside the value",
        "It converts input to UTC on store and adjusts on retrieval based on session time zone",
        "It only works with UTC times",
      ],
      2,
      "TIMESTAMPTZ converts all input to UTC for storage and converts back to the session's time zone on display, ensuring consistent cross-timezone behaviour."
    ),
    coding(
      "psql-datatypes-3",
      "Create a table 'devices' with: id (UUID, default gen_random_uuid(), PK), hostname (TEXT NOT NULL), ip_address (INET), mac_address (MACADDR), registered_at (TIMESTAMPTZ default now()), and tags (TEXT array). Insert one row and query devices where '192.168.0.0/16' contains the ip_address.",
      `CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE devices (
  -- your columns here
);

-- Insert a device
INSERT INTO devices (hostname, ip_address, mac_address, tags)
VALUES (...);

-- Query by subnet
SELECT * FROM devices WHERE ...;`,
      `CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE devices (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hostname      TEXT NOT NULL,
  ip_address    INET,
  mac_address   MACADDR,
  registered_at TIMESTAMPTZ DEFAULT now(),
  tags          TEXT[]
);

INSERT INTO devices (hostname, ip_address, mac_address, tags)
VALUES (
  'server-01',
  '192.168.1.50',
  'aa:bb:cc:dd:ee:ff',
  ARRAY['web','production']
);

SELECT * FROM devices
WHERE ip_address << '192.168.0.0/16';`
    ),
  ],
};

// ─── 4. CRUD & Basic Queries ──────────────────────────────────────────────────
const TOPIC_PSQL_QUERIES = {
  id: "psql-queries",
  title: "CRUD & Basic Queries",
  courseId: "postgresql",
  section: "basics",
  prev: "psql-datatypes",
  next: "psql-joins",
  introduction: `PostgreSQL extends standard SQL CRUD operations with powerful additions: the RETURNING clause feeds inserted/updated/deleted values back to the caller in a single round-trip, ON CONFLICT enables atomic upsert logic, and COPY provides blazing-fast bulk loading directly from files or stdin. Mastering these makes your data-access layer both simpler and faster.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: CRUD as a Post Office Counter",
    body: `INSERT is posting a parcel (you hand over data, it gets stored). SELECT is collecting a parcel from the shelf (you retrieve stored data). UPDATE is relabelling a parcel still in storage. DELETE is withdrawing a parcel permanently. The RETURNING clause is like the counter clerk handing you the official receipt the moment you post — no need for a second trip to check. ON CONFLICT is the policy 'if this address already has a parcel, update it instead of rejecting the delivery'. COPY is a mail truck delivering thousands of parcels at once via a loading bay, far faster than individual hand-ins.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "SELECT with DISTINCT and Aliases",
      explanation: `SELECT retrieves rows. DISTINCT eliminates duplicates. Column and table aliases (AS) improve readability. WHERE filters rows, ORDER BY sorts, LIMIT/OFFSET paginate.`,
      code: `-- Basic select with alias
SELECT
  id,
  first_name || ' ' || last_name AS full_name,
  salary * 12                    AS annual_salary
FROM employees
WHERE department = 'Engineering'
ORDER BY annual_salary DESC
LIMIT 10 OFFSET 0;

-- DISTINCT: unique departments
SELECT DISTINCT department FROM employees ORDER BY department;

-- DISTINCT ON (PostgreSQL extension): first employee per department
SELECT DISTINCT ON (department)
  department, first_name, salary
FROM employees
ORDER BY department, salary DESC;`,
    },
    {
      step: 2,
      title: "INSERT with RETURNING",
      explanation: `RETURNING turns an INSERT (or UPDATE/DELETE) into a statement that also returns columns from the affected rows. This eliminates the need for a separate SELECT after a write, reducing round-trips and preventing race conditions.`,
      code: `-- Simple insert
INSERT INTO employees (first_name, last_name, department, salary)
VALUES ('Alice', 'Kumar', 'Engineering', 95000);

-- RETURNING: get the generated id and timestamp in one shot
INSERT INTO employees (first_name, last_name, department, salary)
VALUES ('Bob', 'Singh', 'Marketing', 72000)
RETURNING id, first_name, created_at;

-- Insert multiple rows, return all ids
INSERT INTO employees (first_name, last_name, department, salary)
VALUES
  ('Carol', 'Tan',  'Engineering', 88000),
  ('Dave',  'Patel','Finance',     81000)
RETURNING id, first_name;`,
    },
    {
      step: 3,
      title: "UPDATE and DELETE with RETURNING",
      explanation: `UPDATE modifies existing rows matching a WHERE clause. DELETE removes them. Both support RETURNING to confirm what changed — very useful for audit logs and optimistic concurrency patterns.`,
      code: `-- Update with RETURNING
UPDATE employees
SET salary = salary * 1.10,
    updated_at = now()
WHERE department = 'Engineering'
RETURNING id, first_name, salary AS new_salary;

-- Conditional update
UPDATE employees
SET department = 'Senior Engineering'
WHERE salary > 90000 AND department = 'Engineering'
RETURNING id, first_name, department;

-- Delete with RETURNING (soft-delete audit trail)
DELETE FROM employees
WHERE id = 42
RETURNING id, first_name, 'deleted' AS action;`,
    },
    {
      step: 4,
      title: "UPSERT — INSERT ... ON CONFLICT",
      explanation: `ON CONFLICT handles the case where an INSERT would violate a unique or primary-key constraint. DO NOTHING silently ignores the conflict. DO UPDATE SET performs an atomic upsert — insert if new, update if duplicate. The special EXCLUDED table alias refers to the row that was proposed for insertion.`,
      code: `CREATE TABLE page_views (
  url        TEXT PRIMARY KEY,
  view_count INTEGER DEFAULT 1,
  last_seen  TIMESTAMPTZ DEFAULT now()
);

-- Upsert: increment counter if URL already exists
INSERT INTO page_views (url, view_count, last_seen)
VALUES ('/home', 1, now())
ON CONFLICT (url) DO UPDATE
  SET view_count = page_views.view_count + 1,
      last_seen  = EXCLUDED.last_seen
RETURNING url, view_count;

-- DO NOTHING: insert only if not exists
INSERT INTO page_views (url)
VALUES ('/about')
ON CONFLICT (url) DO NOTHING;`,
    },
    {
      step: 5,
      title: "COPY — Bulk Load and Export",
      explanation: `COPY is the fastest way to bulk-load data into PostgreSQL, bypassing row-by-row processing. COPY FROM reads from a file or stdin; COPY TO writes to a file or stdout. \\copy (lowercase) is the psql client-side version that runs with the client's file permissions rather than the server's.`,
      code: `-- Server-side COPY FROM CSV (server must have file access)
COPY employees (first_name, last_name, department, salary)
FROM '/tmp/employees.csv'
WITH (FORMAT CSV, HEADER TRUE, DELIMITER ',');

-- Server-side COPY TO export
COPY (SELECT * FROM employees WHERE department = 'Engineering')
TO '/tmp/eng_export.csv'
WITH (FORMAT CSV, HEADER TRUE);

-- Client-side \\copy (runs on your machine, not the server)
-- In psql:
-- \\copy employees FROM '/local/path/employees.csv' CSV HEADER

-- COPY from stdin (useful in scripts)
COPY employees (first_name, last_name, department, salary) FROM STDIN CSV;
-- Alice,Kumar,Engineering,95000
-- \\.`,
    },
  ],
  keyTakeaways: [
    "RETURNING converts any INSERT/UPDATE/DELETE into a query that returns the affected rows — use it to eliminate extra SELECT round-trips.",
    "ON CONFLICT DO UPDATE enables atomic upsert; EXCLUDED refers to the row that was rejected.",
    "DISTINCT ON (col) is a PostgreSQL extension that returns one row per distinct value of col — great for 'latest per group' queries.",
    "COPY (server-side) and \\copy (client-side) are orders of magnitude faster than row-by-row INSERT for bulk loads.",
    "Always use parameterised queries (or prepared statements) in application code to prevent SQL injection.",
  ],
  practiceQuestions: [
    mcq(
      "psql-queries-1",
      "In an INSERT ... ON CONFLICT DO UPDATE statement, what does the EXCLUDED table alias refer to?",
      [
        "The existing row in the table that caused the conflict",
        "The row that was proposed for insertion but conflicted",
        "A temporary table of deleted rows",
        "The index that triggered the conflict",
      ],
      1,
      "EXCLUDED is a special table alias that represents the row values that were proposed in the INSERT but could not be inserted due to the conflict."
    ),
    mcq(
      "psql-queries-2",
      "Which COPY variant runs with the client machine's file permissions rather than the PostgreSQL server's?",
      ["COPY FROM", "COPY TO", "\\copy", "BULK INSERT"],
      2,
      "\\copy (the psql meta-command) runs on the client side, reading/writing files on the machine running psql, not on the database server."
    ),
    coding(
      "psql-queries-3",
      "Create a table 'product_inventory' (sku TEXT PK, name TEXT, quantity INTEGER default 0, updated_at TIMESTAMPTZ). Write an upsert that inserts a product or increments its quantity by the supplied amount if the SKU already exists, and always updates updated_at. Use RETURNING to get the final quantity.",
      `CREATE TABLE product_inventory (
  sku        TEXT PRIMARY KEY,
  name       TEXT,
  quantity   INTEGER DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Write the upsert below:
INSERT INTO product_inventory (sku, name, quantity)
VALUES ('WIDGET-01', 'Blue Widget', 50)
ON CONFLICT (sku) DO UPDATE
  SET -- your SET clause here
RETURNING sku, quantity;`,
      `CREATE TABLE product_inventory (
  sku        TEXT PRIMARY KEY,
  name       TEXT,
  quantity   INTEGER DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT now()
);

INSERT INTO product_inventory (sku, name, quantity)
VALUES ('WIDGET-01', 'Blue Widget', 50)
ON CONFLICT (sku) DO UPDATE
  SET quantity   = product_inventory.quantity + EXCLUDED.quantity,
      updated_at = now()
RETURNING sku, quantity;`
    ),
  ],
};

// ─── 5. Joins & Subqueries ────────────────────────────────────────────────────
const TOPIC_PSQL_JOINS = {
  id: "psql-joins",
  title: "Joins & Subqueries",
  courseId: "postgresql",
  section: "core",
  prev: "psql-queries",
  next: "psql-advanced",
  introduction: `Joins are the mechanism by which relational databases combine rows from multiple tables. PostgreSQL supports all standard join types plus the powerful LATERAL join — essentially a correlated subquery in the FROM clause. Subqueries allow you to nest queries, reference outer columns, and express complex logic declaratively. Together, these features let you answer sophisticated questions without any application-level data wrangling.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Joins as Merging Spreadsheets",
    body: `Imagine you have two spreadsheets: 'Customers' and 'Orders'. INNER JOIN is a VLOOKUP that only keeps rows that match in both sheets — customers with orders. LEFT JOIN keeps every customer row even if they have no matching order, filling order columns with blanks. FULL JOIN keeps everything from both sheets. CROSS JOIN creates every possible customer–order combination (a Cartesian product). LATERAL JOIN is like running a custom macro for each customer row that can look up that customer's top-3 orders — it can reference the current customer row as it runs.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "INNER, LEFT, RIGHT, FULL JOIN",
      explanation: `INNER JOIN returns only rows with matching keys in both tables. LEFT JOIN returns all rows from the left table plus matches from the right (NULLs where no match). RIGHT JOIN is the mirror. FULL OUTER JOIN returns all rows from both tables.`,
      code: `-- Sample schema
CREATE TABLE customers (id SERIAL PK, name TEXT);
CREATE TABLE orders (id SERIAL PK, customer_id INT REFERENCES customers(id), amount NUMERIC);

-- INNER JOIN: customers who have placed orders
SELECT c.name, o.amount
FROM customers c
INNER JOIN orders o ON c.id = o.customer_id;

-- LEFT JOIN: all customers, with or without orders
SELECT c.name, COALESCE(SUM(o.amount), 0) AS total_spent
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
GROUP BY c.id, c.name;

-- FULL OUTER JOIN: everything from both sides
SELECT c.name, o.id AS order_id
FROM customers c
FULL OUTER JOIN orders o ON c.id = o.customer_id;`,
    },
    {
      step: 2,
      title: "CROSS JOIN and Self-Join",
      explanation: `CROSS JOIN produces the Cartesian product (every combination). It's rarely used directly but useful for generating test data or pairing sets. A self-join joins a table to itself using table aliases, commonly used for hierarchical or comparative queries.`,
      code: `-- CROSS JOIN: all size-colour combinations
SELECT s.size, c.colour
FROM sizes s
CROSS JOIN colours c;

-- Self-join: find employees earning more than their manager
SELECT
  e.name        AS employee,
  e.salary      AS emp_salary,
  m.name        AS manager,
  m.salary      AS mgr_salary
FROM employees e
JOIN employees m ON e.manager_id = m.id
WHERE e.salary > m.salary;`,
    },
    {
      step: 3,
      title: "LATERAL JOIN — PostgreSQL's Correlated FROM",
      explanation: `A LATERAL subquery in the FROM clause can reference columns from preceding FROM items. This lets you run a per-row subquery — like a correlated subquery but usable as a table. It's commonly used for 'top-N per group' queries and calling set-returning functions.`,
      code: `-- Top 3 orders per customer (LATERAL)
SELECT c.name, recent.amount, recent.created_at
FROM customers c
CROSS JOIN LATERAL (
  SELECT amount, created_at
  FROM orders
  WHERE customer_id = c.id          -- references outer c.id
  ORDER BY created_at DESC
  LIMIT 3
) recent;

-- LATERAL with a function (unnest alternative)
SELECT c.name, tag
FROM customers c,
LATERAL unnest(c.interest_tags) AS tag;   -- comma is implicit CROSS JOIN LATERAL`,
    },
    {
      step: 4,
      title: "Subqueries — Scalar, IN, EXISTS",
      explanation: `A scalar subquery returns exactly one value. IN checks set membership. EXISTS tests for the presence of any row — it short-circuits and is often faster than IN for large sets. Correlated subqueries reference the outer query and are re-evaluated per row.`,
      code: `-- Scalar subquery: customers spending above average
SELECT name, total_spent
FROM (
  SELECT c.name, SUM(o.amount) AS total_spent
  FROM customers c
  JOIN orders o ON c.id = o.customer_id
  GROUP BY c.id, c.name
) sub
WHERE total_spent > (SELECT AVG(amount) FROM orders);

-- EXISTS: customers who have at least one order over $1000
SELECT name FROM customers c
WHERE EXISTS (
  SELECT 1 FROM orders o
  WHERE o.customer_id = c.id AND o.amount > 1000
);

-- IN: products ordered in the last 7 days
SELECT * FROM products
WHERE id IN (
  SELECT DISTINCT product_id FROM order_items
  WHERE created_at >= now() - INTERVAL '7 days'
);`,
    },
    {
      step: 5,
      title: "Subquery in FROM Clause (Derived Table)",
      explanation: `A subquery in the FROM clause acts as a derived table (inline view). It is computed once and its result is used by the outer query. This is useful for multi-step aggregations and pre-filtering before a join.`,
      code: `-- Average order value per department through a derived table
SELECT dept_stats.department, dept_stats.avg_order
FROM (
  SELECT
    e.department,
    AVG(o.amount) AS avg_order,
    COUNT(o.id)   AS order_count
  FROM employees e
  JOIN orders o ON o.customer_id = e.id
  GROUP BY e.department
) dept_stats
WHERE dept_stats.order_count >= 5
ORDER BY dept_stats.avg_order DESC;`,
    },
  ],
  keyTakeaways: [
    "LEFT JOIN is the most commonly used join type; it preserves all rows from the driving (left) table and fills NULLs for unmatched rows.",
    "LATERAL allows a subquery in FROM to reference columns from earlier FROM items, enabling per-row subqueries and top-N-per-group patterns.",
    "EXISTS is usually faster than IN for large correlated sets because it short-circuits on the first match.",
    "A subquery in FROM (derived table) is computed once and reused — cleaner than repeating a complex expression.",
    "CROSS JOIN produces M×N rows; use it deliberately (test data, combinations) and avoid it accidentally.",
  ],
  practiceQuestions: [
    mcq(
      "psql-joins-1",
      "Which join type is used in PostgreSQL to reference columns from preceding FROM items inside a subquery?",
      ["NATURAL JOIN", "CROSS JOIN", "LATERAL JOIN", "SELF JOIN"],
      2,
      "LATERAL allows a subquery in the FROM clause to reference columns from tables that appear earlier in the FROM list, enabling correlated per-row evaluation."
    ),
    mcq(
      "psql-joins-2",
      "Which subquery pattern short-circuits on the first matching row and is generally most efficient for 'does at least one row match?' checks?",
      ["IN", "ANY", "EXISTS", "SCALAR SUBQUERY"],
      2,
      "EXISTS stops scanning as soon as it finds the first matching row, making it more efficient than IN or ANY for large datasets when you only need to test existence."
    ),
    coding(
      "psql-joins-3",
      "Using the customers and orders tables, write a query that returns each customer's name and their single most recent order amount. Use a LATERAL join. Customers with no orders should also appear (with NULL amount).",
      `-- customers(id, name), orders(id, customer_id, amount, created_at)
SELECT c.name, latest_order.amount
FROM customers c
-- add your LATERAL join here
;`,
      `SELECT c.name, latest_order.amount
FROM customers c
LEFT JOIN LATERAL (
  SELECT amount
  FROM orders
  WHERE customer_id = c.id
  ORDER BY created_at DESC
  LIMIT 1
) latest_order ON TRUE;`
    ),
  ],
};

// ─── 6. Advanced Features ─────────────────────────────────────────────────────
const TOPIC_PSQL_ADVANCED = {
  id: "psql-advanced",
  title: "Advanced Features",
  courseId: "postgresql",
  section: "core",
  prev: "psql-joins",
  next: "psql-window",
  introduction: `PostgreSQL's advanced features separate it from simpler SQL databases. Materialized views cache expensive query results on disk and can be refreshed on demand. Full-text search provides Google-style keyword search without a separate search engine. MVCC (Multi-Version Concurrency Control) enables high-concurrency reads without blocking writes. Savepoints give fine-grained transaction control. Extensions like pg_stat_statements and uuid-ossp add production-grade capabilities with a single SQL command.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Materialized Views as Pre-Printed Reports",
    body: `A regular view is like a query that runs fresh every time someone asks for the report. A materialized view is like a printed and laminated copy of that report sitting on the shelf — reading it is instant, but it might be slightly out of date. You REFRESH it (reprint) on a schedule or when needed. MVCC is like a library that photocopies each book page before you can write in it — readers always see a consistent snapshot without waiting for writers to finish.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Materialized Views",
      explanation: `A materialized view stores the result of a query physically on disk. Reads are fast (no query re-execution), but the data can be stale until a REFRESH. REFRESH MATERIALIZED VIEW CONCURRENTLY updates without locking reads, but requires a unique index.`,
      code: `-- Create a materialized view
CREATE MATERIALIZED VIEW sales_summary AS
  SELECT
    date_trunc('month', created_at) AS month,
    product_id,
    SUM(amount)                     AS total_revenue,
    COUNT(*)                        AS order_count
  FROM orders
  GROUP BY 1, 2
WITH DATA;   -- populate immediately

-- Create a unique index (needed for CONCURRENTLY)
CREATE UNIQUE INDEX ON sales_summary (month, product_id);

-- Refresh without blocking reads
REFRESH MATERIALIZED VIEW CONCURRENTLY sales_summary;

-- Drop
DROP MATERIALIZED VIEW sales_summary;`,
    },
    {
      step: 2,
      title: "Full-Text Search",
      explanation: `PostgreSQL full-text search converts documents into tsvector (a sorted list of lexemes) and queries into tsquery. The @@ operator tests whether a query matches a vector. GIN indexes make FTS fast at scale. ts_rank() scores relevance.`,
      code: `ALTER TABLE articles ADD COLUMN fts_vector tsvector;

-- Populate tsvector from multiple columns
UPDATE articles
SET fts_vector = to_tsvector('english', title || ' ' || body);

-- Create a GIN index for fast lookup
CREATE INDEX idx_articles_fts ON articles USING GIN (fts_vector);

-- Search
SELECT id, title, ts_rank(fts_vector, query) AS rank
FROM articles, to_tsquery('english', 'postgresql & performance') query
WHERE fts_vector @@ query
ORDER BY rank DESC
LIMIT 10;

-- Keep tsvector updated automatically with a trigger
CREATE TRIGGER trig_articles_fts
BEFORE INSERT OR UPDATE ON articles
FOR EACH ROW EXECUTE FUNCTION
  tsvector_update_trigger(fts_vector, 'pg_catalog.english', title, body);`,
    },
    {
      step: 3,
      title: "MVCC Basics and Transactions",
      explanation: `MVCC (Multi-Version Concurrency Control) means each transaction sees a snapshot of the database at its start time. Readers never block writers and vice versa. Dead tuples accumulate over time and are cleaned by VACUUM. Transactions support SAVEPOINT for partial rollbacks.`,
      code: `-- Basic transaction
BEGIN;
  UPDATE accounts SET balance = balance - 500 WHERE id = 1;
  UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;

-- Savepoints for partial rollback
BEGIN;
  INSERT INTO orders (customer_id, amount) VALUES (1, 100);
  SAVEPOINT after_order;

  INSERT INTO order_items (order_id, product_id) VALUES (1, 999); -- might fail
  -- if it fails:
  ROLLBACK TO SAVEPOINT after_order;

  -- continue with a corrected insert
  INSERT INTO order_items (order_id, product_id) VALUES (1, 1);
COMMIT;

-- Isolation level
BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;
  SELECT * FROM inventory WHERE product_id = 5;
  -- guaranteed to see the same rows even if others update
COMMIT;`,
    },
    {
      step: 4,
      title: "PostgreSQL Extensions",
      explanation: `Extensions bundle additional functions, types, operators, and index methods into the database. They are installed per-database with CREATE EXTENSION and managed without restarting the server. Key extensions: pg_stat_statements (query statistics), uuid-ossp (UUID generation), pgcrypto (crypto functions), PostGIS (geospatial), hstore (key-value).`,
      code: `-- List available extensions
SELECT name, default_version, comment
FROM pg_available_extensions
ORDER BY name;

-- Install common extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";          -- UUID generation
CREATE EXTENSION IF NOT EXISTS pgcrypto;             -- gen_random_uuid(), crypt()
CREATE EXTENSION IF NOT EXISTS pg_stat_statements;   -- query stats
CREATE EXTENSION IF NOT EXISTS btree_gist;           -- GiST for EXCLUDE
CREATE EXTENSION IF NOT EXISTS hstore;               -- key-value in a column

-- Use pg_stat_statements to find slow queries
SELECT query, calls, total_exec_time / calls AS avg_ms, rows
FROM pg_stat_statements
ORDER BY avg_ms DESC
LIMIT 10;`,
    },
    {
      step: 5,
      title: "Regular Views vs Materialized Views",
      explanation: `A regular view is a stored SELECT — it runs every time it is queried and always shows current data. A materialized view stores the query result physically; reads are fast but data can be stale. Choose a regular view for real-time accuracy and a materialized view for expensive aggregations that tolerate slight staleness.`,
      code: `-- Regular view (always fresh, but re-runs query each time)
CREATE OR REPLACE VIEW active_customers AS
  SELECT id, name, email
  FROM customers
  WHERE is_active = TRUE;

SELECT * FROM active_customers;  -- executes the underlying SELECT each time

-- Materialized view (fast reads, potentially stale)
CREATE MATERIALIZED VIEW monthly_revenue AS
  SELECT
    date_trunc('month', paid_at) AS month,
    SUM(amount) AS revenue
  FROM payments
  GROUP BY 1
WITH DATA;

-- Schedule a nightly refresh (from a cron job or pg_cron):
-- REFRESH MATERIALIZED VIEW CONCURRENTLY monthly_revenue;`,
    },
  ],
  keyTakeaways: [
    "Materialized views trade freshness for read speed — use CONCURRENTLY with a unique index to refresh without blocking.",
    "Full-text search with tsvector/tsquery and a GIN index brings Google-style search inside PostgreSQL without Elasticsearch.",
    "MVCC gives readers a consistent snapshot without locking writers — the foundation of PostgreSQL's concurrency model.",
    "SAVEPOINT allows partial transaction rollbacks, giving fine-grained error recovery within a larger transaction.",
    "Extensions (pg_stat_statements, pgcrypto, PostGIS) add production capabilities without restarting the server.",
  ],
  practiceQuestions: [
    mcq(
      "psql-advanced-1",
      "What additional requirement must be met to use REFRESH MATERIALIZED VIEW CONCURRENTLY?",
      [
        "The view must be in a dedicated tablespace",
        "The view must have a unique index defined on it",
        "The database must be in single-user mode",
        "The view must use only INNER JOINs",
      ],
      1,
      "REFRESH MATERIALIZED VIEW CONCURRENTLY requires a unique index on the materialized view so it can identify and update individual rows without exclusive locking."
    ),
    mcq(
      "psql-advanced-2",
      "Which PostgreSQL extension provides query execution statistics useful for identifying slow queries?",
      ["pg_buffercache", "pg_stat_statements", "pg_visibility", "auto_explain"],
      1,
      "pg_stat_statements tracks execution statistics (calls, total time, rows) for every distinct SQL statement, making it the primary tool for identifying slow or frequently run queries."
    ),
    coding(
      "psql-advanced-3",
      "Add a tsvector column 'search_vector' to a table 'articles' (id SERIAL PK, title TEXT, body TEXT). Create a trigger that automatically updates search_vector from title and body on insert/update. Then create a GIN index on it and write a query to find articles matching 'database performance'.",
      `-- Add column
ALTER TABLE articles ADD COLUMN search_vector tsvector;

-- Create trigger
CREATE TRIGGER ...

-- Create index
CREATE INDEX ...

-- Search query
SELECT id, title
FROM articles
WHERE ...`,
      `ALTER TABLE articles ADD COLUMN search_vector tsvector;

CREATE TRIGGER trig_articles_search
BEFORE INSERT OR UPDATE ON articles
FOR EACH ROW EXECUTE FUNCTION
  tsvector_update_trigger(search_vector, 'pg_catalog.english', title, body);

-- Populate existing rows
UPDATE articles SET search_vector = to_tsvector('english', title || ' ' || body);

CREATE INDEX idx_articles_search ON articles USING GIN (search_vector);

SELECT id, title
FROM articles
WHERE search_vector @@ to_tsquery('english', 'database & performance')
ORDER BY ts_rank(search_vector, to_tsquery('english', 'database & performance')) DESC;`
    ),
  ],
};

// ─── 7. Window Functions & CTE ────────────────────────────────────────────────
const TOPIC_PSQL_WINDOW = {
  id: "psql-window",
  title: "Window Functions & CTE",
  courseId: "postgresql",
  section: "core",
  prev: "psql-advanced",
  next: "psql-jsonb",
  introduction: `Window functions compute values across a set of rows related to the current row without collapsing them into a single output row — unlike GROUP BY aggregations. Combined with CTEs (Common Table Expressions), they enable ranking, running totals, lag/lead comparisons, and complex hierarchical queries to be expressed cleanly and efficiently in pure SQL.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Window Functions as a Sliding Ruler",
    body: `Imagine a long table of sales data. GROUP BY is like folding the table into summary cards — you lose the individual rows. A window function is like running a ruler across the table: it computes a value (rank, running total, previous row's value) at each position while keeping every row visible. The PARTITION BY divides the table into separate sections (one ruler per region), and ORDER BY defines the direction the ruler moves. CTEs are like labelled sticky notes attached to complex sub-expressions so you can reference them by name later.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "OVER(), PARTITION BY, and Ranking Functions",
      explanation: `Every window function uses an OVER() clause that defines the window. PARTITION BY divides rows into groups (like GROUP BY but without collapsing). ORDER BY inside OVER defines the sort order within each partition. ROW_NUMBER() assigns unique sequential integers; RANK() leaves gaps after ties; DENSE_RANK() does not.`,
      code: `-- Sales table: employee_id, region, amount, sale_date
SELECT
  employee_id,
  region,
  amount,
  ROW_NUMBER()  OVER (PARTITION BY region ORDER BY amount DESC) AS row_num,
  RANK()        OVER (PARTITION BY region ORDER BY amount DESC) AS rank,
  DENSE_RANK()  OVER (PARTITION BY region ORDER BY amount DESC) AS dense_rank
FROM sales;

-- Difference between RANK and DENSE_RANK when there are ties:
-- amount: 100, 100, 80
-- RANK:        1,   1,  3  (gap after tie)
-- DENSE_RANK:  1,   1,  2  (no gap)`,
    },
    {
      step: 2,
      title: "Aggregate Window Functions (Running Totals)",
      explanation: `Standard aggregate functions (SUM, AVG, COUNT, MIN, MAX) can be used as window functions by adding OVER(). Without a frame clause they compute over the entire partition; with ORDER BY they default to ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW — a running aggregate.`,
      code: `SELECT
  sale_date,
  amount,
  SUM(amount)   OVER (ORDER BY sale_date)                              AS running_total,
  AVG(amount)   OVER (ORDER BY sale_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS rolling_7day_avg,
  SUM(amount)   OVER (PARTITION BY region ORDER BY sale_date)         AS regional_running_total,
  COUNT(*)      OVER (PARTITION BY region)                            AS region_total_sales
FROM sales
ORDER BY sale_date;`,
    },
    {
      step: 3,
      title: "LAG, LEAD, FIRST_VALUE, LAST_VALUE",
      explanation: `LAG(col, n) accesses the value from n rows before the current row within the partition. LEAD(col, n) looks forward. FIRST_VALUE and LAST_VALUE access the first/last value in the window frame. These are essential for period-over-period comparisons.`,
      code: `SELECT
  sale_date,
  amount,
  LAG(amount, 1)   OVER (ORDER BY sale_date)            AS prev_day_amount,
  LEAD(amount, 1)  OVER (ORDER BY sale_date)            AS next_day_amount,
  amount - LAG(amount, 1) OVER (ORDER BY sale_date)     AS day_over_day_change,
  FIRST_VALUE(amount)     OVER (ORDER BY sale_date
    ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS first_sale,
  LAST_VALUE(amount)      OVER (ORDER BY sale_date
    ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS last_sale
FROM sales;`,
    },
    {
      step: 4,
      title: "CTEs — WITH Clause",
      explanation: `A CTE (WITH clause) gives a name to a subquery so it can be referenced multiple times in the main query. CTEs improve readability and can be used for modular query construction. PostgreSQL materializes CTEs by default (as an optimisation fence in older versions); since v12 the planner can inline them.`,
      code: `-- CTE for top customers then join back to orders
WITH top_customers AS (
  SELECT customer_id, SUM(amount) AS total_spent
  FROM orders
  GROUP BY customer_id
  ORDER BY total_spent DESC
  LIMIT 100
),
customer_details AS (
  SELECT c.id, c.name, tc.total_spent
  FROM customers c
  JOIN top_customers tc ON c.id = tc.customer_id
)
SELECT cd.name, cd.total_spent, COUNT(o.id) AS order_count
FROM customer_details cd
JOIN orders o ON o.customer_id = cd.id
GROUP BY cd.name, cd.total_spent
ORDER BY cd.total_spent DESC;`,
    },
    {
      step: 5,
      title: "Recursive CTEs — WITH RECURSIVE",
      explanation: `WITH RECURSIVE lets a CTE reference itself, enabling traversal of hierarchical data (org charts, category trees, graph paths). The CTE consists of a non-recursive base term UNION ALL'd with a recursive term that references the CTE itself. PostgreSQL terminates when the recursive term returns no rows.`,
      code: `-- Org chart: employees(id, name, manager_id)
WITH RECURSIVE org_chart AS (
  -- Base: top-level employees (no manager)
  SELECT id, name, manager_id, 1 AS level, name AS path
  FROM employees
  WHERE manager_id IS NULL

  UNION ALL

  -- Recursive: employees whose manager is already in the CTE
  SELECT e.id, e.name, e.manager_id,
         oc.level + 1,
         oc.path || ' > ' || e.name
  FROM employees e
  JOIN org_chart oc ON e.manager_id = oc.id
)
SELECT level, path, name
FROM org_chart
ORDER BY path;

-- Also useful: generate a series
WITH RECURSIVE cnt(n) AS (
  SELECT 1
  UNION ALL
  SELECT n + 1 FROM cnt WHERE n < 10
)
SELECT n FROM cnt;`,
    },
  ],
  keyTakeaways: [
    "Window functions compute across related rows without collapsing them — use OVER(PARTITION BY ... ORDER BY ...).",
    "ROW_NUMBER is unique; RANK leaves gaps on ties; DENSE_RANK does not leave gaps.",
    "LAG/LEAD enable period-over-period comparisons without self-joins.",
    "CTEs (WITH) improve readability and allow reuse of intermediate results in complex queries.",
    "WITH RECURSIVE enables hierarchical and graph traversal entirely in SQL without application-level iteration.",
  ],
  practiceQuestions: [
    mcq(
      "psql-window-1",
      "Given amounts [100, 100, 80], what ranks does DENSE_RANK() assign (ordered descending)?",
      ["1, 2, 3", "1, 1, 2", "1, 1, 3", "2, 2, 3"],
      1,
      "DENSE_RANK assigns 1 to both 100-value rows (tie) and 2 to the 80-value row — there is no gap after the tie, unlike RANK which would assign 1, 1, 3."
    ),
    mcq(
      "psql-window-2",
      "Which window function returns the value from the row immediately before the current row within the partition?",
      ["LEAD", "FIRST_VALUE", "LAG", "PREV"],
      2,
      "LAG(col, 1) accesses the value from the preceding row (1 row back) within the current window partition and ordering."
    ),
    coding(
      "psql-window-3",
      "Write a query against a 'monthly_sales' table (month DATE, region TEXT, revenue NUMERIC) that returns: month, region, revenue, a running total of revenue per region ordered by month, and the previous month's revenue for that region using LAG.",
      `SELECT
  month,
  region,
  revenue,
  -- running total per region
  -- previous month revenue
FROM monthly_sales
ORDER BY region, month;`,
      `SELECT
  month,
  region,
  revenue,
  SUM(revenue)  OVER (PARTITION BY region ORDER BY month
                       ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total,
  LAG(revenue, 1) OVER (PARTITION BY region ORDER BY month)              AS prev_month_revenue
FROM monthly_sales
ORDER BY region, month;`
    ),
  ],
};

// ─── 8. JSON & JSONB Operations ───────────────────────────────────────────────
const TOPIC_PSQL_JSONB = {
  id: "psql-jsonb",
  title: "JSON & JSONB Operations",
  courseId: "postgresql",
  section: "core",
  prev: "psql-window",
  next: "psql-performance",
  introduction: `PostgreSQL supports two JSON storage types: JSON (stores the exact text input, preserving whitespace and duplicate keys) and JSONB (stores a parsed binary representation that is faster to query, supports indexing, and removes duplicate keys). JSONB is almost always the right choice for application data. Together with GIN indexes and a rich set of operators and functions, JSONB turns PostgreSQL into a document store without sacrificing relational capabilities.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: JSON vs JSONB as Raw Notes vs Indexed Filing Cards",
    body: `JSON is like photocopying a handwritten note and filing it — you store exactly what you received, but to find information you must read through every note. JSONB is like typing the note into a structured card index system — the content is parsed and organised so you can instantly look up any field. Writing (INSERT) takes slightly longer because the card must be filed correctly, but every subsequent read and search is dramatically faster. Adding a GIN index to JSONB is like adding a lookup tab for every keyword across all cards.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "JSON vs JSONB and Basic Storage",
      explanation: `JSON preserves exact text including whitespace, duplicate keys, and key order. JSONB parses input into binary, deduplicates keys (last value wins), and does not preserve whitespace or key order. JSONB is faster to query and supports GIN indexes. Use JSON only if exact input preservation is required.`,
      code: `-- JSON: exact text preserved
CREATE TABLE raw_events (
  id      SERIAL PRIMARY KEY,
  payload JSON
);

-- JSONB: parsed binary, faster queries and indexable
CREATE TABLE events (
  id         BIGSERIAL PRIMARY KEY,
  user_id    INTEGER,
  event_type TEXT,
  occurred   TIMESTAMPTZ DEFAULT now(),
  data       JSONB
);

INSERT INTO events (user_id, event_type, data)
VALUES (
  42,
  'purchase',
  '{"product_id": 101, "amount": 49.99, "currency": "USD", "tags": ["sale","featured"]}'
);`,
    },
    {
      step: 2,
      title: "JSON Operators — ->, ->>, #>, #>>",
      explanation: `-> extracts a JSON object field or array element and returns JSONB. ->> does the same but returns TEXT (useful for comparisons and WHERE clauses). #> navigates a path array and returns JSONB; #>> returns TEXT. These compose to traverse nested structures.`,
      code: `SELECT
  data -> 'product_id'               AS product_jsonb,    -- JSONB: 101
  data ->> 'product_id'              AS product_text,     -- TEXT: '101'
  data -> 'amount'                   AS amount_jsonb,     -- JSONB: 49.99
  data ->> 'currency'                AS currency,         -- TEXT: 'USD'
  data -> 'tags' -> 0                AS first_tag_jsonb,  -- JSONB: "sale"
  data ->> 'tags'                    AS tags_text,        -- TEXT: '["sale","featured"]'
  data #> '{address,city}'           AS city_jsonb,       -- nested path
  data #>> '{address,city}'          AS city_text
FROM events;

-- WHERE on JSONB field
SELECT * FROM events
WHERE data ->> 'currency' = 'USD'
  AND (data ->> 'amount')::NUMERIC > 20;`,
    },
    {
      step: 3,
      title: "JSONB Indexing with GIN",
      explanation: `A GIN (Generalized Inverted Index) on a JSONB column indexes every key-value pair, making containment queries (@>, ?), key existence checks (?), and path queries fast. The jsonb_path_ops operator class is smaller and faster for @> queries; the default operator class also supports ? and ?| and ?&.`,
      code: `-- Default GIN index (supports @>, ?, ?|, ?&)
CREATE INDEX idx_events_data ON events USING GIN (data);

-- Smaller, faster index for containment only (jsonb_path_ops)
CREATE INDEX idx_events_data_path ON events USING GIN (data jsonb_path_ops);

-- Containment: events where data contains this sub-document
SELECT * FROM events
WHERE data @> '{"currency": "USD"}';

-- Key existence
SELECT * FROM events WHERE data ? 'product_id';

-- Any of these keys exist
SELECT * FROM events WHERE data ?| ARRAY['product_id', 'order_id'];

-- All of these keys exist
SELECT * FROM events WHERE data ?& ARRAY['product_id', 'amount'];`,
    },
    {
      step: 4,
      title: "Modifying JSONB — jsonb_set and Concatenation",
      explanation: `jsonb_set(target, path, new_value) returns a new JSONB value with the element at path replaced. The || operator merges two JSONB objects (right-side keys win). The - operator removes a key. These functions are non-destructive — they return a new value, which you use in an UPDATE SET.`,
      code: `-- jsonb_set: update a nested field
UPDATE events
SET data = jsonb_set(data, '{amount}', '59.99'::JSONB)
WHERE id = 1
RETURNING data;

-- Add a new key using || (merge/concatenate)
UPDATE events
SET data = data || '{"status": "shipped", "tracking": "ABC123"}'::JSONB
WHERE id = 1;

-- Remove a key with -
UPDATE events
SET data = data - 'tracking'
WHERE id = 1;

-- Remove nested key with #-
UPDATE events
SET data = data #- '{address,zip}'
WHERE id = 1;`,
    },
    {
      step: 5,
      title: "JSON Aggregation and jsonb_array_elements",
      explanation: `json_agg() aggregates rows into a JSON array. json_build_object() constructs a JSON object from key-value pairs. jsonb_array_elements() expands a JSONB array into a set of rows — like unnest() for arrays. jsonb_each() expands a JSONB object into key-value rows.`,
      code: `-- Aggregate rows to JSON array
SELECT json_agg(json_build_object(
  'id',    id,
  'event', event_type,
  'data',  data
)) AS events_json
FROM events
WHERE user_id = 42;

-- Expand a JSONB array column into rows
SELECT id, tag_element
FROM events,
LATERAL jsonb_array_elements_text(data -> 'tags') AS tag_element
WHERE event_type = 'purchase';

-- Expand a JSONB object into key/value rows
SELECT id, kv.key, kv.value
FROM events,
LATERAL jsonb_each(data) AS kv
WHERE user_id = 42;

-- Build JSON result from a GROUP BY
SELECT
  user_id,
  json_build_object(
    'total_events', COUNT(*),
    'event_types',  json_agg(DISTINCT event_type)
  ) AS summary
FROM events
GROUP BY user_id;`,
    },
  ],
  keyTakeaways: [
    "Always choose JSONB over JSON — it is faster to query, supports GIN indexes, and has a richer operator set.",
    "-> returns JSONB; ->> returns TEXT. Use ->> in WHERE clauses when comparing to string literals.",
    "A GIN index on a JSONB column dramatically accelerates containment (@>), key existence (?), and path queries.",
    "jsonb_set() and the || operator let you update individual fields without replacing the entire document.",
    "jsonb_array_elements() and jsonb_each() expand JSONB arrays/objects into rows, enabling SQL operations on embedded data.",
  ],
  practiceQuestions: [
    mcq(
      "psql-jsonb-1",
      "Which operator checks whether one JSONB value contains another as a sub-document?",
      ["->", "->>", "@>", "?"],
      2,
      "@> is the containment operator. 'a'::jsonb @> 'b'::jsonb returns true if a contains all key-value pairs of b."
    ),
    mcq(
      "psql-jsonb-2",
      "What does the -> operator return when used on a JSONB column?",
      ["TEXT", "JSONB", "VARCHAR", "JSON"],
      1,
      "-> extracts a field or element and returns JSONB. Use ->> to get TEXT. This distinction matters for type-safe comparisons."
    ),
    coding(
      "psql-jsonb-3",
      "Create a table 'user_profiles' (id SERIAL PK, username TEXT, profile JSONB). Create a GIN index on profile. Insert a row with profile containing name, age, and an interests array. Then write a query to find users whose profile contains the interest 'hiking'.",
      `CREATE TABLE user_profiles (
  id       SERIAL PRIMARY KEY,
  username TEXT NOT NULL,
  profile  JSONB
);

-- Create GIN index
CREATE INDEX ...

-- Insert sample row
INSERT INTO user_profiles ...

-- Find users interested in hiking
SELECT * FROM user_profiles WHERE ...`,
      `CREATE TABLE user_profiles (
  id       SERIAL PRIMARY KEY,
  username TEXT NOT NULL,
  profile  JSONB
);

CREATE INDEX idx_user_profiles_gin ON user_profiles USING GIN (profile);

INSERT INTO user_profiles (username, profile)
VALUES (
  'alice',
  '{"name": "Alice Smith", "age": 29, "interests": ["hiking", "photography", "travel"]}'
);

-- Containment query: profile must include {"interests": ["hiking"]}
SELECT id, username, profile ->> 'name' AS name
FROM user_profiles
WHERE profile -> 'interests' @> '"hiking"';`
    ),
  ],
};

// ─── 9. Performance & Indexing ────────────────────────────────────────────────
const TOPIC_PSQL_PERFORMANCE = {
  id: "psql-performance",
  title: "Performance & Indexing",
  courseId: "postgresql",
  section: "advanced",
  prev: "psql-jsonb",
  next: "psql-partitioning",
  introduction: `Query performance in PostgreSQL is controlled by the query planner, which chooses execution strategies based on table statistics, available indexes, and cost estimates. Understanding EXPLAIN ANALYZE output, choosing the right index type for each access pattern, and keeping tables healthy with VACUUM and ANALYZE are the three pillars of PostgreSQL performance engineering.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Indexes as Book Indexes",
    body: `Reading a 1000-page book cover-to-cover to find every mention of "replication" is a sequential scan. A book index (B-Tree) lets you jump directly to the right pages. A GIN index is like a keyword concordance that lists every occurrence of every word across all chapters — perfect for full-text and JSONB searches. A BRIN index is like page-range headers ('Chapters 1-5: history, Chapters 6-10: architecture') — low-overhead for data that is naturally sorted by insertion order, like time-series. VACUUM is the librarian who removes torn-out pages (dead tuples) and keeps the catalogue tidy.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "EXPLAIN ANALYZE — Reading Query Plans",
      explanation: `EXPLAIN shows the planner's chosen execution plan. EXPLAIN ANALYZE actually executes the query and shows actual vs estimated rows and timings. Key nodes: Seq Scan (full table scan), Index Scan (uses index, fetches heap), Index Only Scan (data from index alone), Bitmap Heap Scan (bitmap + heap fetch), Hash Join, Nested Loop, Merge Join. High row-estimate errors mean stale statistics — run ANALYZE.`,
      code: `-- Basic EXPLAIN
EXPLAIN SELECT * FROM orders WHERE customer_id = 42;

-- EXPLAIN ANALYZE: run the query and show actuals
EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT)
SELECT o.id, c.name, o.amount
FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE o.amount > 1000
ORDER BY o.amount DESC;

-- Key things to look for:
-- actual rows vs rows estimate (large difference = stale stats)
-- Seq Scan on large tables (missing index?)
-- cost=X..Y  (startup..total cost in arbitrary units)
-- Buffers: hit=N read=M  (cache hit ratio)`,
    },
    {
      step: 2,
      title: "B-Tree and Hash Indexes",
      explanation: `B-Tree is the default index type. It supports equality, range, LIKE 'prefix%', IS NULL, and ORDER BY. Hash indexes are optimised for equality-only comparisons and are slightly smaller than B-Tree for that use case. Since PostgreSQL 10, hash indexes are WAL-logged and crash-safe.`,
      code: `-- Default B-Tree index (equality and range)
CREATE INDEX idx_orders_customer ON orders (customer_id);
CREATE INDEX idx_orders_amount   ON orders (amount DESC);   -- descending
CREATE INDEX idx_orders_composite ON orders (customer_id, created_at DESC); -- composite

-- Hash index (equality only, no range/sort)
CREATE INDEX idx_sessions_token ON sessions USING HASH (token);

-- Check index usage
SELECT indexname, idx_scan, idx_tup_read, idx_tup_fetch
FROM pg_stat_user_indexes
WHERE relname = 'orders'
ORDER BY idx_scan DESC;`,
    },
    {
      step: 3,
      title: "Partial and Expression Indexes",
      explanation: `A partial index indexes only rows matching a WHERE clause — smaller and faster than a full-table index when queries target a subset. An expression index indexes the result of a function or expression rather than a raw column value, enabling case-insensitive searches, transformed values, and computed predicates to use an index.`,
      code: `-- Partial index: only index active users (WHERE is_active = TRUE)
CREATE INDEX idx_users_active_email ON users (email)
WHERE is_active = TRUE;

-- This query can now use the index:
SELECT * FROM users WHERE email = 'alice@example.com' AND is_active = TRUE;

-- Expression index: case-insensitive email lookup
CREATE INDEX idx_users_email_lower ON users (lower(email));

SELECT * FROM users WHERE lower(email) = lower('Alice@Example.com');

-- Expression index on JSONB field
CREATE INDEX idx_events_currency ON events ((data ->> 'currency'));

SELECT * FROM events WHERE data ->> 'currency' = 'USD';`,
    },
    {
      step: 4,
      title: "GIN, GiST, and BRIN Indexes",
      explanation: `GIN (Generalized Inverted Index) is ideal for multi-value columns: JSONB, arrays, full-text tsvector. GiST (Generalized Search Tree) supports geometric types, range types, and the EXCLUDE constraint. BRIN (Block Range Index) is tiny and fast to build — ideal for append-only time-series tables where values correlate with physical block position.`,
      code: `-- GIN for JSONB / full-text / arrays
CREATE INDEX idx_products_attrs ON products USING GIN (attributes);        -- JSONB
CREATE INDEX idx_articles_fts   ON articles USING GIN (search_vector);     -- tsvector
CREATE INDEX idx_posts_tags     ON posts    USING GIN (tags);              -- TEXT[]

-- GiST for geometric / range types
CREATE INDEX idx_bookings_range ON bookings USING GIST (
  daterange(check_in, check_out)
);

-- BRIN for time-series (append-only)
CREATE INDEX idx_logs_ts ON server_logs USING BRIN (logged_at)
WITH (pages_per_range = 128);   -- covers 128 pages per range entry

-- Compare index sizes
SELECT indexname, pg_size_pretty(pg_relation_size(indexname::regclass)) AS size
FROM pg_indexes
WHERE tablename = 'server_logs';`,
    },
    {
      step: 5,
      title: "VACUUM, ANALYZE, and pg_stat_user_tables",
      explanation: `VACUUM reclaims storage from dead tuples left by MVCC. ANALYZE updates table statistics used by the query planner. VACUUM ANALYZE does both. Autovacuum handles this automatically but can be tuned or run manually for large batch operations. pg_stat_user_tables shows live/dead tuple counts to gauge when manual maintenance is needed.`,
      code: `-- Manual vacuum and analyze
VACUUM orders;
ANALYZE orders;
VACUUM ANALYZE orders;

-- Full vacuum: rewrites the table, reclaims disk space (locks table)
VACUUM FULL orders;

-- Check table health
SELECT
  relname,
  n_live_tup,
  n_dead_tup,
  last_vacuum,
  last_autovacuum,
  last_analyze
FROM pg_stat_user_tables
WHERE relname = 'orders';

-- Tune autovacuum per table (for high-churn tables)
ALTER TABLE orders SET (
  autovacuum_vacuum_scale_factor = 0.01,   -- trigger at 1% dead tuples
  autovacuum_analyze_scale_factor = 0.005
);`,
    },
  ],
  keyTakeaways: [
    "Always use EXPLAIN (ANALYZE, BUFFERS) to understand actual plan performance — never rely on EXPLAIN alone.",
    "B-Tree indexes cover equality, range, sort, and prefix LIKE; GIN covers multi-value (JSONB, arrays, FTS); BRIN is best for naturally ordered time-series.",
    "Partial indexes (WHERE clause) and expression indexes (function result) can be far more selective than full-column indexes.",
    "VACUUM removes dead tuples; ANALYZE updates planner statistics. Autovacuum handles routine maintenance but tune it for high-churn tables.",
    "pg_stat_user_indexes reveals which indexes are actually used — drop unused indexes to reduce write overhead.",
  ],
  practiceQuestions: [
    mcq(
      "psql-performance-1",
      "Which index type is best suited for indexing a JSONB column to support containment (@>) and key-existence (?) queries?",
      ["B-Tree", "Hash", "BRIN", "GIN"],
      3,
      "GIN (Generalized Inverted Index) indexes every key-value pair inside a JSONB document, making @> and ? operators fast. B-Tree and Hash cannot index inside JSONB."
    ),
    mcq(
      "psql-performance-2",
      "What is the primary purpose of VACUUM in PostgreSQL?",
      [
        "To rebuild all indexes on a table",
        "To update query planner statistics",
        "To reclaim storage occupied by dead tuples from MVCC",
        "To compress table data on disk",
      ],
      2,
      "VACUUM reclaims disk space from dead row versions (tuples marked deleted or obsoleted by updates) that MVCC leaves behind. ANALYZE separately updates planner statistics."
    ),
    coding(
      "psql-performance-3",
      "You have a large 'transactions' table with columns: id BIGSERIAL, user_id INT, status TEXT, amount NUMERIC, created_at TIMESTAMPTZ. Write: (1) a partial index for only 'pending' transactions on user_id, (2) a BRIN index on created_at, and (3) EXPLAIN ANALYZE for a query fetching pending transactions for user_id 5 in the last 30 days.",
      `-- Partial index for pending transactions
CREATE INDEX ...

-- BRIN index on created_at
CREATE INDEX ...

-- EXPLAIN ANALYZE for the query
EXPLAIN (ANALYZE, BUFFERS)
SELECT ...`,
      `-- Partial index: only pending transactions
CREATE INDEX idx_txn_pending_user ON transactions (user_id)
WHERE status = 'pending';

-- BRIN index on append-only timestamp column
CREATE INDEX idx_txn_created_brin ON transactions USING BRIN (created_at)
WITH (pages_per_range = 128);

-- EXPLAIN ANALYZE
EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT)
SELECT id, amount, created_at
FROM transactions
WHERE user_id = 5
  AND status = 'pending'
  AND created_at >= now() - INTERVAL '30 days'
ORDER BY created_at DESC;`
    ),
  ],
};

// ─── 10. Partitioning & Optimization ─────────────────────────────────────────
const TOPIC_PSQL_PARTITIONING = {
  id: "psql-partitioning",
  title: "Partitioning & Optimization",
  courseId: "postgresql",
  section: "advanced",
  prev: "psql-performance",
  next: "psql-admin",
  introduction: `Declarative partitioning (introduced in PostgreSQL 10, greatly improved in v11-v14) lets you split a single logical table into multiple physical child tables based on a column value. The planner can prune irrelevant partitions from query plans, dramatically reducing I/O for time-series, tenant-based, or geographically distributed data. Combined with parallel query execution and strategic denormalisation, partitioning is one of the most powerful scalability tools PostgreSQL offers.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Partitioning as Filing Cabinets by Year",
    body: `Imagine a company that receives millions of invoices per year. Keeping them all in one giant pile makes any search slow. Instead, you put each year's invoices in a separate filing cabinet labelled 2022, 2023, 2024. When auditors ask for 2023 invoices only, you go directly to that cabinet — all others are ignored. That is partition pruning. PostgreSQL's declarative partitioning does this automatically: you define the rule, and the planner skips cabinets (partitions) that cannot contain the answer.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Declarative RANGE Partitioning",
      explanation: `PARTITION BY RANGE divides rows by a column value range. Each child table is created with PARTITION OF ... FOR VALUES FROM (...) TO (...). The upper bound is exclusive. Rows that fall outside all partition ranges are rejected unless a DEFAULT partition exists.`,
      code: `-- Parent table (no data is stored here)
CREATE TABLE orders (
  id          BIGSERIAL,
  customer_id INTEGER NOT NULL,
  amount      NUMERIC(12,2),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
) PARTITION BY RANGE (created_at);

-- Child partitions (one per year)
CREATE TABLE orders_2023 PARTITION OF orders
  FOR VALUES FROM ('2023-01-01') TO ('2024-01-01');

CREATE TABLE orders_2024 PARTITION OF orders
  FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');

CREATE TABLE orders_2025 PARTITION OF orders
  FOR VALUES FROM ('2025-01-01') TO ('2026-01-01');

-- Default partition for out-of-range rows
CREATE TABLE orders_default PARTITION OF orders DEFAULT;

-- Verify partitions
SELECT inhrelid::regclass AS partition, pg_get_expr(c.relpartbound, c.oid)
FROM pg_inherits i
JOIN pg_class c ON c.oid = i.inhrelid
WHERE inhparent = 'orders'::regclass;`,
    },
    {
      step: 2,
      title: "LIST and HASH Partitioning",
      explanation: `PARTITION BY LIST divides rows by discrete values — useful for tenant or region-based sharding. PARTITION BY HASH distributes rows evenly by a hash of the partition key — ideal when there is no natural range or list, ensuring balanced partition sizes.`,
      code: `-- LIST partitioning by region
CREATE TABLE sales (
  id      BIGSERIAL,
  region  TEXT NOT NULL,
  amount  NUMERIC
) PARTITION BY LIST (region);

CREATE TABLE sales_apac PARTITION OF sales
  FOR VALUES IN ('IN', 'SG', 'AU', 'JP');
CREATE TABLE sales_emea PARTITION OF sales
  FOR VALUES IN ('GB', 'DE', 'FR', 'AE');
CREATE TABLE sales_amer PARTITION OF sales
  FOR VALUES IN ('US', 'CA', 'MX', 'BR');

-- HASH partitioning by customer_id (4 buckets)
CREATE TABLE events (
  id          BIGSERIAL,
  customer_id INTEGER NOT NULL,
  payload     JSONB
) PARTITION BY HASH (customer_id);

CREATE TABLE events_0 PARTITION OF events FOR VALUES WITH (MODULUS 4, REMAINDER 0);
CREATE TABLE events_1 PARTITION OF events FOR VALUES WITH (MODULUS 4, REMAINDER 1);
CREATE TABLE events_2 PARTITION OF events FOR VALUES WITH (MODULUS 4, REMAINDER 2);
CREATE TABLE events_3 PARTITION OF events FOR VALUES WITH (MODULUS 4, REMAINDER 3);`,
    },
    {
      step: 3,
      title: "Partition Pruning and Local Indexes",
      explanation: `When a query's WHERE clause includes the partition key, the planner eliminates partitions that cannot contain matching rows (partition pruning). Each partition can have its own local indexes — when the planner accesses only one partition, only that partition's index is used, keeping index sizes manageable.`,
      code: `-- Create a local index on each partition's created_at
CREATE INDEX ON orders_2023 (created_at);
CREATE INDEX ON orders_2024 (created_at);
CREATE INDEX ON orders_2025 (created_at);

-- Alternatively, create an index on the parent (propagates to all partitions since PG11)
CREATE INDEX idx_orders_created ON orders (created_at);

-- Partition pruning in action
EXPLAIN (ANALYZE, FORMAT TEXT)
SELECT * FROM orders
WHERE created_at BETWEEN '2024-03-01' AND '2024-03-31';
-- Should show: only orders_2024 is scanned, others pruned

-- Enable/disable partition pruning (default on)
SET enable_partition_pruning = on;`,
    },
    {
      step: 4,
      title: "Parallel Query Execution",
      explanation: `PostgreSQL can execute a single query using multiple worker processes (parallel query). The planner decides whether parallelism is beneficial based on table size, max_parallel_workers_per_gather, and cost estimates. Partitioned tables benefit especially, as each worker can process a separate partition.`,
      code: `-- Check parallel settings
SHOW max_parallel_workers;
SHOW max_parallel_workers_per_gather;
SHOW min_parallel_table_scan_size;

-- Set parallel workers for a query
SET max_parallel_workers_per_gather = 4;

-- Force a parallel plan on a partitioned table
EXPLAIN (ANALYZE)
SELECT SUM(amount), date_trunc('month', created_at) AS month
FROM orders
WHERE created_at >= '2024-01-01'
GROUP BY 2
ORDER BY 2;

-- Enable/disable
SET parallel_setup_cost = 0;      -- lower threshold to engage parallelism
SET parallel_tuple_cost = 0.01;`,
    },
    {
      step: 5,
      title: "Partition Maintenance — Detach and Attach",
      explanation: `Old partitions can be DETACHed from the parent table (making them standalone tables) for archiving, then ATTACHed back or dropped. Since PostgreSQL 14, DETACH CONCURRENTLY avoids locking the parent. This enables a rolling-window pattern: create next month's partition in advance, detach last year's after the retention window.`,
      code: `-- Detach an old partition (locks parent briefly)
ALTER TABLE orders DETACH PARTITION orders_2023;

-- Detach without locking (PG14+)
ALTER TABLE orders DETACH PARTITION orders_2023 CONCURRENTLY;

-- The detached partition is now a normal table
SELECT count(*) FROM orders_2023;   -- still accessible

-- Archive it to cold storage tablespace
ALTER TABLE orders_2023 SET TABLESPACE cold_hdd;

-- Attach it back if needed
ALTER TABLE orders ATTACH PARTITION orders_2023
  FOR VALUES FROM ('2023-01-01') TO ('2024-01-01');

-- Drop an old partition permanently
DROP TABLE orders_2023;`,
    },
  ],
  keyTakeaways: [
    "Declarative partitioning splits a logical table into physical child tables; RANGE is best for time-series, LIST for discrete values, HASH for even distribution.",
    "Partition pruning eliminates irrelevant partitions from query plans — always include the partition key in WHERE clauses.",
    "Local indexes keep each partition's index small and fast; parent-level indexes propagate to all partitions automatically (PG11+).",
    "DETACH PARTITION (CONCURRENTLY in PG14+) enables archiving old data without downtime.",
    "Parallel query execution processes partitions concurrently — tune max_parallel_workers_per_gather for large analytical queries.",
  ],
  practiceQuestions: [
    mcq(
      "psql-partitioning-1",
      "Which partition strategy distributes rows evenly across N buckets using a hash function on the partition key?",
      ["RANGE", "LIST", "HASH", "ROUND ROBIN"],
      2,
      "PARTITION BY HASH distributes rows using a hash of the partition key modulo the number of partitions, ensuring even distribution without requiring natural ranges or discrete values."
    ),
    mcq(
      "psql-partitioning-2",
      "What must a WHERE clause include for the PostgreSQL planner to perform partition pruning?",
      [
        "A LIMIT clause",
        "A JOIN to the parent table",
        "A condition on the partition key column",
        "An ORDER BY on the partition key",
      ],
      2,
      "Partition pruning works when the WHERE clause references the partition key with a constant or parameter, allowing the planner to eliminate partitions that cannot contain matching rows."
    ),
    coding(
      "psql-partitioning-3",
      "Create a RANGE-partitioned table 'logs' (id BIGSERIAL, service TEXT, level TEXT, message TEXT, logged_at TIMESTAMPTZ) partitioned by logged_at. Create partitions for 2025-Q1 (Jan-Mar) and 2025-Q2 (Apr-Jun), plus a DEFAULT partition. Then write an EXPLAIN for a query that fetches ERROR logs from February 2025.",
      `-- Parent table
CREATE TABLE logs (
  ...
) PARTITION BY RANGE (logged_at);

-- Q1 partition
CREATE TABLE logs_2025_q1 PARTITION OF logs ...

-- Q2 partition
CREATE TABLE logs_2025_q2 PARTITION OF logs ...

-- Default
CREATE TABLE logs_default PARTITION OF logs DEFAULT;

-- EXPLAIN
EXPLAIN SELECT * FROM logs WHERE ...`,
      `CREATE TABLE logs (
  id        BIGSERIAL,
  service   TEXT,
  level     TEXT,
  message   TEXT,
  logged_at TIMESTAMPTZ NOT NULL DEFAULT now()
) PARTITION BY RANGE (logged_at);

CREATE TABLE logs_2025_q1 PARTITION OF logs
  FOR VALUES FROM ('2025-01-01') TO ('2025-04-01');

CREATE TABLE logs_2025_q2 PARTITION OF logs
  FOR VALUES FROM ('2025-04-01') TO ('2025-07-01');

CREATE TABLE logs_default PARTITION OF logs DEFAULT;

EXPLAIN (ANALYZE)
SELECT id, service, message, logged_at
FROM logs
WHERE level = 'ERROR'
  AND logged_at >= '2025-02-01'
  AND logged_at <  '2025-03-01';`
    ),
  ],
};

// ─── 11. Administration & Security ────────────────────────────────────────────
const TOPIC_PSQL_ADMIN = {
  id: "psql-admin",
  title: "Administration & Security",
  courseId: "postgresql",
  section: "advanced",
  prev: "psql-partitioning",
  next: "psql-replication",
  introduction: `PostgreSQL uses a role-based access control model where roles can own objects, log in, and inherit privileges from other roles. Row-Level Security (RLS) adds fine-grained access control at the row level — a user's SELECT sees only the rows the policy permits. Understanding pg_hba.conf (client authentication), connection limits, the extension lifecycle, and the most important postgresql.conf settings separates a novice DBA from a production-ready one.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Roles as Company Access Badges",
    body: `Think of PostgreSQL roles as company ID badges. A badge with LOGIN is for a person who can enter the building (connect to the database). A badge without LOGIN is a group badge — it just grants access levels. GRANT is pinning another badge's privileges onto yours. Row-Level Security is like an office door that opens differently based on whose badge scans it — the CEO sees all files, a junior analyst sees only their own project files, even though they go through the same door. pg_hba.conf is the reception desk policy that decides which badges are accepted from which networks.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Roles — CREATE ROLE, GRANT, REVOKE",
      explanation: `In PostgreSQL, users and groups are both roles. A role with LOGIN can connect; a role without LOGIN is a group for privilege inheritance. GRANT assigns privileges (SELECT, INSERT, UPDATE, DELETE, ALL) on objects. REVOKE removes them. Role inheritance is controlled by INHERIT (default) and NOINHERIT.`,
      code: `-- Create a group role (no login)
CREATE ROLE readonly;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO readonly;

-- Create a login role
CREATE ROLE alice LOGIN PASSWORD 'secure_pass' CONNECTION LIMIT 10;
GRANT readonly TO alice;                  -- alice inherits SELECT

-- Create a superuser role (use sparingly)
CREATE ROLE admin_user LOGIN SUPERUSER;

-- Grant specific privileges
GRANT SELECT, INSERT, UPDATE ON orders TO alice;
GRANT USAGE ON SCHEMA analytics TO alice;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO alice;

-- Revoke
REVOKE INSERT ON orders FROM alice;

-- List role memberships
SELECT r.rolname, m.rolname AS member_of
FROM pg_auth_members am
JOIN pg_roles r ON r.oid = am.roleid
JOIN pg_roles m ON m.oid = am.member;`,
    },
    {
      step: 2,
      title: "Row-Level Security (RLS)",
      explanation: `RLS restricts which rows a role can see or modify. Enable it on a table with ALTER TABLE ENABLE ROW LEVEL SECURITY, then create policies with CREATE POLICY. Without a policy, no rows are visible (deny-by-default). The current_user or a JWT claim (via a session variable) typically drives the policy predicate.`,
      code: `-- Enable RLS
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Policy: users can only see their own orders
CREATE POLICY user_own_orders ON orders
  FOR SELECT
  USING (customer_id = (
    SELECT id FROM customers WHERE username = current_user
  ));

-- Policy: admins can see all orders
CREATE POLICY admin_all_orders ON orders
  FOR ALL
  TO admin_role
  USING (TRUE);

-- INSERT policy
CREATE POLICY user_insert_orders ON orders
  FOR INSERT
  WITH CHECK (customer_id = (
    SELECT id FROM customers WHERE username = current_user
  ));

-- Disable RLS for a table owner (bypass)
ALTER TABLE orders FORCE ROW LEVEL SECURITY; -- even owner obeys policies

-- List policies
SELECT * FROM pg_policies WHERE tablename = 'orders';`,
    },
    {
      step: 3,
      title: "pg_hba.conf — Client Authentication",
      explanation: `pg_hba.conf (host-based authentication) controls who can connect, from where, to which database, and how they must authenticate. Each line specifies: TYPE (local/host/hostssl), DATABASE, USER, ADDRESS, and METHOD (trust/md5/scram-sha-256/reject/ldap/cert). Lines are evaluated top-to-bottom; the first match wins.`,
      code: `-- /etc/postgresql/15/main/pg_hba.conf
-- TYPE   DATABASE   USER        ADDRESS         METHOD

-- Allow local OS socket connections for postgres superuser
local    all        postgres                    peer

-- Allow scram-sha-256 auth from localhost for all users to all databases
host     all        all         127.0.0.1/32    scram-sha-256
host     all        all         ::1/128         scram-sha-256

-- Allow a specific app user from an app server subnet
host     myapp_db   app_user    10.0.1.0/24     scram-sha-256

-- Reject connections from a blocked IP
host     all        all         192.168.99.1/32 reject

-- Reload without restart
-- SELECT pg_reload_conf();
-- or: pg_ctl reload`,
    },
    {
      step: 4,
      title: "Extensions Management",
      explanation: `Extensions are installed per-database and may require superuser privileges. CREATE EXTENSION installs; DROP EXTENSION removes. ALTER EXTENSION upgrades the version. pg_available_extensions lists what is available; pg_extension shows what is installed.`,
      code: `-- List available extensions
SELECT name, default_version, installed_version, comment
FROM pg_available_extensions
ORDER BY name;

-- Install
CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS pg_trgm;      -- trigram similarity
CREATE EXTENSION IF NOT EXISTS pg_cron;       -- job scheduler

-- Upgrade an extension
ALTER EXTENSION postgis UPDATE TO '3.4.0';

-- Show installed extensions
SELECT extname, extversion FROM pg_extension ORDER BY extname;

-- Remove (CASCADE also drops dependent objects)
DROP EXTENSION IF EXISTS pg_trgm CASCADE;`,
    },
    {
      step: 5,
      title: "Key postgresql.conf Settings",
      explanation: `postgresql.conf controls server memory, connection limits, logging, WAL, autovacuum, and parallel query. Changes to most parameters require a reload (pg_reload_conf()); a few require a full restart. The pg_settings view shows current values and whether a restart is needed.`,
      code: `-- View and search settings
SELECT name, setting, unit, context, short_desc
FROM pg_settings
WHERE name IN (
  'shared_buffers',       -- page cache (recommend 25% of RAM)
  'work_mem',             -- per sort/hash operation (careful: per-connection)
  'maintenance_work_mem', -- VACUUM, CREATE INDEX
  'effective_cache_size', -- planner hint for OS cache (recommend 75% RAM)
  'max_connections',      -- total simultaneous connections
  'wal_level',            -- minimal | replica | logical
  'max_wal_size',         -- WAL growth before checkpoint
  'checkpoint_completion_target', -- spread checkpoint I/O
  'log_min_duration_statement',   -- log queries slower than N ms
  'autovacuum_vacuum_cost_delay'  -- autovacuum throttle
);

-- Apply without restart
SELECT pg_reload_conf();

-- Check if setting requires restart
SELECT name, pending_restart FROM pg_settings WHERE pending_restart;`,
    },
  ],
  keyTakeaways: [
    "Roles without LOGIN are groups; grant them to login roles for clean privilege management.",
    "RLS provides row-level filtering that cannot be bypassed by application-layer queries — essential for multi-tenant databases.",
    "pg_hba.conf controls authentication order (first match wins) and should prefer scram-sha-256 over md5.",
    "Extensions are per-database; always use CREATE EXTENSION IF NOT EXISTS to avoid errors in CI pipelines.",
    "Tune shared_buffers (25% RAM) and work_mem carefully — work_mem is per sort/hash operation, not per connection.",
  ],
  practiceQuestions: [
    mcq(
      "psql-admin-1",
      "After enabling Row-Level Security on a table with no policies defined, what happens when a regular user queries it?",
      [
        "All rows are returned (permissive default)",
        "The table is dropped",
        "No rows are returned (deny by default)",
        "An error is thrown saying RLS is not configured",
      ],
      2,
      "With RLS enabled and no applicable policies, the default is deny-all: no rows are returned. Policies must explicitly grant access. Table owners bypass RLS unless FORCE ROW LEVEL SECURITY is also set."
    ),
    mcq(
      "psql-admin-2",
      "In pg_hba.conf, how is the first matching rule for a connection determined?",
      [
        "The most specific rule (narrowest ADDRESS) wins",
        "Rules are evaluated top-to-bottom; the first match wins",
        "Rules are evaluated alphabetically by METHOD",
        "All matching rules are combined with OR logic",
      ],
      1,
      "pg_hba.conf processes lines top-to-bottom. The first line whose TYPE, DATABASE, USER, and ADDRESS conditions all match the connection is applied, and remaining lines are not checked."
    ),
    coding(
      "psql-admin-3",
      "Create a role 'analyst' (no login) with SELECT on the public schema. Create a login role 'bob' that inherits from analyst with a connection limit of 5. Then enable RLS on a 'reports' table and add a policy so that bob can only SELECT rows where owner = 'bob'.",
      `-- Group role
CREATE ROLE analyst;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO analyst;

-- Login role
CREATE ROLE bob ...

-- Enable RLS
ALTER TABLE reports ...

-- Policy for bob
CREATE POLICY ...`,
      `-- Group role
CREATE ROLE analyst;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO analyst;

-- Login role inheriting from analyst
CREATE ROLE bob LOGIN PASSWORD 'bobpass' CONNECTION LIMIT 5;
GRANT analyst TO bob;

-- Enable RLS on reports
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

-- Policy: bob can only see his own rows
CREATE POLICY bob_own_reports ON reports
  FOR SELECT
  TO bob
  USING (owner = current_user);`
    ),
  ],
};

// ─── 12. Replication & Backup ─────────────────────────────────────────────────
const TOPIC_PSQL_REPLICATION = {
  id: "psql-replication",
  title: "Replication & Backup",
  courseId: "postgresql",
  section: "advanced",
  prev: "psql-admin",
  next: "psql-projects",
  introduction: `High availability and disaster recovery in PostgreSQL rely on two complementary mechanisms: physical (WAL-based) replication — which streams the binary WAL stream to standby servers for hot standby and failover — and logical replication — which replicates row-level changes to allow selective table replication across major versions or between heterogeneous systems. Backup tools (pg_dump, pg_basebackup) and WAL archiving together enable point-in-time recovery (PITR) to any moment in the past.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: WAL Replication as a Live Carbon-Copy",
    body: `Think of WAL as a continuous carbon-copy: every change written to the primary is simultaneously copied to a sheet (WAL segment) that is shipped to the standby. The standby replays the carbon copies, staying a few milliseconds behind. If the primary fails, you flip the standby to primary and continue — almost no data is lost. pg_dump is like taking a photograph of the filing cabinet at a point in time — slower, but portable and human-readable. PITR is like having a video recording: you can rewind to any frame (any transaction) between two photographs.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "pg_dump, pg_dumpall, pg_restore",
      explanation: `pg_dump exports a single database. pg_dumpall exports the entire cluster (all databases + global objects like roles). The default format is plain SQL. The custom format (-Fc) is compressed, parallel-restorable, and object-selective. pg_restore reads custom-format dumps and can restore in parallel with -j.`,
      code: `# Dump a single database as plain SQL
pg_dump -U postgres -d mydb > mydb.sql

# Custom format (compressed, selective restore, parallel)
pg_dump -U postgres -Fc -d mydb -f mydb.dump

# Dump only the schema (no data)
pg_dump -U postgres -s -d mydb -f mydb_schema.sql

# Dump only a specific table
pg_dump -U postgres -Fc -t orders -d mydb -f orders.dump

# Dump all databases + global objects (roles, tablespaces)
pg_dumpall -U postgres -f cluster_dump.sql

# Restore custom format (parallel, 4 jobs)
pg_restore -U postgres -d mydb -j 4 mydb.dump

# Restore specific table from dump
pg_restore -U postgres -d mydb -t orders mydb.dump`,
    },
    {
      step: 2,
      title: "WAL-Based Streaming Replication",
      explanation: `Streaming replication sends WAL records from primary to standby in real time. The standby runs in continuous recovery mode, replaying WAL. Configuration on the primary: wal_level=replica, max_wal_senders>=1, a replication slot or replication user. The standby uses a recovery signal file and primary_conninfo.`,
      code: `-- On PRIMARY: postgresql.conf
-- wal_level = replica
-- max_wal_senders = 5
-- wal_keep_size = 1GB

-- Create a replication user
CREATE ROLE replicator REPLICATION LOGIN PASSWORD 'replpass';

-- pg_hba.conf on primary (allow standby to connect)
-- host replication replicator 10.0.0.2/32 scram-sha-256

-- On STANDBY: take a base backup from primary
-- pg_basebackup -h 10.0.0.1 -U replicator -D /var/lib/postgresql/15/main -P -R
-- (-R creates postgresql.auto.conf with primary_conninfo and standby.signal)

-- Check replication lag on primary
SELECT
  client_addr,
  state,
  sent_lsn,
  write_lsn,
  flush_lsn,
  replay_lsn,
  (sent_lsn - replay_lsn) AS replication_lag_bytes
FROM pg_stat_replication;`,
    },
    {
      step: 3,
      title: "Logical Replication",
      explanation: `Logical replication replicates row-level changes (INSERT, UPDATE, DELETE) decoded from WAL rather than raw WAL blocks. It supports selective table replication, cross-major-version replication, and heterogeneous targets. Requires wal_level=logical. Publisher defines a PUBLICATION; subscriber creates a SUBSCRIPTION.`,
      code: `-- On PRIMARY (publisher): postgresql.conf
-- wal_level = logical

-- Create a publication for specific tables
CREATE PUBLICATION my_pub FOR TABLE orders, products;

-- Create a publication for all tables
CREATE PUBLICATION all_tables_pub FOR ALL TABLES;

-- On SUBSCRIBER: create the subscription
CREATE SUBSCRIPTION my_sub
  CONNECTION 'host=10.0.0.1 dbname=mydb user=replicator password=replpass'
  PUBLICATION my_pub;

-- Check subscription status
SELECT subname, subenabled, received_lsn FROM pg_stat_subscription;

-- Monitor replication slots
SELECT slot_name, active, restart_lsn, wal_status
FROM pg_replication_slots;`,
    },
    {
      step: 4,
      title: "WAL Archiving and Point-in-Time Recovery",
      explanation: `WAL archiving copies completed WAL segment files to a safe location (local path, S3, NFS). Combined with a base backup, this enables PITR — restoring the database to any point between the base backup and the latest archived WAL. Configure archive_mode=on and archive_command in postgresql.conf.`,
      code: `-- postgresql.conf settings for WAL archiving
-- archive_mode = on
-- archive_command = 'cp %p /mnt/wal_archive/%f'
-- (or use pgBackRest/WAL-G for cloud archiving)

-- Take a base backup (the starting point for PITR)
pg_basebackup -U postgres -D /backup/base -Ft -z -P

-- To restore to a point in time, restore base backup then create:
-- postgresql.conf (or recovery.conf for older versions):
-- restore_command = 'cp /mnt/wal_archive/%f %p'
-- recovery_target_time = '2025-06-01 14:30:00 UTC'
-- recovery_target_action = 'promote'

-- Signal file
-- touch /var/lib/postgresql/15/main/recovery.signal

-- After PITR recovery completes, promote:
SELECT pg_promote();`,
    },
    {
      step: 5,
      title: "pg_basebackup and Backup Strategies",
      explanation: `pg_basebackup creates a binary copy of the entire cluster — it is the starting point for both standbys and PITR. For production: combine pg_basebackup (or pgBackRest/Barman) with WAL archiving. Frequency depends on RPO (recovery point objective) — daily base backups + continuous WAL gives RPO close to zero.`,
      code: `# Full base backup in tar format, compressed
pg_basebackup -h localhost -U postgres \
  -D /backup/$(date +%Y%m%d) \
  -Ft -z -P \
  --wal-method=stream   # also streams WAL during backup

# Backup with pg_basebackup creating replication slot
pg_basebackup -h localhost -U postgres \
  -D /standby_data \
  -R --slot=standby_slot --create-slot \
  -P

# Verify backup integrity (PG15+)
pg_verifybackup /backup/20250601

# List backup sizes
pg_basebackup --list  # Not a real flag; use ls / du:
# du -sh /backup/*

# pgBackRest (recommended for production)
# pgbackrest --stanza=mydb backup --type=full
# pgbackrest --stanza=mydb restore --target="2025-06-01 14:30:00"`,
    },
  ],
  keyTakeaways: [
    "Use pg_dump -Fc (custom format) for production backups — it is compressed, selective, and parallel-restorable with pg_restore -j.",
    "Streaming replication sends WAL in real time; the standby runs in continuous recovery mode and can serve read queries (hot standby).",
    "Logical replication copies row-level changes and supports selective table replication and cross-major-version upgrades.",
    "WAL archiving + base backup = PITR capability; pair with pgBackRest or Barman for automated, verified production backups.",
    "Monitor replication lag with pg_stat_replication (physical) and pg_stat_subscription (logical).",
  ],
  practiceQuestions: [
    mcq(
      "psql-replication-1",
      "Which pg_dump format supports parallel restore with pg_restore -j and selective object restoration?",
      ["Plain SQL (default)", "Tar format (-Ft)", "Custom format (-Fc)", "Directory format (-Fd) only"],
      2,
      "The custom format (-Fc) produces a compressed, non-text dump that pg_restore can process selectively (specific tables, schemas) and in parallel using -j N worker jobs."
    ),
    mcq(
      "psql-replication-2",
      "What postgresql.conf setting must be changed from 'replica' to enable logical replication?",
      ["max_wal_senders", "wal_level = logical", "archive_mode = on", "hot_standby = on"],
      1,
      "Logical replication requires wal_level = logical (instead of replica). This causes PostgreSQL to include enough information in WAL to reconstruct individual row changes for logical decoding."
    ),
    coding(
      "psql-replication-3",
      "Write the SQL commands to: (1) create a replication user 'repl_user' with the REPLICATION attribute, (2) create a PUBLICATION called 'app_pub' for tables 'orders' and 'customers', and (3) on the subscriber side, create a SUBSCRIPTION 'app_sub' connecting to a primary at 10.0.1.5.",
      `-- 1. Create replication user
CREATE ROLE ...

-- 2. Create publication on primary
CREATE PUBLICATION ...

-- 3. Create subscription on subscriber
CREATE SUBSCRIPTION ...`,
      `-- 1. Create replication user (run on primary)
CREATE ROLE repl_user REPLICATION LOGIN PASSWORD 'replsecret';

-- 2. Create publication for specific tables (run on primary)
CREATE PUBLICATION app_pub FOR TABLE orders, customers;

-- 3. Create subscription (run on subscriber)
CREATE SUBSCRIPTION app_sub
  CONNECTION 'host=10.0.1.5 port=5432 dbname=myapp user=repl_user password=replsecret'
  PUBLICATION app_pub;

-- Verify subscription
SELECT subname, subenabled, received_lsn FROM pg_stat_subscription;`
    ),
  ],
};

// ─── 13. PostgreSQL Real-Time Projects ───────────────────────────────────────
const TOPIC_PSQL_PROJECTS = {
  id: "psql-projects",
  title: "PostgreSQL Real-Time Projects",
  courseId: "postgresql",
  section: "advanced",
  prev: "psql-replication",
  next: null,
  introduction: `The best way to solidify PostgreSQL knowledge is to build production-quality schemas that exercise the full feature set. This section walks through three projects: a Blogging Platform (relational + JSONB metadata), an Analytics Dashboard (range-partitioned events table), and an E-commerce Database (JSONB for flexible product attributes, window functions for reporting). Each project includes a complete schema and representative queries.`,
  realWorldAnalogy: {
    title: "Real-World Analogy: Projects as Blueprint-to-Building",
    body: `Learning individual SQL commands is like practising bricklaying, plastering, and wiring separately. Building a real project is like constructing an actual house — you must make all the systems work together under real constraints: the schema must support every query the application needs, indexes must make those queries fast, RLS must protect tenant data, and partitioning must keep the events table manageable as it grows to billions of rows.`,
  },
  conceptSteps: [
    {
      step: 1,
      title: "Project 1 — Blogging Platform Schema",
      explanation: `A blogging platform needs users, posts, comments, tags, and JSONB for flexible metadata (SEO fields, social links, custom fields). Full-text search on posts, tag filtering, and comment threading are the primary query patterns.`,
      code: `CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE TABLE users (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username    TEXT UNIQUE NOT NULL,
  email       TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role        TEXT NOT NULL DEFAULT 'author' CHECK (role IN ('admin','editor','author')),
  metadata    JSONB DEFAULT '{}',          -- {"bio": ..., "social": {...}, "avatar_url": ...}
  created_at  TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE posts (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id   UUID NOT NULL REFERENCES users(id),
  slug        TEXT UNIQUE NOT NULL,
  title       TEXT NOT NULL,
  body        TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
  seo         JSONB DEFAULT '{}',          -- {"meta_title": ..., "meta_desc": ...}
  published_at TIMESTAMPTZ,
  search_vec  TSVECTOR,
  created_at  TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_posts_fts      ON posts USING GIN (search_vec);
CREATE INDEX idx_posts_seo      ON posts USING GIN (seo);
CREATE INDEX idx_posts_status   ON posts (status, published_at DESC);

CREATE TRIGGER trg_posts_search
BEFORE INSERT OR UPDATE ON posts
FOR EACH ROW EXECUTE FUNCTION
  tsvector_update_trigger(search_vec, 'pg_catalog.english', title, body);

CREATE TABLE tags (
  id   SERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL
);

CREATE TABLE post_tags (
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  tag_id  INTEGER REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

CREATE TABLE comments (
  id         BIGSERIAL PRIMARY KEY,
  post_id    UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  author_id  UUID REFERENCES users(id),
  parent_id  BIGINT REFERENCES comments(id),  -- self-ref for threading
  body       TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);`,
    },
    {
      step: 2,
      title: "Project 1 — Blogging Platform Queries",
      explanation: `Key queries: full-text search on posts, latest posts per tag, comment thread retrieval with recursive CTE, author statistics with window functions.`,
      code: `-- Full-text search across posts
SELECT p.slug, p.title, ts_rank(p.search_vec, q) AS rank,
       u.username AS author
FROM posts p
JOIN users u ON u.id = p.author_id,
to_tsquery('english', 'postgresql & performance') q
WHERE p.search_vec @@ q AND p.status = 'published'
ORDER BY rank DESC LIMIT 10;

-- Posts with their tags (aggregated)
SELECT p.slug, p.title, array_agg(t.name ORDER BY t.name) AS tags
FROM posts p
JOIN post_tags pt ON pt.post_id = p.id
JOIN tags t       ON t.id = pt.tag_id
WHERE p.status = 'published'
GROUP BY p.id, p.slug, p.title
ORDER BY p.published_at DESC;

-- Recursive comment thread
WITH RECURSIVE thread AS (
  SELECT id, parent_id, author_id, body, created_at, 0 AS depth
  FROM comments WHERE id = 100          -- root comment
  UNION ALL
  SELECT c.id, c.parent_id, c.author_id, c.body, c.created_at, t.depth + 1
  FROM comments c JOIN thread t ON c.parent_id = t.id
)
SELECT depth, body, created_at FROM thread ORDER BY depth, created_at;`,
    },
    {
      step: 3,
      title: "Project 2 — Analytics Dashboard (Partitioned Events)",
      explanation: `An analytics events table grows rapidly. Range-partitioning by month, JSONB for flexible event properties, GIN index per partition, and monthly aggregation with window functions give a production-ready analytics backend.`,
      code: `-- Partitioned events table (range by month)
CREATE TABLE events (
  id          BIGSERIAL,
  user_id     UUID,
  session_id  UUID,
  event_type  TEXT NOT NULL,   -- 'page_view','click','purchase'
  url         TEXT,
  properties  JSONB DEFAULT '{}',
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now()
) PARTITION BY RANGE (occurred_at);

-- Create monthly partitions (automate with pg_partman in production)
CREATE TABLE events_2025_01 PARTITION OF events
  FOR VALUES FROM ('2025-01-01') TO ('2025-02-01');
CREATE TABLE events_2025_02 PARTITION OF events
  FOR VALUES FROM ('2025-02-01') TO ('2025-03-01');
CREATE TABLE events_default  PARTITION OF events DEFAULT;

-- GIN index on each partition for JSONB properties
CREATE INDEX ON events_2025_01 USING GIN (properties);
CREATE INDEX ON events_2025_02 USING GIN (properties);

-- Monthly summary with window function
SELECT
  date_trunc('day', occurred_at) AS day,
  event_type,
  COUNT(*)                        AS event_count,
  SUM(COUNT(*)) OVER (
    PARTITION BY event_type
    ORDER BY date_trunc('day', occurred_at)
  ) AS cumulative_count
FROM events
WHERE occurred_at >= '2025-01-01' AND occurred_at < '2025-03-01'
GROUP BY 1, 2
ORDER BY 1, 2;`,
    },
    {
      step: 4,
      title: "Project 3 — E-commerce Database",
      explanation: `An e-commerce schema uses JSONB for product attributes (size, colour, specs vary by category), partitioned orders, and full-text search on products. Window functions compute revenue rankings and customer lifetime value.`,
      code: `CREATE TABLE categories (
  id     SERIAL PRIMARY KEY,
  name   TEXT NOT NULL,
  parent_id INTEGER REFERENCES categories(id)
);

CREATE TABLE products (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id  INTEGER REFERENCES categories(id),
  name         TEXT NOT NULL,
  sku          TEXT UNIQUE NOT NULL,
  price        NUMERIC(12,2) NOT NULL CHECK (price >= 0),
  stock        INTEGER DEFAULT 0,
  attributes   JSONB DEFAULT '{}',  -- {"colour":"red","size":"M","weight_kg":0.5}
  search_vec   TSVECTOR,
  is_active    BOOLEAN DEFAULT TRUE,
  created_at   TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_products_attrs  ON products USING GIN (attributes);
CREATE INDEX idx_products_fts    ON products USING GIN (search_vec);
CREATE INDEX idx_products_price  ON products (price) WHERE is_active;

CREATE TRIGGER trg_products_search
BEFORE INSERT OR UPDATE ON products
FOR EACH ROW EXECUTE FUNCTION
  tsvector_update_trigger(search_vec, 'pg_catalog.english', name);

CREATE TABLE customers (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email      TEXT UNIQUE NOT NULL,
  full_name  TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE orders (
  id          BIGSERIAL,
  customer_id UUID NOT NULL REFERENCES customers(id),
  status      TEXT DEFAULT 'pending',
  total       NUMERIC(12,2),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
) PARTITION BY RANGE (created_at);

CREATE TABLE orders_2025 PARTITION OF orders
  FOR VALUES FROM ('2025-01-01') TO ('2026-01-01');
CREATE TABLE orders_default PARTITION OF orders DEFAULT;

CREATE TABLE order_items (
  id         BIGSERIAL PRIMARY KEY,
  order_id   BIGINT NOT NULL,
  product_id UUID NOT NULL REFERENCES products(id),
  qty        INTEGER NOT NULL CHECK (qty > 0),
  unit_price NUMERIC(12,2) NOT NULL
);`,
    },
    {
      step: 5,
      title: "Project 3 — E-commerce Queries",
      explanation: `Practical e-commerce queries: product search with attribute filtering, customer lifetime value ranking with window functions, top products per category, and an upsert for inventory management.`,
      code: `-- Product search: red t-shirts under $50 with FTS
SELECT p.name, p.price, p.attributes ->> 'colour' AS colour
FROM products p
WHERE p.search_vec @@ to_tsquery('english', 't-shirt')
  AND p.attributes @> '{"colour": "red"}'
  AND p.price < 50
  AND p.is_active
ORDER BY p.price;

-- Customer lifetime value with ranking
SELECT
  c.email,
  SUM(o.total)                                            AS ltv,
  RANK() OVER (ORDER BY SUM(o.total) DESC)                AS ltv_rank,
  COUNT(o.id)                                             AS order_count,
  AVG(o.total)                                            AS avg_order_value
FROM customers c
JOIN orders o ON o.customer_id = c.id
WHERE o.status = 'completed'
GROUP BY c.id, c.email
ORDER BY ltv DESC
LIMIT 20;

-- Top product per category (window function)
SELECT category_id, name, total_revenue
FROM (
  SELECT
    p.category_id,
    p.name,
    SUM(oi.qty * oi.unit_price)                   AS total_revenue,
    RANK() OVER (PARTITION BY p.category_id
                 ORDER BY SUM(oi.qty * oi.unit_price) DESC) AS rnk
  FROM products p
  JOIN order_items oi ON oi.product_id = p.id
  GROUP BY p.category_id, p.id, p.name
) ranked
WHERE rnk = 1;

-- Upsert inventory
INSERT INTO products (sku, name, price, stock, category_id)
VALUES ('TSHIRT-RED-M', 'Red T-Shirt Medium', 29.99, 100, 1)
ON CONFLICT (sku) DO UPDATE
  SET stock = products.stock + EXCLUDED.stock,
      price = EXCLUDED.price;`,
    },
  ],
  keyTakeaways: [
    "Combine JSONB (for flexible attributes) with relational columns (for filtered, indexed fields) — do not choose one or the other exclusively.",
    "Range-partition event/order tables by time from day one; retrofitting partitioning later requires a table rewrite.",
    "tsvector + GIN index provides built-in full-text search — no need for a separate search engine for moderate dataset sizes.",
    "Window functions (RANK, SUM OVER) power analytics queries that would otherwise require complex self-joins or application-layer aggregation.",
    "Use UPSERT (ON CONFLICT DO UPDATE) for inventory and idempotent data loads — it eliminates race conditions between SELECT and INSERT.",
  ],
  practiceQuestions: [
    mcq(
      "psql-projects-1",
      "In the blogging platform schema, why is the comments table's parent_id a self-referencing foreign key?",
      [
        "To enforce that every comment must have a parent",
        "To allow threaded (nested) comment hierarchies using a recursive CTE",
        "To create a circular reference for testing",
        "To partition comments by parent post",
      ],
      1,
      "A self-referencing parent_id (REFERENCES comments(id)) represents a tree structure. WITH RECURSIVE can traverse this hierarchy to retrieve a full comment thread at any depth."
    ),
    mcq(
      "psql-projects-2",
      "Why is the e-commerce 'orders' table partitioned by created_at from the start rather than added later?",
      [
        "PostgreSQL does not allow partitioning existing tables",
        "Adding partitioning to an existing table requires a full table rewrite and exclusive lock, which is disruptive in production",
        "Partitioning can only be set during CREATE TABLE",
        "Existing data would be deleted when partitioning is enabled",
      ],
      1,
      "Converting an existing table to a partitioned table requires creating a new partitioned parent, migrating all data, and swapping names — a process that requires an exclusive lock and is disruptive. Starting partitioned avoids this entirely."
    ),
    coding(
      "psql-projects-3",
      "Using the e-commerce schema (customers, orders, order_items, products), write a query that returns each customer's email, their total spend, the number of distinct products they have ordered, and their spend rank (1 = highest spender) across all completed orders.",
      `-- Write a query using window functions
SELECT
  c.email,
  -- total spend
  -- distinct product count
  -- rank by total spend
FROM customers c
JOIN orders o ON ...
JOIN order_items oi ON ...
JOIN products p ON ...
WHERE o.status = 'completed'
GROUP BY c.id, c.email
ORDER BY total_spend DESC;`,
      `SELECT
  c.email,
  SUM(oi.qty * oi.unit_price)                             AS total_spend,
  COUNT(DISTINCT oi.product_id)                           AS distinct_products,
  RANK() OVER (ORDER BY SUM(oi.qty * oi.unit_price) DESC) AS spend_rank
FROM customers c
JOIN orders o      ON o.customer_id = c.id
JOIN order_items oi ON oi.order_id = o.id
WHERE o.status = 'completed'
GROUP BY c.id, c.email
ORDER BY total_spend DESC;`
    ),
  ],
};

// ─── Registry ─────────────────────────────────────────────────────────────────
const POSTGRESQL_REGISTRY = {
  "postgresql::basics::psql-intro":         TOPIC_PSQL_INTRO,
  "postgresql::basics::psql-concepts":      TOPIC_PSQL_CONCEPTS,
  "postgresql::basics::psql-datatypes":     TOPIC_PSQL_DATATYPES,
  "postgresql::basics::psql-queries":       TOPIC_PSQL_QUERIES,
  "postgresql::core::psql-joins":           TOPIC_PSQL_JOINS,
  "postgresql::core::psql-advanced":        TOPIC_PSQL_ADVANCED,
  "postgresql::core::psql-window":          TOPIC_PSQL_WINDOW,
  "postgresql::core::psql-jsonb":           TOPIC_PSQL_JSONB,
  "postgresql::advanced::psql-performance": TOPIC_PSQL_PERFORMANCE,
  "postgresql::advanced::psql-partitioning":TOPIC_PSQL_PARTITIONING,
  "postgresql::advanced::psql-admin":       TOPIC_PSQL_ADMIN,
  "postgresql::advanced::psql-replication": TOPIC_PSQL_REPLICATION,
  "postgresql::advanced::psql-projects":    TOPIC_PSQL_PROJECTS,
};

export function getPostgreSQLContent(courseId, section, topicId) {
  return POSTGRESQL_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
