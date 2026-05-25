function mcq(id, question, options, answerIndex, explanation) {
  return { type: "mcq", id, question, options, answerIndex, explanation };
}
function coding(id, question, starterCode, sampleSolution) {
  return { type: "coding", id, question, starterCode, sampleSolution };
}

const introsBigData = {
  id: "intro-big-data",
  title: "Introduction to Big Data",
  courseId: "spark",
  section: "basics",
  prev: null,
  next: "intro-spark",
  introduction:
    "Big Data refers to datasets so large and complex that traditional data processing tools cannot handle them efficiently. The explosion of digital information from social media, IoT devices, transactions, and logs has forced a rethinking of how data is stored, processed, and analyzed. Understanding Big Data fundamentals is essential before diving into tools like Apache Spark.",
  realWorldAnalogy: {
    title: "A City's Traffic System",
    body: "Imagine a small town where a single traffic officer can manage all intersections manually. As the town grows into a mega-city with millions of cars, that single officer is completely overwhelmed. Big Data is like the mega-city's traffic — volume, speed, and variety of vehicles (data) exceed what any single traditional system can manage. You need distributed sensors, automated systems, and real-time analytics — that's exactly what Big Data platforms provide.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "What is Big Data?",
      explanation:
        "Big Data refers to extremely large datasets that cannot be processed using traditional database or computing tools within an acceptable timeframe. It is not just about size — it encompasses the challenges of storing, managing, and analyzing data that arrives fast, in many forms, and at massive scale. Big Data technologies are designed to distribute this work across many machines working in parallel.",
      code: `# Big Data is characterized by data that is:
# - Too large for a single machine to store
# - Arriving too fast for traditional databases to ingest
# - Coming in too many formats for a single schema to capture

# Examples of Big Data sources:
# Social media: 500 million tweets/day, billions of Facebook posts
# IoT sensors: billions of connected devices sending continuous readings
# E-commerce: clickstreams, transactions, inventory updates in real time
# Healthcare: genomic sequences, medical imaging, patient records
# Finance: stock tick data, fraud detection signals, trading logs`,
    },
    {
      step: 2,
      title: "The 3 Vs and Beyond (5 Vs)",
      explanation:
        "The original 3 Vs of Big Data — Volume, Velocity, and Variety — were coined by Gartner analyst Doug Laney in 2001. Over time, two more Vs were added: Veracity (trustworthiness of data) and Value (the business insight extracted). Together these 5 Vs define the full challenge of Big Data. Each V demands a different design consideration in your data architecture.",
      code: `# The 5 Vs of Big Data

# 1. VOLUME — Scale of data
#    Example: A single autonomous vehicle generates 4TB of data per day
#    Challenge: Storage and processing at petabyte/exabyte scale

# 2. VELOCITY — Speed of data generation and processing
#    Example: NYSE processes 1 million trades per second
#    Challenge: Real-time or near-real-time ingestion and analytics

# 3. VARIETY — Different forms of data
#    Structured:   SQL tables, CSV, Excel spreadsheets
#    Semi-structured: JSON, XML, Avro, Parquet
#    Unstructured: Images, videos, audio, free text, logs

# 4. VERACITY — Trustworthiness and accuracy
#    Example: Social media data contains noise, duplicates, spam
#    Challenge: Data quality, cleansing, and validation pipelines

# 5. VALUE — Extracting business insight
#    Example: Identifying fraud patterns saves millions of dollars
#    Challenge: Turning raw data into actionable decisions`,
    },
    {
      step: 3,
      title: "Structured vs Unstructured Data",
      explanation:
        "Structured data has a predefined schema — rows and columns in a relational database. Unstructured data has no fixed format — emails, videos, social posts, sensor readings. Semi-structured data is in between — it has some organizational tags (like JSON keys) but no strict schema enforcement. The majority of enterprise data today is unstructured or semi-structured, which is why flexible Big Data platforms are critical.",
      code: `# STRUCTURED DATA
# - Stored in relational databases (MySQL, PostgreSQL, Oracle)
# - Fixed schema: every row has the same columns
# - Easy to query with SQL
# Example: Customer table
# | id | name        | email              | signup_date |
# |----|-------------|--------------------|-------------|
# | 1  | Alice Smith | alice@example.com  | 2024-01-15  |

# SEMI-STRUCTURED DATA
# - No fixed schema but has tags/keys
# - JSON, XML, Avro, Parquet, YAML
import json
user_event = {
    "user_id": 42,
    "event": "page_view",
    "page": "/products/shoes",
    "timestamp": "2024-03-10T14:23:00Z",
    "metadata": {"browser": "Chrome", "country": "US"}
}

# UNSTRUCTURED DATA
# - No predefined structure at all
# - Text documents, images, audio, video, log files
# Example log line:
# 2024-03-10 14:23:01 ERROR [AuthService] Failed login attempt for user@example.com from IP 192.168.1.5`,
    },
    {
      step: 4,
      title: "Traditional Systems Limitations",
      explanation:
        "Traditional RDBMS and single-machine processing hit hard limits with Big Data. They cannot scale horizontally across commodity servers, they struggle with unstructured data, and batch-only processing cannot meet real-time demands. These limitations drove the creation of Hadoop, and later Spark, which were built from the ground up for distributed, fault-tolerant, scalable processing across commodity hardware clusters.",
      code: `# TRADITIONAL SYSTEMS vs BIG DATA SYSTEMS
# ┌─────────────────────┬──────────────────────┬──────────────────────┐
# │ Characteristic      │ Traditional RDBMS    │ Big Data Platform    │
# ├─────────────────────┼──────────────────────┼──────────────────────┤
# │ Data Volume         │ GBs to low TBs       │ TBs to Exabytes      │
# │ Scalability         │ Vertical (bigger box)│ Horizontal (more nodes)│
# │ Data Types          │ Structured only      │ All types            │
# │ Schema              │ Schema-on-write      │ Schema-on-read       │
# │ Processing Model    │ ACID transactions    │ Batch + Streaming    │
# │ Fault Tolerance     │ Replication/failover │ Built-in replication │
# │ Cost                │ Expensive licenses   │ Commodity hardware   │
# │ Query Language      │ SQL only             │ SQL + APIs + ML      │
# │ Processing Speed    │ Fast for small data  │ Fast for huge data   │
# │ Example             │ Oracle, SQL Server   │ Hadoop, Spark, Flink │
# └─────────────────────┴──────────────────────┴──────────────────────┘

# Why traditional systems FAIL at Big Data:
# 1. Single-node bottleneck — one server cannot hold petabytes
# 2. No horizontal scaling — adding RAM/CPU has physical limits
# 3. Rigid schema — cannot handle evolving JSON/log formats
# 4. Disk I/O bound — reading TB files from one disk is too slow
# 5. No streaming — designed for batch inserts, not millions/sec`,
    },
  ],
  keyTakeaways: [
    "Big Data is defined by the 5 Vs: Volume, Velocity, Variety, Veracity, and Value",
    "Structured data has fixed schema (tables); unstructured data has no fixed format (text, images, logs)",
    "Traditional RDBMS cannot scale horizontally and cannot process petabyte-scale data efficiently",
    "Big Data platforms distribute storage and computation across commodity hardware clusters",
    "The majority of real-world data today is unstructured or semi-structured",
  ],
  practiceQuestions: [
    mcq(
      "bd-mcq-1",
      "Which of the 5 Vs refers to the trustworthiness and accuracy of data?",
      ["Volume", "Velocity", "Veracity", "Variety"],
      2,
      "Veracity refers to the trustworthiness, accuracy, and quality of data. Big Data often contains noise, duplicates, and inaccurate records that must be addressed before analysis."
    ),
    mcq(
      "bd-mcq-2",
      "Which type of data has NO predefined structure?",
      ["Structured data", "Semi-structured data", "Unstructured data", "Relational data"],
      2,
      "Unstructured data — such as images, videos, audio files, and free text — has no predefined schema or format. It is the most common form of Big Data and cannot be stored in traditional relational tables without transformation."
    ),
    mcq(
      "bd-mcq-3",
      "What is the primary limitation of traditional RDBMS in Big Data contexts?",
      [
        "They only support SQL queries",
        "They cannot scale horizontally across commodity servers",
        "They do not support ACID transactions",
        "They cannot store structured data",
      ],
      1,
      "Traditional RDBMS scale vertically (adding more RAM/CPU to one machine) but cannot easily scale horizontally across hundreds of commodity servers. Big Data platforms like Hadoop and Spark are designed specifically for horizontal scaling."
    ),
    mcq(
      "bd-mcq-4",
      "JSON data with flexible keys but no strict schema enforcement is an example of:",
      ["Structured data", "Unstructured data", "Semi-structured data", "Relational data"],
      2,
      "JSON, XML, and Avro are semi-structured formats — they have organizational tags or keys providing some structure, but they do not enforce a rigid schema like a relational table. Fields can be optional, nested, or vary between records."
    ),
    coding(
      "bd-coding-1",
      "Write a Python function `classify_data_source(source_type)` that takes a string ('sql_table', 'json_log', 'video_file', 'csv_file', 'xml_feed') and returns a tuple of (data_type, recommended_storage) where data_type is 'structured', 'semi-structured', or 'unstructured', and recommended_storage is a brief string.",
      `def classify_data_source(source_type):
    # Your code here
    pass

# Test cases
print(classify_data_source("sql_table"))   # ('structured', ...)
print(classify_data_source("json_log"))    # ('semi-structured', ...)
print(classify_data_source("video_file"))  # ('unstructured', ...)`,
      `def classify_data_source(source_type):
    classifications = {
        "sql_table":  ("structured",      "Relational DB (MySQL/PostgreSQL)"),
        "csv_file":   ("structured",      "Relational DB or Data Warehouse"),
        "json_log":   ("semi-structured", "NoSQL DB (MongoDB) or Data Lake"),
        "xml_feed":   ("semi-structured", "NoSQL DB or Hadoop HDFS"),
        "video_file": ("unstructured",    "Object Storage (S3/HDFS/Azure Blob)"),
    }
    return classifications.get(source_type, ("unknown", "evaluate manually"))

print(classify_data_source("sql_table"))   # ('structured', 'Relational DB (MySQL/PostgreSQL)')
print(classify_data_source("json_log"))    # ('semi-structured', 'NoSQL DB (MongoDB) or Data Lake')
print(classify_data_source("video_file"))  # ('unstructured', 'Object Storage (S3/HDFS/Azure Blob)')`
    ),
  ],
};

