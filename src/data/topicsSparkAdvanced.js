function mcq(id, question, options, answerIndex, explanation) {
  return { type: "mcq", id, question, options, answerIndex, explanation };
}
function coding(id, question, starterCode, sampleSolution) {
  return { type: "coding", id, question, starterCode, sampleSolution };
}

const sparkInternals = {
  id: "spark-internals",
  title: "Spark Internals: DAG, Tungsten & Catalyst",
  courseId: "spark",
  section: "advanced",
  prev: null,
  next: "advanced-spark-sql",
  introduction:
    "Understanding Spark internals is essential for writing efficient distributed applications. Spark converts your code into a Directed Acyclic Graph (DAG) of stages, schedules tasks onto executors, and uses the Tungsten engine for binary memory management and whole-stage code generation. The Catalyst optimizer transforms SQL and DataFrame operations through four phases before any code runs.",
  realWorldAnalogy: {
    title: "A Factory Assembly Line",
    body: "Think of Spark internals as a factory. The DAG Scheduler is the factory planner who breaks a product order into stages (cut, assemble, paint). The Task Scheduler is the floor manager who assigns each step to available workers (executors). Tungsten is the automated machinery that processes raw materials in the most efficient binary format rather than hand-wrapping each piece. Catalyst is the industrial engineer who reviews the blueprints and optimizes the plan before production starts.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "DAG Scheduler",
      explanation:
        "The DAG Scheduler breaks a job into stages by identifying shuffle boundaries. A new stage starts whenever data must be redistributed across partitions (e.g., groupBy, join). Within a stage, tasks run in a pipeline. The scheduler submits stages to the Task Scheduler.",
      code: `// Trigger a job — Spark builds the DAG internally
val result = rdd
  .map(x => (x % 10, x))       // Stage 1: narrow transformation
  .groupByKey()                  // Shuffle boundary → new stage
  .mapValues(_.sum)             // Stage 2: after shuffle
  .collect()
// Use Spark UI Jobs tab to see the DAG visualization`,
    },
    {
      step: 2,
      title: "Task Scheduler",
      explanation:
        "The Task Scheduler takes stages from the DAG Scheduler and assigns individual tasks to executor slots. It uses data locality (PROCESS_LOCAL → NODE_LOCAL → RACK_LOCAL → ANY) to minimize data movement. Failed tasks are retried up to spark.task.maxFailures times.",
      code: `// Configure task scheduling behavior
spark.conf.set("spark.task.maxFailures", "4")
spark.conf.set("spark.locality.wait", "3s")
spark.conf.set("spark.locality.wait.node", "1s")
// Check the Stages tab in Spark UI to see task assignment and locality`,
    },
    {
      step: 3,
      title: "Tungsten Engine",
      explanation:
        "Tungsten stores data in off-heap binary format (UnsafeRow) instead of JVM objects, reducing GC pressure. Whole-Stage Code Generation (WSCG) fuses multiple operators into a single compiled Java function, eliminating virtual function calls and iterator overhead.",
      code: `// Whole-stage code generation is on by default
spark.conf.set("spark.sql.codegen.wholeStage", "true")
spark.conf.set("spark.sql.codegen.fallback", "true")

// Check generated code via explain
df.explain("codegen")
// Or in SQL
spark.sql("EXPLAIN CODEGEN SELECT * FROM t WHERE id > 100")`,
    },
    {
      step: 4,
      title: "Catalyst Optimizer",
      explanation:
        "Catalyst transforms a query through four phases: (1) Analysis — resolve attribute names and types against the catalog; (2) Logical Optimization — apply rule-based rewrites (predicate pushdown, constant folding); (3) Physical Planning — generate multiple physical plans and pick the best via cost model; (4) Code Generation — produce JVM bytecode via Tungsten.",
      code: `import org.apache.spark.sql.functions._

val df = spark.read.parquet("sales.parquet")
val result = df
  .filter(col("amount") > 1000)   // Catalyst pushes this to scan
  .select("customer_id", "amount")
  .groupBy("customer_id")
  .agg(sum("amount").as("total"))

// Inspect all four plan phases
result.explain("formatted")
// Output shows: == Parsed Logical Plan == / == Analyzed == /
//               == Optimized Logical Plan == / == Physical Plan ==`,
    },
  ],
  keyTakeaways: [
    "DAG Scheduler creates stages at shuffle boundaries; Task Scheduler assigns tasks to executors with data locality preference.",
    "Tungsten uses binary off-heap memory (UnsafeRow) and whole-stage code generation to eliminate JVM overhead.",
    "Catalyst optimizer has four phases: Analysis, Logical Optimization, Physical Planning, and Code Generation.",
    "Use df.explain('formatted') to inspect all optimizer phases and diagnose plan issues.",
    "Understanding stage boundaries helps you minimize shuffles, the most expensive Spark operation.",
  ],
  practiceQuestions: [
    mcq(
      "si-mcq-1",
      "What triggers the creation of a new stage in Spark's DAG Scheduler?",
      [
        "A map() transformation",
        "A shuffle operation such as groupByKey or join",
        "Calling collect() on an RDD",
        "Creating a new SparkContext",
      ],
      1,
      "Stages are separated by shuffle boundaries. Narrow transformations (map, filter) stay in the same stage; wide transformations (groupByKey, join) require a shuffle and start a new stage."
    ),
    mcq(
      "si-mcq-2",
      "What is the primary benefit of Tungsten's UnsafeRow binary format?",
      [
        "It enables SQL syntax inside Spark jobs",
        "It stores data off-heap in a compact binary layout, reducing GC pressure",
        "It automatically partitions data across nodes",
        "It provides encryption for sensitive data",
      ],
      1,
      "UnsafeRow stores data in contiguous off-heap memory using a binary format. This avoids JVM object overhead and garbage collection pauses that would occur with regular Java objects."
    ),
    mcq(
      "si-mcq-3",
      "Which Catalyst optimizer phase resolves column names and data types against the schema catalog?",
      [
        "Logical Optimization",
        "Physical Planning",
        "Analysis",
        "Code Generation",
      ],
      2,
      "The Analysis phase resolves unresolved attribute references (column names) against the catalog and assigns data types. Logical Optimization applies rule-based rewrites after analysis is complete."
    ),
    coding(
      "si-coding-1",
      "Write a Spark Scala snippet that reads a Parquet file, applies a filter and aggregation, then prints the formatted execution plan showing all Catalyst phases.",
      `import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._

val spark = SparkSession.builder().appName("CatalystDemo").getOrCreate()

// TODO: read "orders.parquet", filter where total > 500,
// group by region, sum total, then call explain("formatted")
`,
      `import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._

val spark = SparkSession.builder().appName("CatalystDemo").getOrCreate()

val df = spark.read.parquet("orders.parquet")

val result = df
  .filter(col("total") > 500)
  .groupBy("region")
  .agg(sum("total").as("region_total"))

result.explain("formatted")
// Shows Parsed → Analyzed → Optimized Logical → Physical plans`
    ),
  ],
};

const advancedSparkSQL = {
  id: "advanced-spark-sql",
  title: "Advanced Spark SQL: CBO, AQE & Dynamic Pruning",
  courseId: "spark",
  section: "advanced",
  prev: "spark-internals",
  next: "performance-optimization",
  introduction:
    "Spark SQL has evolved far beyond basic queries. Cost-Based Optimization (CBO) uses table statistics to choose better join strategies. Adaptive Query Execution (AQE) re-optimizes plans at runtime based on actual partition sizes. Dynamic Partition Pruning eliminates partition scans at query time. Together these features can dramatically reduce query execution time without any code changes.",
  realWorldAnalogy: {
    title: "A GPS Navigation System",
    body: "Basic SQL is like a GPS that plans your route before you leave and never changes it. CBO is like a GPS that knows historical traffic patterns and picks the best route upfront. AQE is like a GPS that monitors live traffic while you drive and reroutes dynamically when it sees a jam ahead. Dynamic Partition Pruning is like the GPS skipping entire highway segments it knows are irrelevant to your destination.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Cost-Based Optimization (CBO)",
      explanation:
        "CBO collects table and column statistics (row count, distinct values, min/max, null count) and uses them to estimate the cost of different physical plans. It can choose broadcast joins over sort-merge joins when one table is small, or reorder joins to minimize intermediate result sizes.",
      code: `-- Collect statistics for CBO
ANALYZE TABLE orders COMPUTE STATISTICS;
ANALYZE TABLE orders COMPUTE STATISTICS FOR COLUMNS customer_id, amount;

-- Enable CBO
spark.conf.set("spark.sql.cbo.enabled", "true")
spark.conf.set("spark.sql.cbo.joinReorder.enabled", "true")

-- Check statistics
DESCRIBE EXTENDED orders`,
    },
    {
      step: 2,
      title: "Query Execution Plan",
      explanation:
        "df.explain() reveals how Spark will execute your query. The 'formatted' mode shows all plan phases with operator details. Look for BroadcastHashJoin (fast, no shuffle) vs SortMergeJoin (requires shuffle), and check if filters are pushed down to the scan.",
      code: `val df = spark.sql("""
  SELECT o.customer_id, SUM(o.amount) as total
  FROM orders o JOIN customers c ON o.customer_id = c.id
  WHERE c.region = 'US'
  GROUP BY o.customer_id
""")

// Three levels of detail
df.explain()                  // physical plan only
df.explain(true)              // all plan phases (verbose)
df.explain("formatted")       // structured, readable format
df.explain("cost")            // physical plan with cost estimates`,
    },
    {
      step: 3,
      title: "Adaptive Query Execution (AQE)",
      explanation:
        "AQE re-optimizes the query plan at runtime after each shuffle stage completes. It supports three key features: (1) Dynamic coalescing of small post-shuffle partitions to reduce task count; (2) Converting sort-merge joins to broadcast joins when runtime stats show one side is small; (3) Skew join optimization that splits large partitions.",
      code: `-- Enable AQE (default true in Spark 3.x)
spark.conf.set("spark.sql.adaptive.enabled", "true")

-- Coalesce small partitions (target 64MB)
spark.conf.set("spark.sql.adaptive.coalescePartitions.enabled", "true")
spark.conf.set("spark.sql.adaptive.advisoryPartitionSizeInBytes", "64MB")

-- Skew join optimization
spark.conf.set("spark.sql.adaptive.skewJoin.enabled", "true")
spark.conf.set("spark.sql.adaptive.skewJoin.skewedPartitionFactor", "5")`,
    },
    {
      step: 4,
      title: "Dynamic Partition Pruning",
      explanation:
        "Dynamic Partition Pruning (DPP) pushes filter conditions from a dimension table into a fact table partition scan at runtime. Instead of scanning all fact table partitions, Spark first queries the dimension table's matching keys and uses them to prune the fact table scan — essentially a runtime filter injection.",
      code: `spark.conf.set("spark.sql.optimizer.dynamicPartitionPruning.enabled", "true")

// DPP activates automatically on partitioned fact table joins
val fact = spark.read.parquet("hdfs://sales_fact/")   // partitioned by date
val dim  = spark.read.parquet("hdfs://date_dim/")

val result = fact
  .join(dim, fact("date_id") === dim("date_id"))
  .filter(dim("quarter") === "Q1")   // DPP prunes fact partitions at runtime
  .groupBy("product_id")
  .agg(sum("revenue"))

result.explain("formatted")   // look for "DynamicPruningExpression" in scan`,
    },
  ],
  keyTakeaways: [
    "Run ANALYZE TABLE ... COMPUTE STATISTICS to give CBO the data it needs for better join selection and ordering.",
    "df.explain('formatted') is your primary diagnostic tool for understanding and tuning query execution.",
    "AQE is enabled by default in Spark 3.x and handles partition coalescing, dynamic broadcast joins, and skew mitigation automatically.",
    "Dynamic Partition Pruning can eliminate large fact-table scans by injecting dimension filters at runtime.",
    "Combine CBO + AQE for best results: CBO optimizes upfront, AQE adapts during execution.",
  ],
  practiceQuestions: [
    mcq(
      "asql-mcq-1",
      "What does ANALYZE TABLE orders COMPUTE STATISTICS accomplish in Spark SQL?",
      [
        "It backs up the table to HDFS",
        "It collects row count and column statistics for the Cost-Based Optimizer",
        "It reindexes the table for faster lookups",
        "It compacts small files in the table directory",
      ],
      1,
      "ANALYZE TABLE collects metadata such as row count, column cardinality, min/max values, and null counts. CBO uses this information to estimate plan costs and choose more efficient join strategies."
    ),
    mcq(
      "asql-mcq-2",
      "Which AQE feature automatically converts a SortMergeJoin to a BroadcastHashJoin at runtime?",
      [
        "Dynamic Partition Pruning",
        "Cost-Based Optimization",
        "AQE dynamic join strategy switching",
        "Bucketing",
      ],
      2,
      "AQE collects runtime statistics after each shuffle stage. If it determines that one side of a SortMergeJoin is small enough to broadcast, it converts the join strategy dynamically without replanning from scratch."
    ),
    mcq(
      "asql-mcq-3",
      "Dynamic Partition Pruning is most beneficial when:",
      [
        "Both tables are fully unpartitioned",
        "A partitioned fact table is joined with a filtered dimension table",
        "Using RDDs instead of DataFrames",
        "Reading CSV files without a schema",
      ],
      1,
      "DPP shines when a large partitioned fact table is joined with a smaller dimension table that has a selective filter. Spark injects the matching dimension keys as a runtime filter to prune fact table partitions before the join."
    ),
    coding(
      "asql-coding-1",
      "Write Spark SQL code that enables AQE, reads two DataFrames (orders partitioned by date, calendar dimension), joins them filtering on year=2024, and prints the formatted execution plan.",
      `import org.apache.spark.sql.SparkSession

val spark = SparkSession.builder().appName("AQEDemo").getOrCreate()

// TODO: enable AQE, read orders (partitioned parquet) and calendar (parquet),
// join on date_id, filter calendar.year = 2024, call explain("formatted")
`,
      `import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._

val spark = SparkSession.builder().appName("AQEDemo").getOrCreate()

spark.conf.set("spark.sql.adaptive.enabled", "true")
spark.conf.set("spark.sql.adaptive.coalescePartitions.enabled", "true")
spark.conf.set("spark.sql.optimizer.dynamicPartitionPruning.enabled", "true")

val orders   = spark.read.parquet("hdfs://data/orders/")
val calendar = spark.read.parquet("hdfs://data/calendar/")

val result = orders
  .join(calendar, orders("date_id") === calendar("date_id"))
  .filter(calendar("year") === 2024)
  .groupBy("product_id")
  .agg(sum("amount").as("total_sales"))

result.explain("formatted")`
    ),
  ],
};

