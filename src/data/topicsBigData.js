function mcq(id, question, options, answerIndex, explanation) {
  return { type: "mcq", id, question, options, answerIndex, explanation };
}
function coding(id, question, starterCode, sampleSolution) {
  return { type: "coding", id, question, starterCode, sampleSolution };
}

const INTRO_BIG_DATA = {
  id: "intro-big-data", title: "Introduction to Big Data",
  courseId: "big-data-fundamentals", section: "basics",
  prev: null, next: "distributed-computing",
  introduction: "Big Data refers to datasets so large and complex that traditional data processing tools cannot handle them efficiently. Every day, 2.5 quintillion bytes of data are created — from social media, IoT sensors, transactions, and logs.",
  realWorldAnalogy: {
    title: "Library vs Ocean of Books",
    body: "A traditional database is like a well-organized library — perfect for finding one book. Big Data is like an ocean of books scattered across thousands of buildings worldwide. You need distributed systems to index, search, and read them all at once."
  },
  conceptSteps: [
    { step: 1, title: "What is Big Data?", explanation: "Data that exceeds the storage/processing capacity of a single machine. Measured in petabytes (PB) or exabytes (EB). Examples: Facebook processes 500 TB/day, Google indexes 130 trillion pages.", code: `-- Scale comparison
1 GB  = 1,000 MB   (small database)
1 TB  = 1,000 GB   (corporate data warehouse)
1 PB  = 1,000 TB   (Facebook daily data)
1 EB  = 1,000 PB   (internet archive)` },
    { step: 2, title: "3Vs of Big Data", explanation: "Volume (how much data), Velocity (how fast it arrives), Variety (structured/unstructured/semi-structured). Extended 5Vs add Veracity (data quality) and Value (business usefulness).", code: `Volume   → Terabytes to Exabytes of data
Velocity → Real-time streams (IoT, clickstreams)
Variety  → CSV + JSON + images + videos + logs
Veracity → Noisy, incomplete, inconsistent data
Value    → Insights derived from the data` },
    { step: 3, title: "Structured vs Unstructured Data", explanation: "Structured: rows/columns in RDBMS (20% of data). Unstructured: emails, images, videos, social posts (80% of data). Semi-structured: JSON, XML, logs — have tags but no fixed schema.", code: `-- Structured (SQL table)
emp_id | name  | salary
1      | Alice | 90000

-- Semi-structured (JSON)
{"emp_id": 1, "name": "Alice", "skills": ["Java","Spark"]}

-- Unstructured
employee_photo.jpg, performance_review.pdf` },
    { step: 4, title: "Traditional Systems vs Big Data", explanation: "RDBMS limitations: single server, vertical scaling (buy bigger machine), expensive, can't handle unstructured data. Big Data solution: horizontal scaling (add more nodes), commodity hardware, distributed processing.", code: `Traditional:  1 powerful server  → bottleneck
Big Data:     1000 commodity nodes → scales linearly

Cost: 1 enterprise server = $500K
      100 commodity nodes = $100K + handles 100x more` },
  ],
  keyTakeaways: [
    "Big Data = Volume + Velocity + Variety exceeding single-machine capacity",
    "80% of world data is unstructured — Big Data tools handle all types",
    "Horizontal scaling (more nodes) replaces vertical scaling (bigger machine)",
    "Traditional RDBMS cannot handle petabyte-scale or real-time streaming",
  ],
  practiceQuestions: [
    mcq("bd-1","Which of the 3Vs refers to the speed at which data is generated?",["Volume","Velocity","Variety","Veracity"],1,"Velocity refers to the rate/speed of data generation, such as real-time sensor data or social media streams."),
    mcq("bd-2","What percentage of world data is estimated to be unstructured?",["20%","50%","80%","95%"],2,"Approximately 80% of world data is unstructured — images, videos, emails, logs — that traditional RDBMS cannot efficiently process."),
    mcq("bd-3","Horizontal scaling means:",["Buying a more powerful single machine","Adding more machines to a cluster","Increasing RAM on existing servers","Upgrading CPU cores"],1,"Horizontal scaling adds more nodes to distribute the workload, as opposed to vertical scaling which upgrades existing hardware."),
    coding("bd-c1","List the 5Vs of Big Data with one real-world example for each V.","# Fill in each V:\nvolume = ''\nvelocity = ''\nvariety = ''\nveracity = ''\nvalue = ''","volume = 'Facebook stores 100 PB of user data'\nvelocity = 'Twitter processes 500K tweets/second'\nvariety = 'Netflix stores movies, metadata, clickstreams'\nveracity = 'IoT sensor readings with noise/errors'\nvalue = 'Amazon recommends products → increases revenue'"),
  ],
};