const introSpark = {
  id: "intro-spark",
  title: "Introduction to Apache Spark",
  courseId: "spark",
  section: "basics",
  prev: "intro-big-data",
  next: "spark-components",
  introduction:
    "Apache Spark is an open-source, distributed computing framework designed for fast, general-purpose cluster computing. Created in 2009 at UC Berkeley's AMPLab by Matei Zaharia and his team, Spark was designed to overcome the performance limitations of Hadoop MapReduce by keeping data in memory across operations. It can process data 10 to 100 times faster than MapReduce for many workloads, and supports batch processing, real-time streaming, machine learning, and graph processing — all from a single unified engine.",
  realWorldAnalogy: {
    title: "A Restaurant Kitchen vs an Assembly Line",
    body: "Hadoop MapReduce is like a slow assembly line where every completed dish must be written to a notepad (disk) before the next step can begin — even if the next step is immediately needed. Apache Spark is like a modern restaurant kitchen where chefs (executors) pass dishes directly between stations in memory, only writing to paper (disk) when the final dish is ready or when they run out of counter space. The result: the kitchen processes orders much faster, and the same kitchen team can also handle catering (batch), live events (streaming), recipe optimization (ML), and menu planning (graph analysis).",
  },
  conceptSteps: [
    {
      step: 1,
      title: "What is Apache Spark?",
      explanation:
        "Apache Spark is a unified analytics engine for large-scale data processing. It provides high-level APIs in Java, Scala, Python, and R, and an optimized engine that supports general execution graphs. Spark's key innovation is in-memory computing — intermediate results stay in RAM between pipeline stages instead of being written to and read from disk as in MapReduce. This makes iterative algorithms (like machine learning) dramatically faster.",
      code: `# Apache Spark key facts:
# - Created: 2009, UC Berkeley AMPLab by Matei Zaharia
# - Open-sourced: 2010
# - Apache top-level project: 2014
# - Language APIs: Python (PySpark), Scala, Java, R, SQL
# - Current stable version: Spark 3.x

# Spark's four main capabilities:
# 1. Batch Processing    — process huge files/datasets at rest
# 2. Stream Processing   — process data as it arrives (micro-batches)
# 3. Machine Learning    — MLlib for scalable ML pipelines
# 4. Graph Processing    — GraphX for graph-parallel computation

# Spark runs on:
# - Local mode (single machine, development)
# - Hadoop YARN (most common in enterprise)
# - Apache Mesos
# - Kubernetes
# - Standalone cluster mode`,
    },
    {
      step: 2,
      title: "Why Spark Over Hadoop MapReduce?",
      explanation:
        "Hadoop MapReduce writes intermediate data to HDFS (disk) between every map and reduce stage. For a multi-step ML algorithm that needs 100 iterations, this means 100 disk reads and 100 disk writes. Spark keeps intermediate results in RAM (RDDs cached in memory), reducing disk I/O dramatically. For iterative workloads, Spark is 100x faster than MapReduce. For one-pass batch jobs, it is typically 10x faster due to better pipelining and avoiding disk serialization overhead.",
      code: `# Hadoop MapReduce execution model (slow):
# Step 1: Read from HDFS disk  →  Map  →  Write to HDFS disk
# Step 2: Read from HDFS disk  →  Reduce  →  Write to HDFS disk
# Step 3: Read from HDFS disk  →  Map  →  Write to HDFS disk
# ... repeated for every iteration

# Apache Spark execution model (fast):
# Load data from HDFS into RAM once
# Step 1: Transform in RAM  →  (stays in RAM)
# Step 2: Transform in RAM  →  (stays in RAM)
# Step 3: Transform in RAM  →  (stays in RAM)
# ... all iterations in memory, write final result to disk once

# Performance comparison:
# ┌──────────────────────┬─────────────────┬──────────────────┐
# │ Workload             │ MapReduce       │ Spark            │
# ├──────────────────────┼─────────────────┼──────────────────┤
# │ Logistic Regression  │ ~110 seconds    │ ~0.96 seconds    │
# │ (10 iterations)      │ (disk I/O)      │ (in-memory)      │
# │ Batch word count     │ Baseline        │ ~10x faster      │
# │ K-means clustering   │ Very slow       │ ~100x faster     │
# └──────────────────────┴─────────────────┴──────────────────┘`,
    },
    {
      step: 3,
      title: "Spark vs Hadoop MapReduce Comparison",
      explanation:
        "Beyond speed, Spark offers a much richer API than MapReduce. MapReduce forces every problem into map and reduce steps, which is unnatural for complex pipelines. Spark provides dozens of high-level operators (filter, join, groupBy, etc.) and supports SQL, streaming, ML, and graph processing in one framework. Spark also supports interactive queries via the Spark shell or notebooks, whereas MapReduce must be compiled and submitted as a JAR.",
      code: `# SPARK vs HADOOP MAPREDUCE
# ┌───────────────────┬───────────────────────┬─────────────────────────┐
# │ Feature           │ Hadoop MapReduce       │ Apache Spark            │
# ├───────────────────┼───────────────────────┼─────────────────────────┤
# │ Processing Speed  │ Slow (disk I/O)        │ Fast (in-memory)        │
# │ Ease of Use       │ Verbose Java code      │ Concise Python/Scala    │
# │ Data Processing   │ Batch only             │ Batch + Stream + ML     │
# │ Iterative Jobs    │ Very slow              │ 100x faster             │
# │ Fault Tolerance   │ Replication (3 copies) │ RDD lineage graph       │
# │ Language Support  │ Java primarily         │ Python, Scala, R, Java  │
# │ Interactive Mode  │ Not supported          │ Spark shell/notebooks   │
# │ Latency           │ Minutes to hours       │ Seconds to minutes      │
# │ Memory Usage      │ Low (disk-based)       │ Higher (in-memory)      │
# │ Setup Complexity  │ Complex                │ Simpler with PySpark    │
# │ SQL Support       │ Hive (external)        │ Spark SQL (built-in)    │
# └───────────────────┴───────────────────────┴─────────────────────────┘`,
    },
    {
      step: 4,
      title: "First PySpark Program",
      explanation:
        "PySpark is the Python API for Apache Spark. Every Spark application starts with a SparkSession (Spark 2.0+), which is the single entry point for all Spark functionality. The SparkSession replaces the older SparkContext, SQLContext, and HiveContext. Once you have a SparkSession, you can read data, create DataFrames or RDDs, run SQL queries, and use MLlib — all from a unified interface.",
      code: `# Install PySpark: pip install pyspark

from pyspark.sql import SparkSession

# Create a SparkSession — entry point for all Spark operations
spark = SparkSession.builder \\
    .appName("WordCountDemo") \\
    .master("local[*]") \\
    .getOrCreate()

# Access the underlying SparkContext
sc = spark.sparkContext
sc.setLogLevel("ERROR")  # Reduce verbose logging

# Classic word count using RDD API
text_data = [
    "Apache Spark is a fast and general engine",
    "Spark provides APIs in Python Scala Java and R",
    "Spark is much faster than Hadoop MapReduce",
]

# Create an RDD from a Python list
rdd = sc.parallelize(text_data)

# Word count pipeline:
# 1. Split each line into words (flatMap)
# 2. Map each word to (word, 1)
# 3. Sum counts per word (reduceByKey)
word_counts = (
    rdd
    .flatMap(lambda line: line.lower().split(" "))
    .map(lambda word: (word, 1))
    .reduceByKey(lambda a, b: a + b)
    .sortBy(lambda pair: pair[1], ascending=False)
)

# Collect results to the driver (triggers execution)
results = word_counts.collect()
for word, count in results:
    print(f"\${word}: \${count}")

# Stop the SparkSession when done
spark.stop()`,
    },
  ],
  keyTakeaways: [
    "Apache Spark was created in 2009 at UC Berkeley by Matei Zaharia and open-sourced in 2010",
    "Spark keeps intermediate data in memory, making it 10-100x faster than Hadoop MapReduce",
    "Spark supports batch processing, streaming, machine learning, and graph processing in one engine",
    "PySpark is the Python API; every program starts with SparkSession.builder.getOrCreate()",
    "Spark supports Python, Scala, Java, and R, and runs on YARN, Mesos, Kubernetes, or standalone",
  ],
  practiceQuestions: [
    mcq(
      "spark-intro-mcq-1",
      "Where and when was Apache Spark originally created?",
      [
        "Google, 2004",
        "UC Berkeley AMPLab, 2009",
        "Apache Software Foundation, 2014",
        "LinkedIn, 2011",
      ],
      1,
      "Apache Spark was created in 2009 at UC Berkeley's AMPLab by Matei Zaharia and colleagues. It was open-sourced in 2010 and became an Apache top-level project in 2014."
    ),
    mcq(
      "spark-intro-mcq-2",
      "What is the primary reason Spark is faster than Hadoop MapReduce for iterative algorithms?",
      [
        "Spark uses more CPU cores",
        "Spark writes intermediate results to SSDs instead of HDDs",
        "Spark keeps intermediate results in memory between pipeline stages",
        "Spark uses a more efficient file compression algorithm",
      ],
      2,
      "Spark's key innovation is in-memory computing. Intermediate results from transformations are stored in RAM (as RDDs or cached DataFrames) rather than being written to and read from disk between stages, as MapReduce does. This eliminates expensive disk I/O for iterative workloads."
    ),
    mcq(
      "spark-intro-mcq-3",
      "Which class is the unified entry point for all Spark 2.x+ operations?",
      ["SparkContext", "SparkSession", "SQLContext", "HiveContext"],
      1,
      "SparkSession (introduced in Spark 2.0) is the unified entry point that consolidates SparkContext, SQLContext, and HiveContext into one object. It provides access to all Spark functionality including DataFrames, SQL, streaming, and MLlib."
    ),
    mcq(
      "spark-intro-mcq-4",
      "Which of the following does Apache Spark NOT natively support?",
      [
        "Batch processing of large files",
        "Real-time stream processing",
        "Machine learning pipelines",
        "ACID transactions on relational tables (like Oracle)",
      ],
      3,
      "Spark does not provide full ACID transaction semantics on relational tables the way Oracle or PostgreSQL do. However, Delta Lake (built on Spark) adds ACID support. Spark natively supports batch processing (core RDD/DataFrame API), streaming (Structured Streaming), and ML (MLlib)."
    ),
    coding(
      "spark-intro-coding-1",
      "Write a PySpark program that creates a SparkSession, creates an RDD from the list of numbers 1 through 20, then computes and prints: (1) the count of even numbers, (2) the sum of all numbers, and (3) the maximum value.",
      `from pyspark.sql import SparkSession

# Create SparkSession
spark = SparkSession.builder \\
    .appName("NumberStats") \\
    .master("local[*]") \\
    .getOrCreate()

sc = spark.sparkContext

# Create RDD from numbers 1-20
numbers_rdd = sc.parallelize(range(1, 21))

# TODO: compute even count, total sum, and max value
# Print results

spark.stop()`,
      `from pyspark.sql import SparkSession

spark = SparkSession.builder \\
    .appName("NumberStats") \\
    .master("local[*]") \\
    .getOrCreate()

sc = spark.sparkContext
sc.setLogLevel("ERROR")

numbers_rdd = sc.parallelize(range(1, 21))

# Count of even numbers
even_count = numbers_rdd.filter(lambda x: x % 2 == 0).count()

# Sum of all numbers
total_sum = numbers_rdd.reduce(lambda a, b: a + b)

# Maximum value
max_value = numbers_rdd.max()

print(f"Even count: \${even_count}")   # 10
print(f"Total sum:  \${total_sum}")    # 210
print(f"Max value:  \${max_value}")    # 20

spark.stop()`
    ),
  ],
};