const performanceOptimization = {
  id: "performance-optimization",
  title: "Spark Performance Optimization",
  courseId: "spark",
  section: "advanced",
  prev: "advanced-spark-sql",
  next: "spark-streaming",
  introduction:
    "Performance tuning is the difference between a Spark job that finishes in minutes and one that runs for hours or fails with OOM errors. Key levers include partition count, shuffle strategy, memory configuration, serialization format, and bucketing. Understanding which knob to turn for a given bottleneck is the hallmark of an experienced Spark engineer.",
  realWorldAnalogy: {
    title: "Tuning a Racing Car",
    body: "A production Spark job is like a racing car. The partition count is the gear ratio — too few gears and the engine (executors) can't use full power; too many and there's too much overhead shifting. Shuffle is the pit stop — unavoidable but you want it as fast and infrequent as possible. Memory settings are the fuel tank and cooling system — size them wrong and you either run out or overheat. Kryo serialization is lightweight carbon fiber bodywork replacing heavy steel: same strength, far less weight.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Partition Tuning",
      explanation:
        "The default spark.sql.shuffle.partitions=200 is often too high for small datasets and too low for large ones. A good rule of thumb: aim for 100–200 MB per partition after a shuffle. Use repartition() to increase partitions before a wide join, coalesce() to reduce partitions before writing output (avoids shuffles).",
      code: `// Set shuffle partitions (tune per job)
spark.conf.set("spark.sql.shuffle.partitions", "400")

// Check current partition count
println(df.rdd.getNumPartitions)

// Repartition before a large join (causes a shuffle)
val repartitioned = df.repartition(400, col("customer_id"))

// Coalesce before writing (no shuffle, only merges within each executor)
val smallOutput = aggregated.coalesce(10)
smallOutput.write.parquet("output/")

// Auto-detect with AQE instead of manual tuning
spark.conf.set("spark.sql.adaptive.coalescePartitions.enabled", "true")`,
    },
    {
      step: 2,
      title: "Shuffle Optimization",
      explanation:
        "Shuffles are the most expensive Spark operations. Prefer reduceByKey over groupByKey on RDDs because reduceByKey combines data locally on each partition before shuffling, drastically reducing network I/O. On DataFrames, groupBy().agg() already does local aggregation. Broadcast small lookup tables to eliminate joins entirely.",
      code: `import org.apache.spark.sql.functions.broadcast

// BAD: groupByKey sends all values for each key over the network
val bad = rdd.groupByKey().mapValues(_.sum)

// GOOD: reduceByKey aggregates locally first
val good = rdd.reduceByKey(_ + _)

// Broadcast join: eliminates shuffle entirely for small tables
val smallDim = spark.read.parquet("small_dimension.parquet")
val result = largeFact.join(broadcast(smallDim), "join_key")

// Set broadcast threshold (default 10MB)
spark.conf.set("spark.sql.autoBroadcastJoinThreshold", "50MB")`,
    },
    {
      step: 3,
      title: "Memory Management",
      explanation:
        "Spark executor memory is split into: Execution memory (shuffle, sort, joins), Storage memory (cached RDDs/DataFrames), and User memory (JVM overhead). The unified memory model (Spark 1.6+) allows execution and storage to share a pool. Enable off-heap memory for Tungsten to reduce GC pauses.",
      code: `# spark-submit memory configuration
spark-submit \\
  --master yarn \\
  --deploy-mode cluster \\
  --executor-memory 8g \\
  --executor-cores 4 \\
  --driver-memory 4g \\
  --num-executors 20 \\
  --conf spark.memory.fraction=0.8 \\
  --conf spark.memory.storageFraction=0.3 \\
  --conf spark.memory.offHeap.enabled=true \\
  --conf spark.memory.offHeap.size=4g \\
  --conf spark.sql.shuffle.partitions=400 \\
  --class com.example.MyJob \\
  myapp.jar`,
    },
    {
      step: 4,
      title: "Kryo Serialization & Bucketing",
      explanation:
        "By default Spark uses Java serialization (slow, large). Kryo serialization is 10x faster and produces smaller objects. Register your custom classes with Kryo. Bucketing pre-partitions data on disk by a join/group key, eliminating the shuffle entirely on repeated queries against the same bucketed tables.",
      code: `// Enable Kryo serialization
spark.conf.set("spark.serializer", "org.apache.spark.serializer.KryoSerializer")
spark.conf.set("spark.kryo.registrationRequired", "false")  // recommended for dev

// Register custom classes
spark.conf.set("spark.kryo.classesToRegister",
  "com.example.Order,com.example.Customer")

// Bucketing: write once, join many times without shuffle
df.write
  .bucketBy(64, "customer_id")
  .sortBy("customer_id")
  .saveAsTable("orders_bucketed")

// Bucketed join — no shuffle in the Stages tab
val orders   = spark.table("orders_bucketed")
val payments = spark.table("payments_bucketed")  // same bucket count/key
orders.join(payments, "customer_id").explain()`,
    },
  ],
  keyTakeaways: [
    "Target 100–200 MB per partition; use AQE coalescePartitions to automate this for post-shuffle stages.",
    "reduceByKey performs local aggregation before the shuffle; groupByKey does not — always prefer reduceByKey on RDDs.",
    "Broadcast small tables (< 50–100 MB) to eliminate shuffle joins entirely.",
    "Kryo serialization is significantly faster than Java serialization; register custom classes for maximum benefit.",
    "Bucketing pre-sorts and pre-partitions data on disk, eliminating shuffle for repeated joins on the same key.",
  ],
  practiceQuestions: [
    mcq(
      "po-mcq-1",
      "Why is reduceByKey preferred over groupByKey for aggregations on RDDs?",
      [
        "reduceByKey supports more data types than groupByKey",
        "reduceByKey performs partial aggregation on each partition before shuffling, reducing network I/O",
        "groupByKey requires a sorted RDD as input",
        "reduceByKey automatically caches the result in memory",
      ],
      1,
      "reduceByKey combines values locally on each partition first (map-side combine), then shuffles only the partially aggregated results. groupByKey shuffles all raw values for each key, which can be orders of magnitude more data."
    ),
    mcq(
      "po-mcq-2",
      "What is the purpose of spark.sql.autoBroadcastJoinThreshold?",
      [
        "It sets the maximum size of a Parquet row group",
        "It controls the partition size after a shuffle",
        "It defines the maximum table size that Spark will automatically broadcast in a join",
        "It limits the number of concurrent shuffle connections",
      ],
      2,
      "When one side of a join is smaller than autoBroadcastJoinThreshold (default 10 MB), Spark automatically broadcasts that table to all executors, replacing a SortMergeJoin (which requires a shuffle) with a BroadcastHashJoin."
    ),
    mcq(
      "po-mcq-3",
      "Which spark-submit flag sets the JVM heap memory for each executor process?",
      [
        "--driver-memory",
        "--total-executor-cores",
        "--executor-memory",
        "--conf spark.memory.fraction",
      ],
      2,
      "--executor-memory sets the JVM heap size for each executor. --driver-memory sets the driver JVM heap. spark.memory.fraction controls what fraction of the heap is used for execution and storage within each executor."
    ),
    coding(
      "po-coding-1",
      "Write a spark-submit shell command for a YARN cluster job that sets executor memory to 10g, 5 executor cores, 30 executors, enables Kryo serialization, sets shuffle partitions to 500, and enables off-heap memory of 5g.",
      `#!/bin/bash
# TODO: write the spark-submit command with all the required configs
spark-submit \\
  --master yarn \\
`,
      `#!/bin/bash
spark-submit \\
  --master yarn \\
  --deploy-mode cluster \\
  --executor-memory 10g \\
  --executor-cores 5 \\
  --num-executors 30 \\
  --driver-memory 4g \\
  --conf spark.serializer=org.apache.spark.serializer.KryoSerializer \\
  --conf spark.sql.shuffle.partitions=500 \\
  --conf spark.memory.offHeap.enabled=true \\
  --conf spark.memory.offHeap.size=5g \\
  --conf spark.sql.adaptive.enabled=true \\
  --class com.example.MyJob \\
  myapp.jar`
    ),
  ],
};

const sparkStreaming = {
  id: "spark-streaming",
  title: "Spark Streaming: DStreams & Structured Streaming",
  courseId: "spark",
  section: "advanced",
  prev: "performance-optimization",
  next: "structured-streaming-adv",
  introduction:
    "Spark Streaming extends Spark's batch processing model to handle real-time data. The original DStream API treats a stream as a sequence of micro-batches of RDDs. Structured Streaming, introduced in Spark 2.x, treats a stream as an unbounded DataFrame and supports both micro-batch and continuous processing modes. It provides exactly-once semantics, fault tolerance, and a unified API with batch Spark SQL.",
  realWorldAnalogy: {
    title: "A Conveyor Belt in a Factory",
    body: "Batch processing is like processing an entire shipment that arrived in a truck. DStreams are like a slow conveyor belt that groups incoming items into small bins every few seconds and processes each bin separately. Structured Streaming is a modern smart conveyor with sensors — it tracks every item individually, knows its arrival time, handles late arrivals gracefully, and can be paused and resumed from exactly where it stopped.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Batch vs Streaming",
      explanation:
        "Batch processing reads bounded data sets and produces a final result. Streaming processes unbounded data continuously. Spark Streaming achieves this via micro-batching: data arriving in a time interval is collected into a mini-batch RDD and processed. Latency is typically 500ms–5s, making it near-real-time rather than true real-time.",
      code: `// Batch: reads all data, produces one result
val df = spark.read.parquet("hdfs://events/2024/")
df.groupBy("type").count().show()

// Streaming: reads continuously, updates results
val streamDf = spark.readStream
  .format("kafka")
  .option("kafka.bootstrap.servers", "broker:9092")
  .option("subscribe", "events")
  .load()
// streamDf is an unbounded DataFrame — queries look identical to batch`,
    },
    {
      step: 2,
      title: "DStreams (Legacy API)",
      explanation:
        "DStreams use StreamingContext with a batch interval. Each DStream is a sequence of RDDs. Supports window operations: window(windowDuration, slideDuration). Still used in legacy codebases but Structured Streaming is preferred for new projects.",
      code: `import org.apache.spark.streaming._

val ssc = new StreamingContext(spark.sparkContext, Seconds(5))

// Socket source
val lines = ssc.socketTextStream("localhost", 9999)
val words = lines.flatMap(_.split(" "))
val counts = words.map(w => (w, 1)).reduceByKey(_ + _)

// Windowed operation: count over last 30s, sliding every 10s
val windowedCounts = words
  .map(w => (w, 1))
  .reduceByKeyAndWindow(_ + _, Seconds(30), Seconds(10))

counts.print()
ssc.start()
ssc.awaitTermination()`,
    },
    {
      step: 3,
      title: "Structured Streaming",
      explanation:
        "Structured Streaming treats a stream as an append-only table. You write the same DataFrame/SQL operations you would for batch. Spark handles checkpointing, state management, and fault tolerance. Output modes: Append (new rows only), Complete (full result table), Update (changed rows only).",
      code: `val spark = SparkSession.builder().appName("StructuredStreaming").getOrCreate()

// Read from socket source
val lines = spark.readStream
  .format("socket")
  .option("host", "localhost")
  .option("port", 9999)
  .load()

import spark.implicits._
val words  = lines.as[String].flatMap(_.split(" "))
val counts = words.groupBy("value").count()

// Write to console sink
val query = counts.writeStream
  .outputMode("complete")
  .format("console")
  .option("checkpointLocation", "/tmp/checkpoint")
  .start()

query.awaitTermination()`,
    },
    {
      step: 4,
      title: "Streaming Sources and Sinks",
      explanation:
        "Built-in sources: Socket (testing), File (CSV/JSON/Parquet from a directory), Kafka, Rate (synthetic load testing). Built-in sinks: Console (debugging), Memory (testing), File (Parquet/CSV output), Kafka (write back to topics), ForeachBatch (arbitrary batch operations on each micro-batch).",
      code: `// Kafka source
val kafkaStream = spark.readStream
  .format("kafka")
  .option("kafka.bootstrap.servers", "broker:9092")
  .option("subscribe", "orders,payments")
  .option("startingOffsets", "latest")
  .load()

// File sink (Parquet)
kafkaStream.writeStream
  .format("parquet")
  .option("path", "hdfs://output/streaming/")
  .option("checkpointLocation", "hdfs://checkpoints/streaming/")
  .partitionBy("date")
  .start()

// ForeachBatch sink for custom logic
kafkaStream.writeStream
  .foreachBatch { (batchDf, batchId) =>
    batchDf.write.mode("append").jdbc(url, "events", props)
  }
  .start()`,
    },
  ],
  keyTakeaways: [
    "DStreams process micro-batches of RDDs; Structured Streaming treats the stream as an unbounded DataFrame.",
    "Structured Streaming provides exactly-once semantics via checkpointing and write-ahead logs.",
    "Output modes: Append (new rows), Complete (full aggregation table), Update (changed rows only).",
    "ForeachBatch sink gives you full batch DataFrame APIs on each micro-batch for custom output logic.",
    "Use Structured Streaming for new projects; DStreams are legacy and may be deprecated in future releases.",
  ],
  practiceQuestions: [
    mcq(
      "ss-mcq-1",
      "What output mode would you use for a streaming word count query where you want the full updated count table after each batch?",
      ["Append", "Update", "Complete", "Overwrite"],
      2,
      "Complete mode re-outputs the entire result table after each trigger. This is required for aggregations like word count where you need the cumulative totals. Append mode only works for non-aggregated streams; Update mode outputs only changed rows."
    ),
    mcq(
      "ss-mcq-2",
      "What is the primary advantage of Structured Streaming over the DStream API?",
      [
        "DStreams are slower because they use Python",
        "Structured Streaming uses the same DataFrame/SQL API as batch, with built-in exactly-once semantics",
        "Structured Streaming requires no cluster to run",
        "DStreams do not support Kafka as a source",
      ],
      1,
      "Structured Streaming unifies batch and streaming under the same DataFrame/Dataset API, leverages the Catalyst optimizer, and provides exactly-once fault tolerance via checkpointing. DStreams use a lower-level RDD API and have weaker fault-tolerance guarantees."
    ),
    mcq(
      "ss-mcq-3",
      "Which streaming sink would you use to write each micro-batch to a JDBC database using custom logic?",
      ["Console sink", "Memory sink", "File sink", "ForeachBatch sink"],
      3,
      "ForeachBatch gives you a standard batch DataFrame for each micro-batch, letting you apply any batch operation including JDBC writes, Delta upserts, or multi-table writes. The other built-in sinks have fixed output destinations."
    ),
    coding(
      "ss-coding-1",
      "Write a Structured Streaming job in Scala that reads text lines from a socket on localhost:9999, splits into words, counts each word, and writes the complete result to the console every 10 seconds with a checkpoint at /tmp/wc-checkpoint.",
      `import org.apache.spark.sql.SparkSession

val spark = SparkSession.builder().appName("WordCount").getOrCreate()
import spark.implicits._

// TODO: readStream from socket, split words, groupBy count,
// writeStream to console in complete mode, trigger every 10s
`,
      `import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.streaming.Trigger

val spark = SparkSession.builder().appName("WordCount").getOrCreate()
import spark.implicits._

val lines = spark.readStream
  .format("socket")
  .option("host", "localhost")
  .option("port", 9999)
  .load()

val words  = lines.as[String].flatMap(_.split(" "))
val counts = words.groupBy("value").count()

val query = counts.writeStream
  .outputMode("complete")
  .format("console")
  .trigger(Trigger.ProcessingTime("10 seconds"))
  .option("checkpointLocation", "/tmp/wc-checkpoint")
  .start()

query.awaitTermination()`
    ),
  ],
};

