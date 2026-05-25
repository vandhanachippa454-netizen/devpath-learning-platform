const mcq = (id, question, options, answerIndex, explanation) => ({
  type: "mcq", id, question, options, answerIndex, explanation,
});
const coding = (id, question, starterCode, sampleSolution) => ({
  type: "coding", id, question, starterCode, sampleSolution,
});

const SPARK_CORE_REGISTRY = {

  "spark::core::dataframes": {
    id: "dataframes", title: "Spark DataFrames", courseId: "spark",
    section: "core", prev: "spark-persistence", next: "spark-sql",
    introduction: "DataFrames are Spark's primary distributed data structure: a dataset organised into named columns, conceptually similar to a table in a relational database or a pandas DataFrame. Unlike RDDs, DataFrames carry a schema, enabling Catalyst optimizer to generate efficient physical plans automatically.",
    realWorldAnalogy: {
      title: "DataFrame as a Distributed Excel Spreadsheet",
      body: "An Excel spreadsheet has named columns, typed data, and supports formulas across rows. A Spark DataFrame is the same idea but distributed across hundreds of machines. When you write df.filter(col('age') > 30), Spark figures out the most efficient way to scan only the necessary data across the cluster — you never manually manage distribution.",
    },
    conceptSteps: [
      { step: 1, title: "Creating DataFrames", explanation: "DataFrames are created from files, collections, existing RDDs, or JDBC sources. The SparkSession is the entry point.", code: `from pyspark.sql import SparkSession
from pyspark.sql.types import StructType, StructField, StringType, IntegerType

spark = SparkSession.builder.appName("DataFrames").getOrCreate()

# From CSV
df = spark.read.csv("data/employees.csv", header=True, inferSchema=True)

# From JSON
df = spark.read.json("data/events.json")

# From Parquet (schema auto-detected)
df = spark.read.parquet("data/sales.parquet")

# From a Python list
data = [("Alice", 30, "Engineering"), ("Bob", 25, "Marketing")]
schema = StructType([
    StructField("name", StringType(), True),
    StructField("age",  IntegerType(), True),
    StructField("dept", StringType(), True),
])
df = spark.createDataFrame(data, schema)
df.show()
df.printSchema()` },
      { step: 2, title: "Inspecting DataFrames", explanation: "Common inspection methods: show(), printSchema(), describe(), count(), columns, dtypes.", code: `# Show first N rows
df.show(10)
df.show(10, truncate=False)   # don't truncate long strings

# Schema
df.printSchema()
print(df.columns)   # list of column names
print(df.dtypes)    # list of (name, type) tuples

# Shape
print(df.count(), len(df.columns))

# Summary statistics (numeric columns)
df.describe().show()
df.describe("salary", "age").show()

# Distinct row count
df.distinct().count()

# First rows
df.first()           # first Row object
df.head(3)           # list of 3 Row objects
df.take(5)           # alias for head(5)` },
      { step: 3, title: "Selecting and Renaming Columns", explanation: "select() picks columns; withColumn() adds/replaces; withColumnRenamed() renames; drop() removes.", code: `from pyspark.sql.functions import col, upper, round

# Select columns
df.select("name", "salary").show()
df.select(col("name"), col("salary") * 1.1).show()

# Rename
df.withColumnRenamed("salary", "annual_salary").show()

# Add/replace column
df = df.withColumn("salary_k", round(col("salary") / 1000, 2))
df = df.withColumn("dept_upper", upper(col("dept")))

# Drop columns
df = df.drop("tmp_col", "another_col")

# Select with alias
df.select(col("name").alias("employee_name"),
          col("salary").alias("gross_pay")).show()` },
      { step: 4, title: "Filtering and Sorting", explanation: "filter() / where() apply row predicates; orderBy() / sort() sort rows.", code: `from pyspark.sql.functions import col

# Filter (where is an alias)
df.filter(col("salary") > 50000).show()
df.where(col("dept") == "Engineering").show()

# Multiple conditions
df.filter((col("salary") > 50000) & (col("dept") == "Engineering")).show()
df.filter((col("age") < 30) | (col("dept") == "Sales")).show()

# NOT condition
df.filter(~col("dept").isin("Temp", "Contract")).show()

# Null checks
df.filter(col("email").isNull()).show()
df.filter(col("email").isNotNull()).show()

# Sort ascending / descending
df.orderBy("salary").show()
df.orderBy(col("salary").desc(), col("name").asc()).show()` },
      { step: 5, title: "Aggregations and GroupBy", explanation: "groupBy() followed by agg() computes group-level statistics. agg() accepts multiple aggregate expressions in one pass.", code: `from pyspark.sql.functions import count, sum, avg, max, min, countDistinct

# Simple groupBy
df.groupBy("dept").count().show()
df.groupBy("dept").avg("salary").show()

# Multiple aggregations (single scan)
df.groupBy("dept").agg(
    count("*").alias("headcount"),
    avg("salary").alias("avg_salary"),
    max("salary").alias("max_salary"),
    countDistinct("manager").alias("managers")
).show()

# GroupBy multiple columns
df.groupBy("dept", "location").agg(
    sum("salary").alias("total_payroll")
).orderBy("total_payroll", ascending=False).show()

# Global aggregation (no group)
from pyspark.sql.functions import sum as _sum
df.agg(_sum("salary").alias("total_payroll")).show()` },
    ],
    keyTakeaways: [
      "DataFrames carry a schema — Catalyst optimizer uses this for efficient execution",
      "spark.read.csv/json/parquet creates a DataFrame with lazy evaluation",
      "select, filter, withColumn, groupBy are transformations (lazy); show, count, collect are actions (trigger execution)",
      "Prefer col('name') over string-based column references for type safety",
    ],
    practiceQuestions: [
      mcq("spark-df-1", "What is the difference between filter() and where() in Spark DataFrames?",
        ["filter is for columns, where is for rows", "They are identical aliases", "where is deprecated", "filter uses SQL syntax, where uses column expressions"], 1,
        "filter() and where() are exact aliases — both apply row-level predicates with identical behavior."),
      coding("spark-df-2", "Write Spark code to read a CSV file 'sales.csv' (with header), filter rows where amount > 1000, group by 'region', and compute total amount per region sorted descending.",
        `from pyspark.sql import SparkSession
from pyspark.sql.functions import col, sum

spark = SparkSession.builder.getOrCreate()

# Your code here`,
        `from pyspark.sql import SparkSession
from pyspark.sql.functions import col, sum as _sum

spark = SparkSession.builder.getOrCreate()

df = spark.read.csv("sales.csv", header=True, inferSchema=True)
result = (df
    .filter(col("amount") > 1000)
    .groupBy("region")
    .agg(_sum("amount").alias("total_amount"))
    .orderBy(col("total_amount").desc()))
result.show()`),
    ],
  },

  "spark::core::spark-sql": {
    id: "spark-sql", title: "Spark SQL", courseId: "spark",
    section: "core", prev: "dataframes", next: "df-transformations",
    introduction: "Spark SQL allows you to run standard SQL queries on DataFrames by registering them as temporary views or permanent tables in the Hive metastore. It uses the same Catalyst optimizer as the DataFrame API, so SQL and programmatic API produce equivalent execution plans.",
    realWorldAnalogy: {
      title: "Spark SQL as a Universal Adapter",
      body: "Spark SQL is like a universal power adapter: analysts who know SQL can plug their existing queries directly into Spark without learning the DataFrame API. Data engineers who prefer code can mix SQL strings with DataFrame transformations seamlessly. Both connect to the same high-performance execution engine.",
    },
    conceptSteps: [
      { step: 1, title: "Creating Temporary Views", explanation: "Register a DataFrame as a temporary view to query it with SQL. Views exist only for the current SparkSession.", code: `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("SparkSQL").getOrCreate()

# Read data
df = spark.read.parquet("data/sales.parquet")

# Register as temporary view (session-scoped)
df.createOrReplaceTempView("sales")

# Run SQL
result = spark.sql("""
    SELECT region, product,
           SUM(amount) AS total_revenue,
           COUNT(*)    AS num_orders
    FROM   sales
    WHERE  sale_date >= '2024-01-01'
    GROUP  BY region, product
    ORDER  BY total_revenue DESC
""")
result.show()

# Global temporary view (shared across sessions, in global_temp database)
df.createOrReplaceGlobalTempView("global_sales")
spark.sql("SELECT * FROM global_temp.global_sales LIMIT 5").show()` },
      { step: 2, title: "Spark SQL DDL and Catalog", explanation: "Spark SQL supports CREATE TABLE, SHOW TABLES, DESCRIBE, and interacts with an internal or Hive catalog.", code: `# List tables in current database
spark.sql("SHOW TABLES").show()
spark.sql("SHOW DATABASES").show()

# Use a database
spark.sql("USE analytics")

# Describe table schema
spark.sql("DESCRIBE sales").show()
spark.sql("DESCRIBE EXTENDED sales").show()

# Create a permanent table (saved to Hive metastore if configured)
spark.sql("""
    CREATE TABLE IF NOT EXISTS dept_summary
    USING parquet
    AS
    SELECT dept, COUNT(*) AS cnt, AVG(salary) AS avg_sal
    FROM   employees
    GROUP  BY dept
""")

# Catalog API (programmatic metadata access)
spark.catalog.listDatabases()
spark.catalog.listTables()
spark.catalog.listColumns("sales")
spark.catalog.cacheTable("sales")     # cache in memory
spark.catalog.uncacheTable("sales")` },
      { step: 3, title: "Mixing SQL and DataFrame API", explanation: "SQL results are DataFrames; DataFrames can be registered as views. Mixing both in the same pipeline is idiomatic Spark.", code: `# Read and transform with DataFrame API
raw = spark.read.json("data/events.json")
cleaned = raw.filter(raw.event_type.isNotNull()) \
             .withColumn("year", raw.event_ts.substr(1, 4))

# Register result as view
cleaned.createOrReplaceTempView("events")

# Use SQL for complex analytical query
top_events = spark.sql("""
    SELECT year, event_type, COUNT(*) AS cnt
    FROM   events
    GROUP  BY year, event_type
    HAVING COUNT(*) > 1000
    ORDER  BY year, cnt DESC
""")

# Continue with DataFrame API
top_events.write.parquet("output/top_events")

# Equivalent: same query as DataFrame API (identical execution plan)
from pyspark.sql.functions import col, count, substring
top_events2 = (cleaned
    .groupBy("year", "event_type")
    .agg(count("*").alias("cnt"))
    .filter(col("cnt") > 1000)
    .orderBy("year", col("cnt").desc()))` },
      { step: 4, title: "User-Defined Functions (UDFs)", explanation: "UDFs extend SQL with custom Python logic. They are slower than built-in functions (Python serialisation overhead) — prefer built-ins when possible.", code: `from pyspark.sql.functions import udf
from pyspark.sql.types import StringType, IntegerType

# Define Python function
def categorize_salary(sal):
    if sal is None: return "Unknown"
    if sal > 100000: return "Senior"
    if sal > 60000:  return "Mid"
    return "Junior"

# Register as UDF
cat_udf = udf(categorize_salary, StringType())

# Use in DataFrame API
df.withColumn("grade", cat_udf("salary")).show()

# Register for use in SQL
spark.udf.register("categorize_salary", categorize_salary, StringType())
spark.sql("SELECT name, categorize_salary(salary) AS grade FROM employees").show()

# Pandas UDF (vectorised — much faster than row-wise UDF)
from pyspark.sql.functions import pandas_udf
import pandas as pd

@pandas_udf(StringType())
def fast_grade(salary: pd.Series) -> pd.Series:
    return salary.apply(lambda s: "Senior" if s > 100000 else "Mid" if s > 60000 else "Junior")

df.withColumn("grade", fast_grade("salary")).show()` },
      { step: 5, title: "Spark SQL Performance Tips", explanation: "Broadcast hints, partition hints, and predicate pushdown control execution without changing query logic.", code: `# Broadcast hint (force small table to be broadcast)
from pyspark.sql.functions import broadcast

df_large.join(broadcast(df_small), "key").show()

# SQL broadcast hint
spark.sql("""
    SELECT /*+ BROADCAST(d) */ e.name, d.dept_name
    FROM   employees e JOIN departments d ON e.dept_id = d.id
""").show()

# Coalesce hint (reduce output partitions)
spark.sql("SELECT /*+ COALESCE(5) */ * FROM big_table").show()

# Repartition hint
spark.sql("SELECT /*+ REPARTITION(10) */ * FROM big_table").show()

# Predicate pushdown verification
df = spark.read.parquet("data/sales.parquet")
df.filter("year = 2024").explain()
# Should show PushedFilters: [IsNotNull(year), EqualTo(year,2024)]
# → means filter applied at file scan, not after loading data` },
    ],
    keyTakeaways: [
      "createOrReplaceTempView registers a DataFrame for SQL queries in the current session",
      "SQL and DataFrame API produce identical Catalyst execution plans",
      "Prefer Pandas UDFs over row-wise UDFs — vectorised execution is 10–100× faster",
      "Broadcast hints eliminate shuffle for joins with small lookup tables",
    ],
    practiceQuestions: [
      mcq("spark-sql-1", "Which type of UDF gives the best performance in Spark SQL?",
        ["Row-wise Python UDF (udf)", "SQL built-in functions", "Pandas UDF (pandas_udf)", "Java UDF"], 1,
        "SQL built-in functions are compiled Scala/Java — fastest. Pandas UDF (vectorised) is the fastest Python option."),
      mcq("spark-sql-2", "What is the scope of a view created with createOrReplaceTempView?",
        ["Global across all sessions", "Current SparkSession only", "Current database", "Permanent until dropped"], 1,
        "Temporary views are scoped to the current SparkSession and disappear when the session ends."),
    ],
  },

  "spark::core::df-transformations": {
    id: "df-transformations", title: "DataFrame Transformations", courseId: "spark",
    section: "core", prev: "spark-sql", next: "df-actions",
    introduction: "Transformations are lazy operations that build up a logical plan. They include column operations (select, withColumn), filtering (filter/where), reshaping (explode, pivot), deduplication (distinct, dropDuplicates), and null handling (fillna, dropna). No computation happens until an action is triggered.",
    realWorldAnalogy: {
      title: "Transformations as a Recipe Card",
      body: "Writing transformations is like writing a recipe. You're not actually cooking — you're planning each step: 'first chop the vegetables, then add the spices, then simmer for 20 minutes.' Spark records all these steps as a logical plan. Only when you call show() or write() (actions) does it actually execute the recipe, optimising the order of steps first.",
    },
    conceptSteps: [
      { step: 1, title: "Column Expressions and Functions", explanation: "The pyspark.sql.functions module has 200+ built-in functions covering string, math, date, array, map, and conditional operations.", code: `from pyspark.sql.functions import (
    col, lit, when, coalesce, isnull,
    upper, lower, trim, concat, length, regexp_replace,
    year, month, dayofmonth, date_format, to_date,
    abs, round, floor, ceil, sqrt, log,
    array, array_contains, explode, size, split,
    struct, to_json, from_json
)

# String operations
df.withColumn("clean_name", trim(upper(col("name")))).show()
df.withColumn("email_domain", regexp_replace(col("email"), r".*@", "")).show()

# Conditional: when/otherwise (SQL CASE WHEN)
df.withColumn("grade",
    when(col("score") >= 90, "A")
    .when(col("score") >= 80, "B")
    .when(col("score") >= 70, "C")
    .otherwise("F")
).show()

# Null handling
df.withColumn("name_safe", coalesce(col("name"), lit("Unknown"))).show()` },
      { step: 2, title: "Null Handling", explanation: "Real data has nulls. dropna removes rows with nulls; fillna replaces nulls with defaults; coalesce picks the first non-null value.", code: `# Drop rows with any null
df.dropna().show()

# Drop rows where specific columns are null
df.dropna(subset=["name", "email"]).show()

# Drop rows where >= 2 columns are null
df.dropna(thresh=len(df.columns) - 1).show()

# Fill nulls with a value
df.fillna(0).show()                          # numeric columns
df.fillna("Unknown").show()                  # string columns
df.fillna({"salary": 0, "dept": "Unknown"}).show()  # per column

# Replace specific values
df.replace("N/A", None).show()
df.replace({-1: 0, -999: None}, subset=["age"]).show()

# Filter out nulls in a specific column
df.filter(col("email").isNotNull()).show()` },
      { step: 3, title: "Explode, Pivot, and Unpivot", explanation: "explode turns array/map elements into rows. pivot converts row values into columns. These reshape the DataFrame structure.", code: `from pyspark.sql.functions import explode, split, col

# Explode array column
df = spark.createDataFrame([("Alice", ["Python","Scala","SQL"])], ["name","skills"])
df.withColumn("skill", explode(col("skills"))).show()
# Alice  Python
# Alice  Scala
# Alice  SQL

# Explode map column
df_map = spark.createDataFrame([("Alice", {"math": 90, "english": 85})], ["name","scores"])
df_map.select("name", explode("scores").alias("subject","score")).show()

# Pivot (rows → columns)
sales = spark.createDataFrame([
    ("Q1","East",100), ("Q1","West",200),
    ("Q2","East",150), ("Q2","West",250)
], ["quarter","region","sales"])

sales.groupBy("quarter").pivot("region").sum("sales").show()
# quarter  East  West
# Q1       100   200
# Q2       150   250` },
      { step: 4, title: "Deduplication and Sampling", explanation: "distinct removes fully duplicate rows. dropDuplicates removes duplicates based on specific columns. sample returns a random fraction.", code: `# Full deduplication (all columns must match)
df.distinct().show()
print(df.distinct().count())

# Deduplicate on specific columns (keep first occurrence)
df.dropDuplicates(["email"]).show()
df.dropDuplicates(["first_name", "last_name"]).show()

# Sample (approximate)
df.sample(fraction=0.1, seed=42).show()          # 10% sample
df.sample(withReplacement=True, fraction=0.5).show()

# Take a deterministic sample
df.limit(1000).show()           # first 1000 rows
df.orderBy("rand()").limit(100) # random 100 rows (expensive)

# Split into train/test
train, test = df.randomSplit([0.8, 0.2], seed=42)
print(train.count(), test.count())` },
      { step: 5, title: "String and Date Transformations", explanation: "String manipulation and date arithmetic are common in ETL pipelines. pyspark.sql.functions provides rich date and string APIs.", code: `from pyspark.sql.functions import (
    to_date, to_timestamp, date_add, date_sub,
    datediff, months_between, current_date, current_timestamp,
    date_format, year, month, dayofweek
)

# Date parsing
df = df.withColumn("order_dt", to_date(col("order_date_str"), "yyyy-MM-dd"))
df = df.withColumn("event_ts", to_timestamp(col("ts_str"), "yyyy-MM-dd HH:mm:ss"))

# Date arithmetic
df.withColumn("due_date", date_add(col("order_dt"), 30)).show()
df.withColumn("days_open", datediff(current_date(), col("order_dt"))).show()
df.withColumn("months_active", months_between(current_date(), col("start_dt"))).show()

# Formatting
df.withColumn("month_str", date_format(col("order_dt"), "MMMM yyyy")).show()

# Extract parts
df.withColumn("yr", year(col("order_dt"))) \
  .withColumn("mo", month(col("order_dt"))) \
  .withColumn("dow", dayofweek(col("order_dt"))).show()` },
    ],
    keyTakeaways: [
      "All transformations are lazy — they only build a logical plan",
      "Use when/otherwise for conditional logic instead of Python if/else on columns",
      "dropDuplicates(subset) is more useful than distinct — deduplicate by key columns",
      "explode converts array/map elements into separate rows",
      "Always use to_date/to_timestamp with explicit format strings for reliable parsing",
    ],
    practiceQuestions: [
      mcq("spark-trans-1", "What does df.dropDuplicates(['email']) do?",
        ["Drops all rows with null email", "Keeps one row per distinct email value", "Drops the email column", "Removes rows where email is duplicated AND null"], 1,
        "dropDuplicates(['email']) keeps the first occurrence of each distinct email value, dropping subsequent duplicates."),
      mcq("spark-trans-2", "Which function converts an array column into multiple rows, one per element?",
        ["split", "pivot", "explode", "flatten"], 2,
        "explode(array_col) creates one row per element in the array, duplicating all other column values."),
    ],
  },

  "spark::core::df-actions": {
    id: "df-actions", title: "DataFrame Actions & Collecting Results", courseId: "spark",
    section: "core", prev: "df-transformations", next: "reading-writing",
    introduction: "Actions trigger the execution of the lazy transformation DAG and either return data to the driver or write it to storage. Choosing the wrong action (e.g., collect() on a billion-row DataFrame) can crash the driver. Understanding the action catalog prevents this.",
    realWorldAnalogy: {
      title: "Actions as the Camera Shutter",
      body: "You can frame a shot (transformations) all day without using film. The moment you press the shutter (action), the camera commits: it exposes the film, processes the image, and saves the result. Spark transformations are free to write; actions are when the cluster actually works and you pay the cost.",
    },
    conceptSteps: [
      { step: 1, title: "Display and Count Actions", explanation: "show(), count(), first(), take(), head() are the most common actions for inspecting data interactively.", code: `# show — display rows in the terminal
df.show()               # 20 rows by default
df.show(50)             # 50 rows
df.show(truncate=False) # full column values

# count — total row count (triggers a full scan)
print(df.count())

# first / head / take — return Row objects to driver
first_row = df.first()           # one Row
top5 = df.take(5)                # list of 5 Rows
top10 = df.head(10)              # list of 10 Rows

# Access fields from Row
row = df.first()
print(row["name"], row.salary)   # both work

# summary stats
df.describe("salary", "age").show()
df.summary("count","mean","stddev","min","max").show()` },
      { step: 2, title: "collect() — Bring to Driver", explanation: "collect() returns ALL rows to the driver as a Python list. Use only for small DataFrames or after aggregation — never on billion-row datasets.", code: `# Collect all rows to driver (DANGEROUS on large data)
rows = df.collect()     # list of Row objects
for row in rows:
    print(row["name"], row["salary"])

# Safe pattern: collect only after aggregation
agg_result = df.groupBy("dept").count().collect()
for row in agg_result:
    print(f"{row['dept']}: {row['count']}")

# toPandas — brings to driver as pandas DataFrame
pandas_df = df.toPandas()  # requires pandas installed
# Useful for: final small result sets, visualisation, export

# WRONG (OOM risk):
big_df.collect()     # 10M rows → driver crash

# CORRECT: filter first, then collect
df.filter(col("region") == "US").limit(1000).collect()` },
      { step: 3, title: "Write Actions — Saving Results", explanation: "write.format().save() persists the DataFrame to storage. This is the most common action in production pipelines.", code: `# Write to Parquet (recommended for analytics)
df.write.mode("overwrite").parquet("output/results/")

# Write to CSV
df.write.mode("append").option("header", True).csv("output/csv/")

# Write to JSON
df.write.mode("overwrite").json("output/json/")

# Write partitioned output
df.write.mode("overwrite") \
  .partitionBy("year", "month") \
  .parquet("output/partitioned/")

# Write modes:
# overwrite — replace existing data
# append    — add to existing data
# ignore    — skip if exists
# error     — fail if exists (default)

# Write to Hive table
df.write.mode("overwrite").saveAsTable("analytics.dept_summary")

# Write to JDBC
df.write.format("jdbc") \
  .option("url", "jdbc:postgresql://host/db") \
  .option("dbtable", "results") \
  .option("user", "user").option("password", "pass") \
  .mode("append").save()` },
      { step: 4, title: "reduce() and foreach() on RDD", explanation: "For RDD-level operations: reduce() combines all elements, foreach() applies a function to each element (e.g., writing to an external system).", code: `# RDD reduce
rdd = spark.sparkContext.parallelize([1, 2, 3, 4, 5])
total = rdd.reduce(lambda a, b: a + b)    # 15
maximum = rdd.reduce(lambda a, b: max(a,b)) # 5

# DataFrame.rdd for RDD access
total_salary = df.rdd.map(lambda r: r["salary"]).reduce(lambda a, b: a + b)

# foreach — side effects per partition (write to external DB)
def write_to_db(row):
    # each executor calls this
    conn = get_db_connection()
    conn.execute("INSERT INTO ...", (row["id"], row["val"]))

df.foreach(write_to_db)

# foreachPartition — more efficient (one connection per partition)
def write_partition(rows):
    conn = get_db_connection()   # one connection per partition
    for row in rows:
        conn.execute("INSERT INTO ...", (row["id"], row["val"]))
    conn.commit()

df.foreachPartition(write_partition)` },
      { step: 5, title: "Caching and Persistence", explanation: "cache() / persist() store the DataFrame in memory (or disk) after first computation. Subsequent actions reuse the cached data without recomputing from source.", code: `# Cache in memory (default MEMORY_AND_DISK)
df.cache()
# OR explicitly:
from pyspark import StorageLevel
df.persist(StorageLevel.MEMORY_AND_DISK)

# Trigger computation and fill cache
df.count()  # first action — computes and caches
df.show()   # second action — reads from cache (fast)

# Storage levels:
# MEMORY_ONLY         — fastest, may recompute if evicted
# MEMORY_AND_DISK     — spills to disk if memory full (recommended)
# DISK_ONLY           — slowest, always on disk
# MEMORY_ONLY_SER     — serialised (less memory, more CPU)

# Unpersist when done (free memory)
df.unpersist()

# Check if cached
print(df.is_cached)

# Cache a view for SQL
spark.catalog.cacheTable("my_view")` },
    ],
    keyTakeaways: [
      "Actions trigger execution of the full transformation DAG",
      "Never call collect() on large DataFrames — it loads all data into driver memory",
      "write.mode('overwrite').parquet() is the standard production write action",
      "foreachPartition is more efficient than foreach for I/O-heavy side effects",
      "cache()/persist() avoids recomputing expensive transformations used multiple times",
    ],
    practiceQuestions: [
      mcq("spark-actions-1", "What is the risk of calling df.collect() on a 1-billion row DataFrame?",
        ["It causes a Spark shuffle", "It crashes the driver with OutOfMemoryError", "It creates too many partitions", "It triggers a full shuffle"], 1,
        "collect() brings ALL rows to the driver node's memory. 1B rows will exhaust driver heap, causing OOM."),
      mcq("spark-actions-2", "Which storage level spills to disk when memory is full, preventing data loss from eviction?",
        ["MEMORY_ONLY", "DISK_ONLY", "MEMORY_AND_DISK", "MEMORY_ONLY_SER"], 2,
        "MEMORY_AND_DISK stores in memory and spills to disk when memory is full — recommended for production caching."),
    ],
  },

  "spark::core::reading-writing": {
    id: "reading-writing", title: "Reading & Writing Data Sources", courseId: "spark",
    section: "core", prev: "df-actions", next: "spark-functions",
    introduction: "Spark natively reads and writes dozens of formats: Parquet, ORC, CSV, JSON, Avro, Delta Lake, Hive tables, JDBC databases, Kafka, and custom sources. The unified read/write API (DataFrameReader/Writer) makes switching formats trivial.",
    realWorldAnalogy: {
      title: "Spark as a Universal Translator",
      body: "Spark is like a translator that speaks 20 languages fluently. Whether your data arrives as CSV (everyday English), Parquet (technical German), JSON (casual French), or a MySQL database (formal Latin), Spark reads it all with the same API. It can also write back in any language your downstream systems need.",
    },
    conceptSteps: [
      { step: 1, title: "Reading Parquet, ORC, and Avro", explanation: "Columnar formats (Parquet, ORC) are the most efficient for analytics. Schema is embedded in the file.", code: `# Parquet (most common for analytics)
df = spark.read.parquet("data/sales/")
df = spark.read.parquet("data/sales/year=2024/")  # partition path

# ORC
df = spark.read.orc("data/sales_orc/")

# Avro (requires spark-avro package)
df = spark.read.format("avro").load("data/events.avro")

# Multiple paths
df = spark.read.parquet("data/2024/01/", "data/2024/02/", "data/2024/03/")

# Schema with Parquet
df.printSchema()   # schema read from file metadata

# Read with explicit schema (overrides inferred)
from pyspark.sql.types import StructType, StructField, StringType, DoubleType
schema = StructType([
    StructField("id", StringType()),
    StructField("amount", DoubleType()),
])
df = spark.read.schema(schema).parquet("data/sales/")` },
      { step: 2, title: "Reading CSV and JSON", explanation: "CSV and JSON require schema inference or explicit schema. Options control delimiters, headers, multiline records, and error handling.", code: `# CSV
df = spark.read.csv("data/employees.csv",
    header=True,
    inferSchema=True,
    sep=",",
    nullValue="NA",
    mode="DROPMALFORMED")  # PERMISSIVE, DROPMALFORMED, FAILFAST

# CSV with explicit schema
df = spark.read.schema(schema).csv("data/employees.csv", header=True)

# JSON (default: one JSON object per line)
df = spark.read.json("data/events.json")

# Multiline JSON (one object spans multiple lines)
df = spark.read.option("multiline", True).json("data/events.json")

# JSON with schema
df = spark.read.schema(schema).json("data/events.json")

# Nested JSON → automatic struct columns
# Use col("address.city") to access nested fields
df.select("name", "address.city", "address.zip").show()` },
      { step: 3, title: "Reading from JDBC (Databases)", explanation: "JDBC connector reads from any SQL database. Partitioning options distribute the read across executors for parallelism.", code: `# Single-partition read (all data through one connection — slow for large tables)
df = spark.read.format("jdbc") \
    .option("url", "jdbc:postgresql://db-host:5432/mydb") \
    .option("dbtable", "employees") \
    .option("user", "postgres") \
    .option("password", "secret") \
    .option("driver", "org.postgresql.Driver") \
    .load()

# Parallel read (partitioned by numeric column)
df = spark.read.jdbc(
    url="jdbc:postgresql://db-host:5432/mydb",
    table="orders",
    column="order_id",      # must be numeric
    lowerBound=1,
    upperBound=10000000,
    numPartitions=10,       # 10 parallel DB connections
    properties={"user":"postgres","password":"secret","driver":"org.postgresql.Driver"}
)

# Parallel read with custom query
df = spark.read.format("jdbc") \
    .option("url", "jdbc:postgresql://host/db") \
    .option("query", "SELECT * FROM orders WHERE region='US'") \
    .load()` },
      { step: 4, title: "Writing Data", explanation: "DataFrameWriter controls format, mode, partitioning, and compression. Consistent write patterns make pipelines maintainable.", code: `# Write Parquet (recommended)
df.write.mode("overwrite").parquet("output/results/")

# With compression
df.write.mode("overwrite") \
  .option("compression", "snappy") \
  .parquet("output/results/")

# Partitioned write
df.write.mode("overwrite") \
  .partitionBy("year", "month") \
  .parquet("output/partitioned/")

# Write CSV
df.write.mode("overwrite") \
  .option("header", "true") \
  .option("sep", "\t") \
  .csv("output/csv/")

# Write JSON
df.write.mode("overwrite").json("output/json/")

# Write to JDBC
df.write.format("jdbc") \
  .option("url", "jdbc:postgresql://host/db") \
  .option("dbtable", "results") \
  .option("user", "user") \
  .option("password", "pass") \
  .mode("append").save()

# Control output file count (avoid small files)
df.coalesce(1).write.csv("output/single_file/")     # 1 file
df.repartition(10).write.parquet("output/10files/") # 10 files` },
      { step: 5, title: "Delta Lake Basics", explanation: "Delta Lake adds ACID transactions, schema enforcement, and time travel to Parquet files. It is the standard storage layer for modern lakehouses.", code: `# Write Delta table (requires delta package)
df.write.format("delta") \
  .mode("overwrite") \
  .save("delta/sales/")

# Read Delta
df = spark.read.format("delta").load("delta/sales/")

# MERGE (upsert)
from delta.tables import DeltaTable
delta_table = DeltaTable.forPath(spark, "delta/sales/")
delta_table.alias("t").merge(
    updates_df.alias("u"),
    "t.id = u.id"
).whenMatchedUpdateAll() \
 .whenNotMatchedInsertAll() \
 .execute()

# Time travel (read previous version)
df_v1 = spark.read.format("delta") \
    .option("versionAsOf", 1) \
    .load("delta/sales/")

# History
delta_table.history().show()

# OPTIMIZE and VACUUM
spark.sql("OPTIMIZE delta.\`delta/sales/\`")
spark.sql("VACUUM delta.\`delta/sales/\` RETAIN 168 HOURS")` },
    ],
    keyTakeaways: [
      "Parquet is the default recommended format — columnar, compressed, schema-embedded",
      "JDBC parallel reads require a numeric partition column and numPartitions setting",
      "coalesce(1) creates one output file; repartition(N) creates N files",
      "Delta Lake adds ACID transactions, MERGE, and time travel to Parquet",
    ],
    practiceQuestions: [
      mcq("spark-rw-1", "Which write mode replaces all existing data at the output path?",
        ["append", "ignore", "overwrite", "error"], 2,
        "overwrite mode deletes existing data and writes the new DataFrame."),
      mcq("spark-rw-2", "What is the purpose of numPartitions in JDBC reads?",
        ["Controls output file count", "Sets the number of parallel database connections for reading", "Limits rows returned", "Controls Spark partition size"], 1,
        "numPartitions creates that many parallel JDBC connections to the database, distributing the read across executors."),
    ],
  },

  "spark::core::spark-functions": {
    id: "spark-functions", title: "Spark Built-in Functions", courseId: "spark",
    section: "core", prev: "reading-writing", next: "spark-joins",
    introduction: "pyspark.sql.functions contains 200+ built-in functions optimised by Catalyst. Using them instead of Python UDFs gives orders-of-magnitude speedup because they execute as native JVM/Tungsten code. This topic covers the essential functions every Spark developer must know.",
    realWorldAnalogy: {
      title: "Built-in Functions as Power Tools",
      body: "You could hand-carve every piece of furniture (Python UDFs), but power tools (built-in functions) are 100× faster and far safer. Just like a carpenter reaches for the drill before the hand screwdriver, a Spark developer reaches for col(), when(), concat(), date_format() before writing a custom UDF.",
    },
    conceptSteps: [
      { step: 1, title: "String Functions", explanation: "String manipulation is ubiquitous in ETL. Spark's string functions cover everything from regex to URL encoding.", code: `from pyspark.sql.functions import (
    upper, lower, initcap, trim, ltrim, rtrim,
    concat, concat_ws, format_string,
    length, substr, locate, instr,
    regexp_replace, regexp_extract, split,
    lpad, rpad, reverse, translate
)

df.withColumn("upper_name", upper(col("name"))) \
  .withColumn("clean_email", trim(lower(col("email")))) \
  .withColumn("full_name", concat_ws(" ", col("first"), col("last"))) \
  .withColumn("domain", regexp_extract(col("email"), r"@(.+)", 1)) \
  .withColumn("parts", split(col("full_name"), " ")) \
  .withColumn("formatted", format_string("ID-%05d", col("id"))) \
  .show()` },
      { step: 2, title: "Math and Statistical Functions", explanation: "Numeric functions handle rounding, powers, logarithms, and statistics. All operate element-wise across columns.", code: `from pyspark.sql.functions import (
    abs, round, floor, ceil, bround,
    sqrt, pow, log, log2, log10, exp,
    sin, cos, tan, asin, acos, atan,
    greatest, least, nanvl,
    rand, randn, hash, xxhash64,
    percentile_approx, corr, covar_pop
)

df.withColumn("salary_rounded", round(col("salary"), -3)) \
  .withColumn("log_salary",     log(col("salary"))) \
  .withColumn("salary_sq",      pow(col("salary"), 2)) \
  .withColumn("abs_diff",       abs(col("target") - col("actual"))) \
  .show()

# Statistical aggregations
df.agg(
    corr("age", "salary").alias("age_salary_corr"),
    percentile_approx("salary", 0.5).alias("median_salary"),
    percentile_approx("salary", [0.25, 0.75]).alias("quartiles")
).show()` },
      { step: 3, title: "Date and Timestamp Functions", explanation: "Date/time functions handle parsing, formatting, arithmetic, and extraction. Always parse with explicit format strings.", code: `from pyspark.sql.functions import (
    current_date, current_timestamp,
    to_date, to_timestamp, from_unixtime, unix_timestamp,
    date_add, date_sub, add_months, next_day, last_day,
    datediff, months_between, date_trunc,
    year, month, quarter, dayofmonth, dayofweek, dayofyear,
    hour, minute, second, weekofyear,
    date_format, trunc, from_utc_timestamp, to_utc_timestamp
)

df.withColumn("order_dt",   to_date(col("order_str"), "yyyy-MM-dd")) \
  .withColumn("ts",          to_timestamp(col("ts_str"), "yyyy-MM-dd HH:mm:ss")) \
  .withColumn("year",        year(col("order_dt"))) \
  .withColumn("days_ago",    datediff(current_date(), col("order_dt"))) \
  .withColumn("month_start", date_trunc("month", col("order_dt"))) \
  .withColumn("next_monday", next_day(col("order_dt"), "Monday")) \
  .show()` },
      { step: 4, title: "Array and Map Functions", explanation: "Complex types (arrays, maps) are first-class citizens. Spark provides rich functions to create, transform, and query them.", code: `from pyspark.sql.functions import (
    array, array_contains, array_distinct, array_except,
    array_intersect, array_union, array_max, array_min,
    array_remove, array_sort, flatten, zip_with,
    explode, explode_outer, posexplode, collect_list, collect_set,
    size, slice, sequence,
    map_keys, map_values, map_contains_key, element_at,
    create_map, to_json, from_json, schema_of_json
)

# Array operations
df.withColumn("has_python", array_contains(col("skills"), "Python")) \
  .withColumn("skill_count", size(col("skills"))) \
  .withColumn("top2", slice(col("skills"), 1, 2)) \
  .withColumn("sorted_skills", array_sort(col("skills"))) \
  .show()

# Aggregate to array
df.groupBy("dept").agg(
    collect_list("name").alias("employees"),
    collect_set("location").alias("unique_locations")
).show()` },
      { step: 5, title: "Aggregate and Window Functions Preview", explanation: "Aggregate functions work inside groupBy(). Window functions (covered in a dedicated topic) work over ordered partitions without collapsing rows.", code: `from pyspark.sql.functions import (
    count, count_distinct, countDistinct,
    sum, avg, mean, max, min,
    first, last, any_value,
    stddev, stddev_pop, variance, var_pop,
    kurtosis, skewness,
    sumDistinct, approx_count_distinct
)

# With groupBy
df.groupBy("dept").agg(
    count("*").alias("headcount"),
    countDistinct("manager").alias("num_managers"),
    avg("salary").alias("avg_salary"),
    stddev("salary").alias("salary_stddev"),
    first("location", ignorenulls=True).alias("primary_location"),
    approx_count_distinct("email", 0.05).alias("approx_unique_emails")
).show()

# Large-scale distinct count (HyperLogLog, much faster than exact)
df.agg(approx_count_distinct("user_id", rsd=0.05)).show()` },
    ],
    keyTakeaways: [
      "Always prefer pyspark.sql.functions built-ins over Python UDFs — 10–100× faster",
      "String: upper/lower/trim/concat_ws/regexp_replace/split cover 90% of ETL needs",
      "Date: to_date with explicit format, datediff, date_trunc are the most-used",
      "collect_list/collect_set aggregate rows into arrays per group",
      "approx_count_distinct is much faster than countDistinct for large cardinality columns",
    ],
    practiceQuestions: [
      mcq("spark-fn-1", "Which function concatenates strings with a separator between each?",
        ["concat", "concat_ws", "format_string", "string_agg"], 1,
        "concat_ws(sep, col1, col2, ...) joins strings with the specified separator between each."),
      mcq("spark-fn-2", "Which aggregate function returns all values in a group as an array (including duplicates)?",
        ["collect_set", "array_agg", "collect_list", "flatten"], 2,
        "collect_list returns all values including duplicates as an array. collect_set returns unique values only."),
    ],
  },

  "spark::core::spark-joins": {
    id: "spark-joins", title: "Spark Joins", courseId: "spark",
    section: "core", prev: "spark-functions", next: "aggregations",
    introduction: "Joins are among the most expensive Spark operations because they require shuffling data across the network. Spark supports all SQL join types plus Bloom filter joins. Understanding when Spark chooses broadcast vs sort-merge vs shuffle-hash joins — and how to influence that choice — is essential for performance.",
    realWorldAnalogy: {
      title: "Joins as Sorting Mail Before Delivery",
      body: "Merging two sorted stacks of mail by recipient (sort-merge join) is fast because you can walk through both stacks simultaneously. Handing every postal worker a copy of a small address book (broadcast join) lets them annotate on the fly without returning to headquarters. Randomly shuffling all mail to the same post offices (shuffle join) is the expensive last resort.",
    },
    conceptSteps: [
      { step: 1, title: "Join Types", explanation: "Spark supports inner, left/right/full outer, left/right semi, left anti, and cross joins.", code: `from pyspark.sql.functions import col

# Inner join (default)
result = employees.join(departments, employees.dept_id == departments.id)
result = employees.join(departments, "dept_id")  # when column names match

# Left outer join
result = employees.join(departments, "dept_id", "left")
result = employees.join(departments, "dept_id", "left_outer")

# Right outer join
result = employees.join(departments, "dept_id", "right")

# Full outer join
result = employees.join(departments, "dept_id", "full_outer")

# Left semi (keep rows from left that HAVE a match)
result = employees.join(departments, "dept_id", "left_semi")

# Left anti (keep rows from left that DON'T have a match)
result = employees.join(departments, "dept_id", "left_anti")

# Cross join (cartesian product — use carefully!)
result = small_a.crossJoin(small_b)
# Result rows = len(a) × len(b)` },
      { step: 2, title: "Broadcast Join", explanation: "When one table is small (< spark.sql.autoBroadcastJoinThreshold, default 10MB), Spark automatically broadcasts it to all executors. This eliminates the shuffle entirely.", code: `from pyspark.sql.functions import broadcast

# Auto broadcast (Spark decides based on table size)
# Set threshold: default 10MB, increase if RAM allows
spark.conf.set("spark.sql.autoBroadcastJoinThreshold", 50 * 1024 * 1024)  # 50MB

# Force broadcast with hint
result = orders.join(broadcast(customers), "customer_id")

# Disable auto broadcast (force shuffle join)
spark.conf.set("spark.sql.autoBroadcastJoinThreshold", -1)

# Verify in explain
result.explain()
# Look for: BroadcastHashJoin (broadcast) vs SortMergeJoin (shuffle)

# Multiple broadcast joins
result = (orders
    .join(broadcast(customers), "cust_id")
    .join(broadcast(products),  "prod_id")
    .join(broadcast(regions),   "region_id"))` },
      { step: 3, title: "Sort-Merge Join vs Shuffle Hash Join", explanation: "For large-large joins, Spark uses Sort-Merge Join (default) which sorts both sides on the join key then merges. Shuffle Hash Join builds a hash table on the smaller side — faster but requires sufficient memory.", code: `# Sort-Merge Join (default for large-large joins)
# 1. Shuffle both tables on join key
# 2. Sort both sides
# 3. Merge sorted streams
# → requires 2 shuffles, expensive but memory-efficient

# Check current join strategy
result = large_a.join(large_b, "key")
result.explain()
# Look for: SortMergeJoin

# Force Shuffle Hash Join (if smaller side fits in memory)
spark.conf.set("spark.sql.join.preferSortMergeJoin", False)
# OR use hint:
result = large_a.join(large_b.hint("shuffle_hash"), "key")

# Skew join optimization (Spark 3.x AQE)
spark.conf.set("spark.sql.adaptive.enabled", True)
spark.conf.set("spark.sql.adaptive.skewJoin.enabled", True)
# AQE detects skewed partitions and splits them automatically` },
      { step: 4, title: "Join on Multiple Columns and Expressions", explanation: "Real joins often need composite keys or expression-based conditions.", code: `# Multiple columns (same name in both)
result = a.join(b, ["order_id", "product_id"])

# Multiple columns (different names)
result = a.join(b,
    (a.order_id == b.ord_id) & (a.product == b.prod_code))

# Non-equi join (range condition)
result = orders.join(discounts,
    (orders.amount >= discounts.min_amount) &
    (orders.amount < discounts.max_amount))

# Self-join (alias required to disambiguate columns)
emp = employees.alias("emp")
mgr = employees.alias("mgr")
result = emp.join(mgr, col("emp.manager_id") == col("mgr.emp_id")) \
            .select(col("emp.name"), col("mgr.name").alias("manager"))

# Handling duplicate column names after join
result = a.join(b, a.id == b.id).drop(b.id)  # drop b's copy
result = a.alias("a").join(b.alias("b"), "id")  # use alias` },
      { step: 5, title: "Join Performance Best Practices", explanation: "Five rules that prevent most join performance problems.", code: `# 1. Filter before joining — reduce data sizes early
filtered_orders = orders.filter(col("year") == 2024)
result = filtered_orders.join(customers, "customer_id")

# 2. Use broadcast for lookup tables (< 50-100MB)
result = orders.join(broadcast(dim_product), "product_id")

# 3. Enable AQE (Spark 3+) for auto-optimization
spark.conf.set("spark.sql.adaptive.enabled", True)

# 4. Partition both tables on join key to avoid shuffle
# (if reading Parquet partitioned by join column)
orders_part = spark.read.parquet("data/orders/").repartition(200, "customer_id")
customers_part = customers.repartition(200, "customer_id")
result = orders_part.join(customers_part, "customer_id")

# 5. Avoid data skew — check if one key has most rows
orders.groupBy("customer_id").count() \
      .orderBy(col("count").desc()).show(10)
# If top key has >> avg count → skew problem → use AQE or salt key` },
    ],
    keyTakeaways: [
      "Broadcast join is the fastest — use for any table that fits in executor memory",
      "Sort-merge join requires 2 shuffles — unavoidable for large-large joins",
      "Enable AQE (spark.sql.adaptive.enabled=true) in Spark 3+ — it auto-detects skew and optimises join strategy",
      "Filter before joining to minimise the data being shuffled",
      "left_semi and left_anti are efficient alternatives to IN/NOT IN subqueries",
    ],
    practiceQuestions: [
      mcq("spark-join-1", "Which join type keeps only rows from the left table that have at least one matching row in the right table (without duplicating left columns)?",
        ["inner", "left_semi", "left_outer", "left_anti"], 1,
        "left_semi returns rows from the left table where a match exists in the right, without adding any columns from the right."),
      mcq("spark-join-2", "What is the default threshold below which Spark automatically broadcasts a table?",
        ["50 MB", "1 GB", "10 MB", "100 MB"], 2,
        "spark.sql.autoBroadcastJoinThreshold defaults to 10MB (10,485,760 bytes)."),
    ],
  },

  "spark::core::aggregations": {
    id: "aggregations", title: "Aggregations & GroupBy", courseId: "spark",
    section: "core", prev: "spark-joins", next: "window-functions",
    introduction: "Aggregations summarise data by computing statistics over groups of rows. Spark optimises groupBy with partial aggregation (map-side reduce) that minimises shuffle data. Understanding when and how aggregations trigger shuffles — and how to use rollup/cube for multi-level summaries — makes you a more effective analyst.",
    realWorldAnalogy: {
      title: "Aggregation as a Census Tabulation",
      body: "A census collects individual records from every household. Counting by state first in each county office (partial aggregation) and then summing the county totals in the state capital is much faster than shipping all raw records to one national office. Spark does exactly this: partial aggregation on each executor, then a final aggregation after shuffle.",
    },
    conceptSteps: [
      { step: 1, title: "GroupBy and agg()", explanation: "groupBy().agg() is the standard pattern. Multiple aggregations in one agg() call scan the data only once.", code: `from pyspark.sql.functions import (
    count, countDistinct, sum, avg, max, min,
    first, last, collect_list, collect_set,
    stddev, variance, approx_count_distinct
)

# Single aggregation
df.groupBy("dept").count().show()

# Multiple aggregations in one pass
df.groupBy("dept").agg(
    count("*").alias("headcount"),
    sum("salary").alias("total_salary"),
    avg("salary").alias("avg_salary"),
    max("salary").alias("top_salary"),
    min("salary").alias("floor_salary"),
    countDistinct("manager").alias("num_managers"),
    stddev("salary").alias("salary_stddev"),
    collect_set("location").alias("offices")
).show()

# GroupBy multiple columns
df.groupBy("dept", "level").agg(
    count("*").alias("count"),
    avg("salary").alias("avg_sal")
).orderBy("dept", "level").show()` },
      { step: 2, title: "Rollup and Cube (Multi-level Aggregation)", explanation: "rollup() creates hierarchical subtotals (e.g., year → year+month). cube() creates subtotals for all combinations of dimensions.", code: `from pyspark.sql.functions import sum, col

# ROLLUP — hierarchical subtotals
# (total, per-year, per-year-per-month)
df.rollup("year", "month").agg(
    sum("amount").alias("total")
).orderBy("year", "month").show()
# year=null, month=null → grand total
# year=2024, month=null → 2024 total
# year=2024, month=1   → Jan 2024 total

# CUBE — all combinations
df.cube("region", "dept").agg(
    sum("salary").alias("total_salary")
).show()
# null, null   → grand total
# US, null     → US total
# null, Eng    → Engineering total
# US, Eng      → US Engineering total

# GROUPING SETS (custom combinations)
df.groupBy("year", "month", "region").agg(
    sum("amount").alias("total")
).show()` },
      { step: 3, title: "Conditional Aggregation", explanation: "Conditional aggregation computes statistics on subsets of rows within a group using CASE WHEN patterns inside aggregate functions.", code: `from pyspark.sql.functions import sum, count, when, col

# Conditional sum (SUMIF equivalent)
df.groupBy("dept").agg(
    sum(when(col("gender") == "F", col("salary")).otherwise(0)).alias("female_payroll"),
    sum(when(col("gender") == "M", col("salary")).otherwise(0)).alias("male_payroll"),
    count(when(col("salary") > 100000, 1)).alias("high_earners"),
    count(when(col("active") == True, 1)).alias("active_count")
).show()

# Pivot (conditional aggregation with column names from data)
df.groupBy("year").pivot("quarter", ["Q1","Q2","Q3","Q4"]) \
  .sum("revenue").show()
# year  Q1    Q2    Q3    Q4
# 2024  100M  110M  95M   120M

# Specifying pivot values improves performance
# (avoids a first pass to discover distinct values)` },
      { step: 4, title: "GroupBy with Sorting and Limiting", explanation: "After aggregation, sorting and limiting give you top-N analyses. Spark's Catalyst optimiser can push limits through aggregations.", code: `from pyspark.sql.functions import sum, col, dense_rank
from pyspark.sql.window import Window

# Top 10 departments by headcount
df.groupBy("dept").count() \
  .orderBy(col("count").desc()) \
  .limit(10).show()

# Top 3 earners per department (window function — see next topic)
window = Window.partitionBy("dept").orderBy(col("salary").desc())
df.withColumn("rank", dense_rank().over(window)) \
  .filter(col("rank") <= 3) \
  .show()

# Having equivalent (filter after groupBy)
df.groupBy("dept").agg(count("*").alias("cnt")) \
  .filter(col("cnt") > 10) \
  .orderBy(col("cnt").desc()).show()` },
      { step: 5, title: "Partial Aggregation and Shuffle", explanation: "Understanding how Spark physically executes groupBy helps you tune shuffle settings.", code: `# Spark groupBy physical execution:
# Stage 1 (per partition): partial aggregation
#   → each executor computes partial sums/counts locally
# Stage 2 (after shuffle): final aggregation
#   → shuffle routes all rows for same key to same executor
#   → final aggregation on shuffled data

# Key settings
spark.conf.set("spark.sql.shuffle.partitions", "200")  # default 200
# Too few: large partitions → OOM
# Too many: small files → overhead
# Rule of thumb: total_data_GB * 1000 / 128MB

# Adaptive Query Execution (AQE) auto-tunes this
spark.conf.set("spark.sql.adaptive.enabled", True)
spark.conf.set("spark.sql.adaptive.coalescePartitions.enabled", True)

# Verify partial aggregation happened
df.groupBy("dept").count().explain()
# Look for: HashAggregate (partial) → Exchange → HashAggregate (final)` },
    ],
    keyTakeaways: [
      "agg() accepts multiple aggregate expressions — use it to scan data only once",
      "rollup() creates hierarchical subtotals; cube() creates all dimension combinations",
      "Conditional aggregation (sum(when(...))) replaces multiple filter+aggregate passes",
      "Set spark.sql.shuffle.partitions appropriately (AQE can auto-tune in Spark 3+)",
      "filter() after groupBy() is the equivalent of SQL HAVING clause",
    ],
    practiceQuestions: [
      mcq("spark-agg-1", "Which function computes hierarchical subtotals at each level of grouping (e.g., year total, then year+month total)?",
        ["cube", "rollup", "groupBy", "pivot"], 1,
        "rollup() generates subtotals at each level of the hierarchy from the rightmost column leftward, ending with a grand total."),
      coding("spark-agg-2", "Write Spark code to find the top 5 products by total revenue where total revenue > 10000, sorted descending.",
        `from pyspark.sql.functions import sum, col
# df has columns: product, amount

result = (df
    # your code
)
result.show()`,
        `from pyspark.sql.functions import sum, col

result = (df
    .groupBy("product")
    .agg(sum("amount").alias("total_revenue"))
    .filter(col("total_revenue") > 10000)
    .orderBy(col("total_revenue").desc())
    .limit(5)
)
result.show()`),
    ],
  },

  "spark::core::window-functions": {
    id: "window-functions", title: "Window Functions", courseId: "spark",
    section: "core", prev: "aggregations", next: "optimization-basics",
    introduction: "Window functions compute aggregates over a sliding 'window' of rows relative to each row, without collapsing the rows like groupBy does. They enable running totals, rankings, moving averages, and lead/lag comparisons — all in a single pass through the data.",
    realWorldAnalogy: {
      title: "Window Functions as a Moving Spotlight",
      body: "Imagine a theatre spotlight that illuminates a group of seats around each performer. For each performer, you calculate some statistic (average height of nearby people) — but every performer stays on stage. GroupBy would send performers off-stage once counted. Window functions keep everyone and let you look around each person's 'window' of neighbours.",
    },
    conceptSteps: [
      { step: 1, title: "Window Specification", explanation: "A Window is defined by partitionBy (grouping), orderBy (sort order), and optionally rowsBetween/rangeBetween (frame bounds).", code: `from pyspark.sql.window import Window
from pyspark.sql.functions import col, sum, avg, rank, dense_rank, row_number

# Partition by department, order by salary descending
window_dept = Window.partitionBy("dept").orderBy(col("salary").desc())

# Apply a window function
df.withColumn("dept_rank", rank().over(window_dept)).show()

# Window over entire dataset (no partitionBy)
window_global = Window.orderBy("hire_date")
df.withColumn("overall_rank", row_number().over(window_global)).show()

# Frame: running total within each dept, ordered by hire_date
window_running = Window.partitionBy("dept") \
                       .orderBy("hire_date") \
                       .rowsBetween(Window.unboundedPreceding, Window.currentRow)

df.withColumn("running_total", sum("salary").over(window_running)).show()` },
      { step: 2, title: "Ranking Functions", explanation: "rank(), dense_rank(), row_number(), ntile() — each handles ties differently.", code: `from pyspark.sql.functions import rank, dense_rank, row_number, ntile, percent_rank

window = Window.partitionBy("dept").orderBy(col("salary").desc())

df.withColumn("rank",        rank().over(window)) \
  .withColumn("dense_rank",  dense_rank().over(window)) \
  .withColumn("row_number",  row_number().over(window)) \
  .withColumn("ntile_4",     ntile(4).over(window)) \
  .withColumn("pct_rank",    percent_rank().over(window)) \
  .show()

# Difference between ranking functions:
# Salaries: 100, 90, 90, 80
# rank():        1, 2, 2, 4  (gap after tie)
# dense_rank():  1, 2, 2, 3  (no gap)
# row_number():  1, 2, 3, 4  (unique, arbitrary tie-breaking)

# Get top 3 per department
df.withColumn("r", dense_rank().over(window)) \
  .filter(col("r") <= 3).show()` },
      { step: 3, title: "Aggregate Window Functions", explanation: "sum, avg, max, min, count can all be used as window functions with rowsBetween/rangeBetween for moving aggregates.", code: `from pyspark.sql.functions import sum, avg, max, count
from pyspark.sql.window import Window

# Running total (cumulative sum)
w_cum = Window.partitionBy("dept").orderBy("hire_date") \
              .rowsBetween(Window.unboundedPreceding, Window.currentRow)
df.withColumn("cum_salary", sum("salary").over(w_cum)).show()

# 3-day moving average (2 preceding + current)
w_3day = Window.partitionBy("product") \
               .orderBy("sale_date") \
               .rowsBetween(-2, 0)
df.withColumn("ma3", avg("amount").over(w_3day)).show()

# Running max
df.withColumn("running_max", max("salary").over(w_cum)).show()

# Count of preceding rows per partition
w_count = Window.partitionBy("dept").orderBy("hire_date") \
                .rowsBetween(Window.unboundedPreceding, -1)
df.withColumn("seniors_before", count("*").over(w_count)).show()` },
      { step: 4, title: "Lead and Lag", explanation: "lag() accesses a previous row; lead() accesses a future row. Essential for time-series and change detection.", code: `from pyspark.sql.functions import lag, lead, col

w = Window.partitionBy("product").orderBy("sale_date")

# Previous row value
df.withColumn("prev_sales", lag("amount", 1).over(w)).show()
df.withColumn("prev_3",     lag("amount", 3, 0).over(w)).show()  # default 0 if no prev

# Next row value
df.withColumn("next_sales", lead("amount", 1).over(w)).show()

# Month-over-month change
df.withColumn("prev_amount", lag("amount", 1).over(w)) \
  .withColumn("mom_change", col("amount") - col("prev_amount")) \
  .withColumn("mom_pct",    (col("amount") - col("prev_amount")) / col("prev_amount") * 100) \
  .show()

# Detect consecutive duplicate events
df.withColumn("prev_event", lag("event_type", 1).over(w)) \
  .filter(col("event_type") != col("prev_event")).show()` },
      { step: 5, title: "first_value and last_value", explanation: "first_value and last_value return the first/last value in the window frame, useful for filling gaps or capturing boundary values.", code: `from pyspark.sql.functions import first, last

w_all = Window.partitionBy("dept") \
              .orderBy("hire_date") \
              .rowsBetween(Window.unboundedPreceding, Window.unboundedFollowing)

# First and last value in entire partition
df.withColumn("first_hired",  first("name", ignorenulls=True).over(w_all)) \
  .withColumn("latest_hired", last("name",  ignorenulls=True).over(w_all)) \
  .show()

# Forward-fill null salary (carry forward last non-null)
w_ff = Window.partitionBy("dept").orderBy("hire_date") \
             .rowsBetween(Window.unboundedPreceding, Window.currentRow)
df.withColumn("salary_filled",
    last("salary", ignorenulls=True).over(w_ff)).show()

# Difference from partition max
w_p = Window.partitionBy("dept")
df.withColumn("diff_from_max",
    col("salary") - max("salary").over(w_p)).show()` },
    ],
    keyTakeaways: [
      "Window functions compute per-row with context from surrounding rows — no row collapsing",
      "rank() has gaps after ties; dense_rank() does not; row_number() is always unique",
      "rowsBetween(unboundedPreceding, currentRow) = running/cumulative aggregate",
      "lag()/lead() access previous/next rows — essential for time-series change detection",
      "Partition wisely: window operations trigger shuffle on the partition column",
    ],
    practiceQuestions: [
      mcq("spark-win-1", "What is the difference between rank() and dense_rank() when there are tied values?",
        ["rank() gives gaps after ties; dense_rank() does not", "dense_rank() gives gaps; rank() does not", "They are identical", "rank() is for numeric, dense_rank() for strings"], 0,
        "rank() skips numbers after a tie (e.g., 1,2,2,4); dense_rank() does not (e.g., 1,2,2,3)."),
      mcq("spark-win-2", "Which window function returns the value from N rows before the current row?",
        ["lead", "lag", "first_value", "prev"], 1,
        "lag(column, N) returns the value N rows before the current row within the window partition."),
    ],
  },

  "spark::core::optimization-basics": {
    id: "optimization-basics", title: "Spark Optimization Basics", courseId: "spark",
    section: "core", prev: "window-functions", next: "shared-variables",
    introduction: "Spark optimization focuses on three areas: minimising data read (predicate/projection pushdown), minimising data shuffled (partitioning, broadcast joins), and minimising recomputation (caching). Catalyst optimizer handles much automatically; knowing when to intervene manually separates good engineers from great ones.",
    realWorldAnalogy: {
      title: "Optimization as Trip Planning",
      body: "A smart traveller books direct flights (avoid unnecessary shuffles), packs light (projection pushdown — only carry what you need), departs off-peak (repartition to avoid congestion), and stays at the airport hotel between connections (cache intermediate results). Spark optimization uses the same principles: reduce work, reduce data movement, reuse computations.",
    },
    conceptSteps: [
      { step: 1, title: "Catalyst Optimizer and Explain", explanation: "Catalyst converts your logical plan through analysis, logical optimization, physical planning, and code generation. explain() shows what Catalyst decided.", code: `# Levels of explain output
df.explain()                    # physical plan only
df.explain(True)                # all 4 plans: parsed, analyzed, optimised, physical
df.explain("formatted")         # formatted (Spark 3+, most readable)
df.explain("extended")          # equivalent to explain(True) but formatted
df.explain("cost")              # includes cost estimates from CBO

# What to look for in physical plan:
# ✓ Scan: FileScan, PushedFilters, PartitionFilters
# ✓ BroadcastHashJoin → small table broadcast working
# ✗ SortMergeJoin    → shuffle (check if broadcast possible)
# ✗ CartesianProduct → missing join condition!
# ✓ HashAggregate (partial) → local pre-aggregation working
# ✗ Exchange         → shuffle (expensive)` },
      { step: 2, title: "Predicate and Projection Pushdown", explanation: "Catalyst pushes filter predicates into the data source scan, reading only matching rows and needed columns from disk.", code: `# Projection pushdown: only read needed columns
df = spark.read.parquet("sales/")
df.select("product", "amount").filter(col("year") == 2024).explain()
# Physical plan shows: FileScan parquet [product, amount]
# → only 2 columns read, not all

# Predicate pushdown with Parquet
df.filter("year = 2024 AND month = 1").explain()
# → PartitionFilters: [isnotnull(year), (year=2024)]
# → PushedFilters: [IsNotNull(month), EqualTo(month,1)]

# Column pruning test
all_cols = spark.read.parquet("data/")
few_cols = spark.read.parquet("data/").select("id", "name")
# few_cols scans far less data

# NOT pushed down (complex predicates):
# UDFs, Python expressions in filter
# → Use built-in functions for pushdown to work` },
      { step: 3, title: "Partitioning Strategy", explanation: "The right number and type of partitions avoid both 'too few' (OOM) and 'too many' (overhead) scenarios.", code: `# Check current partition count
print(df.rdd.getNumPartitions())

# Repartition (full shuffle, balanced)
df = df.repartition(200)
df = df.repartition(200, "customer_id")  # hash on column

# Coalesce (reduce partitions, no shuffle)
df = df.coalesce(10)   # merge partitions locally — no shuffle
# Use coalesce to reduce partitions after filter (small result)
# Use repartition to balance skewed data

# Rule of thumb for shuffle partitions:
# spark.sql.shuffle.partitions = 200 (default)
# Better: total_data_size_MB / 128 ≈ partition count
# Example: 12GB data → 12000 MB / 128 = ~94 partitions → set 100

# AQE auto-tune (Spark 3+)
spark.conf.set("spark.sql.adaptive.enabled", True)
spark.conf.set("spark.sql.adaptive.coalescePartitions.enabled", True)
spark.conf.set("spark.sql.adaptive.coalescePartitions.minPartitionSize", "1MB")` },
      { step: 4, title: "Caching Strategy", explanation: "Cache DataFrames that are used multiple times in the same job. Choose the storage level based on data size and reuse frequency.", code: `from pyspark import StorageLevel

# Cache in memory (fastest, may lose data if evicted)
df.cache()  # MEMORY_AND_DISK by default

# Explicit storage level
df.persist(StorageLevel.MEMORY_ONLY)
df.persist(StorageLevel.MEMORY_AND_DISK)  # recommended
df.persist(StorageLevel.DISK_ONLY)        # large DataFrames

# Trigger cache fill
df.count()  # forces evaluation and fills cache

# Check if cached
print(df.is_cached)

# Unpersist when no longer needed
df.unpersist()

# Good caching candidates:
# • A DataFrame read from slow storage (JDBC, S3) used >once
# • Result of expensive join/aggregation used in multiple analyses
# • Training data for ML model (multiple passes)

# Bad caching:
# • DataFrames used only once (no benefit)
# • DataFrames larger than available executor memory (spills to disk → slower)` },
      { step: 5, title: "Avoiding Common Performance Pitfalls", explanation: "Five anti-patterns that kill Spark performance and how to fix them.", code: `# 1. ANTI-PATTERN: Using Python UDFs for simple operations
#    FIX: Use built-in functions
df.withColumn("x", udf(lambda x: x.upper())("name"))  # BAD: Python UDF
df.withColumn("x", upper(col("name")))                 # GOOD: built-in

# 2. ANTI-PATTERN: collect() on large data
#    FIX: write to storage instead
df.collect()                   # BAD: brings all data to driver
df.write.parquet("output/")    # GOOD: write distributed

# 3. ANTI-PATTERN: No partition filter on partitioned table
#    FIX: always filter on partition column
df.filter(year(col("ts")) == 2024)  # BAD: full scan
df.filter(col("year") == 2024)      # GOOD: partition pruning

# 4. ANTI-PATTERN: Too many small files
#    FIX: coalesce before writing
df.write.parquet("out/")                    # 200 tiny files
df.coalesce(10).write.parquet("out/")       # 10 reasonable files

# 5. ANTI-PATTERN: No caching for multi-use DataFrames
expensive_df = df.join(other_df, "key").groupBy(...).agg(...)
expensive_df.cache()
# Now use expensive_df in multiple places` },
    ],
    keyTakeaways: [
      "explain('formatted') shows what Catalyst decided — PushedFilters and BroadcastHashJoin are signs of good optimization",
      "Predicate and projection pushdown happen automatically for Parquet/ORC — use built-in functions for them to work",
      "Set spark.sql.shuffle.partitions based on data size; use AQE in Spark 3+ to auto-tune",
      "Cache DataFrames used more than once in the same job",
      "Replace Python UDFs with built-in functions wherever possible",
    ],
    practiceQuestions: [
      mcq("spark-opt-1", "Which method reduces partition count without triggering a shuffle?",
        ["repartition()", "coalesce()", "sort()", "groupBy()"], 1,
        "coalesce() merges partitions on the same executor without network shuffle. repartition() does a full shuffle."),
      mcq("spark-opt-2", "What does 'PushedFilters' in a Spark explain plan indicate?",
        ["Filters are being evaluated after data is loaded", "Filters are being pushed into the data source scan", "Filters were ignored", "Too many filters caused a performance issue"], 1,
        "PushedFilters means Spark pushed the filter predicate into the Parquet/ORC reader, scanning only matching rows."),
    ],
  },

  "spark::core::shared-variables": {
    id: "shared-variables", title: "Broadcast Variables & Accumulators", courseId: "spark",
    section: "core", prev: "optimization-basics", next: "spark-internals",
    introduction: "Spark provides two types of shared variables for efficient distributed computation. Broadcast variables efficiently share large read-only data (like lookup tables) to all executors without re-serialising per task. Accumulators provide a way to safely aggregate values from executor tasks back to the driver.",
    realWorldAnalogy: {
      title: "Broadcast Variables as a Company-Wide Email; Accumulators as Vote Tally Sheets",
      body: "A broadcast variable is like sending one company-wide email with the annual report (large document, read-only, everyone gets a copy). Without broadcast, each task gets its own copy — like printing 1000 individual copies. Accumulators are like distributed vote tally sheets: each polling station (executor) adds votes locally, and the totals are centrally aggregated — but you can only read the final tally at headquarters (driver).",
    },
    conceptSteps: [
      { step: 1, title: "Broadcast Variables", explanation: "Broadcast variables ship a read-only value to every executor once. Without them, variables referenced inside map/filter are re-serialised with every task.", code: `# Without broadcast: lookup_dict is serialised with EVERY task
lookup_dict = {"US": "United States", "UK": "United Kingdom", ...}
df.rdd.map(lambda row: lookup_dict[row["country_code"]])

# With broadcast: sent to each executor ONCE
lookup_bc = spark.sparkContext.broadcast(lookup_dict)
df.rdd.map(lambda row: lookup_bc.value[row["country_code"]])

# Broadcast a large DataFrame (join optimization)
from pyspark.sql.functions import broadcast
result = large_df.join(broadcast(small_dim), "id")

# Broadcast a lookup list
bad_ids = [123, 456, 789]
bad_ids_bc = spark.sparkContext.broadcast(set(bad_ids))

filtered = df.rdd.filter(lambda row: row["id"] not in bad_ids_bc.value)

# Destroy broadcast variable (free memory on executors)
lookup_bc.unpersist()
lookup_bc.destroy()  # removes from both driver and executors` },
      { step: 2, title: "Accumulators", explanation: "Accumulators let executor tasks add to a counter that only the driver can read. They are write-only from executors — no executor can read another's accumulator value.", code: `# Numeric accumulator (built-in)
bad_records = spark.sparkContext.accumulator(0)

def parse_record(row):
    global bad_records
    try:
        return (row["id"], float(row["amount"]))
    except:
        bad_records += 1   # safe increment from any executor
        return None

rdd = df.rdd.map(parse_record).filter(lambda x: x is not None)
rdd.count()  # trigger action

print(f"Bad records: {bad_records.value}")  # read on driver

# Long accumulator
total_bytes = spark.sparkContext.accumulator(0, "TotalBytes")

# CAVEAT: Accumulators in transformations may be double-counted
# if Spark re-executes a task (speculative execution or failure).
# Use accumulators in foreachPartition (actions) for accuracy.` },
      { step: 3, title: "Custom Accumulators", explanation: "AccumulatorParam (Python) or AccumulatorV2 (Scala/Java) let you define custom aggregation types — for example, accumulating a dictionary or a set.", code: `from pyspark import AccumulatorParam

class DictAccumulatorParam(AccumulatorParam):
    def zero(self, initial_value):
        return {}

    def addInPlace(self, v1, v2):
        for k, v in v2.items():
            v1[k] = v1.get(k, 0) + v
        return v1

# Register custom accumulator
error_counts = spark.sparkContext.accumulator({}, DictAccumulatorParam())

def process(row):
    try:
        result = float(row["amount"])
        return result
    except ValueError:
        error_counts.add({"parse_error": 1})
        return 0.0
    except Exception as e:
        error_counts.add({type(e).__name__: 1})
        return 0.0

df.rdd.map(process).count()
print(error_counts.value)  # {'parse_error': 42, 'NullPointerException': 3}` },
      { step: 4, title: "When to Use Broadcast vs Join Hint", explanation: "Both broadcast variables and the broadcast join hint distribute small data to executors. Use the right one for the right use case.", code: `# Use broadcast VARIABLE when:
# • Using RDD API (map/filter with a lookup dict)
# • Checking membership in a large set

country_map = {"US": "United States", ...}   # 5MB dict
country_bc = spark.sparkContext.broadcast(country_map)
df.rdd.map(lambda r: country_bc.value.get(r["country"], "Unknown"))

# Use broadcast JOIN HINT when:
# • Using DataFrame/SQL API
# • Joining with a small lookup table
from pyspark.sql.functions import broadcast
result = orders.join(broadcast(dim_product), "product_id")

# Automatic broadcast threshold
spark.conf.set("spark.sql.autoBroadcastJoinThreshold", 100 * 1024 * 1024)  # 100MB

# Best practice sizes:
# < 10MB  → auto-broadcast (default threshold)
# 10–100MB → use hint or raise threshold
# > 100MB  → sort-merge join (don't broadcast)` },
      { step: 5, title: "Accumulator Best Practices", explanation: "Accumulators have subtle correctness issues with re-executed tasks. Knowing when they are reliable is as important as knowing how to use them.", code: `# CORRECT use: inside foreachPartition (action)
# Actions guarantee each task runs exactly once
counter = spark.sparkContext.accumulator(0)

def write_and_count(rows):
    for row in rows:
        # write to DB
        counter.add(1)

df.foreachPartition(write_and_count)
print(f"Records written: {counter.value}")  # accurate

# RISKY use: inside a transformation (map/filter)
# Spark may re-execute tasks → accumulator double-counted
counter2 = spark.sparkContext.accumulator(0)
def risky_map(row):
    counter2.add(1)   # may be called twice!
    return row
df.rdd.map(risky_map).count()
# counter2.value may be > df.count() due to re-execution

# RULE: Use accumulators in ACTIONS (foreachPartition, foreach)
#        or accept approximate counts for diagnostic use only` },
    ],
    keyTakeaways: [
      "Broadcast variables send read-only data to each executor once — critical for large lookup tables in RDD operations",
      "The broadcast join hint (broadcast(df)) eliminates shuffle for DataFrame joins with small tables",
      "Accumulators aggregate values from executors to the driver — write-only from executors",
      "Accumulators are accurate only inside actions (foreachPartition) — transformations may cause double-counting",
      "Destroy broadcast variables when done to free executor memory",
    ],
    practiceQuestions: [
      mcq("spark-sv-1", "Why are accumulators potentially inaccurate when used inside map() transformations?",
        ["map() runs on the driver, not executors", "Spark may re-execute failed or speculative tasks, incrementing the accumulator multiple times", "Accumulators only work with RDDs, not DataFrames", "map() is not an action"], 1,
        "Spark can re-execute tasks due to failures or speculative execution. Each re-execution increments the accumulator, causing over-counting."),
      mcq("spark-sv-2", "What is the main advantage of broadcast variables over regular Python variables in RDD operations?",
        ["Broadcast variables can be modified by executors", "Broadcast variables are serialised and sent only once per executor, not once per task", "Broadcast variables are faster to compute", "Broadcast variables support lazy evaluation"], 1,
        "Without broadcast, a closure variable is serialised with EVERY task. Broadcast sends the data to each executor once and all tasks on that executor reuse it."),
    ],
  },
};

export function getSparkCoreContent(courseId, section, topicId) {
  return SPARK_CORE_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