const sparkComponents = {
  id: "spark-components",
  title: "Spark Components",
  courseId: "spark",
  section: "basics",
  prev: "intro-spark",
  next: "spark-architecture",
  introduction:
    "Apache Spark is not a single tool but an ecosystem of tightly integrated components built on top of Spark Core. Each component addresses a different data processing need: Spark SQL handles structured data and SQL queries, Spark Streaming handles real-time data, MLlib handles machine learning, and GraphX handles graph computation. This unified stack means you use one cluster, one deployment, and one set of APIs for all your data needs.",
  realWorldAnalogy: {
    title: "A Swiss Army Knife",
    body: "Traditional Big Data required a separate tool for every job — Hive for SQL, Storm for streaming, Mahout for ML, Giraph for graphs. Managing four clusters, four codebases, and four sets of expertise was expensive. Apache Spark is like a Swiss Army knife: one compact tool with a blade (Spark Core), a saw (Spark SQL), scissors (Streaming), a screwdriver (MLlib), and a file (GraphX). You carry one tool and switch between functions as needed — no extra baggage.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Spark Core — The Foundation",
      explanation:
        "Spark Core is the base engine underlying all other Spark components. It provides distributed task dispatching, scheduling, and basic I/O functionalities. The primary abstraction in Spark Core is the RDD (Resilient Distributed Dataset) — an immutable, partitioned, fault-tolerant distributed collection. All higher-level APIs (DataFrames, Datasets, Streaming) ultimately compile down to RDD operations on Spark Core.",
      code: `# Spark Core — RDD API (lowest-level Spark abstraction)
from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("CoreDemo").master("local[*]").getOrCreate()
sc = spark.sparkContext  # SparkContext is the handle to Spark Core

# RDD creation
rdd = sc.parallelize([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])

# Core RDD operations
squared = rdd.map(lambda x: x ** 2)
evens   = rdd.filter(lambda x: x % 2 == 0)
total   = rdd.reduce(lambda a, b: a + b)

print("Squared:", squared.collect())   # [1, 4, 9, 16, 25, ...]
print("Evens:",   evens.collect())     # [2, 4, 6, 8, 10]
print("Sum:",     total)               # 55`,
    },
    {
      step: 2,
      title: "Spark SQL — Structured Data and DataFrames",
      explanation:
        "Spark SQL allows querying structured and semi-structured data using SQL syntax or the DataFrame/Dataset API. DataFrames are distributed tables with named columns — similar to pandas DataFrames but distributed across a cluster. Spark SQL uses the Catalyst optimizer to automatically optimize query execution plans, often making DataFrame operations faster than hand-written RDD code. It supports reading from Parquet, JSON, CSV, Avro, ORC, Hive, JDBC, and Delta Lake.",
      code: `# Spark SQL — DataFrame API and SQL queries
from pyspark.sql import SparkSession
from pyspark.sql.functions import col, avg, count

spark = SparkSession.builder.appName("SQLDemo").master("local[*]").getOrCreate()

data = [("Alice", "Engineering", 95000),
        ("Bob",   "Marketing",   72000),
        ("Carol", "Engineering", 105000),
        ("Dave",  "Marketing",   68000)]

df = spark.createDataFrame(data, ["name", "dept", "salary"])

# DataFrame API
df.filter(col("salary") > 80000).show()

# Group and aggregate
df.groupBy("dept").agg(avg("salary").alias("avg_salary"),
                       count("*").alias("headcount")).show()

# SQL API
df.createOrReplaceTempView("employees")
spark.sql("""
    SELECT dept, AVG(salary) as avg_sal
    FROM employees
    GROUP BY dept
    ORDER BY avg_sal DESC
""").show()`,
    },
    {
      step: 3,
      title: "Spark Streaming — Real-Time Processing",
      explanation:
        "Structured Streaming (modern API) enables processing of live data streams. It treats a stream as an unbounded table that grows continuously — you write the same DataFrame/SQL code and Spark handles the incremental execution. It supports sources like Kafka, Kinesis, socket, and file directories, with exactly-once fault tolerance guarantees.",
      code: `# Structured Streaming — word count from a socket stream
from pyspark.sql import SparkSession
from pyspark.sql.functions import explode, split

spark = SparkSession.builder.appName("StreamDemo").master("local[*]").getOrCreate()

# Read streaming data from a TCP socket
lines = spark.readStream \\
    .format("socket") \\
    .option("host", "localhost") \\
    .option("port", 9999) \\
    .load()

# Same DataFrame transformations as batch
words = lines.select(explode(split(lines.value, " ")).alias("word"))
word_counts = words.groupBy("word").count()

# Write streaming results to console
query = word_counts.writeStream \\
    .outputMode("complete") \\
    .format("console") \\
    .start()

query.awaitTermination()`,
    },
    {
      step: 4,
      title: "MLlib, GraphX, and the Unified Stack",
      explanation:
        "MLlib is Spark's scalable machine learning library offering classification, regression, clustering, collaborative filtering, and feature engineering — all distributed. GraphX is Spark's API for graph-parallel computation (PageRank, connected components). Together with Spark Core, SQL, and Streaming, these form a unified stack where a single Spark application can ingest streaming data, store it as a DataFrame, train an ML model, and analyze a social graph — all in one job.",
      code: `# Which Python import corresponds to each Spark component:

# 1. SPARK CORE — RDD operations
from pyspark import SparkContext

# 2. SPARK SQL — DataFrames, SQL
from pyspark.sql import SparkSession
from pyspark.sql.functions import col, avg, explode

# 3. SPARK STREAMING — real-time data
from pyspark.streaming import StreamingContext  # legacy DStream API
# Modern: use SparkSession with readStream

# 4. MLLIB — machine learning
from pyspark.ml.classification import LogisticRegression
from pyspark.ml.regression import LinearRegression
from pyspark.ml.clustering import KMeans
from pyspark.ml.feature import VectorAssembler, StandardScaler
from pyspark.ml import Pipeline

# 5. GRAPHX — graph processing
# Python uses GraphFrames library: pip install graphframes
from graphframes import GraphFrame`,
    },
  ],
  keyTakeaways: [
    "Spark Core provides the RDD abstraction and distributed execution engine underlying all components",
    "Spark SQL / DataFrames use the Catalyst optimizer and support SQL queries on distributed data",
    "Structured Streaming treats live data as an unbounded table, using the same DataFrame API as batch",
    "MLlib provides distributed ML algorithms; GraphFrames handles graph processing in Python",
    "All components share one cluster and one SparkSession, eliminating multi-cluster complexity",
  ],
  practiceQuestions: [
    mcq(
      "sc-mcq-1",
      "Which Spark component provides the RDD abstraction and is the foundation for all other components?",
      ["Spark SQL", "Spark Streaming", "Spark Core", "MLlib"],
      2,
      "Spark Core is the base engine that provides distributed task scheduling, fault tolerance, and the RDD abstraction. All higher-level components are built on top of Spark Core."
    ),
    mcq(
      "sc-mcq-2",
      "What optimizer does Spark SQL use to automatically improve DataFrame query plans?",
      ["Query Planner", "Catalyst Optimizer", "Tungsten Engine", "DAG Scheduler"],
      1,
      "Spark SQL uses the Catalyst optimizer, which analyzes and transforms logical query plans into optimized physical execution plans using predicate pushdown, column pruning, and join reordering."
    ),
    mcq(
      "sc-mcq-3",
      "In Structured Streaming, how does Spark conceptually model a live data stream?",
      [
        "As a queue of messages",
        "As a continuous file being appended to",
        "As an unbounded table that grows as new data arrives",
        "As a series of disconnected RDDs",
      ],
      2,
      "Structured Streaming models a live stream as an unbounded table. New data is appended as new rows, allowing developers to write the same DataFrame/SQL transformations as batch processing."
    ),
    mcq(
      "sc-mcq-4",
      "Which import is used to build machine learning pipelines in PySpark's modern ML API?",
      [
        "from pyspark.ml import Pipeline",
        "from pyspark.core import MLPipeline",
        "from pyspark.mllib import Pipeline",
        "from pyspark.sql.ml import Pipeline",
      ],
      0,
      "The pyspark.ml package (DataFrame-based ML API) contains the Pipeline class. The older pyspark.mllib (RDD-based) is in maintenance mode. pyspark.ml is the recommended API."
    ),
    coding(
      "sc-coding-1",
      "Create a PySpark DataFrame from a list of (product, category, price) tuples. Use the DataFrame API to: (1) filter products with price > 50, (2) compute average price per category.",
      `from pyspark.sql import SparkSession
from pyspark.sql.functions import col, avg

spark = SparkSession.builder.appName("Products").master("local[*]").getOrCreate()

products = [
    ("Laptop", "Electronics", 999),
    ("Mouse",  "Electronics", 29),
    ("Desk",   "Furniture",   350),
    ("Chair",  "Furniture",   125),
    ("Pen",    "Stationery",  2),
]

# TODO: create DataFrame, filter > 50, avg per category
spark.stop()`,
      `from pyspark.sql import SparkSession
from pyspark.sql.functions import col, avg

spark = SparkSession.builder.appName("Products").master("local[*]").getOrCreate()
spark.sparkContext.setLogLevel("ERROR")

products = [
    ("Laptop", "Electronics", 999),
    ("Mouse",  "Electronics", 29),
    ("Desk",   "Furniture",   350),
    ("Chair",  "Furniture",   125),
    ("Pen",    "Stationery",  2),
]

df = spark.createDataFrame(products, ["product", "category", "price"])

print("Products over 50:")
df.filter(col("price") > 50).show()

print("Average price per category:")
df.groupBy("category").agg(avg("price").alias("avg_price")).show()

spark.stop()`
    ),
  ],
};

const sparkArchitecture = {
  id: "spark-architecture",
  title: "Spark Architecture",
  courseId: "spark",
  section: "basics",
  prev: "spark-components",
  next: "spark-setup",
  introduction:
    "Understanding Spark's architecture is key to writing efficient distributed programs. Spark follows a master-worker architecture: a single Driver Program coordinates the work, while multiple Executors on worker nodes do the actual computation. A Cluster Manager (YARN, Mesos, Kubernetes, or Spark Standalone) allocates resources. Spark models computation as a DAG (Directed Acyclic Graph) of stages and tasks, enabling it to optimize and parallelize execution automatically.",
  realWorldAnalogy: {
    title: "A Movie Production Studio",
    body: "The Driver is the film director — it holds the script (your Spark program), breaks it into scenes (stages), and assigns scenes to actors (executors). The Cluster Manager is the studio executive who allocates budgets (CPU/RAM) and decides which soundstages (worker nodes) are available. Each actor (executor) performs their scenes (tasks) in parallel on their assigned soundstage (worker node). The director never acts — they only coordinate. If one actor fails mid-scene, the director can reassign that scene to another actor (fault tolerance via RDD lineage).",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Driver Program and SparkSession",
      explanation:
        "The Driver Program is the process that runs your main() function (or Python script). It contains the SparkContext/SparkSession, which is responsible for: converting your code into a logical plan, optimizing it into a physical plan (DAG of stages/tasks), negotiating resources with the Cluster Manager, and distributing tasks to Executors. The Driver collects results and reports status. It runs on one node — typically the machine where you run spark-submit.",
      code: `# The Driver is YOUR Python/Scala program.
# SparkSession is the Driver's connection to the Spark cluster.

from pyspark.sql import SparkSession

# Creating SparkSession = starting the Driver
spark = SparkSession.builder \\
    .appName("ArchDemo")       \\
    .master("local[4]")        \\  # local[4] = 4 threads on this machine
    .config("spark.executor.memory", "2g") \\
    .config("spark.executor.cores", "2")   \\
    .getOrCreate()

# The Driver holds SparkContext
sc = spark.sparkContext
print("Application ID:", sc.applicationId)
print("Master:",         sc.master)
print("Default parallelism:", sc.defaultParallelism)

# Everything you write below is the Driver program.
# It sends TASKS to Executors — it does not process data itself.`,
    },
    {
      step: 2,
      title: "Executors and Worker Nodes",
      explanation:
        "Executors are JVM processes launched on Worker Nodes. Each Executor is allocated a fixed amount of CPU cores and memory at job start. Executors run Tasks sent by the Driver and store intermediate data (RDD partitions) either in memory or on disk for caching. Executors also report task status back to the Driver. If an Executor fails, the Driver re-schedules its tasks on another Executor — this is how Spark achieves fault tolerance.",
      code: `# Executor memory configuration in SparkSession:
spark = SparkSession.builder \\
    .appName("ExecutorDemo") \\
    .master("spark://master-host:7077") \\
    .config("spark.executor.instances", "4")   \\  # 4 executor JVMs
    .config("spark.executor.cores",    "3")    \\  # 3 CPU cores each
    .config("spark.executor.memory",   "4g")   \\  # 4 GB RAM each
    .config("spark.driver.memory",     "2g")   \\  # Driver gets 2 GB
    .getOrCreate()

# Total cluster capacity used:
# Executors: 4 instances x 3 cores x 4 GB = 12 cores, 16 GB RAM
# Driver:    1 instance  x 1 core  x 2 GB =  1 core,   2 GB RAM

# Each executor can run up to 3 parallel tasks (one per core).
# Total parallelism = 4 executors x 3 cores = 12 simultaneous tasks.`,
    },
    {
      step: 3,
      title: "DAG, Stages, and Tasks",
      explanation:
        "When you call an Action (like collect() or count()), Spark builds a DAG (Directed Acyclic Graph) of all the transformations needed to compute the result. The DAG Scheduler divides the DAG into Stages at shuffle boundaries (wide transformations like groupBy or reduceByKey require data to move between partitions). Each Stage is divided into Tasks — one Task per partition. Tasks are the smallest unit of work, executed by one thread in one Executor.",
      code: `# DAG visualization (conceptual comments):
#
# Your code:
rdd = sc.textFile("data.txt")          # Stage boundary: read
words = rdd.flatMap(lambda l: l.split())  # Narrow transform (same stage)
pairs = words.map(lambda w: (w, 1))       # Narrow transform (same stage)
counts = pairs.reduceByKey(lambda a,b: a+b)  # WIDE transform = new Stage
result = counts.sortByKey()               # WIDE transform = new Stage
result.collect()                          # ACTION — triggers DAG execution
#
# DAG breakdown:
# Stage 1: textFile → flatMap → map    (narrow, no shuffle)
#           Tasks: one per file partition
# Stage 2: reduceByKey                 (wide, shuffle required)
#           Tasks: one per output partition
# Stage 3: sortByKey                   (wide, shuffle required)
#           Tasks: one per partition
#
# You can view the DAG in Spark UI at http://localhost:4040`,
    },
    {
      step: 4,
      title: "Cluster Manager and Job Execution Flow",
      explanation:
        "The Cluster Manager is an external service that manages resources across the cluster. Spark supports four cluster managers: Local (for development), Standalone (Spark's own), YARN (Hadoop's resource manager), and Kubernetes. The complete job execution flow is: (1) Driver starts and contacts Cluster Manager, (2) Cluster Manager launches Executors, (3) Driver sends Tasks to Executors, (4) Executors run Tasks and return results, (5) Driver aggregates and returns final output.",
      code: `# Cluster manager is specified in .master() or --master flag:

# LOCAL mode (development — no cluster needed)
spark = SparkSession.builder.master("local[*]").getOrCreate()
# local     = 1 thread
# local[4]  = 4 threads
# local[*]  = all available CPU cores

# STANDALONE mode
spark = SparkSession.builder.master("spark://master:7077").getOrCreate()

# YARN mode (set via spark-submit, not in code)
# spark-submit --master yarn --deploy-mode cluster app.py

# KUBERNETES mode
# spark-submit --master k8s://https://k8s-api:6443 app.py

# Job execution flow (conceptual):
# 1. spark-submit launches Driver process
# 2. Driver creates SparkSession, parses your code into a DAG
# 3. Driver asks Cluster Manager: "I need 4 executors with 4GB each"
# 4. Cluster Manager finds Worker nodes with free resources
# 5. Cluster Manager launches Executor JVMs on those workers
# 6. Driver sends serialized Task code to Executors
# 7. Executors process data partitions, return results to Driver
# 8. Driver collects final result and your program exits`,
    },
  ],
  keyTakeaways: [
    "The Driver Program runs your code, builds the DAG, and coordinates all Executors",
    "Executors are JVM processes on Worker Nodes that execute Tasks and store cached data",
    "The Cluster Manager (YARN, Kubernetes, Standalone) allocates CPU and memory resources",
    "Spark builds a DAG of transformations; Stages are divided at shuffle boundaries; Tasks = one per partition",
    "Narrow transformations (map, filter) stay in one Stage; wide transformations (groupBy, join) trigger a new Stage with a shuffle",
  ],
  practiceQuestions: [
    mcq(
      "arch-mcq-1",
      "What is the role of the Driver Program in Spark's architecture?",
      [
        "It stores data partitions in memory",
        "It allocates CPU and RAM across the cluster",
        "It runs your main program, builds the DAG, and coordinates Executors",
        "It replicates data across Worker Nodes for fault tolerance",
      ],
      2,
      "The Driver Program runs your main() or Python script, builds the logical/physical execution plan (DAG), negotiates resources with the Cluster Manager, and sends Tasks to Executors. It does not process data itself."
    ),
    mcq(
      "arch-mcq-2",
      "What causes Spark to create a new Stage boundary in the DAG?",
      [
        "Any map() or filter() transformation",
        "A wide transformation requiring a shuffle (e.g. groupBy, reduceByKey)",
        "Reading data from HDFS or S3",
        "Calling cache() or persist()",
      ],
      1,
      "Stage boundaries occur at wide (shuffle) transformations like groupBy, reduceByKey, join, and repartition. These require data to move between partitions across the network. Narrow transformations like map and filter stay within the same Stage."
    ),
    mcq(
      "arch-mcq-3",
      "What is the smallest unit of work in Spark execution?",
      ["Job", "Stage", "Task", "Partition"],
      2,
      "A Task is the smallest unit of execution in Spark — one thread in one Executor processes one data partition. A Job contains multiple Stages; each Stage contains multiple Tasks (one per partition)."
    ),
    mcq(
      "arch-mcq-4",
      "In local[*] mode, what does the asterisk (*) mean?",
      [
        "Spark runs on all available cluster nodes",
        "Spark uses all available CPU cores on the local machine",
        "Spark connects to any available cluster manager",
        "Spark uses unlimited memory on the local machine",
      ],
      1,
      "local[*] tells Spark to run in local mode using all available CPU cores on the current machine as parallel threads. local[4] would use exactly 4 threads. This mode is used for development and testing without a real cluster."
    ),
    coding(
      "arch-coding-1",
      "Write a PySpark program that creates a SparkSession in local[*] mode with executor memory set to 1g, then print the application ID, master URL, and default parallelism. Also create an RDD of numbers 1-100, compute the sum using reduce(), and print how many partitions the RDD has.",
      `from pyspark.sql import SparkSession

# Create SparkSession with config
spark = SparkSession.builder \\
    .appName("ArchPractice") \\
    # TODO: set master to local[*] and executor memory to 1g
    .getOrCreate()

sc = spark.sparkContext

# TODO: print applicationId, master, defaultParallelism
# TODO: create RDD 1-100, sum with reduce, print numPartitions

spark.stop()`,
      `from pyspark.sql import SparkSession

spark = SparkSession.builder \\
    .appName("ArchPractice") \\
    .master("local[*]") \\
    .config("spark.executor.memory", "1g") \\
    .getOrCreate()

sc = spark.sparkContext
sc.setLogLevel("ERROR")

print("App ID:     ", sc.applicationId)
print("Master:     ", sc.master)
print("Parallelism:", sc.defaultParallelism)

rdd = sc.parallelize(range(1, 101))
total = rdd.reduce(lambda a, b: a + b)
print("Sum 1-100:  ", total)          # 5050
print("Partitions: ", rdd.getNumPartitions())

spark.stop()`
    ),
  ],
};