const structuredStreamingAdv = {
  id: "structured-streaming-adv",
  title: "Advanced Structured Streaming: Watermarks & Windows",
  courseId: "spark",
  section: "advanced",
  prev: "spark-streaming",
  next: "spark-kafka",
  introduction:
    "Real-world streaming data is often late or out of order. Structured Streaming handles this through event-time processing and watermarking. A watermark tells Spark how late data can arrive before it is discarded, enabling bounded state in aggregations. Windowed aggregations group events by time ranges, and checkpointing ensures state is recovered after a failure.",
  realWorldAnalogy: {
    title: "A Train Station Departure Board",
    body: "Imagine a train station that tracks passenger arrivals by their scheduled train time (event-time, not arrival time). A watermark is the station policy: 'We will wait up to 15 minutes for late passengers before closing the gate.' Windowed aggregations are like counting passengers per one-hour train slot. Checkpointing is the paper log the station keeps so that if the computer crashes, it knows exactly which passengers were already counted when it restarts.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Event-Time vs Processing-Time",
      explanation:
        "Processing-time is when Spark receives the event. Event-time is when the event actually happened (embedded in the data). For accurate analytics — like counting clicks in a 5-minute window — you must use event-time. Structured Streaming handles event-time natively via the timestamp column in your DataFrame.",
      code: `import org.apache.spark.sql.functions._

// Assume each Kafka message has a JSON payload with an "eventTime" field
val events = rawStream
  .select(from_json(col("value").cast("string"), schema).as("data"))
  .select(
    col("data.userId"),
    col("data.action"),
    to_timestamp(col("data.eventTime"), "yyyy-MM-dd HH:mm:ss").as("eventTime")
  )
// eventTime is now a proper timestamp column for window operations`,
    },
    {
      step: 2,
      title: "Watermarking for Late Data",
      explanation:
        "withWatermark(column, delay) tells Spark the maximum expected lateness of events. Spark maintains state only until the watermark passes the window end time plus the delay. This bounds the state store size and allows Spark to garbage-collect old windows.",
      code: `val eventsWithWatermark = events
  .withWatermark("eventTime", "10 minutes")  // tolerate up to 10 min late data

val windowedCounts = eventsWithWatermark
  .groupBy(
    window(col("eventTime"), "5 minutes"),
    col("action")
  )
  .count()

// Only windows whose end + 10min watermark has passed are finalized
// Late events beyond the watermark are silently dropped`,
    },
    {
      step: 3,
      title: "Windowed Aggregations",
      explanation:
        "window(timeColumn, windowDuration, slideDuration) creates time-based groups. Tumbling windows are non-overlapping fixed intervals. Sliding windows overlap when slideDuration < windowDuration. Each window produces a struct with start and end timestamps.",
      code: `import org.apache.spark.sql.functions._

// Tumbling window: 5-minute non-overlapping buckets
val tumbling = events
  .withWatermark("eventTime", "10 minutes")
  .groupBy(window(col("eventTime"), "5 minutes"), col("userId"))
  .agg(count("*").as("eventCount"))

// Sliding window: 10-minute windows, sliding every 5 minutes
val sliding = events
  .withWatermark("eventTime", "10 minutes")
  .groupBy(window(col("eventTime"), "10 minutes", "5 minutes"), col("action"))
  .agg(count("*").as("actionCount"))

tumbling.select(
  col("window.start"), col("window.end"),
  col("userId"), col("eventCount")
).show(truncate = false)`,
    },
    {
      step: 4,
      title: "Checkpointing & Fault Tolerance",
      explanation:
        "Checkpointing saves the streaming query's state (aggregation state, offsets, metadata) to durable storage. If the query fails and restarts, it recovers from the last checkpoint ensuring exactly-once processing. The checkpoint directory must be on HDFS or cloud storage, not local disk.",
      code: `val query = events
  .withWatermark("eventTime", "10 minutes")
  .groupBy(window(col("eventTime"), "5 minutes"), col("action"))
  .count()
  .writeStream
  .outputMode("append")
  .format("parquet")
  .option("path", "hdfs://output/windowed/")
  .option("checkpointLocation", "hdfs://checkpoints/windowed-query/")
  .trigger(Trigger.ProcessingTime("1 minute"))
  .start()

// Monitor query progress
println(query.lastProgress)   // JSON with batch stats, watermark
println(query.status)         // current status
query.awaitTermination()`,
    },
  ],
  keyTakeaways: [
    "Use event-time (from the data payload) rather than processing-time for accurate time-based analytics.",
    "withWatermark bounds the state store by telling Spark the maximum lateness to tolerate before dropping events.",
    "Tumbling windows are non-overlapping; sliding windows overlap; both require a watermark for append output mode.",
    "Checkpointing to HDFS or cloud storage enables exactly-once recovery after failures.",
    "query.lastProgress gives real-time metrics including watermark advancement and input row rates.",
  ],
  practiceQuestions: [
    mcq(
      "ssa-mcq-1",
      "What is the primary purpose of withWatermark in Structured Streaming?",
      [
        "To set the trigger interval for micro-batches",
        "To define how late events can arrive before being dropped, enabling bounded state for aggregations",
        "To encrypt the streaming data in transit",
        "To specify the maximum number of partitions in a shuffle",
      ],
      1,
      "withWatermark tells Spark the maximum expected data lateness. Spark uses this to bound the aggregation state store — once the watermark passes a window end plus the delay, that window state is finalized and cleaned up."
    ),
    mcq(
      "ssa-mcq-2",
      "What is the difference between a tumbling window and a sliding window?",
      [
        "Tumbling windows require a watermark; sliding windows do not",
        "Tumbling windows are non-overlapping fixed intervals; sliding windows overlap when slide < window duration",
        "Sliding windows process events in real-time; tumbling windows batch them hourly",
        "Tumbling windows only work with Kafka sources",
      ],
      1,
      "A tumbling window of 5 minutes creates non-overlapping buckets: [0:00-0:05], [0:05-0:10], etc. A sliding window of 10 minutes sliding every 5 minutes creates overlapping buckets so each event may fall in multiple windows."
    ),
    mcq(
      "ssa-mcq-3",
      "Why must the checkpoint directory be on HDFS or cloud storage rather than local disk?",
      [
        "Local disk is too slow for checkpointing",
        "The checkpoint must be accessible to all executors and survive driver restarts on a different node",
        "HDFS provides automatic encryption for checkpoint data",
        "Local disk does not support the Parquet format used for checkpoints",
      ],
      1,
      "If the driver crashes and restarts on a different node (common in YARN or K8s cluster mode), local disk checkpoints would be inaccessible. HDFS and cloud storage are distributed and durable, so any node can read the checkpoint on recovery."
    ),
    coding(
      "ssa-coding-1",
      "Write a Structured Streaming query in Scala that reads JSON events from Kafka (fields: userId, action, eventTime), applies a 10-minute watermark, counts actions in 5-minute tumbling windows, and writes results as Parquet to HDFS with a checkpoint.",
      `import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._
import org.apache.spark.sql.types._

val spark = SparkSession.builder().appName("WindowDemo").getOrCreate()
import spark.implicits._

val schema = new StructType()
  .add("userId", StringType)
  .add("action", StringType)
  .add("eventTime", StringType)

// TODO: read from Kafka, parse JSON, apply watermark,
// group by 5-min window + action, count, write to HDFS parquet
`,
      `import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._
import org.apache.spark.sql.types._
import org.apache.spark.sql.streaming.Trigger

val spark = SparkSession.builder().appName("WindowDemo").getOrCreate()
import spark.implicits._

val schema = new StructType()
  .add("userId", StringType)
  .add("action", StringType)
  .add("eventTime", StringType)

val raw = spark.readStream
  .format("kafka")
  .option("kafka.bootstrap.servers", "broker:9092")
  .option("subscribe", "user-events")
  .option("startingOffsets", "latest")
  .load()

val events = raw
  .select(from_json(col("value").cast("string"), schema).as("d"))
  .select(
    col("d.userId"),
    col("d.action"),
    to_timestamp(col("d.eventTime"), "yyyy-MM-dd HH:mm:ss").as("eventTime")
  )
  .withWatermark("eventTime", "10 minutes")

val windowed = events
  .groupBy(window(col("eventTime"), "5 minutes"), col("action"))
  .count()

windowed.writeStream
  .outputMode("append")
  .format("parquet")
  .option("path", "hdfs://output/windowed-actions/")
  .option("checkpointLocation", "hdfs://checkpoints/windowed-actions/")
  .trigger(Trigger.ProcessingTime("1 minute"))
  .start()
  .awaitTermination()`
    ),
  ],
};

const sparkKafka = {
  id: "spark-kafka",
  title: "Spark-Kafka Integration",
  courseId: "spark",
  section: "advanced",
  prev: "structured-streaming-adv",
  next: "spark-hive",
  introduction:
    "Apache Kafka is the de facto standard for real-time data pipelines, and Spark's native Kafka connector (spark-sql-kafka) makes it straightforward to consume and produce Kafka topics as DataFrames. You can read from one or many topics, parse complex JSON or Avro payloads, apply transformations, and write results back to Kafka or any other sink — all within the Structured Streaming framework.",
  realWorldAnalogy: {
    title: "A Post Office Sorting Facility",
    body: "Kafka is the post office: it receives millions of letters (events) from many senders (producers) and stores them in sorted bins (topics/partitions). Spark is the intelligent mail carrier: it picks up batches of letters from specific bins, reads each envelope (key/value), processes the contents (parses JSON, aggregates), and either delivers them to a destination (sink) or drops new letters back into different bins (write to Kafka). The post office keeps a record of which letter was last picked up (offset) so the carrier can resume exactly where it left off.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Kafka Source Configuration",
      explanation:
        "Add the spark-sql-kafka Maven package at spark-submit time. The Kafka source returns a DataFrame with fixed columns: key (binary), value (binary), topic, partition, offset, timestamp, timestampType. You must cast value to string and then parse it.",
      code: `// spark-submit with Kafka package
// --packages org.apache.spark:spark-sql-kafka-0-10_2.12:3.5.0

val raw = spark.readStream
  .format("kafka")
  .option("kafka.bootstrap.servers", "broker1:9092,broker2:9092")
  .option("subscribe", "orders")               // single topic
  // .option("subscribePattern", "order.*")    // regex subscription
  // .option("assign", """{"orders":[0,1,2]}""") // specific partitions
  .option("startingOffsets", "latest")         // or "earliest" or JSON offsets
  .option("maxOffsetsPerTrigger", "10000")     // back-pressure control
  .load()

// raw schema: key BINARY, value BINARY, topic STRING,
//             partition INT, offset LONG, timestamp TIMESTAMP`,
    },
    {
      step: 2,
      title: "Parsing JSON from Kafka",
      explanation:
        "Kafka values arrive as raw bytes. Cast to String, then use from_json() with a defined schema to explode the JSON into typed columns. Use get_json_object() for lightweight single-field extraction without defining a full schema.",
      code: `import org.apache.spark.sql.functions._
import org.apache.spark.sql.types._

val orderSchema = new StructType()
  .add("orderId",    LongType)
  .add("customerId", StringType)
  .add("amount",     DoubleType)
  .add("currency",   StringType)
  .add("ts",         TimestampType)

val orders = raw
  .select(
    col("offset"),
    col("timestamp").as("kafkaTimestamp"),
    from_json(col("value").cast("string"), orderSchema).as("order")
  )
  .select("offset", "kafkaTimestamp", "order.*")  // flatten struct

orders.printSchema()
// root: offset LONG, kafkaTimestamp TIMESTAMP, orderId LONG, ...`,
    },
    {
      step: 3,
      title: "Processing and Aggregating",
      explanation:
        "Once parsed into typed columns the Kafka stream is a regular Structured Streaming DataFrame. Apply filters, joins with static DataFrames (broadcast dimension tables), windowed aggregations, and any other Spark SQL operations.",
      code: `val exchangeRates = spark.read.parquet("hdfs://ref/exchange_rates/")  // static

val usdOrders = orders
  .join(broadcast(exchangeRates), orders("currency") === exchangeRates("ccy"))
  .withColumn("amountUSD", col("amount") * col("rate"))
  .withWatermark("ts", "5 minutes")

val revenueByCustomer = usdOrders
  .groupBy(
    window(col("ts"), "10 minutes"),
    col("customerId")
  )
  .agg(sum("amountUSD").as("totalUSD"))`,
    },
    {
      step: 4,
      title: "Writing Back to Kafka",
      explanation:
        "The Kafka sink expects a DataFrame with at least a value column (STRING or BINARY). Optionally provide key and topic columns. Use to_json() to serialize a struct back to a JSON string. The sink supports exactly-once delivery when combined with checkpointing.",
      code: `import org.apache.spark.sql.functions._

// Serialize result struct to JSON and write to Kafka
val output = revenueByCustomer
  .select(
    col("customerId").as("key"),
    to_json(struct(
      col("window.start").as("windowStart"),
      col("window.end").as("windowEnd"),
      col("customerId"),
      col("totalUSD")
    )).as("value")
  )

output.writeStream
  .format("kafka")
  .option("kafka.bootstrap.servers", "broker1:9092,broker2:9092")
  .option("topic", "revenue-by-customer")
  .option("checkpointLocation", "hdfs://checkpoints/kafka-out/")
  .start()
  .awaitTermination()`,
    },
  ],
  keyTakeaways: [
    "Add spark-sql-kafka via --packages at spark-submit; Kafka source returns key/value as BINARY columns.",
    "Always cast value to STRING and use from_json() with an explicit schema for reliable JSON parsing.",
    "maxOffsetsPerTrigger provides back-pressure control to prevent a single batch from consuming too many messages.",
    "The Kafka sink requires a value column (STRING or BINARY); serialize structs with to_json().",
    "Checkpointing enables exactly-once offset tracking and state recovery for Kafka sources and sinks.",
  ],
  practiceQuestions: [
    mcq(
      "sk-mcq-1",
      "What data type does the Kafka source return for the value column by default?",
      ["STRING", "JSON", "BINARY", "STRUCT"],
      2,
      "The Kafka source returns value as BINARY (byte array). You must explicitly cast it to STRING with col('value').cast('string') before applying string functions or from_json()."
    ),
    mcq(
      "sk-mcq-2",
      "Which option controls how many Kafka messages are consumed per Structured Streaming micro-batch?",
      [
        "spark.sql.shuffle.partitions",
        "maxOffsetsPerTrigger",
        "startingOffsets",
        "kafka.max.poll.records",
      ],
      1,
      "maxOffsetsPerTrigger limits the maximum number of offsets consumed from all partitions combined in each micro-batch. This provides back-pressure and prevents any single batch from taking too long to process."
    ),
    mcq(
      "sk-mcq-3",
      "What function would you use to serialize a Spark struct column to a JSON string before writing to the Kafka sink?",
      ["from_json()", "json_tuple()", "to_json()", "get_json_object()"],
      2,
      "to_json(struct(...)) converts a struct column into a JSON string. from_json() does the reverse (parses a JSON string into a struct). The Kafka sink needs a STRING or BINARY value column, so to_json() is the right choice."
    ),
    coding(
      "sk-coding-1",
      "Write a Spark Scala streaming job that reads JSON events from a Kafka topic 'page-views' (fields: userId STRING, page STRING, ts TIMESTAMP), filters for page='/checkout', and writes the userId and ts as JSON to a Kafka topic 'checkout-events' with a checkpoint.",
      `import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._
import org.apache.spark.sql.types._

val spark = SparkSession.builder().appName("KafkaPipeline").getOrCreate()

val schema = new StructType()
  .add("userId", StringType)
  .add("page",   StringType)
  .add("ts",     TimestampType)

// TODO: read from kafka topic page-views, parse JSON,
// filter page = /checkout, write userId+ts as JSON to checkout-events
`,
      `import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._
import org.apache.spark.sql.types._

val spark = SparkSession.builder().appName("KafkaPipeline").getOrCreate()

val schema = new StructType()
  .add("userId", StringType)
  .add("page",   StringType)
  .add("ts",     TimestampType)

val raw = spark.readStream
  .format("kafka")
  .option("kafka.bootstrap.servers", "broker:9092")
  .option("subscribe", "page-views")
  .option("startingOffsets", "latest")
  .load()

val events = raw
  .select(from_json(col("value").cast("string"), schema).as("d"))
  .select("d.*")
  .filter(col("page") === "/checkout")

val output = events.select(
  col("userId").as("key"),
  to_json(struct(col("userId"), col("ts"))).as("value")
)

output.writeStream
  .format("kafka")
  .option("kafka.bootstrap.servers", "broker:9092")
  .option("topic", "checkout-events")
  .option("checkpointLocation", "hdfs://checkpoints/checkout/")
  .start()
  .awaitTermination()`
    ),
  ],
};