const DISTRIBUTED_COMPUTING = {
  id: "distributed-computing", title: "Distributed Computing Basics",
  courseId: "big-data-fundamentals", section: "basics",
  prev: "intro-big-data", next: "big-data-ecosystem",
  introduction: "Distributed computing splits a large task across multiple machines (nodes) that work in parallel and communicate over a network. It enables processing of data that would be impossible on a single machine.",
  realWorldAnalogy: {
    title: "Restaurant Kitchen",
    body: "A single chef (one server) can handle a small restaurant. A large banquet hall needs dozens of specialized chefs (distributed nodes) — each handling appetizers, mains, desserts — all coordinated by a head chef (master node)."
  },
  conceptSteps: [
    { step: 1, title: "Cluster Computing", explanation: "A cluster is a group of machines (nodes) connected by a network. Has a Master node (coordinates work) and Worker nodes (execute tasks). All nodes share a distributed file system.", code: `Cluster Architecture:
  [Master Node]
      |
  ---------
  |   |   |
[W1][W2][W3]  ← Worker Nodes

Master: assigns tasks, tracks progress
Workers: execute tasks, store data` },
    { step: 2, title: "Distributed Storage", explanation: "Data is split into blocks and stored across multiple nodes. HDFS splits files into 128MB blocks. Each block is replicated 3 times for fault tolerance. No single point of data loss.", code: `File: sales_data.csv (512 MB)
Block 1 (128MB) → Node1, Node2, Node5
Block 2 (128MB) → Node2, Node3, Node6
Block 3 (128MB) → Node3, Node4, Node1
Block 4 (128MB) → Node4, Node5, Node2` },
    { step: 3, title: "Parallel Processing", explanation: "Instead of processing data sequentially on one machine, distribute the data and process chunks simultaneously on multiple machines. Reduces time from hours to minutes.", code: `Sequential (1 node):
  100 GB ÷ 1 node = 100 min

Parallel (10 nodes):
  100 GB ÷ 10 nodes = 10 min each
  All 10 run simultaneously → done in ~10 min` },
    { step: 4, title: "Fault Tolerance", explanation: "Distributed systems handle node failures gracefully. Data replication ensures no data loss. Failed tasks are automatically retried on other nodes. The system continues without human intervention.", code: `Node3 fails mid-job:
1. Master detects missed heartbeat (30s timeout)
2. Master reassigns Node3's tasks to Node7
3. Data on Node3 is read from replica on Node5
4. Job completes without interruption` },
  ],
  keyTakeaways: [
    "Clusters split work across master + worker nodes communicating over network",
    "Data is stored in replicated blocks across nodes for fault tolerance",
    "Parallel processing reduces computation time proportionally to node count",
    "Heartbeat mechanism detects failures; tasks are automatically re-scheduled",
  ],
  practiceQuestions: [
    mcq("dc-1","What is the default block size in HDFS?",["64 MB","128 MB","256 MB","512 MB"],1,"HDFS default block size is 128 MB in Hadoop 2.x+. Larger blocks reduce NameNode metadata overhead."),
    mcq("dc-2","What is the default replication factor in HDFS?",["1","2","3","5"],2,"HDFS replicates each block 3 times by default, providing fault tolerance when up to 2 nodes fail."),
    mcq("dc-3","In a master-worker cluster, which node assigns tasks?",["Worker Node","DataNode","Master Node","TaskTracker"],2,"The Master node (NameNode in HDFS, ResourceManager in YARN) coordinates the cluster and assigns work to worker nodes."),
    coding("dc-c1","Calculate: if a 1TB file is stored with replication factor 3, how much total disk space is used across the cluster?","file_size_tb = 1\nreplication_factor = 3\ntotal_disk_space = ?  # Calculate","file_size_tb = 1\nreplication_factor = 3\ntotal_disk_space = file_size_tb * replication_factor\nprint(f'Total disk used: {total_disk_space} TB')  # 3 TB"),
  ],
};