const sparkSetup = {
  id: "spark-setup",
  title: "Spark Environment Setup",
  courseId: "spark",
  section: "basics",
  prev: "spark-architecture",
  next: "spark-deployment",
  introduction:
    "Setting up a Spark environment is straightforward for local development. The easiest path for Python developers is PySpark — install it via pip and you get a fully functional single-machine Spark environment with no separate installation required. For production clusters, you install Spark binaries and configure a Cluster Manager. This topic covers local development setup, the interactive shells (pyspark and spark-shell), and how to submit jobs with spark-submit.",
  realWorldAnalogy: {
    title: "A Race Car Simulator vs a Real Track",
    body: "PySpark in local mode is like a race car simulator — you get the full controls, feedback, and experience of driving a Spark job on your laptop without needing a real track (cluster). When you are ready to race for real, you bring your code to an actual cluster (YARN, Kubernetes) — the same code, just a different engine configuration. Starting on the simulator means you can develop, debug, and test without cloud costs or cluster access.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Prerequisites — Java and Python",
      explanation:
        "Spark runs on the JVM, so Java (JDK 8 or 11) must be installed. Python 3.7+ is required for PySpark. On Windows, Java must be on the PATH and JAVA_HOME must be set. PySpark 3.x works best with JDK 11. You can verify your Java version with 'java -version'. If Java is not found, download OpenJDK 11 from adoptium.net.",
      code: `# Step 1: Verify Java is installed
# Run in terminal:
#   java -version
# Expected output:
#   openjdk version "11.0.x" ...

# Step 2: Verify Python is installed
#   python --version  (should be 3.7+)

# Step 3: Set JAVA_HOME (Windows example)
# In PowerShell:
#   \$env:JAVA_HOME = "C:\\Program Files\\Eclipse Adoptium\\jdk-11.0.x"
#   \$env:PATH = "\$env:JAVA_HOME\\bin;\$env:PATH"

# Step 4: Set JAVA_HOME (Linux/Mac in ~/.bashrc or ~/.zshrc)
#   export JAVA_HOME=/usr/lib/jvm/java-11-openjdk-amd64
#   export PATH=\$JAVA_HOME/bin:\$PATH

# Verify JAVA_HOME is set:
import os
java_home = os.environ.get("JAVA_HOME", "NOT SET")
print(f"JAVA_HOME: \${java_home}")`,
    },
    {
      step: 2,
      title: "Installing PySpark via pip",
      explanation:
        "The simplest way to get Spark running for Python is: pip install pyspark. This installs the full PySpark library including a bundled Spark runtime — no separate Spark download needed. PySpark 3.x is the current stable version. For reproducible environments, use a virtual environment (venv or conda) and pin the pyspark version in requirements.txt.",
      code: `# Install PySpark (includes bundled Spark runtime):
# pip install pyspark

# For a specific version:
# pip install pyspark==3.5.0

# Recommended: use a virtual environment
# python -m venv spark-env
# spark-env\\Scripts\\activate     (Windows)
# source spark-env/bin/activate   (Linux/Mac)
# pip install pyspark jupyter

# Verify installation:
import pyspark
print("PySpark version:", pyspark.__version__)

# Your first PySpark program:
from pyspark.sql import SparkSession

spark = SparkSession.builder \\
    .appName("HelloSpark") \\
    .master("local[*]") \\
    .getOrCreate()

spark.sparkContext.setLogLevel("ERROR")

df = spark.range(1, 6)   # Creates DataFrame with column 'id', values 1-5
df.show()

spark.stop()
# Output:
# +---+
# | id|
# +---+
# |  1|
# |  2|
# |  3|
# |  4|
# |  5|
# +---+`,
    },
    {
      step: 3,
      title: "Interactive Shells — pyspark and spark-shell",
      explanation:
        "Spark provides interactive shells for exploratory work. 'pyspark' launches an interactive Python REPL with a pre-configured SparkSession (available as 'spark') and SparkContext (available as 'sc'). 'spark-shell' does the same for Scala. These shells are useful for testing transformations, exploring data, and debugging — similar to a Jupyter notebook but in the terminal. The Spark Web UI is automatically available at http://localhost:4040 when a shell or application is running.",
      code: `# Launch PySpark interactive shell:
# pyspark --master local[*]

# Once inside the pyspark shell, 'spark' and 'sc' are pre-created:
# >>> spark
# <pyspark.sql.session.SparkSession object at 0x...>
# >>> sc
# <SparkContext master=local[*] appName=PySparkShell>

# Example session in pyspark shell:
# >>> rdd = sc.parallelize([1,2,3,4,5])
# >>> rdd.map(lambda x: x*2).collect()
# [2, 4, 6, 8, 10]

# >>> df = spark.read.json("data.json")
# >>> df.printSchema()
# >>> df.show(5)

# Launch Scala shell:
# spark-shell --master local[*]
# scala> val rdd = sc.parallelize(1 to 10)
# scala> rdd.filter(_ % 2 == 0).collect()

# Spark Web UI — available while shell/app is running:
# http://localhost:4040  — Jobs, Stages, Tasks, Storage, Executors`,
    },
    {
      step: 4,
      title: "Submitting Jobs with spark-submit",
      explanation:
        "spark-submit is the command-line tool for submitting Spark applications to a cluster (or local mode). It packages your Python script, configures the Spark environment, and launches the Driver. You can pass configuration options (memory, cores, master URL, extra JARs, Python files) via command-line flags. spark-submit is the standard way to run Spark jobs in production.",
      code: `# Basic spark-submit syntax:
# spark-submit [options] <app.py> [app arguments]

# Run in local mode:
# spark-submit --master local[*] my_spark_job.py

# Run with custom memory and cores:
# spark-submit \\
#   --master local[4] \\
#   --driver-memory 2g \\
#   --executor-memory 4g \\
#   --executor-cores 2 \\
#   my_spark_job.py

# Submit to a YARN cluster:
# spark-submit \\
#   --master yarn \\
#   --deploy-mode cluster \\
#   --num-executors 10 \\
#   --executor-memory 8g \\
#   --executor-cores 4 \\
#   --py-files utils.zip \\
#   my_spark_job.py --input s3://bucket/data --output s3://bucket/output

# Example Python job file (my_spark_job.py):
import sys
from pyspark.sql import SparkSession

def main():
    spark = SparkSession.builder.appName("MyJob").getOrCreate()
    input_path  = sys.argv[1] if len(sys.argv) > 1 else "data.txt"
    output_path = sys.argv[2] if len(sys.argv) > 2 else "output"
    df = spark.read.text(input_path)
    df.write.mode("overwrite").text(output_path)
    spark.stop()

if __name__ == "__main__":
    main()`,
    },
  ],
  keyTakeaways: [
    "Install PySpark with 'pip install pyspark' — it includes a bundled Spark runtime, no separate download needed",
    "Java (JDK 8 or 11) must be installed and JAVA_HOME must be set for Spark to run",
    "The pyspark shell provides an interactive Python REPL with spark and sc pre-configured",
    "spark-submit is the production tool for submitting Spark jobs with configurable resources",
    "Spark Web UI at http://localhost:4040 shows real-time job, stage, and executor information",
  ],
  practiceQuestions: [
    mcq(
      "setup-mcq-1",
      "What is the simplest way to install PySpark for local development?",
      [
        "Download Spark binaries from spark.apache.org and set SPARK_HOME",
        "Install via pip: pip install pyspark",
        "Install Hadoop first, then configure Spark on top",
        "Use Docker to pull the official Spark image",
      ],
      1,
      "pip install pyspark is the easiest method — it installs both the PySpark Python package and a bundled Spark runtime. No separate Spark download or configuration is needed for local development."
    ),
    mcq(
      "setup-mcq-2",
      "When you launch the 'pyspark' interactive shell, which objects are automatically pre-created?",
      [
        "spark and rdd",
        "sc and df",
        "spark and sc",
        "sparkContext and sparkSession",
      ],
      2,
      "The pyspark shell automatically creates two objects: 'spark' (SparkSession) and 'sc' (SparkContext). You can start using them immediately without any setup code."
    ),
    mcq(
      "setup-mcq-3",
      "Which command is used to submit a Spark job to a cluster in production?",
      ["pyspark", "spark-shell", "spark-submit", "spark-run"],
      2,
      "spark-submit is the standard production command for submitting Spark applications. It accepts flags for master URL, memory, cores, and other configuration, then launches the Driver program."
    ),
    mcq(
      "setup-mcq-4",
      "At what URL is the Spark Web UI available when running a local Spark application?",
      ["http://localhost:8080", "http://localhost:4040", "http://localhost:7077", "http://localhost:9090"],
      1,
      "The Spark Web UI is available at http://localhost:4040 by default when a Spark application is running. It shows Jobs, Stages, Tasks, Storage, Environment, and Executors tabs for debugging and monitoring."
    ),
    coding(
      "setup-coding-1",
      "Write a complete PySpark script that can be run with spark-submit. It should: (1) accept an optional command-line argument for a number N (default 10), (2) create an RDD of numbers 1 to N, (3) compute and print the sum, count of odd numbers, and count of even numbers.",
      `import sys
from pyspark.sql import SparkSession

def main():
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 10

    spark = SparkSession.builder \\
        .appName("NumberAnalysis") \\
        .getOrCreate()

    sc = spark.sparkContext
    # TODO: create RDD 1..n
    # TODO: print sum, odd count, even count

    spark.stop()

if __name__ == "__main__":
    main()`,
      `import sys
from pyspark.sql import SparkSession

def main():
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 10

    spark = SparkSession.builder \\
        .appName("NumberAnalysis") \\
        .master("local[*]") \\
        .getOrCreate()

    sc = spark.sparkContext
    sc.setLogLevel("ERROR")

    rdd = sc.parallelize(range(1, n + 1))

    total      = rdd.reduce(lambda a, b: a + b)
    odd_count  = rdd.filter(lambda x: x % 2 != 0).count()
    even_count = rdd.filter(lambda x: x % 2 == 0).count()

    print(f"N          = \${n}")
    print(f"Sum        = \${total}")
    print(f"Odd count  = \${odd_count}")
    print(f"Even count = \${even_count}")

    spark.stop()

if __name__ == "__main__":
    main()`
    ),
  ],
};