const sparkHive = {
  id: "spark-hive",
  title: "Spark-Hive Integration",
  courseId: "spark",
  section: "advanced",
  prev: "spark-kafka",
  next: "spark-hadoop",
  introduction:
    "Hive is the traditional SQL-on-Hadoop metastore and table management layer used in most enterprise data warehouses. Spark can connect to the Hive metastore to read table schemas, query Hive-managed and external tables, write Spark DataFrames into Hive, and run HiveQL. This makes Spark the compute engine for existing Hive workloads without rewriting ETL pipelines.",
  realWorldAnalogy: {
    title: "A Library Card Catalog",
    body: "The Hive Metastore is the library's card catalog: it doesn't store the actual books (data), but it knows where every book lives, its title (table name), chapters (columns), and shelf location (HDFS path). Spark with Hive support is a researcher who consults the card catalog to find and read any book in the library. Without the catalog, the researcher would have to manually search every shelf. With it, they can instantly locate and open any book using its catalog reference.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Enabling Hive Support",
      explanation:
        "Add .enableHiveSupport() to SparkSession.builder to connect Spark to the Hive metastore. Spark uses hive-site.xml from the classpath (or HADOOP_CONF_DIR) to find the metastore URI. Without this, spark.sql() only has access to the in-memory Spark catalog.",
      code: `import org.apache.spark.sql.SparkSession

val spark = SparkSession.builder()
  .appName("HiveIntegration")
  .config("hive.metastore.uris", "thrift://hive-metastore:9083")
  .config("spark.sql.warehouse.dir", "hdfs://namenode:9000/user/hive/warehouse")
  .enableHiveSupport()
  .getOrCreate()

// List all Hive databases
spark.sql("SHOW DATABASES").show()
spark.sql("USE sales_db")
spark.sql("SHOW TABLES").show()`,
    },
    {
      step: 2,
      title: "Managed vs External Hive Tables",
      explanation:
        "Managed (internal) tables: Hive owns both the metadata and the data files. Dropping the table deletes the data. External tables: Hive owns only the metadata; data files live at a user-specified HDFS path. Dropping the table keeps the data. Use external tables for data shared between multiple tools.",
      code: `// Create a managed Hive table from a DataFrame
ordersDF.write
  .mode("overwrite")
  .saveAsTable("sales_db.orders_managed")   // Hive manages HDFS location

// Create an external Hive table at a specific path
spark.sql("""
  CREATE EXTERNAL TABLE IF NOT EXISTS sales_db.orders_external (
    order_id   BIGINT,
    customer   STRING,
    amount     DOUBLE,
    order_date DATE
  )
  STORED AS PARQUET
  LOCATION 'hdfs://namenode:9000/data/orders/'
""")`,
    },
    {
      step: 3,
      title: "Querying Hive Tables with spark.sql()",
      explanation:
        "Once enableHiveSupport() is enabled, spark.sql() can execute any HiveQL query including Hive-specific syntax (LATERAL VIEW, DISTRIBUTE BY, CLUSTER BY, Hive UDFs). The result is a standard Spark DataFrame.",
      code: `// HiveQL query with Hive-specific syntax
val result = spark.sql("""
  SELECT
    customer_id,
    SUM(amount)  AS total_spend,
    COUNT(*)     AS order_count
  FROM sales_db.orders_managed
  WHERE order_date >= '2024-01-01'
  GROUP BY customer_id
  HAVING SUM(amount) > 5000
  ORDER BY total_spend DESC
  LIMIT 100
""")

result.show(20)

// Use LATERAL VIEW to explode arrays stored in Hive tables
spark.sql("""
  SELECT customer_id, tag
  FROM sales_db.customer_tags
  LATERAL VIEW explode(tags_array) t AS tag
""").show()`,
    },
    {
      step: 4,
      title: "Reading Hive Tables as DataFrames and Writing Back",
      explanation:
        "spark.table('db.tableName') reads a Hive table as a DataFrame directly without writing SQL. Write a DataFrame to Hive with df.write.saveAsTable() for managed tables or df.write.insertInto() for existing tables. Use partitionBy() when writing to partitioned Hive tables.",
      code: `// Read Hive table directly as DataFrame
val customers = spark.table("sales_db.customers")
val orders    = spark.table("sales_db.orders_managed")

val enriched = orders
  .join(customers, "customer_id")
  .select("order_id", "customer_name", "amount", "region")

// Write back to Hive (append to existing table)
enriched.write
  .mode("append")
  .partitionBy("region")
  .saveAsTable("sales_db.enriched_orders")

// Insert into an existing partitioned table
enriched.write
  .mode("overwrite")
  .insertInto("sales_db.enriched_orders")  // respects existing partition scheme`,
    },
  ],
  keyTakeaways: [
    "enableHiveSupport() connects Spark to the Hive metastore; hive-site.xml must be on the classpath with metastore URI.",
    "Managed tables give Hive ownership of data; external tables keep data independent of Hive lifecycle.",
    "spark.sql() accepts full HiveQL including Hive-specific syntax like LATERAL VIEW and Hive UDFs.",
    "spark.table('db.table') is the idiomatic way to read a Hive table as a DataFrame without SQL.",
    "Use partitionBy() when writing to partitioned Hive tables to ensure correct partition directory structure.",
  ],
  practiceQuestions: [
    mcq(
      "sh-mcq-1",
      "What is the difference between a Hive managed table and an external table?",
      [
        "Managed tables support ORC format; external tables only support CSV",
        "Dropping a managed table also deletes its data; dropping an external table only removes the metadata",
        "External tables can only be read, not written, by Spark",
        "Managed tables are stored in memory; external tables are on disk",
      ],
      1,
      "For a managed table, Hive controls both the metadata and the HDFS data files. DROP TABLE removes both. For an external table, Hive only controls the metadata — DROP TABLE removes the catalog entry but leaves the HDFS data intact."
    ),
    mcq(
      "sh-mcq-2",
      "Which SparkSession builder method enables Hive metastore connectivity?",
      [
        ".config('spark.hive.enabled', 'true')",
        ".enableHiveSupport()",
        ".withHiveContext()",
        ".config('hive.support', 'true')",
      ],
      1,
      "enableHiveSupport() adds Hive-specific libraries to the SparkSession and connects it to the Hive metastore using the hive-site.xml configuration. Without this method, spark.sql() only sees the in-process Spark catalog."
    ),
    mcq(
      "sh-mcq-3",
      "Which method reads a Hive table as a DataFrame without writing a SQL string?",
      [
        "spark.sql('SELECT * FROM db.table')",
        "spark.read.hive('db.table')",
        "spark.table('db.table')",
        "spark.catalog.loadTable('db.table')",
      ],
      2,
      "spark.table('db.tableName') is the idiomatic DataFrame API for reading a Hive (or Spark catalog) table. It returns a DataFrame equivalent to SELECT * FROM db.tableName but without the SQL string."
    ),
    coding(
      "sh-coding-1",
      "Write a Spark Scala program that connects to the Hive metastore, reads the table 'warehouse.sales' as a DataFrame, filters for year 2024, aggregates total sales by region, and writes the result back to a Hive table 'warehouse.region_sales_2024' partitioned by region.",
      `import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._

// TODO: build SparkSession with Hive support,
// read warehouse.sales, filter year=2024,
// aggregate by region, write to warehouse.region_sales_2024 partitioned by region
`,
      `import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._

val spark = SparkSession.builder()
  .appName("HiveAggregation")
  .config("hive.metastore.uris", "thrift://hive-metastore:9083")
  .enableHiveSupport()
  .getOrCreate()

val sales = spark.table("warehouse.sales")

val result = sales
  .filter(year(col("sale_date")) === 2024)
  .groupBy("region")
  .agg(
    sum("amount").as("total_sales"),
    count("*").as("num_orders")
  )

result.write
  .mode("overwrite")
  .partitionBy("region")
  .saveAsTable("warehouse.region_sales_2024")`
    ),
  ],
};

const sparkHadoop = {
  id: "spark-hadoop",
  title: "Spark-Hadoop & YARN Integration",
  courseId: "spark",
  section: "advanced",
  prev: "spark-hive",
  next: "mllib",
  introduction:
    "Spark is most commonly deployed on Hadoop clusters, reading and writing data from HDFS and running tasks managed by YARN. Understanding how to configure Spark for HDFS paths, YARN resource negotiation, and cluster vs client deploy modes is essential for production deployments. Spark also respects all hadoop.* configurations, allowing fine-grained control over network, replication, and security settings.",
  realWorldAnalogy: {
    title: "A Trucking Company and a Highway Authority",
    body: "HDFS is the warehouse network — a system of distributed storage depots connected by roads. YARN is the highway authority that manages traffic and allocates road capacity (CPU and memory) to different trucking companies. Spark is the trucking company: it negotiates with YARN for the trucks (containers/executors) it needs, loads cargo from HDFS depots, processes it en route, and delivers results back to HDFS. The ApplicationMaster is the dispatch office that coordinates the trucks on behalf of Spark.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "HDFS Integration",
      explanation:
        "Spark reads and writes HDFS using the hdfs:// URI scheme. The namenode address is specified in core-site.xml (or as a URI prefix). Spark respects all Hadoop configuration properties — set them via spark.hadoop.* in SparkConf or spark-defaults.conf. Use sc.hadoopConfiguration to programmatically set Hadoop settings.",
      code: `import org.apache.spark.sql.SparkSession

val spark = SparkSession.builder()
  .appName("HDFSIntegration")
  .config("spark.hadoop.dfs.replication", "2")
  .getOrCreate()

// Read Parquet from HDFS
val df = spark.read.parquet("hdfs://namenode:9000/data/sales/2024/")

// Read with wildcard — all months
val allMonths = spark.read.parquet("hdfs://namenode:9000/data/sales/2024/month=*/")

// Write back to HDFS
df.write
  .mode("overwrite")
  .partitionBy("month")
  .parquet("hdfs://namenode:9000/output/sales_processed/")`,
    },
    {
      step: 2,
      title: "YARN Deploy Modes",
      explanation:
        "Client mode: the driver runs on the machine that submits the job (good for interactive/debugging). Cluster mode: the driver runs inside a YARN container on the cluster (good for production — driver survives network disconnects). Use --deploy-mode cluster for all production jobs.",
      code: `# Client mode (driver on submission machine)
spark-submit \\
  --master yarn \\
  --deploy-mode client \\
  --executor-memory 4g \\
  --executor-cores 2 \\
  --num-executors 10 \\
  --class com.example.MyJob \\
  myapp.jar

# Cluster mode (driver inside YARN container)
spark-submit \\
  --master yarn \\
  --deploy-mode cluster \\
  --executor-memory 8g \\
  --executor-cores 4 \\
  --num-executors 20 \\
  --driver-memory 4g \\
  --conf spark.yarn.maxAppAttempts=3 \\
  --class com.example.MyJob \\
  myapp.jar`,
    },
    {
      step: 3,
      title: "YARN Resource Negotiation",
      explanation:
        "Spark requests containers from the YARN ResourceManager via its ApplicationMaster. Each executor runs in one YARN container. YARN enforces memory limits (executor-memory + overhead). Set spark.yarn.executor.memoryOverhead (default 10% or 384MB min) for JVM overhead, native memory, and off-heap usage.",
      code: `# YARN memory breakdown per executor container:
# Total container = --executor-memory + memoryOverhead
spark-submit \\
  --master yarn \\
  --deploy-mode cluster \\
  --executor-memory 8g \\
  --conf spark.yarn.executor.memoryOverhead=2g \\
  # Total YARN container = 10g per executor
  --conf spark.yarn.am.memory=2g \\
  --conf spark.yarn.am.memoryOverhead=512m \\
  --conf spark.dynamicAllocation.enabled=true \\
  --conf spark.dynamicAllocation.minExecutors=2 \\
  --conf spark.dynamicAllocation.maxExecutors=50 \\
  --class com.example.MyJob \\
  myapp.jar`,
    },
    {
      step: 4,
      title: "Hadoop Configuration Properties",
      explanation:
        "Set any Hadoop property inside Spark using the spark.hadoop.* prefix. Common settings: NameNode HA (dfs.nameservices), compression codecs, short-circuit reads for local data. Use sc.hadoopConfiguration for programmatic access.",
      code: `val spark = SparkSession.builder()
  .appName("HACluster")
  .config("spark.hadoop.dfs.nameservices", "mycluster")
  .config("spark.hadoop.dfs.ha.namenodes.mycluster", "nn1,nn2")
  .config("spark.hadoop.dfs.namenode.rpc-address.mycluster.nn1", "nn1:8020")
  .config("spark.hadoop.dfs.namenode.rpc-address.mycluster.nn2", "nn2:8020")
  .config("spark.hadoop.dfs.client.use.datanode.hostname", "true")
  .config("spark.hadoop.io.compression.codecs",
    "org.apache.hadoop.io.compress.SnappyCodec")
  .enableHiveSupport()
  .getOrCreate()

// Read from HA HDFS cluster
val df = spark.read.parquet("hdfs://mycluster/data/events/")`,
    },
  ],
  keyTakeaways: [
    "Use hdfs://namenode:port/path URIs; set Hadoop properties via spark.hadoop.* prefix in SparkConf.",
    "Cluster deploy mode runs the driver inside YARN and is required for production (survives client disconnection).",
    "YARN container memory = executor-memory + memoryOverhead; size memoryOverhead for JVM and off-heap usage.",
    "Dynamic allocation (spark.dynamicAllocation.enabled=true) lets YARN scale executors up and down based on load.",
    "NameNode HA is configured via dfs.nameservices and dfs.ha.namenodes.* properties under the spark.hadoop.* prefix.",
  ],
  practiceQuestions: [
    mcq(
      "shd-mcq-1",
      "What is the key difference between YARN client mode and cluster mode?",
      [
        "Client mode uses more executors than cluster mode",
        "In client mode the driver runs on the submitting machine; in cluster mode the driver runs in a YARN container",
        "Cluster mode does not support dynamic allocation",
        "Client mode writes output to local disk; cluster mode writes to HDFS",
      ],
      1,
      "In client mode the Spark driver process runs on the machine that executes spark-submit. In cluster mode the driver runs inside a YARN ApplicationMaster container on the cluster, which is more resilient for long-running production jobs."
    ),
    mcq(
      "shd-mcq-2",
      "How do you set a Hadoop configuration property (e.g., dfs.replication) inside a SparkConf?",
      [
        "spark.conf.set('dfs.replication', '2')",
        "spark.conf.set('hadoop.dfs.replication', '2')",
        "spark.conf.set('spark.hadoop.dfs.replication', '2')",
        "spark.conf.set('hdfs.dfs.replication', '2')",
      ],
      2,
      "All Hadoop configuration properties can be passed to Spark by prefixing them with spark.hadoop. Spark strips the prefix and passes the remaining key-value pair to the underlying Hadoop Configuration object."
    ),
    mcq(
      "shd-mcq-3",
      "What does spark.yarn.executor.memoryOverhead control?",
      [
        "The fraction of executor memory reserved for caching RDDs",
        "Extra memory added to each YARN container beyond executor-memory for JVM overhead and native allocations",
        "The maximum shuffle spill size per executor",
        "The size of the off-heap Tungsten memory pool",
      ],
      1,
      "YARN enforces total container memory limits. memoryOverhead is added on top of --executor-memory to account for JVM overhead (code cache, thread stacks), native libraries, and off-heap allocations. If omitted, YARN may kill containers that exceed --executor-memory alone."
    ),
    coding(
      "shd-coding-1",
      "Write a spark-submit command that runs a job on YARN in cluster mode with 15 executors of 6g memory and 3 cores each, 2g memoryOverhead, enables dynamic allocation up to 30 executors, and reads from an HA HDFS cluster named 'prodcluster'.",
      `#!/bin/bash
# TODO: spark-submit with YARN cluster mode, executor sizing,
# dynamic allocation, and HA HDFS config
spark-submit \\
  --master yarn \\
`,
      `#!/bin/bash
spark-submit \\
  --master yarn \\
  --deploy-mode cluster \\
  --executor-memory 6g \\
  --executor-cores 3 \\
  --num-executors 15 \\
  --driver-memory 4g \\
  --conf spark.yarn.executor.memoryOverhead=2g \\
  --conf spark.dynamicAllocation.enabled=true \\
  --conf spark.dynamicAllocation.minExecutors=5 \\
  --conf spark.dynamicAllocation.maxExecutors=30 \\
  --conf spark.hadoop.dfs.nameservices=prodcluster \\
  --conf spark.hadoop.dfs.ha.namenodes.prodcluster=nn1,nn2 \\
  --conf spark.hadoop.dfs.namenode.rpc-address.prodcluster.nn1=nn1:8020 \\
  --conf spark.hadoop.dfs.namenode.rpc-address.prodcluster.nn2=nn2:8020 \\
  --class com.example.MyJob \\
  myapp.jar`
    ),
  ],
};