const BIG_DATA_ECOSYSTEM = {
  id: "big-data-ecosystem", title: "Big Data Ecosystem Overview",
  courseId: "big-data-fundamentals", section: "basics",
  prev: "distributed-computing", next: "batch-vs-streaming",
  introduction: "The Big Data ecosystem is a collection of tools that handle different stages of data: storage, processing, messaging, querying, and orchestration. No single tool does everything — they work together in pipelines.",
  realWorldAnalogy: {
    title: "Factory Assembly Line",
    body: "A factory has raw material storage (HDFS/S3), conveyor belts (Kafka), processing machines (Spark), quality control (Hive queries), and a plant manager scheduling everything (Airflow). Each tool has a specific role."
  },
  conceptSteps: [
    { step: 1, title: "Storage Layer", explanation: "HDFS (Hadoop Distributed File System) for on-premise distributed storage. Amazon S3, Azure ADLS, Google GCS for cloud storage. All are highly durable, scalable, and cheap.", code: `On-premise:  hdfs dfs -put data.csv /warehouse/
Cloud S3:    s3://my-bucket/warehouse/data.csv
Cloud ADLS:  abfss://container@account.dfs.core.windows.net/` },
    { step: 2, title: "Processing Layer", explanation: "Hadoop MapReduce (batch, disk-based, slow). Apache Spark (batch + streaming, in-memory, 10-100x faster). Flink (true streaming). Spark is the dominant processing engine today.", code: `# Spark processes 1TB in minutes
# MapReduce takes hours for the same job
spark = SparkSession.builder.appName("ETL").getOrCreate()
df = spark.read.parquet("s3://bucket/data/")
df.groupBy("category").count().write.parquet("s3://bucket/output/")` },
    { step: 3, title: "Messaging / Streaming Layer", explanation: "Apache Kafka: distributed message queue for real-time data streams. Producers publish events, Consumers read them. Handles millions of events/second. Decouples data producers from consumers.", code: `Kafka Pipeline:
  Web App → [Kafka Topic: user-clicks] → Spark Streaming
  IoT Sensor → [Kafka Topic: sensor-data] → Flink
  DB Changes → [Kafka Topic: cdc-events] → Delta Lake` },
    { step: 4, title: "Query & Orchestration Layer", explanation: "Hive/Presto/Spark SQL: SQL queries on distributed data. HBase: NoSQL for low-latency lookups. Airflow: schedules and monitors data pipelines (DAGs). Grafana: visualizes metrics.", code: `# Airflow DAG scheduling ETL pipeline
from airflow import DAG
from airflow.operators.bash import BashOperator
with DAG('daily_etl', schedule_interval='0 2 * * *') as dag:
    extract = BashOperator(task_id='extract', bash_command='spark-submit extract.py')
    transform = BashOperator(task_id='transform', bash_command='spark-submit transform.py')
    extract >> transform` },
  ],
  keyTakeaways: [
    "HDFS/S3 for storage, Kafka for streaming ingestion, Spark for processing",
    "Hive provides SQL interface on top of distributed storage",
    "Airflow orchestrates and schedules data pipeline workflows",
    "Tools are composable — choose the right tool for each stage",
  ],
  practiceQuestions: [
    mcq("bde-1","Which tool is used for real-time message streaming in the Big Data ecosystem?",["HDFS","Hive","Apache Kafka","HBase"],2,"Apache Kafka is the primary distributed messaging system for real-time data streaming, decoupling producers from consumers."),
    mcq("bde-2","What does Apache Airflow manage?",["Distributed file storage","SQL queries on Hadoop","Workflow orchestration and scheduling","Real-time stream processing"],2,"Apache Airflow manages and schedules data pipeline workflows as DAGs (Directed Acyclic Graphs)."),
    mcq("bde-3","Which processing engine is 10-100x faster than Hadoop MapReduce?",["Hive","HBase","Apache Spark","Sqoop"],2,"Apache Spark uses in-memory processing instead of disk I/O at each step, making it 10-100x faster than MapReduce."),
    coding("bde-c1","Match each Big Data tool to its primary purpose by completing the dictionary.","tools = {\n  'HDFS': '',\n  'Kafka': '',\n  'Spark': '',\n  'Hive': '',\n  'Airflow': ''\n}","tools = {\n  'HDFS': 'Distributed file storage',\n  'Kafka': 'Real-time message streaming',\n  'Spark': 'In-memory distributed processing',\n  'Hive': 'SQL queries on Hadoop data',\n  'Airflow': 'Pipeline orchestration and scheduling'\n}"),
  ],
};