const sparkDeployment = {
  id: "spark-deployment",
  title: "Spark Deployment Modes",
  courseId: "spark",
  section: "basics",
  prev: "spark-setup",
  next: "intro-rdd",
  introduction:
    "Spark can run in multiple deployment modes depending on your environment — from a single laptop to a thousand-node cloud cluster. Choosing the right mode affects performance, resource isolation, and operational complexity. The five main modes are: Local (development), Standalone (Spark's own cluster manager), YARN (Hadoop ecosystem), Mesos (general resource manager), and Kubernetes (container orchestration). Each is selected via the --master flag in spark-submit.",
  realWorldAnalogy: {
    title: "Driving Modes for Different Roads",
    body: "Think of Spark deployment modes as different driving modes for different roads. Local mode is like driving in a parking lot to practice — safe, easy, no traffic. Standalone mode is like driving on a private road with your own traffic rules. YARN is like the national highway system — everyone shares the infrastructure. Kubernetes is like a modern smart city with automated traffic management and containers. You use the same car (Spark code) in all cases — just configure the mode to match your environment.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Local Mode",
      explanation:
        "Local mode runs Spark entirely within one JVM process on your machine, using threads to simulate parallelism. It requires no cluster setup and is ideal for development, testing, and learning. local[N] uses N threads; local[*] uses all CPU cores. There is no network communication, no cluster manager, and no fault tolerance across nodes — but it runs your exact Spark code so you can debug and develop quickly.",
      code: `# Local mode — no cluster needed, runs on your machine

# local     = 1 thread (sequential, great for debugging)
# local[4]  = 4 threads (simulates 4-core parallelism)
# local[*]  = all CPU cores on the machine

from pyspark.sql import SparkSession

# Option 1: set in code
spark = SparkSession.builder \\
    .appName("LocalDemo") \\
    .master("local[*]") \\
    .getOrCreate()

# Option 2: spark-submit (equivalent):
# spark-submit --master local[*] my_job.py

# Option 3: pyspark shell (local[*] is the default):
# pyspark

# When to use local mode:
# - Writing and testing Spark code on your laptop
# - Unit testing with small sample datasets
# - CI/CD pipelines running quick integration tests
# - Interactive exploration in Jupyter notebooks`,
    },
    {
      step: 2,
      title: "Standalone Mode",
      explanation:
        "Spark Standalone is Spark's own built-in cluster manager. You start a Master process and one or more Worker processes on your servers. Workers register with the Master, which tracks available resources. When you submit a job, the Master assigns Executors on Workers. Standalone is simple to set up (no Hadoop required) and suitable for dedicated Spark clusters. The Master UI is at http://master-host:8080.",
      code: `# Standalone cluster setup:

# 1. Start Master on the master node:
#    \$SPARK_HOME/sbin/start-master.sh
#    Master UI: http://master-host:8080
#    Master URL: spark://master-host:7077

# 2. Start Workers on each worker node:
#    \$SPARK_HOME/sbin/start-worker.sh spark://master-host:7077

# 3. Submit a job to Standalone cluster:
# spark-submit \\
#   --master spark://master-host:7077 \\
#   --executor-memory 4g \\
#   --total-executor-cores 8 \\
#   my_job.py

# Or in code (client deploy mode):
from pyspark.sql import SparkSession

spark = SparkSession.builder \\
    .appName("StandaloneJob") \\
    .master("spark://master-host:7077") \\
    .config("spark.executor.memory", "4g") \\
    .getOrCreate()`,
    },
    {
      step: 3,
      title: "YARN and Kubernetes Modes",
      explanation:
        "YARN (Yet Another Resource Negotiator) is the most widely used Spark cluster manager in enterprise environments because most companies already have Hadoop/YARN clusters. Kubernetes is the modern choice for containerized environments — Spark 2.3+ supports submitting jobs directly to a Kubernetes cluster. Both support cluster deploy mode (Driver runs in the cluster) and client deploy mode (Driver runs on the submitting machine).",
      code: `# YARN mode (most common in enterprise Hadoop environments):
# spark-submit \\
#   --master yarn \\
#   --deploy-mode cluster \\
#   --num-executors 20 \\
#   --executor-memory 8g \\
#   --executor-cores 4 \\
#   --queue production \\
#   my_job.py

# YARN client mode (Driver runs locally, useful for interactive jobs):
# spark-submit \\
#   --master yarn \\
#   --deploy-mode client \\
#   my_job.py

# Kubernetes mode:
# spark-submit \\
#   --master k8s://https://k8s-apiserver:6443 \\
#   --deploy-mode cluster \\
#   --conf spark.kubernetes.container.image=apache/spark:3.5.0 \\
#   --conf spark.kubernetes.namespace=spark-jobs \\
#   local:///opt/spark/examples/jars/my_job.py

# Deploy mode comparison:
# client  mode: Driver runs on submitting machine; logs visible locally
# cluster mode: Driver runs inside cluster; better for production`,
    },
    {
      step: 4,
      title: "Choosing the Right Deployment Mode",
      explanation:
        "Selecting a deployment mode depends on your infrastructure, team expertise, and workload type. Local is for development only. Standalone suits small dedicated Spark clusters. YARN is the standard for organizations with existing Hadoop infrastructure. Kubernetes is preferred for cloud-native and containerized environments. Mesos is declining in usage.",
      code: `# DEPLOYMENT MODE COMPARISON TABLE:
# ┌──────────────┬────────────┬───────────────┬────────────────────────────┐
# │ Mode         │ Setup Cost │ Best For       │ --master value             │
# ├──────────────┼────────────┼───────────────┼────────────────────────────┤
# │ Local        │ Zero       │ Development    │ local[*]                   │
# │ Standalone   │ Low        │ Dedicated      │ spark://host:7077          │
# │              │            │ Spark cluster  │                            │
# │ YARN         │ Medium     │ Hadoop orgs    │ yarn                       │
# │ Kubernetes   │ Medium     │ Cloud-native   │ k8s://https://api:6443     │
# │ Mesos        │ High       │ (legacy)       │ mesos://host:5050          │
# └──────────────┴────────────┴───────────────┴────────────────────────────┘

# Decision guide:
# "I'm learning Spark"              → local[*]
# "Small team, dedicated Spark box" → Standalone
# "Company uses Hadoop/HDFS"        → YARN
# "Company uses Kubernetes/Docker"  → Kubernetes
# "Legacy Mesos cluster"            → Mesos (but consider migrating)`,
    },
  ],
  keyTakeaways: [
    "Local mode runs Spark on one machine with threads — ideal for development and testing",
    "Standalone mode uses Spark's built-in cluster manager, started with start-master.sh / start-worker.sh",
    "YARN is the most common enterprise mode for organizations with existing Hadoop infrastructure",
    "Kubernetes mode suits cloud-native environments and runs Spark in containers",
    "Deploy mode: 'client' runs the Driver locally; 'cluster' runs the Driver inside the cluster",
  ],
  practiceQuestions: [
    mcq(
      "deploy-mcq-1",
      "Which --master value runs Spark locally using all available CPU cores?",
      ["local", "local[1]", "local[*]", "standalone"],
      2,
      "local[*] runs Spark in local mode using all available CPU cores as parallel threads. 'local' or 'local[1]' uses a single thread. local[N] uses exactly N threads."
    ),
    mcq(
      "deploy-mcq-2",
      "What is the default port for the Spark Standalone Master Web UI?",
      ["4040", "7077", "8080", "9090"],
      2,
      "The Spark Standalone Master Web UI runs on port 8080 by default (http://master-host:8080). Port 7077 is the Master's RPC port used by spark-submit and Workers to connect. Port 4040 is the Spark Application UI."
    ),
    mcq(
      "deploy-mcq-3",
      "In YARN cluster deploy mode, where does the Driver program run?",
      [
        "On the machine that ran spark-submit",
        "On the Spark Master node",
        "Inside the YARN cluster on an ApplicationMaster container",
        "On the HDFS NameNode",
      ],
      2,
      "In YARN cluster deploy mode, Spark submits the Driver as a YARN ApplicationMaster container that runs inside the cluster. This is the production-recommended mode. In client deploy mode, the Driver runs on the machine that called spark-submit."
    ),
    mcq(
      "deploy-mcq-4",
      "Which deployment mode is recommended for organizations already running Hadoop and HDFS?",
      ["Local mode", "Standalone mode", "YARN mode", "Kubernetes mode"],
      2,
      "YARN (Yet Another Resource Negotiator) is the recommended mode for organizations with existing Hadoop/HDFS infrastructure. Spark jobs can share the same YARN cluster as MapReduce, Hive, and other Hadoop ecosystem tools."
    ),
    coding(
      "deploy-coding-1",
      "Write the spark-submit commands (as Python comments) for three scenarios: (1) run my_etl.py locally with 4 cores and 2GB driver memory, (2) run my_etl.py on a Standalone cluster at spark://prod-master:7077 with 4 executors of 8GB each, (3) run my_etl.py on YARN in cluster mode with 10 executors of 4 cores and 8GB each. Then write the Python code that reads the master URL from an environment variable (defaulting to local[*]).",
      `# TODO: write spark-submit commands as comments for 3 scenarios

# TODO: Python code that reads SPARK_MASTER env var
import os
from pyspark.sql import SparkSession

master = # read from env var SPARK_MASTER, default "local[*]"

spark = SparkSession.builder \\
    .appName("MyETL") \\
    # TODO: set master
    .getOrCreate()

print("Running on:", spark.sparkContext.master)
spark.stop()`,
      `# Scenario 1: Local with 4 cores and 2GB driver memory
# spark-submit --master local[4] --driver-memory 2g my_etl.py

# Scenario 2: Standalone cluster — 4 executors, 8GB each
# spark-submit \\
#   --master spark://prod-master:7077 \\
#   --num-executors 4 \\
#   --executor-memory 8g \\
#   my_etl.py

# Scenario 3: YARN cluster mode — 10 executors, 4 cores, 8GB each
# spark-submit \\
#   --master yarn \\
#   --deploy-mode cluster \\
#   --num-executors 10 \\
#   --executor-cores 4 \\
#   --executor-memory 8g \\
#   my_etl.py

import os
from pyspark.sql import SparkSession

master = os.environ.get("SPARK_MASTER", "local[*]")

spark = SparkSession.builder \\
    .appName("MyETL") \\
    .master(master) \\
    .getOrCreate()

spark.sparkContext.setLogLevel("ERROR")
print("Running on:", spark.sparkContext.master)
spark.stop()`
    ),
  ],
};