const mllib = {
  id: "mllib",
  title: "Spark MLlib: Machine Learning Pipelines",
  courseId: "spark",
  section: "advanced",
  prev: "spark-hadoop",
  next: "graph-processing",
  introduction:
    "Spark MLlib is a distributed machine learning library built on DataFrames (the spark.ml package). It provides a Pipeline API where feature transformers and estimators are chained into reproducible workflows. MLlib supports classification, regression, clustering, recommendation, and feature engineering at scale — running across your entire cluster without sampling.",
  realWorldAnalogy: {
    title: "An Assembly Line for Prediction Factories",
    body: "Building an ML model with MLlib is like setting up an assembly line. Raw materials (raw data) enter at one end. Each station performs a specific transformation: the Tokenizer chops text into words, HashingTF converts words to numbers, IDF weights them by importance, and finally LogisticRegression learns patterns. The Pipeline object is the assembly line blueprint — once built, you fit it on training data and it produces a PipelineModel that can transform new raw materials into predictions in a single .transform() call.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Pipeline API and Feature Engineering",
      explanation:
        "A Pipeline is a sequence of Stages. Each stage is either a Transformer (has .transform()) or an Estimator (has .fit() which returns a Transformer). VectorAssembler combines multiple numeric columns into a single feature vector required by most MLlib algorithms.",
      code: `import org.apache.spark.ml.Pipeline
import org.apache.spark.ml.feature.{VectorAssembler, StandardScaler}

val assembler = new VectorAssembler()
  .setInputCols(Array("age", "income", "credit_score", "num_accounts"))
  .setOutputCol("raw_features")

val scaler = new StandardScaler()
  .setInputCol("raw_features")
  .setOutputCol("features")
  .setWithMean(true)
  .setWithStd(true)

// Features pipeline (no model yet)
val featurePipeline = new Pipeline()
  .setStages(Array(assembler, scaler))`,
    },
    {
      step: 2,
      title: "Classification and Regression",
      explanation:
        "MLlib estimators follow the same API: set input/output columns, call .fit(trainingData) to get a model, then .transform(testData) to get predictions. BinaryClassificationEvaluator and RegressionEvaluator measure model quality.",
      code: `import org.apache.spark.ml.classification.LogisticRegression
import org.apache.spark.ml.regression.LinearRegression
import org.apache.spark.ml.evaluation.BinaryClassificationEvaluator

val lr = new LogisticRegression()
  .setFeaturesCol("features")
  .setLabelCol("label")
  .setMaxIter(100)
  .setRegParam(0.01)

val pipeline = new Pipeline().setStages(Array(assembler, scaler, lr))
val Array(train, test) = data.randomSplit(Array(0.8, 0.2), seed = 42)
val model = pipeline.fit(train)
val predictions = model.transform(test)

val evaluator = new BinaryClassificationEvaluator()
  .setLabelCol("label")
  .setRawPredictionCol("rawPrediction")
println(s"AUC: \${evaluator.evaluate(predictions)}")`,
    },
    {
      step: 3,
      title: "Clustering with KMeans",
      explanation:
        "KMeans partitions data into k clusters by minimizing within-cluster variance. After fitting, each row gets a prediction column with its cluster index. ClusteringEvaluator measures silhouette score. Use the Elbow method to choose k by plotting cost vs k.",
      code: `import org.apache.spark.ml.clustering.KMeans
import org.apache.spark.ml.evaluation.ClusteringEvaluator
import org.apache.spark.ml.feature.VectorAssembler

val assembler = new VectorAssembler()
  .setInputCols(Array("recency", "frequency", "monetary"))
  .setOutputCol("features")

val kmeans = new KMeans()
  .setK(5)
  .setSeed(42L)
  .setFeaturesCol("features")
  .setPredictionCol("cluster")

val pipeline = new Pipeline().setStages(Array(assembler, kmeans))
val model    = pipeline.fit(customerData)
val clusters = model.transform(customerData)

val evaluator = new ClusteringEvaluator()
println(s"Silhouette: \${evaluator.evaluate(clusters)}")
clusters.groupBy("cluster").count().orderBy("cluster").show()`,
    },
    {
      step: 4,
      title: "Recommendation with ALS",
      explanation:
        "Alternating Least Squares (ALS) performs collaborative filtering for recommendation systems. It factorizes the user-item interaction matrix into latent factor matrices. ColdStartStrategy='drop' removes NaN predictions for users/items not seen in training.",
      code: `import org.apache.spark.ml.recommendation.ALS
import org.apache.spark.ml.evaluation.RegressionEvaluator

val als = new ALS()
  .setMaxIter(10)
  .setRegParam(0.1)
  .setRank(20)
  .setUserCol("userId")
  .setItemCol("movieId")
  .setRatingCol("rating")
  .setColdStartStrategy("drop")

val Array(train, test) = ratings.randomSplit(Array(0.8, 0.2))
val model = als.fit(train)
val predictions = model.transform(test)

val evaluator = new RegressionEvaluator()
  .setMetricName("rmse")
  .setLabelCol("rating")
  .setPredictionCol("prediction")
println(s"RMSE: \${evaluator.evaluate(predictions)}")

// Top-10 movie recommendations for each user
val userRecs = model.recommendForAllUsers(10)
userRecs.show(5, truncate = false)`,
    },
  ],
  keyTakeaways: [
    "MLlib Pipelines chain Transformers and Estimators into reproducible, serializable workflows.",
    "VectorAssembler is almost always needed to combine feature columns into a single 'features' vector.",
    "All MLlib estimators follow the same fit/transform API, making it easy to swap algorithms.",
    "KMeans requires pre-scaled features; always use StandardScaler or MinMaxScaler before KMeans.",
    "ALS ColdStartStrategy='drop' prevents NaN predictions for new users/items not seen during training.",
  ],
  practiceQuestions: [
    mcq(
      "ml-mcq-1",
      "What is the role of VectorAssembler in an MLlib pipeline?",
      [
        "It splits data into training and test sets",
        "It combines multiple feature columns into a single vector column required by ML algorithms",
        "It normalizes feature values to a 0-1 range",
        "It encodes categorical string columns as numeric indices",
      ],
      1,
      "Most MLlib algorithms require a single column of type Vector containing all features. VectorAssembler takes multiple numeric columns (or previously assembled vectors) and concatenates them into one feature vector column."
    ),
    mcq(
      "ml-mcq-2",
      "What does calling pipeline.fit(trainingData) return?",
      [
        "A DataFrame with predictions",
        "A PipelineModel containing fitted transformers and models",
        "A new Pipeline with updated hyperparameters",
        "A confusion matrix",
      ],
      1,
      "pipeline.fit() runs each stage sequentially: Transformers apply .transform(), Estimators apply .fit() and produce fitted Models. The result is a PipelineModel — a fitted pipeline where every Estimator has been replaced by its trained Model."
    ),
    mcq(
      "ml-mcq-3",
      "Which MLlib algorithm is used for collaborative filtering recommendation systems?",
      [
        "LogisticRegression",
        "KMeans",
        "ALS (Alternating Least Squares)",
        "LinearRegression",
      ],
      2,
      "ALS (Alternating Least Squares) is MLlib's collaborative filtering algorithm. It factorizes the user-item rating matrix into low-rank user and item factor matrices, enabling recommendations even for users/items with sparse interaction histories."
    ),
    coding(
      "ml-coding-1",
      "Write a Spark MLlib pipeline in Scala that assembles columns 'age', 'salary', 'tenure' into features, scales them with StandardScaler, trains a LogisticRegression model, and prints the AUC on a 20% test split.",
      `import org.apache.spark.ml.Pipeline
import org.apache.spark.ml.feature.{VectorAssembler, StandardScaler}
import org.apache.spark.ml.classification.LogisticRegression
import org.apache.spark.ml.evaluation.BinaryClassificationEvaluator

// data: DataFrame with columns age, salary, tenure, label
// TODO: build pipeline assembler -> scaler -> LR,
// split 80/20, fit, predict, print AUC
`,
      `import org.apache.spark.ml.Pipeline
import org.apache.spark.ml.feature.{VectorAssembler, StandardScaler}
import org.apache.spark.ml.classification.LogisticRegression
import org.apache.spark.ml.evaluation.BinaryClassificationEvaluator

val assembler = new VectorAssembler()
  .setInputCols(Array("age", "salary", "tenure"))
  .setOutputCol("raw_features")

val scaler = new StandardScaler()
  .setInputCol("raw_features")
  .setOutputCol("features")
  .setWithMean(true).setWithStd(true)

val lr = new LogisticRegression()
  .setFeaturesCol("features")
  .setLabelCol("label")
  .setMaxIter(50)

val pipeline = new Pipeline().setStages(Array(assembler, scaler, lr))
val Array(train, test) = data.randomSplit(Array(0.8, 0.2), seed = 42)
val model = pipeline.fit(train)
val preds = model.transform(test)

val auc = new BinaryClassificationEvaluator()
  .setLabelCol("label")
  .evaluate(preds)
println(s"AUC = \$auc")`
    ),
  ],
};

const graphProcessing = {
  id: "graph-processing",
  title: "Graph Processing with GraphX & GraphFrames",
  courseId: "spark",
  section: "advanced",
  prev: "mllib",
  next: "spark-cloud",
  introduction:
    "GraphX is Spark's RDD-based graph computation library. It represents graphs as a pair of VertexRDD and EdgeRDD and provides built-in algorithms like PageRank, Connected Components, and Triangle Count. GraphFrames is a newer DataFrame-based graph library that offers the same algorithms with the convenience of the DataFrame API and Spark SQL integration.",
  realWorldAnalogy: {
    title: "A City Road Network",
    body: "A graph in Spark is like a city map. Vertices are intersections (nodes with IDs and attributes like city name or population). Edges are roads (connections with source, destination, and attributes like distance or speed limit). PageRank is like measuring which intersections are most important based on how many roads lead to them. Connected Components finds all isolated sub-networks (neighborhoods with no road to the rest of the city). Triangle Count finds how many tight-knit groups of three intersections form a triangle of roads.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "GraphX Basics: Vertices and Edges",
      explanation:
        "Create a Graph from a VertexRDD (Long id, VD attribute) and an EdgeRDD (srcId, dstId, ED attribute). The Graph class provides triplets (vertex-edge-vertex) for traversal. Use graph.vertices and graph.edges to access the underlying RDDs.",
      code: `import org.apache.spark.graphx._
import org.apache.spark.rdd.RDD

// Vertices: (id, name)
val vertices: RDD[(VertexId, String)] = sc.parallelize(Array(
  (1L, "Alice"), (2L, "Bob"), (3L, "Carol"),
  (4L, "Dave"),  (5L, "Eve")
))

// Edges: (srcId, dstId, relationship)
val edges: RDD[Edge[String]] = sc.parallelize(Array(
  Edge(1L, 2L, "friend"), Edge(2L, 3L, "friend"),
  Edge(3L, 4L, "colleague"), Edge(4L, 5L, "friend"),
  Edge(1L, 5L, "friend")
))

val graph = Graph(vertices, edges)
println(s"Vertices: \${graph.vertices.count()}")
println(s"Edges:    \${graph.edges.count()}")
graph.triplets.take(3).foreach(println)`,
    },
    {
      step: 2,
      title: "PageRank",
      explanation:
        "PageRank measures the relative importance of each vertex based on the number and quality of incoming edges. It iterates until convergence (staticPageRank runs a fixed number of iterations; pageRank runs until tolerance is met). Results are a new Graph where vertex attributes are the PageRank scores.",
      code: `import org.apache.spark.graphx.lib.PageRank

// Run PageRank until convergence (tolerance = 0.0001)
val ranks = graph.pageRank(0.0001)

// Join ranks back with vertex names
val ranksByName = ranks.vertices
  .join(vertices)
  .sortBy(_._2._1, ascending = false)   // sort by rank descending

ranksByName.take(5).foreach { case (id, (rank, name)) =>
  println(f"\$name: \$rank%.4f")
}

// Static PageRank (fixed 10 iterations)
val staticRanks = graph.staticPageRank(10)
  .vertices.sortBy(_._2, ascending = false)`,
    },
    {
      step: 3,
      title: "Connected Components & Triangle Count",
      explanation:
        "Connected Components assigns each vertex the ID of the lowest vertex in its component, identifying isolated subgraphs. Triangle Count counts how many triangles pass through each vertex, measuring clustering density. Both run as Pregel-based distributed algorithms.",
      code: `import org.apache.spark.graphx.lib.{ConnectedComponents, TriangleCount}

// Connected Components
val cc = graph.connectedComponents()
val components = cc.vertices
  .join(vertices)
  .map { case (id, (compId, name)) => (compId, name) }
  .groupByKey()
  .collect()
components.foreach { case (compId, names) =>
  println(s"Component \$compId: \${names.mkString(', ')}")
}

// Triangle Count (graph must have canonical edges: srcId < dstId)
val canonicalGraph = graph.mapEdges(e => 1)
val triCounts = canonicalGraph.triangleCount()
triCounts.vertices.join(vertices).map { case (id, (count, name)) =>
  s"\$name: \$count triangles"
}.collect().foreach(println)`,
    },
    {
      step: 4,
      title: "GraphFrames (DataFrame-based)",
      explanation:
        "GraphFrames builds on DataFrames instead of RDDs, enabling Spark SQL queries on graph data and better performance through the Catalyst optimizer. The API is simpler: create a GraphFrame from a vertices DataFrame (must have 'id' column) and an edges DataFrame (must have 'src' and 'dst' columns).",
      code: `// Add to spark-submit: --packages graphframes:graphframes:0.8.3-spark3.5-s_2.12
import org.graphframes.GraphFrame

val vDF = spark.createDataFrame(Seq(
  ("1", "Alice"), ("2", "Bob"), ("3", "Carol"), ("4", "Dave")
)).toDF("id", "name")

val eDF = spark.createDataFrame(Seq(
  ("1", "2", "friend"), ("2", "3", "friend"),
  ("3", "4", "colleague"), ("1", "4", "friend")
)).toDF("src", "dst", "relationship")

val gf = GraphFrame(vDF, eDF)

// PageRank with GraphFrames
val results = gf.pageRank.resetProbability(0.15).maxIter(10).run()
results.vertices.select("id", "name", "pagerank").orderBy(desc("pagerank")).show()

// Pattern-based motif finding: find triangles
val triangles = gf.find("(a)-[e1]->(b); (b)-[e2]->(c); (c)-[e3]->(a)")
triangles.select("a.name", "b.name", "c.name").show()`,
    },
  ],
  keyTakeaways: [
    "GraphX uses VertexRDD (Long id, attribute) and EdgeRDD (srcId, dstId, attribute) as its building blocks.",
    "PageRank measures vertex importance by incoming edge quality; use graph.pageRank(tolerance) for convergence-based runs.",
    "Connected Components identifies isolated subgraphs; each vertex gets the minimum vertex ID in its component.",
    "GraphFrames provides a DataFrame API for graph operations with Spark SQL integration and simpler syntax.",
    "GraphFrames motif finding (graph.find()) lets you express structural pattern queries declaratively.",
  ],
  practiceQuestions: [
    mcq(
      "gp-mcq-1",
      "In GraphX, what data type is used for vertex IDs?",
      ["Int", "String", "Long (VertexId)", "UUID"],
      2,
      "GraphX requires vertex IDs to be of type Long (aliased as VertexId). This constraint allows efficient partitioning and hashing of vertices across the cluster."
    ),
    mcq(
      "gp-mcq-2",
      "What does the Connected Components algorithm assign to each vertex?",
      [
        "Its PageRank score",
        "The number of edges connected to it",
        "The minimum vertex ID in its connected subgraph",
        "A cluster label from KMeans",
      ],
      2,
      "Connected Components propagates the minimum vertex ID across each connected subgraph. All vertices reachable from each other end up with the same component ID (the smallest vertex ID among them), making it easy to group and count components."
    ),
    mcq(
      "gp-mcq-3",
      "What are the required column names for the edges DataFrame in GraphFrames?",
      [
        "source and destination",
        "from and to",
        "src and dst",
        "vertexA and vertexB",
      ],
      2,
      "GraphFrames requires the edges DataFrame to have exactly 'src' and 'dst' columns (plus any additional edge attribute columns). The vertices DataFrame must have an 'id' column. These naming conventions are enforced by the GraphFrame constructor."
    ),
    coding(
      "gp-coding-1",
      "Write a GraphX Scala program that creates a graph of 5 users (1-Alice, 2-Bob, 3-Carol, 4-Dave, 5-Eve) connected as a social network, runs PageRank to convergence with tolerance 0.001, and prints each user's name with their PageRank score sorted descending.",
      `import org.apache.spark.graphx._
import org.apache.spark.rdd.RDD

// TODO: create vertices RDD, edges RDD, build Graph,
// run pageRank(0.001), join with vertex names, print sorted by rank desc
`,
      `import org.apache.spark.graphx._
import org.apache.spark.rdd.RDD
import org.apache.spark.sql.SparkSession

val spark = SparkSession.builder().appName("PageRankDemo").getOrCreate()
val sc = spark.sparkContext

val vertices: RDD[(VertexId, String)] = sc.parallelize(Array(
  (1L, "Alice"), (2L, "Bob"), (3L, "Carol"),
  (4L, "Dave"),  (5L, "Eve")
))

val edges: RDD[Edge[Int]] = sc.parallelize(Array(
  Edge(1L, 2L, 1), Edge(1L, 3L, 1), Edge(2L, 3L, 1),
  Edge(3L, 4L, 1), Edge(4L, 5L, 1), Edge(5L, 1L, 1)
))

val graph = Graph(vertices, edges)
val ranks  = graph.pageRank(0.001)

ranks.vertices
  .join(vertices)
  .sortBy(_._2._1, ascending = false)
  .collect()
  .foreach { case (id, (rank, name)) =>
    println(f"\$name%-10s rank: \$rank%.4f")
  }`
    ),
  ],
};