const BATCH_VS_STREAMING = {
  id: "batch-vs-streaming", title: "Batch vs Stream Processing",
  courseId: "big-data-fundamentals", section: "concepts",
  prev: "big-data-ecosystem", next: "storage-formats",
  introduction: "Data can be processed in two fundamental ways: batch (collect then process large chunks on a schedule) or streaming (process each event as it arrives in real time). The choice depends on latency requirements and business needs.",
  realWorldAnalogy: {
    title: "Bank Statement vs ATM Balance",
    body: "A monthly bank statement is batch processing — all transactions collected over a month then processed together. Checking your ATM balance is stream processing — it reflects every transaction the instant it happens."
  },
  conceptSteps: [
    { step: 1, title: "Batch Processing", explanation: "Collect data over a period (hours/days), then process the entire dataset at once. High throughput, high latency (minutes to hours). Best for: nightly ETL, monthly reports, historical analysis.", code: `# Batch: process yesterday's logs at 2 AM
spark = SparkSession.builder.getOrCreate()
df = spark.read.parquet("hdfs:///logs/date=2024-01-15/")
summary = df.groupBy("error_type").count()
summary.write.parquet("hdfs:///reports/daily/2024-01-15/")` },
    { step: 2, title: "Stream Processing", explanation: "Process each event as it arrives — milliseconds to seconds latency. Continuous processing. Best for: fraud detection, real-time dashboards, IoT monitoring, recommendation engines.", code: `# Stream: process every click as it happens
from pyspark.sql import SparkSession
spark = SparkSession.builder.getOrCreate()
stream_df = spark.readStream.format("kafka") \\
    .option("subscribe", "user-clicks").load()
stream_df.writeStream.format("console").start().awaitTermination()` },
    { step: 3, title: "Lambda Architecture", explanation: "Hybrid: Batch layer (accurate, complete, high latency) + Speed layer (approximate, real-time, low latency) + Serving layer (merges both for queries). Complex to maintain two codebases.", code: `Lambda Architecture:
  Raw Data → [Batch Layer]  → Batch Views   ↘
           → [Speed Layer] → Real-time Views → [Serving Layer] → Queries` },
    { step: 4, title: "Kappa Architecture", explanation: "Simplified: only a Speed layer (streaming). All data flows through streaming system. Historical reprocessing done by replaying the stream. Simpler — one codebase. Enabled by Kafka's durable log retention.", code: `Kappa Architecture:
  All Data → [Kafka] → [Spark Streaming / Flink] → [Serving Layer]

  Reprocess history: replay Kafka from offset 0
  No separate batch system needed` },
  ],
  keyTakeaways: [
    "Batch: high throughput, high latency — for scheduled/historical processing",
    "Streaming: low latency, continuous — for real-time decisions",
    "Lambda = batch + speed layers (two codebases, complex)",
    "Kappa = streaming only (simpler, Kafka enables history replay)",
  ],
  practiceQuestions: [
    mcq("bvs-1","Which processing model is best for detecting credit card fraud in real time?",["Batch processing","Stream processing","Lambda architecture only","Neither — use SQL"],1,"Stream processing provides millisecond-to-second latency needed for real-time fraud detection as transactions occur."),
    mcq("bvs-2","What is the key difference between Lambda and Kappa architectures?",["Lambda uses Spark, Kappa uses Flink","Lambda has both batch and speed layers; Kappa uses streaming only","Lambda is faster","Kappa requires Hadoop"],1,"Lambda maintains separate batch and speed layers. Kappa simplifies by using only a streaming layer, reprocessing history by replaying the stream."),
    mcq("bvs-3","Monthly payroll calculation is an example of:",["Stream processing","Real-time processing","Batch processing","Event-driven processing"],2,"Monthly payroll collects all data over a month and processes it at once — a classic batch processing use case."),
    coding("bvs-c1","Classify each use case as 'batch' or 'streaming'.","use_cases = {\n  'Monthly sales report': '',\n  'ATM fraud detection': '',\n  'Nightly ETL pipeline': '',\n  'Live sports score update': '',\n  'Annual tax computation': ''\n}","use_cases = {\n  'Monthly sales report': 'batch',\n  'ATM fraud detection': 'streaming',\n  'Nightly ETL pipeline': 'batch',\n  'Live sports score update': 'streaming',\n  'Annual tax computation': 'batch'\n}"),
  ],
};