const introRdd = {
  id: "intro-rdd",
  title: "Introduction to RDD",
  courseId: "spark",
  section: "basics",
  prev: "spark-deployment",
  next: "rdd-operations",
  introduction:
    "The Resilient Distributed Dataset (RDD) is the fundamental data abstraction in Apache Spark. An RDD is an immutable, partitioned collection of elements that can be processed in parallel across a cluster. Every higher-level Spark API — DataFrames, Datasets, Structured Streaming — is built on top of RDDs. Understanding RDDs gives you insight into how Spark distributes computation, achieves fault tolerance, and handles lazy evaluation.",
  realWorldAnalogy: {
    title: "A Distributed Notebook",
    body: "Imagine a very long report that needs to be edited by a team. Instead of one person holding the whole report (single machine), you photocopy it into 10 sections and distribute one section to each team member (partitions across nodes). Each member works on their section independently in parallel (distributed processing). If one member loses their section, you can recreate it from the original copy (resilient via lineage). No one modifies the original — they produce a new edited version (immutable). That is an RDD: resilient, distributed, immutable, and parallel.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "What is an RDD? Three Core Properties",
      explanation:
        "RDD stands for Resilient Distributed Dataset. Resilient means fault-tolerant — if a partition is lost (due to node failure), Spark can recompute it from the lineage graph (the sequence of transformations that created it). Distributed means the data is split into partitions across multiple nodes in the cluster. Dataset means it is a collection of data — records, tuples, strings, objects. RDDs are also immutable (read-only after creation) and lazily evaluated (transformations are not computed until an action triggers execution).",
      code: `# Three core properties of an RDD:

# 1. RESILIENT — fault-tolerant via lineage
#    If partition 3 on Worker-2 fails, Spark re-runs the transformations
#    that produced partition 3 from the original source data.
#    No need to replicate data like HDFS — just remember how to recompute.

# 2. DISTRIBUTED — split across partitions on multiple nodes
#    rdd = sc.parallelize([1..1000], numSlices=10)
#    Creates 10 partitions; each Worker processes ~100 elements.

# 3. IMMUTABLE — transformations create NEW RDDs
rdd1 = sc.parallelize([1, 2, 3, 4, 5])
rdd2 = rdd1.map(lambda x: x * 2)     # New RDD, rdd1 unchanged
rdd3 = rdd2.filter(lambda x: x > 4)  # Another new RDD

# rdd1 still holds [1, 2, 3, 4, 5]
# rdd2 holds [2, 4, 6, 8, 10]
# rdd3 holds [6, 8, 10]
# None of them have been computed yet — lazy evaluation!`,
    },
    {
      step: 2,
      title: "Creating RDDs — sc.parallelize",
      explanation:
        "The most common ways to create RDDs are sc.parallelize() (from an in-memory Python collection) and sc.textFile() (from a file in HDFS, S3, or local filesystem). parallelize() is used in tests and learning; textFile() is used for real data. You can control the number of partitions with the second argument to parallelize() or the minPartitions argument to textFile().",
      code: `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("RDDCreate").master("local[*]").getOrCreate()
sc = spark.sparkContext
sc.setLogLevel("ERROR")

# Method 1: sc.parallelize — from Python list
numbers = sc.parallelize([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
print("Partitions:", numbers.getNumPartitions())  # e.g. 8 on 8-core machine

# Control number of partitions:
numbers4 = sc.parallelize(range(1, 101), numSlices=4)
print("Forced 4 partitions:", numbers4.getNumPartitions())  # 4

# Method 2: sc.parallelize — from list of tuples
pairs = sc.parallelize([("alice", 85), ("bob", 92), ("carol", 78)])

# Method 3: sc.textFile — from a local file
# rdd_file = sc.textFile("hdfs://namenode:9000/data/logs.txt")
# rdd_file = sc.textFile("s3a://my-bucket/data/*.csv")
# rdd_file = sc.textFile("file:///tmp/local_file.txt")

# Quick demo with a text string split into lines:
text = ["Apache Spark is fast", "RDDs are distributed", "PySpark is Python"]
rdd_text = sc.parallelize(text)
print("Lines:", rdd_text.count())

spark.stop()`,
    },
    {
      step: 3,
      title: "RDD Lineage and DAG",
      explanation:
        "Every RDD remembers its lineage — the sequence of transformations that created it from the base data. This lineage graph IS the DAG (Directed Acyclic Graph) that Spark builds and optimizes. When a partition is lost, Spark walks back up the lineage to find the earliest available ancestor and recomputes only the lost partition. You can view the lineage of any RDD by calling rdd.toDebugString().",
      code: `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("RDDLineage").master("local[*]").getOrCreate()
sc = spark.sparkContext
sc.setLogLevel("ERROR")

# Build a chain of transformations (lineage)
base_rdd    = sc.textFile("file:///tmp/words.txt")           # Step 1
words_rdd   = base_rdd.flatMap(lambda line: line.split())    # Step 2
filtered    = words_rdd.filter(lambda w: len(w) > 3)         # Step 3
upper       = filtered.map(lambda w: w.upper())              # Step 4
pairs       = upper.map(lambda w: (w, 1))                    # Step 5
counts      = pairs.reduceByKey(lambda a, b: a + b)          # Step 6

# View the full lineage (DAG in text form):
print(counts.toDebugString().decode("utf-8"))
# Output shows the chain: reduceByKey <- map <- map <- filter <- flatMap <- textFile

# Fault tolerance: if the partition holding 'filtered' data on Worker-3 fails,
# Spark re-reads the corresponding lines from textFile and re-runs steps 2-3
# for that partition only. No data replication needed.

spark.stop()`,
    },
    {
      step: 4,
      title: "Lazy Evaluation",
      explanation:
        "Transformations on RDDs are lazy — calling map(), filter(), or flatMap() does NOT immediately execute any computation. Spark records the transformation in the lineage graph. Execution is triggered only when an Action is called (collect(), count(), save(), etc.). This laziness allows Spark to optimize the entire pipeline before running it — for example, combining multiple map operations into one pass, or pushing filters early to reduce data volume.",
      code: `from pyspark.sql import SparkSession
import time

spark = SparkSession.builder.appName("LazyDemo").master("local[*]").getOrCreate()
sc = spark.sparkContext
sc.setLogLevel("ERROR")

print("Step 1: Creating RDD from range (instant — no computation)")
rdd = sc.parallelize(range(1, 10_000_001))  # 10 million numbers

print("Step 2: Applying map transformation (instant — lazy, nothing runs)")
squared = rdd.map(lambda x: x * x)

print("Step 3: Applying filter transformation (instant — lazy, nothing runs)")
large = squared.filter(lambda x: x > 1_000_000)

print("Step 4: Calling count() — THIS triggers execution of all 3 steps!")
start = time.time()
result = large.count()   # <-- actual computation happens here
elapsed = time.time() - start

print(f"Count of squares > 1,000,000: \${result}")
print(f"Execution time: \${elapsed:.2f}s")
# All three steps (parallelize, map, filter) ran together in one optimized pass

spark.stop()`,
    },
  ],
  keyTakeaways: [
    "RDD = Resilient (fault-tolerant via lineage), Distributed (partitioned across nodes), Dataset (collection of records)",
    "RDDs are immutable — transformations always produce a new RDD, never modifying the original",
    "Create RDDs with sc.parallelize() (from memory) or sc.textFile() (from files in HDFS, S3, or local FS)",
    "Every RDD stores its lineage (DAG); Spark uses this to recompute lost partitions without data replication",
    "Transformations are lazy — nothing runs until an Action (collect, count, save) triggers execution",
  ],
  practiceQuestions: [
    mcq(
      "rdd-mcq-1",
      "What does the 'R' in RDD stand for, and what mechanism provides this property?",
      [
        "Replicated — data is copied to 3 nodes like HDFS",
        "Resilient — fault tolerance via RDD lineage graph",
        "Readable — data can be read by any Spark component",
        "Relational — data can be queried with SQL",
      ],
      1,
      "Resilient means fault-tolerant. Spark achieves this through the RDD lineage graph — each RDD remembers the transformations that created it. If a partition is lost, Spark re-runs those transformations to recreate just the lost partition, without needing to replicate data."
    ),
    mcq(
      "rdd-mcq-2",
      "Which method creates an RDD from an in-memory Python list?",
      ["sc.textFile()", "sc.createRDD()", "sc.parallelize()", "sc.makeRDD()"],
      2,
      "sc.parallelize(collection, numSlices) creates an RDD from an in-memory Python list or range. sc.textFile() reads from a file system. parallelize() is most commonly used in unit tests and learning exercises."
    ),
    mcq(
      "rdd-mcq-3",
      "When does Spark actually execute the computation for a chain of RDD transformations?",
      [
        "Immediately when each transformation is called",
        "When the RDD is created with sc.parallelize()",
        "Only when an Action (like collect() or count()) is called",
        "When the SparkSession is closed with stop()",
      ],
      2,
      "Spark uses lazy evaluation — transformations (map, filter, flatMap) are recorded in the lineage graph but not executed. Execution is triggered only when an Action is called, such as collect(), count(), first(), take(), or saveAsTextFile()."
    ),
    mcq(
      "rdd-mcq-4",
      "What does calling rdd.toDebugString() return?",
      [
        "The first 20 rows of the RDD as a formatted string",
        "The RDD's schema in JSON format",
        "A text representation of the RDD's lineage (DAG)",
        "The partition count and memory usage of the RDD",
      ],
      2,
      "rdd.toDebugString() returns a string representation of the RDD's lineage graph — the chain of transformations that created it. This is useful for debugging, understanding the DAG structure, and identifying where stage boundaries (shuffles) occur."
    ),
    coding(
      "rdd-coding-1",
      "Create a PySpark program that: (1) creates an RDD from a list of sentences, (2) splits each sentence into words using flatMap, (3) filters words with length >= 4, (4) converts each word to lowercase, (5) prints the count of remaining words and the first 10 words. Use toDebugString() to print the lineage.",
      `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("RDDPractice").master("local[*]").getOrCreate()
sc = spark.sparkContext

sentences = [
    "Apache Spark is a fast and powerful distributed computing engine",
    "RDDs are the fundamental building blocks of Spark",
    "Lazy evaluation means transformations run only when actions trigger them",
]

# TODO: flatMap to words
# TODO: filter len >= 4
# TODO: map to lowercase
# TODO: print count and first 10
# TODO: print toDebugString()

spark.stop()`,
      `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("RDDPractice").master("local[*]").getOrCreate()
sc = spark.sparkContext
sc.setLogLevel("ERROR")

sentences = [
    "Apache Spark is a fast and powerful distributed computing engine",
    "RDDs are the fundamental building blocks of Spark",
    "Lazy evaluation means transformations run only when actions trigger them",
]

words_rdd  = sc.parallelize(sentences).flatMap(lambda s: s.split())
long_words = words_rdd.filter(lambda w: len(w) >= 4)
lower      = long_words.map(lambda w: w.lower())

print("Word count:", lower.count())
print("First 10: ", lower.take(10))
print("\\nLineage:")
print(lower.toDebugString().decode("utf-8"))

spark.stop()`
    ),
  ],
};