const sparkCloud = {
  id: "spark-cloud",
  title: "Running Spark on Cloud: EMR, Databricks & Dataproc",
  courseId: "spark",
  section: "advanced",
  prev: "graph-processing",
  next: "spark-kubernetes",
  introduction:
    "Cloud-managed Spark services eliminate the operational burden of maintaining a physical Hadoop cluster. AWS EMR, Azure Databricks, and Google Cloud Dataproc each offer managed Spark with auto-scaling, built-in storage integration (S3, ADLS, GCS), and pay-per-use pricing. Choosing the right platform depends on your cloud provider, team expertise, and workload patterns.",
  realWorldAnalogy: {
    title: "Renting vs Owning a Data Center",
    body: "Running on-premise Spark is like owning a data center: you control everything but must maintain hardware, upgrades, and capacity planning. Cloud Spark is like renting servers by the hour: AWS EMR is a configurable server rental service where you specify what you need and get it provisioned in minutes. Databricks is a luxury managed workspace — it handles all infrastructure and adds collaboration tools. Dataproc is Google's equivalent rental service, tightly integrated with GCP services like BigQuery and GCS.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "AWS EMR",
      explanation:
        "EMR (Elastic MapReduce) provisions a Hadoop/Spark cluster on EC2 instances. You specify master and core instance types, Spark version, and bootstrap actions (scripts that run before the cluster starts). Submit jobs via the EMR console, CLI, or SDK. Data lives in S3 (not HDFS), so use s3:// URIs.",
      code: `# Create an EMR cluster with Spark via AWS CLI
aws emr create-cluster \\
  --name "SparkProductionCluster" \\
  --release-label emr-7.0.0 \\
  --applications Name=Spark Name=Hadoop \\
  --instance-type m5.xlarge \\
  --instance-count 5 \\
  --use-default-roles \\
  --ec2-attributes KeyName=my-key-pair \\
  --log-uri s3://my-bucket/emr-logs/

# Submit a Spark job to the running cluster
aws emr add-steps \\
  --cluster-id j-XXXXXXXXXXXXX \\
  --steps Type=Spark,Name="MyJob",\\
ActionOnFailure=CONTINUE,\\
Args=[--class,com.example.MyJob,s3://my-bucket/jars/myapp.jar,\\
s3://my-bucket/input/,s3://my-bucket/output/]`,
    },
    {
      step: 2,
      title: "Azure Databricks",
      explanation:
        "Databricks provides a managed Spark platform with collaborative notebooks, an optimized Spark runtime (Photon engine), Unity Catalog for governance, and Delta Lake as the default storage format. Clusters are created via the UI or REST API. Data lives in Azure Data Lake Storage Gen2 (ADLS) or Azure Blob Storage.",
      code: `# Databricks CLI: create a cluster
databricks clusters create --json '{
  "cluster_name": "prod-spark-cluster",
  "spark_version": "14.3.x-scala2.12",
  "node_type_id": "Standard_DS4_v2",
  "num_workers": 8,
  "spark_conf": {
    "spark.sql.adaptive.enabled": "true",
    "spark.databricks.delta.optimizeWrite.enabled": "true"
  },
  "autoscale": {
    "min_workers": 2,
    "max_workers": 20
  }
}'

# Submit a job to a Databricks cluster
databricks jobs create --json '{
  "name": "ETL Pipeline",
  "new_cluster": { "spark_version": "14.3.x-scala2.12", "num_workers": 4 },
  "spark_jar_task": {
    "main_class_name": "com.example.ETL",
    "jar_uri": "dbfs:/jars/myapp.jar"
  }
}'`,
    },
    {
      step: 3,
      title: "Google Cloud Dataproc",
      explanation:
        "Dataproc is GCP's managed Spark/Hadoop service. Clusters start in ~90 seconds. Data lives in GCS (gs:// URIs). Ephemeral clusters (create, run job, delete) are cost-effective for batch workloads. Dataproc integrates natively with BigQuery, Pub/Sub, and Cloud Storage.",
      code: `# Create a Dataproc cluster
gcloud dataproc clusters create spark-prod-cluster \\
  --region us-central1 \\
  --master-machine-type n1-standard-4 \\
  --worker-machine-type n1-standard-4 \\
  --num-workers 4 \\
  --image-version 2.1-debian11 \\
  --properties spark:spark.sql.adaptive.enabled=true \\
  --enable-component-gateway

# Submit a Spark job
gcloud dataproc jobs submit spark \\
  --cluster spark-prod-cluster \\
  --region us-central1 \\
  --class com.example.MyJob \\
  --jars gs://my-bucket/jars/myapp.jar \\
  -- gs://my-bucket/input/ gs://my-bucket/output/

# Delete cluster after job (ephemeral pattern)
gcloud dataproc clusters delete spark-prod-cluster --region us-central1`,
    },
    {
      step: 4,
      title: "Cloud Storage Integration",
      explanation:
        "On all cloud platforms, data lives in object storage (S3, ADLS, GCS) rather than HDFS. Spark reads and writes cloud storage using the respective connector libraries pre-installed by the managed services. Use instance profiles (EMR), managed identities (Databricks on Azure), or service accounts (Dataproc) for credential-free authentication.",
      code: `// AWS EMR: read/write S3 (credentials from EC2 instance profile)
val df = spark.read.parquet("s3://my-bucket/data/events/2024/")
df.write.mode("overwrite").parquet("s3://my-bucket/output/processed/")

// Azure Databricks: read/write ADLS Gen2 (managed identity)
spark.conf.set(
  "fs.azure.account.auth.type.myaccount.dfs.core.windows.net",
  "OAuth"
)
val df2 = spark.read.parquet(
  "abfss://container@myaccount.dfs.core.windows.net/data/"
)

// Google Dataproc: read/write GCS (service account auto-configured)
val df3 = spark.read.parquet("gs://my-bucket/data/events/")
df3.write.mode("overwrite").parquet("gs://my-bucket/output/")`,
    },
  ],
  keyTakeaways: [
    "EMR on AWS uses EC2 instances with S3 as default storage; submit jobs via CLI or SDK using aws emr add-steps.",
    "Databricks provides a managed workspace with Photon engine, Delta Lake, and Unity Catalog on top of Spark.",
    "Dataproc on GCP starts clusters in ~90 seconds; ephemeral clusters (create-run-delete) minimize cost for batch jobs.",
    "All cloud platforms use object storage (S3/ADLS/GCS) instead of HDFS; use cloud-native IAM for authentication.",
    "Prefer managed identities/instance profiles over hardcoded credentials for cloud storage access.",
  ],
  practiceQuestions: [
    mcq(
      "sc-mcq-1",
      "What is the default storage layer for Spark jobs running on AWS EMR?",
      ["HDFS on the EMR cluster", "Amazon S3", "Amazon EBS volumes", "Amazon RDS"],
      1,
      "Although EMR clusters have local HDFS, the recommended and default storage for EMR Spark jobs is Amazon S3. Using S3 allows ephemeral clusters (spin up, process, terminate) without losing data, and S3 costs are far lower than persistent HDFS on EC2."
    ),
    mcq(
      "sc-mcq-2",
      "Which Google Cloud Dataproc feature allows reading/writing BigQuery tables directly from Spark?",
      [
        "Dataproc Metastore",
        "Cloud Dataflow connector",
        "BigQuery Spark connector (spark-bigquery-connector)",
        "Dataproc Workflow Templates",
      ],
      2,
      "The spark-bigquery-connector is pre-installed on Dataproc clusters and lets you read BigQuery tables as Spark DataFrames and write Spark results directly to BigQuery using the DataFrame API."
    ),
    mcq(
      "sc-mcq-3",
      "What is the primary advantage of using ephemeral Dataproc clusters for batch Spark jobs?",
      [
        "Ephemeral clusters have more CPU than persistent clusters",
        "You pay only for the duration of the job, eliminating idle cluster costs",
        "Ephemeral clusters automatically retry failed jobs",
        "Ephemeral clusters have built-in Delta Lake support",
      ],
      1,
      "With ephemeral clusters you create the cluster, run the job, and delete the cluster. You pay only for the compute time during the job. A persistent cluster running 24/7 incurs charges even when idle, which is wasteful for intermittent batch workloads."
    ),
    coding(
      "sc-coding-1",
      "Write an AWS CLI script that creates a 5-node EMR cluster with Spark 3.x, submits a Spark job reading from s3://data-bucket/input/ and writing to s3://data-bucket/output/, then waits for the step to complete.",
      `#!/bin/bash
# TODO: aws emr create-cluster with Spark, then add-steps for the Spark job
# Use m5.xlarge instances, release emr-7.0.0
`,
      `#!/bin/bash
set -e

# Create EMR cluster and capture cluster ID
CLUSTER_ID=$(aws emr create-cluster \\
  --name "BatchSparkJob" \\
  --release-label emr-7.0.0 \\
  --applications Name=Spark \\
  --instance-type m5.xlarge \\
  --instance-count 5 \\
  --use-default-roles \\
  --log-uri s3://data-bucket/emr-logs/ \\
  --query ClusterId \\
  --output text)

echo "Cluster ID: \$CLUSTER_ID"

# Wait for cluster to be ready
aws emr wait cluster-running --cluster-id "\$CLUSTER_ID"

# Submit Spark step
STEP_ID=$(aws emr add-steps \\
  --cluster-id "\$CLUSTER_ID" \\
  --steps Type=Spark,Name="ETLJob",ActionOnFailure=CONTINUE,\\
Args=[--class,com.example.ETL,s3://data-bucket/jars/myapp.jar,\\
s3://data-bucket/input/,s3://data-bucket/output/] \\
  --query Steps[0].Id --output text)

# Wait for step completion
aws emr wait step-complete --cluster-id "\$CLUSTER_ID" --step-id "\$STEP_ID"
echo "Job completed successfully"`
    ),
  ],
};

const sparkKubernetes = {
  id: "spark-kubernetes",
  title: "Running Spark on Kubernetes",
  courseId: "spark",
  section: "advanced",
  prev: "spark-cloud",
  next: "delta-lake",
  introduction:
    "Kubernetes has become the dominant container orchestration platform, and Spark has first-class support for running on K8s since Spark 2.3. The Spark K8s scheduler allocates executor pods dynamically. The Spark Operator (from Google) provides a Kubernetes-native CRD (SparkApplication) for declarative Spark job management. Dynamic allocation on K8s scales executor pods up and down based on task queue depth.",
  realWorldAnalogy: {
    title: "A Container Ship Port",
    body: "Kubernetes is like a massive shipping port. The port authority (K8s scheduler) manages berths (nodes) and allocates space to ships (pods). The Spark driver is the shipping company's coordinator — it requests container slots (executor pods) from the port authority. The Spark Operator is an automated freight management system that reads job manifests (SparkApplication CRDs) and handles the entire lifecycle: creating, monitoring, and cleaning up the ships automatically. Dynamic allocation is like hiring temporary dock workers only when cargo is heavy and releasing them when the dock is quiet.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "spark-submit to Kubernetes",
      explanation:
        "Point --master to the K8s API server with the k8s:// prefix. Spark creates a driver pod first, then the driver requests executor pods from K8s. The Docker image must contain your application JAR. Use --conf spark.kubernetes.container.image to specify the image.",
      code: `# Build and push Spark image with your app JAR
docker build -t myregistry/spark-app:1.0 .
docker push myregistry/spark-app:1.0

# Submit to Kubernetes cluster
spark-submit \\
  --master k8s://https://k8s-api-server:6443 \\
  --deploy-mode cluster \\
  --name my-spark-job \\
  --conf spark.executor.instances=5 \\
  --conf spark.kubernetes.container.image=myregistry/spark-app:1.0 \\
  --conf spark.kubernetes.namespace=spark-jobs \\
  --conf spark.kubernetes.authenticate.driver.serviceAccountName=spark-sa \\
  --conf spark.executor.memory=4g \\
  --conf spark.executor.cores=2 \\
  local:///opt/spark/jars/myapp.jar`,
    },
    {
      step: 2,
      title: "Spark Operator and SparkApplication CRD",
      explanation:
        "The Spark Operator (github.com/GoogleCloudPlatform/spark-on-k8s-operator) installs a CRD called SparkApplication. Instead of spark-submit, you apply a YAML manifest to K8s. The operator handles pod creation, monitoring, restart on failure, and cleanup. This is the recommended approach for production K8s deployments.",
      code: `# spark-application.yaml
apiVersion: sparkoperator.k8s.io/v1beta2
kind: SparkApplication
metadata:
  name: my-spark-job
  namespace: spark-jobs
spec:
  type: Scala
  mode: cluster
  image: myregistry/spark-app:1.0
  imagePullPolicy: Always
  mainClass: com.example.MyJob
  mainApplicationFile: local:///opt/spark/jars/myapp.jar
  sparkVersion: "3.5.0"
  restartPolicy:
    type: OnFailure
    onFailureRetries: 3
  driver:
    cores: 1
    memory: "2g"
    serviceAccount: spark-sa
  executor:
    cores: 2
    instances: 4
    memory: "4g"`,
    },
    {
      step: 3,
      title: "Dynamic Allocation on Kubernetes",
      explanation:
        "Dynamic allocation on K8s requires the External Shuffle Service or shuffle tracking (spark.dynamicAllocation.shuffleTracking.enabled=true, available since Spark 3.x). Spark scales executor pods between min and max based on pending tasks. This eliminates over-provisioning for variable workloads.",
      code: `# Dynamic allocation spark-submit
spark-submit \\
  --master k8s://https://k8s-api-server:6443 \\
  --deploy-mode cluster \\
  --conf spark.dynamicAllocation.enabled=true \\
  --conf spark.dynamicAllocation.shuffleTracking.enabled=true \\
  --conf spark.dynamicAllocation.minExecutors=2 \\
  --conf spark.dynamicAllocation.maxExecutors=20 \\
  --conf spark.dynamicAllocation.initialExecutors=4 \\
  --conf spark.dynamicAllocation.executorIdleTimeout=60s \\
  --conf spark.kubernetes.container.image=myregistry/spark-app:1.0 \\
  --conf spark.kubernetes.namespace=spark-jobs \\
  local:///opt/spark/jars/myapp.jar`,
    },
    {
      step: 4,
      title: "Kubernetes Resource Management",
      explanation:
        "Set K8s resource requests and limits on driver and executor pods via spark.kubernetes.driver.request.cores, spark.kubernetes.executor.request.cores, and spark.kubernetes.executor.limit.cores. Use node selectors and tolerations to pin Spark pods to dedicated high-memory nodes. Configure pod templates for advanced pod spec customization.",
      code: `# Using a pod template for executor pods
# executor-pod-template.yaml:
# apiVersion: v1
# kind: Pod
# spec:
#   nodeSelector:
#     workload: spark
#   tolerations:
#   - key: spark-dedicated
#     operator: Exists
#   containers:
#   - name: spark-kubernetes-driver

spark-submit \\
  --master k8s://https://k8s-api-server:6443 \\
  --deploy-mode cluster \\
  --conf spark.kubernetes.container.image=myregistry/spark-app:1.0 \\
  --conf spark.kubernetes.executor.podTemplateFile=executor-pod-template.yaml \\
  --conf spark.kubernetes.driver.request.cores=1 \\
  --conf spark.kubernetes.executor.request.cores=2 \\
  --conf spark.kubernetes.executor.limit.cores=4 \\
  --conf spark.executor.memory=6g \\
  --conf spark.kubernetes.memoryOverheadFactor=0.2 \\
  local:///opt/spark/jars/myapp.jar`,
    },
  ],
  keyTakeaways: [
    "Use --master k8s://https://api-server:port to submit Spark jobs directly to a Kubernetes cluster.",
    "The Spark Operator's SparkApplication CRD is the recommended production approach for K8s Spark deployments.",
    "Dynamic allocation on K8s requires spark.dynamicAllocation.shuffleTracking.enabled=true (no external shuffle service needed in Spark 3.x).",
    "Use pod templates for advanced executor pod customization (node selectors, tolerations, volumes, sidecars).",
    "Set resource requests and limits separately — requests affect K8s scheduling; limits enforce runtime caps.",
  ],
  practiceQuestions: [
    mcq(
      "sk8-mcq-1",
      "What prefix is used in the --master flag when submitting a Spark job to Kubernetes?",
      ["yarn://", "k8s://", "kubernetes://", "mesos://"],
      1,
      "The --master flag for Kubernetes uses the k8s:// prefix followed by the K8s API server URL (e.g., k8s://https://api-server:6443). This tells the Spark scheduler to use the Kubernetes backend for resource management."
    ),
    mcq(
      "sk8-mcq-2",
      "What Kubernetes object does the Spark Operator introduce for managing Spark jobs declaratively?",
      [
        "SparkJob ConfigMap",
        "SparkApplication Custom Resource Definition (CRD)",
        "SparkDeployment",
        "SparkStatefulSet",
      ],
      1,
      "The Spark Operator extends the Kubernetes API with a SparkApplication CRD. You define your entire Spark job (image, driver, executor specs, restart policy) in a YAML manifest and apply it with kubectl apply, just like any other K8s resource."
    ),
    mcq(
      "sk8-mcq-3",
      "Which configuration enables dynamic allocation on Kubernetes without an external shuffle service?",
      [
        "spark.shuffle.service.enabled=true",
        "spark.dynamicAllocation.shuffleTracking.enabled=true",
        "spark.kubernetes.executor.deleteOnTermination=false",
        "spark.dynamicAllocation.enabled=true alone",
      ],
      1,
      "Traditional dynamic allocation requires an External Shuffle Service. In Spark 3.x on K8s, spark.dynamicAllocation.shuffleTracking.enabled=true enables a driver-side shuffle file tracking mechanism, allowing dynamic allocation without deploying a separate shuffle service daemon."
    ),
    coding(
      "sk8-coding-1",
      "Write a SparkApplication YAML manifest for the Spark Operator that runs a Scala job (class: com.example.WordCount) from image myrepo/wordcount:2.0 in namespace spark-ns, with 1-core/2g driver and 3 executors of 2 cores/4g each, with 2 retry attempts on failure.",
      `# TODO: write the complete SparkApplication YAML manifest
apiVersion: sparkoperator.k8s.io/v1beta2
kind: SparkApplication
`,
      `apiVersion: sparkoperator.k8s.io/v1beta2
kind: SparkApplication
metadata:
  name: wordcount-job
  namespace: spark-ns
spec:
  type: Scala
  mode: cluster
  image: myrepo/wordcount:2.0
  imagePullPolicy: Always
  mainClass: com.example.WordCount
  mainApplicationFile: local:///opt/spark/jars/wordcount.jar
  sparkVersion: "3.5.0"
  restartPolicy:
    type: OnFailure
    onFailureRetries: 2
    onFailureRetryInterval: 10
  driver:
    cores: 1
    memory: "2g"
    serviceAccount: spark-sa
    labels:
      version: "2.0"
  executor:
    cores: 2
    instances: 3
    memory: "4g"
    labels:
      version: "2.0"`
    ),
  ],
};