const STORAGE_FORMATS = {
  id: "storage-formats", title: "Big Data Storage Formats",
  courseId: "big-data-fundamentals", section: "concepts",
  prev: "batch-vs-streaming", next: "data-pipelines",
  introduction: "Choosing the right file format is critical for Big Data performance. Different formats offer different trade-offs between read/write speed, compression, schema support, and compatibility.",
  realWorldAnalogy: {
    title: "Document Formats",
    body: "CSV is like plain text — readable by anyone but large. Parquet is like a compressed ZIP organized by chapters — you can extract just chapter 3 without reading the whole book. ORC is similar but optimized for Hive's reading patterns."
  },
  conceptSteps: [
    { step: 1, title: "CSV and JSON", explanation: "CSV: human-readable, widely compatible, no compression, no schema. JSON: flexible nested structure, semi-structured, verbose. Both are row-based — must scan entire file for column queries.", code: `# CSV - simple, no schema enforcement
name,age,salary
Alice,30,90000
Bob,25,75000

# JSON - flexible, nested
{"name":"Alice","age":30,"address":{"city":"NYC"}}` },
    { step: 2, title: "Parquet — Columnar Format", explanation: "Stores data column by column instead of row by row. Read only the columns you need. Excellent compression (similar values together). Default recommended format for Spark analytics.", code: `# Parquet stores columns separately:
# [Alice,Bob,Charlie] [30,25,35] [90000,75000,120000]

# Query only salary column → reads 1/3 of data
df = spark.read.parquet("data.parquet")
df.select("salary").show()  # Only salary column read from disk` },
    { step: 3, title: "ORC — Optimized for Hive", explanation: "Optimized Row Columnar format. Similar to Parquet but with better Hive integration and built-in bloom filters for predicate pushdown. Slightly better compression than Parquet. Preferred in Hive workloads.", code: `-- Create Hive table with ORC
CREATE TABLE sales (
  id INT, amount DOUBLE, date STRING
) STORED AS ORC;

-- ORC features: indexes, bloom filters, compression
-- 75% smaller than CSV, 3x faster reads` },
    { step: 4, title: "Avro — Schema Evolution King", explanation: "Row-based format with schema embedded in JSON. Excellent for write-heavy workloads and schema evolution (add/remove fields). Preferred for Kafka messages. Splittable for distributed processing.", code: `# Avro schema definition
{
  "type": "record",
  "name": "User",
  "fields": [
    {"name": "id",    "type": "int"},
    {"name": "name",  "type": "string"},
    {"name": "email", "type": ["null","string"], "default": null}
  ]
}` },
  ],
  keyTakeaways: [
    "Parquet: best for analytics/read-heavy — columnar, compressed, Spark default",
    "ORC: best for Hive workloads — columnar with bloom filters",
    "Avro: best for Kafka/streaming — row-based with schema evolution",
    "CSV/JSON: use only for ingestion/interop — never for production analytics storage",
  ],
  practiceQuestions: [
    mcq("sf-1","Which file format stores data column by column?",["CSV","JSON","Parquet","Avro"],2,"Parquet is a columnar storage format that stores each column separately, enabling reading only required columns and better compression."),
    mcq("sf-2","Which format is best suited for Kafka message serialization?",["ORC","Parquet","CSV","Avro"],3,"Avro is preferred for Kafka because of its compact binary format, embedded schema, and excellent schema evolution support."),
    mcq("sf-3","What is the main advantage of columnar formats for analytics queries?",["Faster writes","Only required columns are read from disk","Better for nested data","Human readable"],1,"Columnar formats allow reading only the specific columns in a SELECT query, dramatically reducing I/O compared to row-based formats."),
    coding("sf-c1","Write PySpark code to read a CSV file and save it as Parquet with Snappy compression.","from pyspark.sql import SparkSession\nspark = SparkSession.builder.getOrCreate()\n# Read CSV and write as Parquet\ndf = ","from pyspark.sql import SparkSession\nspark = SparkSession.builder.getOrCreate()\ndf = spark.read.option('header','true').option('inferSchema','true').csv('input.csv')\ndf.write.option('compression','snappy').parquet('output.parquet')"),
  ],
};