const rddOperations = {
  id: "rdd-operations",
  title: "RDD Operations",
  courseId: "spark",
  section: "basics",
  prev: "intro-rdd",
  next: "spark-persistence",
  introduction:
    "RDD operations fall into two categories: Transformations and Actions. Transformations (map, flatMap, filter, distinct, union) are lazy — they define a new RDD in the lineage graph but do not execute anything. Actions (collect, count, first, take, reduce, saveAsTextFile) trigger the actual execution of the entire DAG. Understanding this distinction is essential for writing efficient Spark programs and avoiding accidental re-computation.",
  realWorldAnalogy: {
    title: "A Recipe vs Cooking",
    body: "Transformations are like writing steps in a recipe — 'chop the onions', 'add garlic', 'simmer for 20 minutes'. Writing these steps takes no time and produces no food. Actions are like actually cooking the recipe — heat, chop, and simmer happen only when someone says 'cook this'. Spark waits until you call an Action before executing any transformation, just as a chef waits for the order before cooking. Multiple transformations in the lineage become one optimized cooking session.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Narrow Transformations",
      explanation:
        "Narrow transformations are those where each input partition contributes to only one output partition — no data needs to move across the network. map(), flatMap(), filter(), and mapPartitions() are narrow. They are fast because partitions are processed independently. Spark pipelines multiple narrow transformations in one Stage without any shuffle.",
      code: `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("NarrowOps").master("local[*]").getOrCreate()
sc = spark.sparkContext
sc.setLogLevel("ERROR")

data = ["Hello World", "Apache Spark RDD", "map filter flatMap"]
rdd = sc.parallelize(data)

# map — one input element → one output element (1:1)
upper = rdd.map(lambda line: line.upper())
print("map:", upper.collect())
# ["HELLO WORLD", "APACHE SPARK RDD", "MAP FILTER FLATMAP"]

# flatMap — one input element → zero or more output elements (1:N)
words = rdd.flatMap(lambda line: line.split())
print("flatMap:", words.collect())
# ["Hello", "World", "Apache", "Spark", "RDD", "map", "filter", "flatMap"]

# filter — keep elements matching a predicate
long_words = words.filter(lambda w: len(w) > 4)
print("filter:", long_words.collect())
# ["Hello", "World", "Apache", "Spark", "filter", "flatMap"]

# mapPartitions — operate on one partition at a time (efficient for DB connections)
def process_partition(iterator):
    return (w.lower() for w in iterator)

lowered = long_words.mapPartitions(process_partition)
print("mapPartitions:", lowered.collect())

spark.stop()`,
    },
    {
      step: 2,
      title: "Wide Transformations (Shuffle)",
      explanation:
        "Wide transformations require data to be redistributed across partitions — a shuffle. Each output partition may need data from multiple input partitions. groupByKey(), reduceByKey(), sortByKey(), join(), distinct(), and repartition() are wide. Shuffles are expensive because data must be serialized, sent over the network, and deserialized. Prefer reduceByKey over groupByKey because reduceByKey combines data locally before shuffling.",
      code: `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("WideOps").master("local[*]").getOrCreate()
sc = spark.sparkContext
sc.setLogLevel("ERROR")

# Sample log data: (user, action)
logs = sc.parallelize([
    ("alice", "login"), ("bob", "view"), ("alice", "purchase"),
    ("carol", "login"), ("bob", "login"), ("alice", "view"),
    ("carol", "purchase"), ("bob", "purchase"),
])

# reduceByKey — PREFERRED: combines locally first, then shuffles
# Counts actions per user efficiently
counts = logs.map(lambda x: (x[0], 1)).reduceByKey(lambda a, b: a + b)
print("User action counts:", counts.collect())

# groupByKey — AVOID for aggregations: shuffles all values first
# Only use when you truly need the full list of values per key
grouped = logs.groupByKey().mapValues(list)
print("Grouped:", grouped.collect())

# sortByKey — sorts by key across partitions (wide)
sorted_counts = counts.sortByKey()
print("Sorted:", sorted_counts.collect())

# distinct — removes duplicates across partitions (wide)
actions = logs.map(lambda x: x[1]).distinct()
print("Distinct actions:", actions.collect())

spark.stop()`,
    },
    {
      step: 3,
      title: "Actions — Triggering Execution",
      explanation:
        "Actions trigger the execution of the entire DAG built up by transformations. The most common actions are: collect() (returns all data to the Driver — use carefully on large datasets), count() (returns the number of elements), first() (returns the first element), take(N) (returns first N elements), reduce() (aggregates using a function), and saveAsTextFile() (writes to disk). Each Action call re-executes the full lineage unless intermediate RDDs are cached.",
      code: `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("Actions").master("local[*]").getOrCreate()
sc = spark.sparkContext
sc.setLogLevel("ERROR")

numbers = sc.parallelize(range(1, 101))  # 1 to 100

# count() — number of elements
print("count:", numbers.count())          # 100

# first() — first element
print("first:", numbers.first())          # 1

# take(N) — first N elements (does NOT sort)
print("take(5):", numbers.take(5))        # [1, 2, 3, 4, 5]

# takeSample — random N elements (with/without replacement)
print("sample:", numbers.takeSample(False, 5))  # 5 random numbers

# collect() — ALL elements to Driver (CAUTION: use only on small RDDs)
small_rdd = sc.parallelize([10, 20, 30])
print("collect:", small_rdd.collect())    # [10, 20, 30]

# reduce() — aggregate with a function (must be commutative and associative)
total = numbers.reduce(lambda a, b: a + b)
print("sum:", total)                      # 5050

max_val = numbers.reduce(lambda a, b: a if a > b else b)
print("max:", max_val)                    # 100

# countByValue() — frequency map (returns Python dict)
chars = sc.parallelize(["a", "b", "a", "c", "b", "a"])
print("countByValue:", chars.countByValue())  # {'a':3, 'b':2, 'c':1}

spark.stop()`,
    },
    {
      step: 4,
      title: "Full Pipeline — Transformations to Action",
      explanation:
        "A real Spark job chains multiple transformations and ends with one or more actions. The pipeline below shows a complete word-frequency count: load text → split into words → remove short words → create (word,1) pairs → aggregate by key → sort by count → take top 10. All steps from flatMap to sortBy are lazy; only take(10) triggers execution.",
      code: `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("Pipeline").master("local[*]").getOrCreate()
sc = spark.sparkContext
sc.setLogLevel("ERROR")

# Simulated text corpus
corpus = sc.parallelize([
    "spark is fast spark is easy spark runs everywhere",
    "rdd dataframe dataset are spark abstractions",
    "spark sql streaming mllib graphx are spark components",
    "spark runs on yarn kubernetes mesos and standalone",
    "spark spark spark is the most popular big data engine",
])

# Full pipeline — all lazy until .take() at the end
top_words = (
    corpus
    .flatMap(lambda line: line.split(" "))   # split into words
    .filter(lambda w: len(w) > 3)            # remove short words (and, is, on)
    .map(lambda w: (w, 1))                   # emit (word, 1) pairs
    .reduceByKey(lambda a, b: a + b)         # sum counts per word
    .map(lambda kv: (kv[1], kv[0]))          # swap to (count, word) for sorting
    .sortByKey(ascending=False)              # sort by count descending
    .map(lambda kv: (kv[1], kv[0]))          # swap back to (word, count)
    .take(10)                                # ACTION — triggers execution
)

print("Top 10 words:")
for word, count in top_words:
    print(f"  \${word}: \${count}")

spark.stop()`,
    },
  ],
  keyTakeaways: [
    "Transformations (map, flatMap, filter, reduceByKey) are lazy — they build the DAG but execute nothing",
    "Actions (collect, count, take, reduce, saveAsTextFile) trigger execution of the full DAG",
    "Narrow transformations (map, filter) keep data in the same partition — no network transfer",
    "Wide transformations (reduceByKey, groupByKey, join) trigger a shuffle — data moves across the network",
    "Prefer reduceByKey over groupByKey for aggregations — reduceByKey combines data locally before shuffling",
  ],
  practiceQuestions: [
    mcq(
      "rddop-mcq-1",
      "Which of the following is a Spark Action (not a Transformation)?",
      ["map()", "filter()", "flatMap()", "count()"],
      3,
      "count() is an Action — it triggers execution of the DAG and returns the number of elements to the Driver. map(), filter(), and flatMap() are Transformations — they are lazy and only record the operation in the lineage graph."
    ),
    mcq(
      "rddop-mcq-2",
      "Why is reduceByKey preferred over groupByKey for aggregations?",
      [
        "reduceByKey supports more data types",
        "reduceByKey combines values locally on each partition before shuffling, reducing network transfer",
        "groupByKey does not support custom functions",
        "reduceByKey is a narrow transformation while groupByKey is wide",
      ],
      1,
      "reduceByKey performs a local combine (like a mini-reduce) on each partition before shuffling, so only the partial aggregates are sent across the network. groupByKey sends ALL values for each key across the network before aggregating, which is much more expensive."
    ),
    mcq(
      "rddop-mcq-3",
      "What does flatMap() do differently from map()?",
      [
        "flatMap() applies the function in parallel while map() is sequential",
        "flatMap() returns one element per input while map() can return multiple",
        "flatMap() can return zero or more elements per input while map() always returns exactly one",
        "flatMap() is an action while map() is a transformation",
      ],
      2,
      "flatMap() applies a function that returns an iterable (list, generator) per input element, then flattens all the iterables into one output RDD. This allows one input element to produce zero, one, or many output elements. map() always produces exactly one output per input."
    ),
    mcq(
      "rddop-mcq-4",
      "Which action should you AVOID calling on very large RDDs because it brings all data to the Driver?",
      ["count()", "take(10)", "collect()", "first()"],
      2,
      "collect() retrieves ALL elements of the RDD to the Driver's memory. On a large RDD (millions/billions of records), this can cause an OutOfMemoryError on the Driver. Use take(N), first(), or saveAsTextFile() instead for large datasets."
    ),
    coding(
      "rddop-coding-1",
      "Given a list of sales records as strings in format 'product,category,amount', write a PySpark pipeline that: (1) parses each record into a tuple, (2) filters only 'Electronics' category, (3) extracts (product, amount) pairs, (4) finds the total sales per product using reduceByKey, (5) sorts by total sales descending, (6) prints the result.",
      `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("Sales").master("local[*]").getOrCreate()
sc = spark.sparkContext

records = [
    "Laptop,Electronics,1200",
    "Phone,Electronics,800",
    "Desk,Furniture,400",
    "Laptop,Electronics,950",
    "Chair,Furniture,200",
    "Phone,Electronics,750",
    "Tablet,Electronics,600",
]

# TODO: parse → filter Electronics → (product, amount) → reduceByKey → sort desc → collect/print
spark.stop()`,
      `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("Sales").master("local[*]").getOrCreate()
sc = spark.sparkContext
sc.setLogLevel("ERROR")

records = [
    "Laptop,Electronics,1200",
    "Phone,Electronics,800",
    "Desk,Furniture,400",
    "Laptop,Electronics,950",
    "Chair,Furniture,200",
    "Phone,Electronics,750",
    "Tablet,Electronics,600",
]

results = (
    sc.parallelize(records)
    .map(lambda r: r.split(","))                          # parse
    .filter(lambda r: r[1] == "Electronics")             # filter category
    .map(lambda r: (r[0], int(r[2])))                    # (product, amount)
    .reduceByKey(lambda a, b: a + b)                     # total per product
    .map(lambda kv: (kv[1], kv[0]))                      # (total, product)
    .sortByKey(ascending=False)                          # sort descending
    .map(lambda kv: (kv[1], kv[0]))                      # (product, total)
    .collect()
)

print("Electronics sales totals:")
for product, total in results:
    print(f"  \${product}: \$\${total}")

spark.stop()`
    ),
  ],
};