const deltaLake = {
  id: "delta-lake",
  title: "Delta Lake: ACID Transactions & Data Lakehouse",
  courseId: "spark",
  section: "advanced",
  prev: "spark-kubernetes",
  next: "spark-security",
  introduction:
    "Delta Lake is an open-source storage layer that brings ACID transactions, schema enforcement, time travel, and upserts to data lakes. It stores data as Parquet files plus a transaction log (_delta_log). Delta tables can be read and written by Spark, and form the foundation of the Data Lakehouse architecture with Medallion (Bronze/Silver/Gold) layers.",
  realWorldAnalogy: {
    title: "A Bank Ledger System",
    body: "A plain data lake is like keeping money in a shoebox — anyone can add or remove bills and there is no audit trail. Delta Lake is like a bank ledger: every transaction is recorded atomically (all-or-nothing), you can look back at any historical balance (time travel), the ledger enforces rules (schema), and if a transaction is interrupted the ledger is never left in a corrupt state. The Medallion architecture is like the bank's processing pipeline: raw deposits arrive in Bronze, are cleaned and validated into Silver, and aggregated into Gold for reporting.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "ACID Transactions and Delta Tables",
      explanation:
        "Delta Lake wraps Parquet with a JSON transaction log (_delta_log). Every write is an atomic commit. Concurrent readers always see a consistent snapshot. Use USING delta in CREATE TABLE or df.write.format('delta') to create Delta tables.",
      code: `// Add to spark-submit:
// --packages io.delta:delta-core_2.12:2.4.0
// --conf spark.sql.extensions=io.delta.sql.DeltaSparkSessionExtension
// --conf spark.sql.catalog.spark_catalog=org.apache.spark.sql.delta.catalog.DeltaCatalog

import io.delta.tables._

// Create a Delta table
spark.sql("""
  CREATE TABLE IF NOT EXISTS sales.orders (
    order_id   BIGINT,
    customer   STRING,
    amount     DOUBLE,
    order_date DATE
  ) USING delta
  LOCATION 'hdfs://namenode:9000/delta/orders/'
""")

// Or write a DataFrame as Delta
ordersDF.write
  .format("delta")
  .mode("overwrite")
  .save("hdfs://namenode:9000/delta/orders/")`,
    },
    {
      step: 2,
      title: "Upserts with MERGE",
      explanation:
        "Delta Lake's MERGE (DeltaTable.merge) performs upsert operations atomically: update matching rows, insert new rows, and optionally delete rows — all in one pass. This replaces the complex read-modify-write patterns required with plain Parquet.",
      code: `import io.delta.tables._

val deltaTable = DeltaTable.forPath(spark, "hdfs://namenode:9000/delta/orders/")
val updates    = spark.read.parquet("hdfs://staging/order_updates/")

deltaTable.as("target")
  .merge(
    updates.as("source"),
    "target.order_id = source.order_id"
  )
  .whenMatched()
    .updateExpr(Map(
      "amount"     -> "source.amount",
      "order_date" -> "source.order_date"
    ))
  .whenNotMatched()
    .insertExpr(Map(
      "order_id"   -> "source.order_id",
      "customer"   -> "source.customer",
      "amount"     -> "source.amount",
      "order_date" -> "source.order_date"
    ))
  .execute()`,
    },
    {
      step: 3,
      title: "Time Travel",
      explanation:
        "Delta Lake maintains a transaction log of all changes. You can query any historical version of a table using VERSION AS OF or TIMESTAMP AS OF. This enables data auditing, rollback, and reproducing ML training datasets at a specific point in time.",
      code: `// Query table at version 5
val v5 = spark.read
  .format("delta")
  .option("versionAsOf", "5")
  .load("hdfs://namenode:9000/delta/orders/")

// Query table at a specific timestamp
val historical = spark.read
  .format("delta")
  .option("timestampAsOf", "2024-01-15 00:00:00")
  .load("hdfs://namenode:9000/delta/orders/")

// SQL syntax
spark.sql("""
  SELECT * FROM sales.orders VERSION AS OF 5
""")
spark.sql("""
  SELECT * FROM sales.orders TIMESTAMP AS OF '2024-01-15'
""")

// View full history
spark.sql("DESCRIBE HISTORY sales.orders").show(truncate = false)`,
    },
    {
      step: 4,
      title: "Schema Evolution and Medallion Architecture",
      explanation:
        "Delta enforces schema by default (rejects writes with incompatible schema). Enable schema evolution with mergeSchema=true to automatically add new columns. The Medallion architecture uses three Delta table layers: Bronze (raw ingested data), Silver (cleaned, validated), Gold (aggregated, business-ready).",
      code: `// Schema evolution: add new columns automatically
newDataDF.write
  .format("delta")
  .mode("append")
  .option("mergeSchema", "true")
  .save("hdfs://namenode:9000/delta/orders/")

// Medallion Architecture pattern
// Bronze: raw CDC events from Kafka (no transformation)
kafkaStream.writeStream
  .format("delta")
  .option("checkpointLocation", "hdfs://checkpoints/bronze/")
  .start("hdfs://delta/bronze/orders/")

// Silver: deduplicated, typed, validated
spark.read.format("delta").load("hdfs://delta/bronze/orders/")
  .dropDuplicates("order_id")
  .filter(col("amount") > 0)
  .write.format("delta").mode("overwrite")
  .save("hdfs://delta/silver/orders/")

// Gold: aggregated for BI
spark.read.format("delta").load("hdfs://delta/silver/orders/")
  .groupBy("customer", "month").agg(sum("amount").as("monthly_spend"))
  .write.format("delta").mode("overwrite")
  .save("hdfs://delta/gold/customer_monthly/")`,
    },
  ],
  keyTakeaways: [
    "Delta Lake adds a JSON transaction log to Parquet, enabling ACID transactions on data lakes.",
    "DeltaTable.merge() performs atomic upserts (update + insert + optional delete) in a single operation.",
    "Time travel queries (VERSION AS OF / TIMESTAMP AS OF) let you read any historical snapshot of a Delta table.",
    "mergeSchema=true enables automatic schema evolution — new columns are added without failing the write.",
    "The Medallion architecture (Bronze → Silver → Gold) organizes Delta tables by data quality and aggregation level.",
  ],
  practiceQuestions: [
    mcq(
      "dl-mcq-1",
      "What file does Delta Lake add alongside Parquet data files to enable ACID transactions?",
      ["_SUCCESS marker file", "_delta_log transaction log directory", "schema.json file", "_metadata Avro file"],
      1,
      "Delta Lake stores all transaction metadata in the _delta_log directory at the table root. Each commit produces a JSON file recording the operation (add/remove files, schema, statistics). Readers use this log to determine which Parquet files are part of the current snapshot."
    ),
    mcq(
      "dl-mcq-2",
      "Which SQL clause queries a Delta table as it existed at a specific historical version?",
      [
        "SELECT * FROM table AT VERSION 5",
        "SELECT * FROM table VERSION AS OF 5",
        "SELECT * FROM table SNAPSHOT 5",
        "SELECT * FROM table HISTORY 5",
      ],
      1,
      "VERSION AS OF is Delta Lake's time travel syntax. TIMESTAMP AS OF is the equivalent for timestamp-based queries. Both are supported in both SQL (SELECT * FROM table VERSION AS OF 5) and DataFrame API (.option('versionAsOf', '5'))."
    ),
    mcq(
      "dl-mcq-3",
      "In the Medallion architecture, what is the role of the Silver layer?",
      [
        "Raw ingested data with no transformation",
        "Pre-aggregated data optimized for BI dashboards",
        "Cleaned, validated, and deduplicated data ready for analytics",
        "Encrypted archive for compliance purposes",
      ],
      2,
      "Bronze contains raw data exactly as ingested (schema-on-read, duplicates allowed). Silver applies cleaning rules: deduplication, type casting, null handling, and validation. Gold applies business-level aggregations and joins optimized for downstream consumers."
    ),
    coding(
      "dl-coding-1",
      "Write a Spark Scala program that creates a Delta table for 'inventory' (product_id LONG, quantity INT, updated_at TIMESTAMP), merges an updates DataFrame into it (update quantity when product_id matches, insert otherwise), then queries the table at version 0 using time travel.",
      `import io.delta.tables._
import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._

val spark = SparkSession.builder().appName("DeltaDemo").getOrCreate()

// TODO: create delta table at hdfs://delta/inventory/,
// merge updatesDF into it, then read version 0
`,
      `import io.delta.tables._
import org.apache.spark.sql.SparkSession
import org.apache.spark.sql.functions._
import org.apache.spark.sql.types._

val spark = SparkSession.builder()
  .appName("DeltaDemo")
  .config("spark.sql.extensions", "io.delta.sql.DeltaSparkSessionExtension")
  .config("spark.sql.catalog.spark_catalog",
    "org.apache.spark.sql.delta.catalog.DeltaCatalog")
  .getOrCreate()

import spark.implicits._

// Create initial Delta table
val path = "hdfs://namenode:9000/delta/inventory/"
spark.sql(s"""
  CREATE TABLE IF NOT EXISTS inventory (
    product_id  BIGINT,
    quantity    INT,
    updated_at  TIMESTAMP
  ) USING delta
  LOCATION '\$path'
""")

// Seed with initial data
Seq((1L, 100, "2024-01-01 00:00:00"),
    (2L, 200, "2024-01-01 00:00:00"))
  .toDF("product_id", "quantity", "updated_at_str")
  .withColumn("updated_at", to_timestamp(col("updated_at_str")))
  .drop("updated_at_str")
  .write.format("delta").mode("append").save(path)

// Merge updates
val updatesDF = Seq((1L, 150, "2024-06-01 10:00:00"),
                    (3L,  50, "2024-06-01 10:00:00"))
  .toDF("product_id", "quantity", "updated_at_str")
  .withColumn("updated_at", to_timestamp(col("updated_at_str")))
  .drop("updated_at_str")

DeltaTable.forPath(spark, path).as("t")
  .merge(updatesDF.as("s"), "t.product_id = s.product_id")
  .whenMatched().updateExpr(Map(
    "quantity"   -> "s.quantity",
    "updated_at" -> "s.updated_at"))
  .whenNotMatched().insertAll()
  .execute()

// Time travel: read version 0
spark.read.format("delta").option("versionAsOf", "0").load(path).show()`
    ),
  ],
};