const DATA_PIPELINES = {
  id: "data-pipelines", title: "Data Pipeline Architecture",
  courseId: "big-data-fundamentals", section: "concepts",
  prev: "storage-formats", next: null,
  introduction: "A data pipeline moves data from source systems through transformation and into a destination for analysis. Modern architectures like the Data Lakehouse and Medallion pattern provide scalable, reliable, and cost-effective ways to manage enterprise data.",
  realWorldAnalogy: {
    title: "Water Treatment Plant",
    body: "Raw water (Bronze/raw data) is collected from rivers. It's filtered and treated (Silver/cleaned). Finally it's purified and ready for drinking (Gold/aggregated). Each stage improves quality for the next consumer."
  },
  conceptSteps: [
    { step: 1, title: "ETL vs ELT", explanation: "ETL (Extract-Transform-Load): transform before loading — traditional data warehouse approach, schema-on-write. ELT (Extract-Load-Transform): load raw first, transform later — modern data lake approach, schema-on-read. ELT is preferred in Big Data because storage is cheap.", code: `# ETL (traditional)
extract() → transform() → load_to_warehouse()

# ELT (modern Big Data)
extract() → load_to_data_lake() → transform_when_needed()

# ELT advantage: raw data preserved, transform logic changeable` },
    { step: 2, title: "Data Lake vs Data Warehouse vs Lakehouse", explanation: "Data Lake: stores all raw data (structured + unstructured) cheaply, schema-on-read. Data Warehouse: stores structured, curated data for BI, schema-on-write, expensive. Lakehouse: combines both — ACID transactions on data lake (Delta Lake, Apache Iceberg).", code: `Data Lake:      S3/HDFS — raw CSV, JSON, images, logs
Data Warehouse: Redshift/Snowflake — clean structured tables
Lakehouse:      Delta Lake on S3 — ACID + schema + raw data` },
    { step: 3, title: "Medallion Architecture", explanation: "Three-layer data quality framework. Bronze: raw ingested data (no changes). Silver: cleaned, validated, joined data. Gold: aggregated, business-ready data for BI/ML. Enables reprocessing at any layer.", code: `Bronze (Raw):
  s3://lake/bronze/orders/date=2024-01-15/*.json

Silver (Cleaned):
  s3://lake/silver/orders/  # nulls removed, types cast, deduped

Gold (Aggregated):
  s3://lake/gold/daily_revenue/  # SUM(amount) GROUP BY date,region` },
    { step: 4, title: "Pipeline Orchestration with Airflow", explanation: "Apache Airflow schedules and monitors data pipelines as DAGs (Directed Acyclic Graphs). Each node in the DAG is a task. Tasks have dependencies — Airflow ensures correct execution order, retries failures, and sends alerts.", code: `from airflow import DAG
from airflow.operators.bash import BashOperator
from datetime import datetime

with DAG('medallion_pipeline', schedule_interval='@daily', start_date=datetime(2024,1,1)) as dag:
    bronze = BashOperator(task_id='ingest_bronze', bash_command='python ingest.py')
    silver = BashOperator(task_id='clean_silver',  bash_command='spark-submit clean.py')
    gold   = BashOperator(task_id='agg_gold',      bash_command='spark-submit aggregate.py')
    bronze >> silver >> gold` },
  ],
  keyTakeaways: [
    "ELT preferred in Big Data — load raw first, transform on-demand",
    "Lakehouse = Data Lake + ACID transactions (Delta Lake/Iceberg)",
    "Medallion: Bronze (raw) → Silver (cleaned) → Gold (aggregated)",
    "Airflow orchestrates pipeline tasks as DAGs with scheduling and retry",
  ],
  practiceQuestions: [
    mcq("dp-1","In Medallion Architecture, which layer contains raw, unmodified ingested data?",["Gold","Silver","Bronze","Platinum"],2,"Bronze layer stores raw data exactly as ingested from sources — no transformations. This preserves original data for reprocessing."),
    mcq("dp-2","What does ELT stand for in modern data pipelines?",["Export-Load-Transform","Extract-Load-Transform","Extract-Link-Transfer","Extend-Load-Transfer"],1,"ELT = Extract-Load-Transform. Data is loaded to the lake raw, then transformed as needed — enabled by cheap cloud storage."),
    mcq("dp-3","Apache Airflow manages pipelines as:",["SQL queries","REST APIs","Directed Acyclic Graphs (DAGs)","Kafka topics"],2,"Airflow represents pipelines as DAGs where nodes are tasks and edges define dependencies, ensuring correct execution order."),
    coding("dp-c1","Define the three Medallion layers for an e-commerce orders pipeline.","layers = {\n  'bronze': '',  # describe what's stored\n  'silver': '',\n  'gold': ''\n}","layers = {\n  'bronze': 'Raw orders JSON from Kafka — no changes, partitioned by date',\n  'silver': 'Cleaned orders: nulls removed, types cast, duplicates dropped, joined with customers',\n  'gold': 'Daily revenue aggregated by region and category for BI dashboards'\n}"),
  ],
};

const BIG_DATA_REGISTRY = {
  "big-data-fundamentals::basics::intro-big-data":        INTRO_BIG_DATA,
  "big-data-fundamentals::basics::distributed-computing": DISTRIBUTED_COMPUTING,
  "big-data-fundamentals::basics::big-data-ecosystem":    BIG_DATA_ECOSYSTEM,
  "big-data-fundamentals::concepts::batch-vs-streaming":  BATCH_VS_STREAMING,
  "big-data-fundamentals::concepts::storage-formats":     STORAGE_FORMATS,
  "big-data-fundamentals::concepts::data-pipelines":      DATA_PIPELINES,
};

export function getBigDataContent(courseId, section, topicId) {
  return BIG_DATA_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