const sparkPersistence = {
  id: "spark-persistence",
  title: "Spark Persistence",
  courseId: "spark",
  section: "basics",
  prev: "rdd-operations",
  next: null,
  introduction:
    "By default, Spark recomputes an RDD from scratch every time an Action is called on it. If your pipeline involves expensive transformations and you need to use an RDD multiple times, this recomputation is wasteful. Spark's persistence API — cache() and persist() — lets you store an RDD's partitions in memory (and optionally on disk) so they can be reused across multiple Actions without re-running the lineage. Choosing the right StorageLevel balances speed, memory usage, and fault tolerance.",
  realWorldAnalogy: {
    title: "Saving Your Work in a Video Game",
    body: "Imagine playing a video game where every time you die you must restart from the very beginning — no save points. That is Spark without persistence: every Action re-runs the full pipeline from the source data. cache() is like saving your progress at a checkpoint — the next time you reach that point, you resume instantly from memory instead of replaying everything. persist() with StorageLevel gives you more options: save only in RAM (fast), save on disk too (durable), or save serialized (space-efficient). unpersist() deletes the save file when you no longer need it.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "The Recomputation Problem",
      explanation:
        "Without caching, each Action call on an RDD triggers re-execution of the entire lineage. If you have an expensive pipeline (reading from S3, joining large datasets, running ML features) and you call count(), then collect(), then saveAsTextFile() — Spark runs the full pipeline three times. Caching eliminates this waste by materializing the RDD into memory after the first Action.",
      code: `from pyspark.sql import SparkSession
import time

spark = SparkSession.builder.appName("NoCacheDemo").master("local[*]").getOrCreate()
sc = spark.sparkContext
sc.setLogLevel("ERROR")

# Expensive pipeline (simulated with a large range)
expensive_rdd = (
    sc.parallelize(range(1, 5_000_001))
    .map(lambda x: x * x)
    .filter(lambda x: x % 7 == 0)
)

# Without caching: each action RE-RUNS the full pipeline
t0 = time.time()
count1 = expensive_rdd.count()        # Pipeline runs once
t1 = time.time()
count2 = expensive_rdd.count()        # Pipeline runs AGAIN (wasteful!)
t2 = time.time()

print(f"First  count: \${count1}, time: \${t1-t0:.2f}s")
print(f"Second count: \${count2}, time: \${t2-t1:.2f}s")
# Both calls take similar time — the pipeline runs twice.

spark.stop()`,
    },
    {
      step: 2,
      title: "cache() — Memory-Only Persistence",
      explanation:
        "cache() is a shorthand for persist(StorageLevel.MEMORY_ONLY). It stores RDD partitions as deserialized Java objects in the JVM heap. This is the fastest option for repeated access because no deserialization is needed to read cached data. However, if the RDD is too large to fit in memory, partitions that don't fit are recomputed from scratch each time they are needed (no disk fallback).",
      code: `from pyspark.sql import SparkSession
import time

spark = SparkSession.builder.appName("CacheDemo").master("local[*]").getOrCreate()
sc = spark.sparkContext
sc.setLogLevel("ERROR")

expensive_rdd = (
    sc.parallelize(range(1, 5_000_001))
    .map(lambda x: x * x)
    .filter(lambda x: x % 7 == 0)
)

# Mark for caching — still lazy, not stored yet
expensive_rdd.cache()

# First action: pipeline runs AND results are stored in memory
t0 = time.time()
count1 = expensive_rdd.count()
t1 = time.time()
print(f"First  count (fills cache): \${count1}, time: \${t1-t0:.2f}s")

# Second action: reads FROM CACHE — no pipeline re-execution
t2 = time.time()
count2 = expensive_rdd.count()
t3 = time.time()
print(f"Second count (from cache):  \${count2}, time: \${t3-t2:.2f}s")
# Second call is significantly faster!

# Free memory when done
expensive_rdd.unpersist()

spark.stop()`,
    },
    {
      step: 3,
      title: "persist() with StorageLevel",
      explanation:
        "persist() accepts a StorageLevel that controls where and how data is stored. MEMORY_ONLY is the default (same as cache()). MEMORY_AND_DISK stores in memory; spills to disk if RAM is full. DISK_ONLY stores only on disk (slower but uses no RAM). MEMORY_ONLY_SER stores serialized objects (smaller memory footprint but slower to read). OFF_HEAP stores in off-heap memory (requires spark.memory.offHeap.enabled=true). The _2 suffix variants replicate to 2 nodes for fault tolerance.",
      code: `from pyspark.sql import SparkSession
from pyspark import StorageLevel

spark = SparkSession.builder.appName("PersistDemo").master("local[*]").getOrCreate()
sc = spark.sparkContext
sc.setLogLevel("ERROR")

rdd = sc.parallelize(range(1, 1_000_001)).map(lambda x: x * 2)

# StorageLevel options:
# MEMORY_ONLY          — deserialized in RAM; recompute if no fit (default for cache())
# MEMORY_ONLY_SER      — serialized in RAM; smaller but slower to read
# MEMORY_AND_DISK      — RAM first; spill to disk if needed
# MEMORY_AND_DISK_SER  — serialized RAM first; serialized disk if needed
# DISK_ONLY            — disk only; no RAM used
# OFF_HEAP             — off-heap memory (requires config)
# Append _2 to replicate to 2 nodes: MEMORY_AND_DISK_2

# MEMORY_AND_DISK: most common for production (safe fallback to disk)
rdd.persist(StorageLevel.MEMORY_AND_DISK)
print("Count:", rdd.count())   # triggers caching
print("Sum:",   rdd.reduce(lambda a, b: a + b))  # served from cache

# Check storage in Spark UI: http://localhost:4040/storage

# Free cache when RDD is no longer needed
rdd.unpersist()
print("Cache cleared")

spark.stop()`,
    },
    {
      step: 4,
      title: "When to Use Persistence and unpersist()",
      explanation:
        "Cache an RDD when: (1) it is used in multiple Actions, (2) it results from an expensive pipeline (joins, aggregations, file reads), or (3) it is used in iterative algorithms (ML training loops). Do NOT cache RDDs used only once — caching has overhead. Call unpersist() explicitly when you are done with a cached RDD to free memory for other jobs. Spark also has an LRU eviction policy that automatically removes old cached partitions when memory is low.",
      code: `from pyspark.sql import SparkSession
from pyspark import StorageLevel

spark = SparkSession.builder.appName("PersistGuide").master("local[*]").getOrCreate()
sc = spark.sparkContext
sc.setLogLevel("ERROR")

# GOOD: cache when used multiple times
logs = sc.textFile("file:///tmp/access.log") \\
         .filter(lambda line: "ERROR" in line) \\
         .cache()   # <-- cache after expensive filter

error_count   = logs.count()                          # uses cache
error_sample  = logs.take(5)                          # uses cache
unique_errors = logs.map(lambda l: l.split()[0]).distinct().count()  # uses cache

print(f"Total errors:    \${error_count}")
print(f"Sample:          \${error_sample}")
print(f"Unique prefixes: \${unique_errors}")

logs.unpersist()   # free memory — we are done with this RDD

# BAD: caching an RDD used only once (wasted overhead)
# one_time = sc.parallelize(range(100)).cache()
# result = one_time.count()   # cache adds overhead, no benefit
# one_time.unpersist()

# GOOD: cache in iterative ML (pseudo-code)
# features_rdd = load_and_transform_features().cache()
# for i in range(num_iterations):
#     gradient = features_rdd.map(compute_gradient).reduce(sum_gradients)
#     update_weights(gradient)
# features_rdd.unpersist()

spark.stop()`,
    },
  ],
  keyTakeaways: [
    "Without persistence, Spark re-runs the full pipeline from source for every Action call",
    "cache() stores an RDD in memory (MEMORY_ONLY) — fastest, but no disk fallback if memory is full",
    "persist(StorageLevel.MEMORY_AND_DISK) is the most common production choice — RAM with disk fallback",
    "DISK_ONLY, MEMORY_ONLY_SER, and OFF_HEAP provide trade-offs between speed and memory usage",
    "Always call unpersist() when done with a cached RDD to free cluster memory for other jobs",
  ],
  practiceQuestions: [
    mcq(
      "persist-mcq-1",
      "What is the default StorageLevel used by rdd.cache()?",
      [
        "MEMORY_AND_DISK",
        "MEMORY_ONLY",
        "DISK_ONLY",
        "MEMORY_ONLY_SER",
      ],
      1,
      "rdd.cache() is equivalent to rdd.persist(StorageLevel.MEMORY_ONLY). It stores partitions as deserialized Java objects in JVM heap memory. If a partition does not fit in memory, it is recomputed when needed rather than spilling to disk."
    ),
    mcq(
      "persist-mcq-2",
      "Which StorageLevel stores data in RAM first and spills to disk if memory is insufficient?",
      ["MEMORY_ONLY", "DISK_ONLY", "MEMORY_AND_DISK", "OFF_HEAP"],
      2,
      "MEMORY_AND_DISK stores partitions in RAM. If available memory is insufficient for all partitions, the overflow partitions are written to disk. Subsequent accesses to disk-spilled partitions read from disk, which is slower than RAM but faster than recomputing."
    ),
    mcq(
      "persist-mcq-3",
      "When should you NOT persist an RDD?",
      [
        "When the RDD is used in a machine learning training loop",
        "When the RDD results from an expensive join operation",
        "When the RDD is used in only a single Action",
        "When the RDD is created from a large file on S3",
      ],
      2,
      "Persisting an RDD that is used only once adds overhead (memory allocation, cache management) with no benefit. Caching is most valuable when an RDD is reused across multiple Actions, especially when it results from expensive transformations."
    ),
    mcq(
      "persist-mcq-4",
      "What does calling rdd.unpersist() do?",
      [
        "Deletes the original source data from disk",
        "Removes the RDD's cached partitions from memory and disk, freeing resources",
        "Stops the Spark application and clears all memory",
        "Converts the RDD to a DataFrame and removes the RDD reference",
      ],
      1,
      "unpersist() removes the RDD's cached partitions from all storage (memory and disk), making that space available for other RDDs or jobs. The RDD object still exists in your program and can still be used — it will just recompute from its lineage if accessed again."
    ),
    coding(
      "persist-coding-1",
      "Write a PySpark program that: (1) creates an RDD of numbers 1 to 1,000,000, (2) applies an expensive transformation (map each to its square, filter squares divisible by 13), (3) caches the result using MEMORY_AND_DISK, (4) calls three different actions on it (count, sum via reduce, max), (5) unpersists when done. Print timing for the first and second actions to show the caching benefit.",
      `from pyspark.sql import SparkSession
from pyspark import StorageLevel
import time

spark = SparkSession.builder.appName("PersistPractice").master("local[*]").getOrCreate()
sc = spark.sparkContext

# TODO: create RDD 1..1_000_000
# TODO: map to squares, filter divisible by 13
# TODO: persist with MEMORY_AND_DISK
# TODO: time the first action (count)
# TODO: time the second action (reduce sum) — should be faster
# TODO: get max
# TODO: unpersist

spark.stop()`,
      `from pyspark.sql import SparkSession
from pyspark import StorageLevel
import time

spark = SparkSession.builder.appName("PersistPractice").master("local[*]").getOrCreate()
sc = spark.sparkContext
sc.setLogLevel("ERROR")

# Build expensive RDD
rdd = (
    sc.parallelize(range(1, 1_000_001))
    .map(lambda x: x * x)
    .filter(lambda x: x % 13 == 0)
)

# Persist with MEMORY_AND_DISK
rdd.persist(StorageLevel.MEMORY_AND_DISK)

# First action — fills the cache
t0 = time.time()
count = rdd.count()
t1 = time.time()
print(f"count = \${count}, time = \${t1 - t0:.3f}s  (cache miss — pipeline ran)")

# Second action — served from cache
t2 = time.time()
total = rdd.reduce(lambda a, b: a + b)
t3 = time.time()
print(f"sum   = \${total}, time = \${t3 - t2:.3f}s  (cache hit — much faster)")

# Third action — also from cache
max_val = rdd.max()
print(f"max   = \${max_val}")

# Free resources
rdd.unpersist()
print("Cache cleared")

spark.stop()`
    ),
  ],
};

const SPARK_BASICS_REGISTRY = {
  "spark::basics::intro-big-data":    introsBigData,
  "spark::basics::intro-spark":       introSpark,
  "spark::basics::spark-components":  sparkComponents,
  "spark::basics::spark-architecture": sparkArchitecture,
  "spark::basics::spark-setup":       sparkSetup,
  "spark::basics::spark-deployment":  sparkDeployment,
  "spark::basics::intro-rdd":         introRdd,
  "spark::basics::rdd-operations":    rddOperations,
  "spark::basics::spark-persistence": sparkPersistence,
};

export function getSparkBasicsContent(courseId, section, topicId) {
  return SPARK_BASICS_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