const sparkSecurity = {
  id: "spark-security",
  title: "Spark Security: Kerberos, SSL & Authorization",
  courseId: "spark",
  section: "advanced",
  prev: "delta-lake",
  next: "monitoring-debugging",
  introduction:
    "Enterprise Spark deployments require robust security: authentication to verify identity, encryption in transit to protect data, and authorization to control access. Kerberos is the standard authentication protocol in Hadoop ecosystems. SSL/TLS encrypts RPC and shuffle traffic. Apache Ranger provides fine-grained authorization policies. Cloud deployments use IAM roles instead of Kerberos.",
  realWorldAnalogy: {
    title: "A Secure Government Building",
    body: "Kerberos is the building's ID badge system: you authenticate at a central office (KDC) and receive a time-limited badge (ticket) that gets you through specific doors without re-authenticating each time. SSL/TLS is the soundproofed walls: conversations inside cannot be overheard from outside. Apache Ranger is the access control list at each room: even with a valid badge, you can only enter rooms you are explicitly permitted to access. IAM roles on cloud are like contractor badges — temporary, scoped credentials issued by the cloud provider for specific tasks.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Kerberos Authentication",
      explanation:
        "In a Kerberized Hadoop cluster, every service (HDFS, YARN, Hive) requires a Kerberos ticket. For long-running Spark jobs, use a keytab file (stored credentials) with spark.yarn.principal and spark.yarn.keytab so Spark can renew tickets automatically without human intervention.",
      code: `# Interactive: get a Kerberos ticket manually
kinit -kt /etc/security/keytabs/spark.keytab spark/hostname@REALM.COM
klist   # verify ticket

# spark-submit with keytab for unattended jobs
spark-submit \\
  --master yarn \\
  --deploy-mode cluster \\
  --principal spark/hostname@REALM.COM \\
  --keytab /etc/security/keytabs/spark.keytab \\
  --class com.example.MyJob \\
  myapp.jar`,
    },
    {
      step: 2,
      title: "SSL/TLS Encryption",
      explanation:
        "Spark supports SSL for web UI, RPC, and shuffle traffic. Enable spark.ssl.enabled globally and configure the keystore/truststore paths. For production, use separate keystore files per component. Shuffle encryption (spark.io.encryption.enabled) encrypts data written to disk during shuffles.",
      code: `val spark = SparkSession.builder()
  .appName("SecureSpark")
  .config("spark.ssl.enabled", "true")
  .config("spark.ssl.keyStore", "/etc/spark/ssl/keystore.jks")
  .config("spark.ssl.keyStorePassword", sys.env("KEYSTORE_PASS"))
  .config("spark.ssl.trustStore", "/etc/spark/ssl/truststore.jks")
  .config("spark.ssl.trustStorePassword", sys.env("TRUSTSTORE_PASS"))
  .config("spark.ssl.protocol", "TLSv1.2")
  // Encrypt shuffle data written to disk
  .config("spark.io.encryption.enabled", "true")
  // Encrypt data in memory (RDD cache)
  .config("spark.authenticate", "true")
  .config("spark.authenticate.secret", sys.env("SPARK_SECRET"))
  .getOrCreate()`,
    },
    {
      step: 3,
      title: "Apache Ranger Authorization",
      explanation:
        "Apache Ranger provides centralized fine-grained access control for Hive, HDFS, and HBase. Ranger policies define which users/groups can perform which actions (read, write, select, execute) on which resources (databases, tables, columns). Spark uses Ranger through the Hive metastore — policies are enforced when Spark accesses Hive tables.",
      code: `// Ranger policies are enforced transparently when Spark accesses Hive
// No code changes needed — configure in Ranger Admin UI

// Example: this query will be blocked by Ranger if the user
// does not have SELECT permission on sales_db.orders
try {
  val df = spark.sql("SELECT * FROM sales_db.orders")
  df.show()
} catch {
  case e: Exception =>
    println(s"Access denied by Ranger: \${e.getMessage}")
}

// Column masking: Ranger can mask PII columns
// If a policy masks 'credit_card', it returns XXX-XXXX for unauthorized users
spark.sql("SELECT customer_id, credit_card FROM sales_db.customers").show()`,
    },
    {
      step: 4,
      title: "IAM Roles for Cloud Spark",
      explanation:
        "On cloud platforms (AWS EMR, Databricks, Dataproc), use IAM roles/service accounts instead of Kerberos. EC2 instance profiles on EMR, Managed Identities on Azure Databricks, and service accounts on Dataproc provide credential-free access to cloud storage. Never hardcode credentials in Spark job code.",
      code: `// AWS EMR: access S3 via EC2 instance profile (no credentials in code)
val spark = SparkSession.builder()
  .appName("SecureEMR")
  .config("spark.hadoop.fs.s3a.aws.credentials.provider",
    "com.amazonaws.auth.InstanceProfileCredentialsProvider")
  .getOrCreate()

val df = spark.read.parquet("s3a://secure-bucket/data/")

// Google Dataproc: service account via Application Default Credentials
// (automatically configured by Dataproc — no explicit config needed)
val df2 = spark.read.parquet("gs://secure-bucket/data/")

// Azure Databricks: managed identity via OAuth
spark.conf.set(
  "fs.azure.account.auth.type.account.dfs.core.windows.net", "OAuth")
spark.conf.set(
  "fs.azure.account.oauth.provider.type.account.dfs.core.windows.net",
  "org.apache.hadoop.fs.azurebfs.oauth2.MsiTokenProvider")`,
    },
  ],
  keyTakeaways: [
    "Use --principal and --keytab in spark-submit for unattended Kerberos authentication in production.",
    "spark.ssl.enabled encrypts web UI and RPC traffic; spark.io.encryption.enabled encrypts shuffle data on disk.",
    "Apache Ranger enforces authorization transparently through the Hive metastore — no application code changes needed.",
    "On cloud platforms, use instance profiles (AWS), managed identities (Azure), or service accounts (GCP) instead of hardcoded credentials.",
    "Never store passwords or secrets in Spark job code; use environment variables, Kubernetes secrets, or vault services.",
  ],
  practiceQuestions: [
    mcq(
      "ssec-mcq-1",
      "Why is a Kerberos keytab file used in long-running Spark jobs instead of kinit?",
      [
        "Keytab files are faster than interactive kinit",
        "kinit tickets expire and cannot be renewed automatically; keytabs allow Spark to renew tickets unattended",
        "Keytab files bypass Kerberos for faster authentication",
        "kinit requires a UI and cannot run in cluster mode",
      ],
      1,
      "Kerberos tickets from kinit have a limited lifetime (typically 10-24 hours). Long-running Spark jobs would fail when the ticket expires. A keytab stores the encrypted credentials so Spark can automatically obtain and renew tickets throughout the job lifetime."
    ),
    mcq(
      "ssec-mcq-2",
      "What does spark.io.encryption.enabled protect?",
      [
        "Data transmitted between the driver and Kafka brokers",
        "Shuffle data written to local disk on executor nodes",
        "HDFS data at rest",
        "Hive metastore credentials",
      ],
      1,
      "spark.io.encryption.enabled encrypts temporary shuffle files written to executor local disk during wide transformations. This protects sensitive data from being read by other processes or users with local disk access on the cluster nodes."
    ),
    mcq(
      "ssec-mcq-3",
      "How does Apache Ranger enforce access control for Spark SQL queries on Hive tables?",
      [
        "Ranger installs a Spark plugin that intercepts all DataFrame operations",
        "Ranger enforces policies through the Hive metastore when Spark resolves table metadata",
        "Ranger blocks network traffic to HDFS at the firewall level",
        "Ranger requires all Spark code to be signed before submission",
      ],
      1,
      "When Spark with enableHiveSupport() resolves table references against the Hive metastore, Ranger's metastore plugin intercepts the request and checks the user's permissions against the configured policies. Unauthorized access throws an exception before any data is read."
    ),
    coding(
      "ssec-coding-1",
      "Write a spark-submit command that runs a YARN cluster-mode job with Kerberos authentication (principal: etl/prod-host@CORP.COM, keytab: /keytabs/etl.keytab), enables SSL with a keystore at /ssl/spark-keystore.jks (password from env var KEYSTORE_PASS), and enables shuffle encryption.",
      `#!/bin/bash
# TODO: spark-submit with Kerberos keytab, SSL, shuffle encryption
spark-submit \\
  --master yarn \\
  --deploy-mode cluster \\
`,
      `#!/bin/bash
spark-submit \\
  --master yarn \\
  --deploy-mode cluster \\
  --principal etl/prod-host@CORP.COM \\
  --keytab /keytabs/etl.keytab \\
  --conf spark.ssl.enabled=true \\
  --conf spark.ssl.keyStore=/ssl/spark-keystore.jks \\
  --conf "spark.ssl.keyStorePassword=\${KEYSTORE_PASS}" \\
  --conf spark.ssl.protocol=TLSv1.2 \\
  --conf spark.io.encryption.enabled=true \\
  --conf spark.authenticate=true \\
  --conf "spark.authenticate.secret=\${SPARK_SECRET}" \\
  --class com.example.SecureETL \\
  myapp.jar`
    ),
  ],
};

const monitoringDebugging = {
  id: "monitoring-debugging",
  title: "Spark Monitoring, Debugging & Troubleshooting",
  courseId: "spark",
  section: "advanced",
  prev: "spark-security",
  next: null,
  introduction:
    "Understanding how to monitor and debug Spark jobs is essential for production operations. The Spark UI provides real-time visibility into jobs, stages, tasks, storage, and executors. Event logs enable post-mortem analysis. Metrics integration with Prometheus and Ganglia enables alerting. Common production issues — skewed data, OOM errors, shuffle spill, and slow stages — have well-known diagnostic patterns and fixes.",
  realWorldAnalogy: {
    title: "An Aircraft Flight Deck",
    body: "The Spark UI is the aircraft's instrument panel — it shows speed (input rows/sec), altitude (memory usage), engine health (executor status), and navigation (DAG progress). Event logs are the flight data recorder (black box) — recorded continuously so investigators can reconstruct exactly what happened after a crash. Prometheus metrics are the real-time telemetry transmitted to ground control. A skewed partition is one engine doing all the work while others idle — the flight is slow and that engine risks overheating. An OOM is an engine stall mid-flight.",
  },
  conceptSteps: [
    {
      step: 1,
      title: "Spark UI Tabs",
      explanation:
        "The Spark UI (port 4040 by default) has six key tabs. Jobs: overview of all Spark actions with status and duration. Stages: per-stage task distribution, shuffle read/write, and GC time. Storage: cached RDDs and DataFrames with memory usage. Executors: per-executor memory, GC time, and task counts. SQL: query plans and metrics for DataFrame operations. Environment: all SparkConf settings in effect.",
      code: `// Access Spark UI
// While job runs: http://driver-host:4040
// On YARN: yarn application -status <appId> → trackingUrl

// Key metrics to watch in Stages tab:
// - Task duration skew (one task much slower = data skew)
// - Shuffle Write size (large = expensive shuffle)
// - GC Time > 20% of task time = memory pressure
// - Spill (Memory) / Spill (Disk) > 0 = not enough memory for sort/join

// Check active queries
spark.streams.active.foreach { q =>
  println(q.name)
  println(q.lastProgress)
}`,
    },
    {
      step: 2,
      title: "Event Logs and History Server",
      explanation:
        "Enable event logging to persist Spark UI data after the application ends. The Spark History Server reads event log files and serves the UI for completed applications. Set spark.eventLog.dir to an HDFS path and start the history server pointing to the same directory.",
      code: `# Enable event logging in spark-defaults.conf or spark-submit
spark-submit \\
  --master yarn \\
  --deploy-mode cluster \\
  --conf spark.eventLog.enabled=true \\
  --conf spark.eventLog.dir=hdfs://namenode:9000/spark-event-logs/ \\
  --conf spark.eventLog.compress=true \\
  --conf spark.history.fs.logDirectory=hdfs://namenode:9000/spark-event-logs/ \\
  --class com.example.MyJob \\
  myapp.jar

# Start Spark History Server
\$SPARK_HOME/sbin/start-history-server.sh
# Access at http://history-server-host:18080`,
    },
    {
      step: 3,
      title: "Prometheus and Ganglia Metrics",
      explanation:
        "Spark exposes metrics via its Metrics system. Configure a PrometheusServlet sink to expose metrics at /metrics/prometheus endpoint for Prometheus scraping. Grafana dashboards visualize executor memory, GC time, shuffle bytes, and task throughput. Ganglia is an older alternative common in traditional Hadoop clusters.",
      code: `# metrics.properties (place in $SPARK_CONF_DIR)
# Enable Prometheus endpoint on all roles
*.sink.prometheusServlet.class=org.apache.spark.metrics.sink.PrometheusServlet
*.sink.prometheusServlet.path=/metrics/prometheus
master.sink.prometheusServlet.path=/metrics/master/prometheus
applications.sink.prometheusServlet.path=/metrics/applications/prometheus

# spark-submit: pass metrics config
spark-submit \\
  --conf spark.metrics.conf=/etc/spark/metrics.properties \\
  --conf spark.ui.prometheus.enabled=true \\
  --class com.example.MyJob \\
  myapp.jar

# Prometheus scrape config (prometheus.yml)
# scrape_configs:
#   - job_name: spark
#     static_configs:
#       - targets: ['driver-host:4040']
#     metrics_path: /metrics/prometheus`,
    },
    {
      step: 4,
      title: "Debugging Common Issues",
      explanation:
        "Skewed data: one task takes 10x longer than others — use salting or AQE skew join. OOM: executor killed with java.lang.OutOfMemoryError — increase executor memory, reduce partition size, or enable off-heap. Shuffle spill: insufficient execution memory for sort — increase spark.executor.memory or reduce shuffle partitions. Slow stages: check for stragglers, data locality, and missing broadcast hints.",
      code: `// Diagnose data skew: check partition sizes
df.groupBy(spark_partition_id()).count().orderBy(desc("count")).show(10)

// Fix skew with salting
import org.apache.spark.sql.functions._
val saltedLeft = skewedDF
  .withColumn("salt", (rand() * 10).cast("int"))
  .withColumn("salted_key", concat(col("join_key"), lit("_"), col("salt")))

// Fix skew with AQE
spark.conf.set("spark.sql.adaptive.skewJoin.enabled", "true")
spark.conf.set("spark.sql.adaptive.skewJoin.skewedPartitionFactor", "5")

// Check for OOM: look at executor logs
// yarn logs -applicationId <appId> -containerId <containerId>

// Tune memory for OOM
spark.conf.set("spark.executor.memory", "16g")
spark.conf.set("spark.memory.offHeap.enabled", "true")
spark.conf.set("spark.memory.offHeap.size", "8g")

// Monitor shuffle spill via Spark UI Stages tab
// Spill (Memory) and Spill (Disk) columns > 0 indicate memory pressure`,
    },
  ],
  keyTakeaways: [
    "The Spark UI Stages tab is the primary diagnostic tool: look for task duration skew, high GC time, and shuffle spill.",
    "Enable event logs (spark.eventLog.enabled=true) and the History Server for post-mortem analysis of completed jobs.",
    "Prometheus + Grafana provides production-grade alerting on executor memory, GC pressure, and shuffle metrics.",
    "Data skew appears as one very slow task in a stage — fix with AQE skew join or manual salting of the join key.",
    "OOM errors require increasing executor memory, enabling off-heap, or breaking large operations into smaller chunks.",
  ],
  practiceQuestions: [
    mcq(
      "md-mcq-1",
      "In the Spark UI Stages tab, what does 'Spill (Disk)' > 0 indicate?",
      [
        "Spark wrote shuffle output to HDFS instead of local disk",
        "Executor ran out of execution memory and spilled sort/shuffle data to local disk",
        "The application exceeded its YARN memory quota",
        "A task failed and was retried on a different executor",
      ],
      1,
      "Spill occurs when Spark's in-memory sort or hash buffers exceed execution memory limits. Spark serializes the overflow to local disk and reads it back during merge, significantly increasing I/O and task duration. Reduce shuffle partitions, increase executor memory, or use AQE coalescePartitions to fix this."
    ),
    mcq(
      "md-mcq-2",
      "What is the purpose of the Spark History Server?",
      [
        "It re-executes failed Spark jobs automatically",
        "It serves the Spark UI for completed applications from stored event logs",
        "It monitors YARN resource utilization in real time",
        "It manages Spark application submission queues",
      ],
      1,
      "The Spark UI on port 4040 is only available while the application is running. The History Server reads persisted event log files from HDFS and reconstructs the Spark UI for completed applications, enabling post-mortem performance analysis."
    ),
    mcq(
      "md-mcq-3",
      "What symptom in the Spark UI Stages tab indicates data skew?",
      [
        "All tasks complete in roughly the same duration",
        "One or a few tasks take significantly longer than the median task duration",
        "The total shuffle write size exceeds 1 GB",
        "GC time exceeds 5% of task duration",
      ],
      1,
      "Data skew appears as a heavily skewed task duration distribution in the stage's task timeline. One partition has far more records than others (e.g., a popular join key), causing one task to process 100x more data than its peers while other executors sit idle waiting."
    ),
    coding(
      "md-coding-1",
      "Write a spark-submit command that enables event logging to hdfs://namenode:9000/spark-logs/, enables Prometheus metrics endpoint, sets GC logging, and include a Scala snippet that checks partition size distribution to diagnose skew in a DataFrame.",
      `#!/bin/bash
# TODO: spark-submit with event log + prometheus metrics
spark-submit \\
  --master yarn \\

// TODO: Scala code to check partition size distribution
`,
      `#!/bin/bash
spark-submit \\
  --master yarn \\
  --deploy-mode cluster \\
  --conf spark.eventLog.enabled=true \\
  --conf spark.eventLog.dir=hdfs://namenode:9000/spark-logs/ \\
  --conf spark.eventLog.compress=true \\
  --conf spark.ui.prometheus.enabled=true \\
  --conf spark.metrics.conf=/etc/spark/metrics.properties \\
  --conf "spark.executor.extraJavaOptions=-verbose:gc -XX:+PrintGCDetails" \\
  --class com.example.MyJob \\
  myapp.jar

// Scala: diagnose data skew by checking partition record counts
import org.apache.spark.sql.functions._

val partitionStats = df
  .withColumn("partition_id", spark_partition_id())
  .groupBy("partition_id")
  .count()
  .orderBy(desc("count"))

partitionStats.show(20)

// Flag skewed partitions: more than 3x the median
val counts = partitionStats.select("count").as[Long].collect()
val median = counts.sorted.apply(counts.length / 2)
println(s"Median partition size: \$median rows")
println(s"Max partition size:    \${counts.max} rows")
if (counts.max > median * 3) {
  println("WARNING: Data skew detected. Consider AQE skew join or salting.")
}`
    ),
  ],
};

const SPARK_ADVANCED_REGISTRY = {
  "spark::advanced::spark-internals": sparkInternals,
  "spark::advanced::advanced-spark-sql": advancedSparkSQL,
  "spark::advanced::performance-optimization": performanceOptimization,
  "spark::advanced::spark-streaming": sparkStreaming,
  "spark::advanced::structured-streaming-adv": structuredStreamingAdv,
  "spark::advanced::spark-kafka": sparkKafka,
  "spark::advanced::spark-hive": sparkHive,
  "spark::advanced::spark-hadoop": sparkHadoop,
  "spark::advanced::mllib": mllib,
  "spark::advanced::graph-processing": graphProcessing,
  "spark::advanced::spark-cloud": sparkCloud,
  "spark::advanced::spark-kubernetes": sparkKubernetes,
  "spark::advanced::delta-lake": deltaLake,
  "spark::advanced::spark-security": sparkSecurity,
  "spark::advanced::monitoring-debugging": monitoringDebugging,
};

export function getSparkAdvancedContent(courseId, section, topicId) {
  return SPARK_ADVANCED_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
