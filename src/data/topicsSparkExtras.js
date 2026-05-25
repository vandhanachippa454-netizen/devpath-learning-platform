const mcq = (id, question, options, answerIndex, explanation) => ({
  type: "mcq", id, question, options, answerIndex, explanation,
});
const coding = (id, question, starterCode, sampleSolution) => ({
  type: "coding", id, question, starterCode, sampleSolution,
});

const SPARK_EXTRAS_REGISTRY = {

  // ─── PYSPARK ─────────────────────────────────────────────────────────────

  "spark::pyspark::pyspark-intro": {
    id: "pyspark-intro", title: "PySpark Introduction", courseId: "spark",
    section: "pyspark", prev: "monitoring-debugging", next: "pyspark-rdds",
    introduction: "PySpark is the Python API for Apache Spark. It enables Python developers to write Spark applications with the full power of the Spark engine, from RDDs to DataFrames to MLlib, without writing Scala or Java. PySpark is the most popular way to use Spark in data science and data engineering teams.",
    realWorldAnalogy: {
      title: "PySpark as Python's Delegation to a Powerful Engine",
      body: "PySpark is like a Python programmer hiring a Scala-powered engine crew. You write instructions in Python (the language you know), a Py4J bridge translates them to the JVM, and the full Spark cluster executes them at JVM speed. For DataFrames and SQL, the translation overhead is negligible — you get Spark's full performance with Python's ergonomics.",
    },
    conceptSteps: [
      { step: 1, title: "Installing and Setting Up PySpark", explanation: "PySpark can be installed via pip or comes bundled with Spark distributions (Databricks, EMR, etc.).", code: `# Install PySpark
pip install pyspark

# Verify
python -c "import pyspark; print(pyspark.__version__)"

# For Jupyter notebooks
pip install pyspark findspark jupyter

# findspark helps locate Spark installation
import findspark
findspark.init()

# Optional: set Java home if not auto-detected
import os
os.environ["JAVA_HOME"] = "/usr/lib/jvm/java-11-openjdk"
os.environ["SPARK_HOME"] = "/opt/spark"` },
      { step: 2, title: "SparkSession and SparkContext", explanation: "SparkSession is the entry point for DataFrame/SQL API. SparkContext (accessible via spark.sparkContext) is the entry point for RDD operations.", code: `from pyspark.sql import SparkSession

# Create SparkSession (local mode for development)
spark = SparkSession.builder \\
    .appName("MyApp") \\
    .master("local[*]") \\
    .config("spark.sql.shuffle.partitions", "4") \\
    .config("spark.driver.memory", "2g") \\
    .getOrCreate()

# Access SparkContext through SparkSession
sc = spark.sparkContext
print(sc.version)
print(sc.master)

# Stop session (important in scripts)
spark.stop()` },
      { step: 3, title: "PySpark in Jupyter Notebooks", explanation: "Jupyter with PySpark is the standard interactive development environment for data scientists.", code: `# Start Jupyter with PySpark support
pip install jupyter pyspark

# Use findspark
import findspark; findspark.init()
from pyspark.sql import SparkSession
spark = SparkSession.builder.appName("notebook").master("local[2]").getOrCreate()

# In Databricks: 'spark' is automatically available

# Display results
df = spark.read.csv("data.csv", header=True, inferSchema=True)
df.show()

# Convert to pandas and plot
import matplotlib.pyplot as plt
pdf = df.groupBy("dept").count().toPandas()
pdf.plot(kind="bar", x="dept", y="count")
plt.show()` },
      { step: 4, title: "PySpark Architecture: Py4J Bridge", explanation: "PySpark uses Py4J to communicate between the Python driver and the JVM. DataFrame operations are JVM-native; Python UDFs involve Python workers.", code: `# PySpark architecture:
#
# Python driver process
#   <-> Py4J (socket)
# JVM driver process (SparkContext, DAGScheduler)
#   <-> network
# JVM executor processes
#   <-> (for Python UDFs only)
# Python worker processes (on each executor)

# DataFrame operations -> compiled to JVM code (fast, no Python overhead)
df.filter(col("age") > 30).groupBy("dept").count().show()

# Python UDFs -> Python worker spawned on executor (slower)
from pyspark.sql.functions import udf
upper_udf = udf(lambda x: x.upper())
df.withColumn("u", upper_udf("name")).show()

# Pandas UDF -> vectorised via PyArrow (much faster)
from pyspark.sql.functions import pandas_udf
import pandas as pd

@pandas_udf("string")
def fast_upper(s: pd.Series) -> pd.Series:
    return s.str.upper()

df.withColumn("u", fast_upper("name")).show()` },
      { step: 5, title: "Submitting PySpark Applications", explanation: "For production, use spark-submit to run PySpark scripts on a cluster.", code: `# Submit to local cluster
spark-submit --master local[4] my_job.py

# Submit to YARN cluster
spark-submit \\
  --master yarn \\
  --deploy-mode cluster \\
  --num-executors 10 \\
  --executor-memory 4g \\
  --executor-cores 2 \\
  --py-files utils.py,helpers.zip \\
  my_job.py arg1 arg2

# Submit to Spark Standalone
spark-submit \\
  --master spark://master-host:7077 \\
  --driver-memory 2g \\
  --executor-memory 4g \\
  my_job.py

# Submit to Kubernetes
spark-submit \\
  --master k8s://https://k8s-host:6443 \\
  --deploy-mode cluster \\
  --conf spark.executor.instances=3 \\
  --conf spark.kubernetes.container.image=spark:3.5 \\
  my_job.py` },
    ],
    keyTakeaways: [
      "PySpark uses Py4J to bridge Python and JVM — DataFrame operations are JVM-native, UDFs involve Python workers",
      "SparkSession.builder.getOrCreate() is the standard entry point",
      "Prefer Pandas UDFs over row-wise UDFs for near-JVM performance from Python",
      "spark-submit is used for production cluster submissions with resource configuration",
    ],
    practiceQuestions: [
      mcq("pyspark-intro-1", "Which mechanism does PySpark use to communicate between the Python driver and the JVM?",
        ["gRPC", "Py4J (socket-based bridge)", "HTTP REST", "Apache Arrow"], 1,
        "PySpark uses Py4J — a socket-based bridge — to communicate between the Python driver process and the JVM driver process."),
      mcq("pyspark-intro-2", "Why are Pandas UDFs faster than regular Python UDFs in PySpark?",
        ["Pandas UDFs run on the driver", "Pandas UDFs process batches via Apache Arrow instead of row-by-row serialisation", "Pandas UDFs are compiled to JVM bytecode", "Pandas UDFs bypass the Py4J bridge"], 1,
        "Pandas UDFs use Apache Arrow to transfer batches between JVM and Python, dramatically reducing serialisation overhead."),
    ],
  },

  "spark::pyspark::pyspark-rdds": {
    id: "pyspark-rdds", title: "PySpark RDDs in Depth", courseId: "spark",
    section: "pyspark", prev: "pyspark-intro", next: "pyspark-dataframes",
    introduction: "While DataFrames are preferred for most work, RDDs remain essential for unstructured data, custom partitioning, and operations that can't be expressed in SQL. PySpark RDDs are Python's interface to Spark's fundamental distributed collection abstraction.",
    realWorldAnalogy: {
      title: "RDDs as Manual Gear vs DataFrame as Automatic",
      body: "DataFrames are automatic transmission — efficient for 95% of driving. RDDs are manual transmission — you control every gear change (transformation), giving maximum control for complex custom logic. Most engineers use DataFrames; custom ETL with complex Python logic sometimes needs RDDs.",
    },
    conceptSteps: [
      { step: 1, title: "Creating RDDs", explanation: "RDDs are created by parallelising a Python collection, reading from storage, or transforming an existing RDD.", code: `sc = spark.sparkContext

# From Python collection
rdd = sc.parallelize([1, 2, 3, 4, 5])
rdd = sc.parallelize([1, 2, 3, 4, 5], numSlices=4)  # 4 partitions

# From text file (each line = one RDD element)
rdd = sc.textFile("data/file.txt")
rdd = sc.textFile("data/*.txt")

# From DataFrame
rdd = df.rdd
rdd = df.rdd.map(lambda r: (r["id"], r["name"]))

# Inspect
print(rdd.getNumPartitions())
print(rdd.count())
print(rdd.first())
rdd.take(5)` },
      { step: 2, title: "RDD Transformations", explanation: "Transformations are lazy and return new RDDs. Key ones: map, flatMap, filter, mapPartitions, distinct, groupByKey, reduceByKey.", code: `# map (one-to-one transformation)
rdd2 = rdd.map(lambda x: x * 2)

# flatMap (one-to-many)
words = sc.textFile("text.txt").flatMap(lambda line: line.split(" "))

# filter
evens = rdd.filter(lambda x: x % 2 == 0)

# Key-Value RDD transformations
kv_rdd = sc.parallelize([("a", 1), ("b", 2), ("a", 3)])
kv_rdd.reduceByKey(lambda a, b: a + b).collect()   # [('a',4),('b',2)]
kv_rdd.groupByKey().mapValues(list).collect()
kv_rdd.sortByKey().collect()
kv_rdd.keys().collect()
kv_rdd.values().collect()` },
      { step: 3, title: "RDD Actions", explanation: "Actions trigger computation and return results to the driver or write to storage.", code: `# collect -- bring all to driver (small RDDs only)
result = rdd.collect()

# count
n = rdd.count()

# reduce -- aggregate all elements
total = rdd.reduce(lambda a, b: a + b)

# aggregate
result = rdd.aggregate(
    (0, 0),
    lambda acc, x: (acc[0] + x, acc[1] + 1),
    lambda a, b: (a[0]+b[0], a[1]+b[1])
)

# saveAsTextFile
rdd.saveAsTextFile("output/")

# foreachPartition -- efficient side effects (one connection per partition)
def write_partition(rows):
    conn = get_db_connection()
    for row in rows:
        conn.execute("INSERT INTO ...", row)
    conn.commit()

rdd.foreachPartition(write_partition)` },
      { step: 4, title: "Pair RDDs and Wide Transformations", explanation: "reduceByKey pre-aggregates locally before shuffling — much more efficient than groupByKey.", code: `sales = sc.parallelize([
    ("US", 100), ("EU", 200), ("US", 150), ("EU", 50), ("US", 300)
])

# reduceByKey: local pre-aggregation THEN shuffle (PREFERRED)
sales.reduceByKey(lambda a, b: a + b).collect()
# US:550, EU:250

# groupByKey: sends all values across network (AVOID)
sales.groupByKey().mapValues(sum).collect()

# Join pair RDDs
users  = sc.parallelize([(1, "Alice"), (2, "Bob")])
scores = sc.parallelize([(1, 95), (1, 87), (2, 70)])
users.join(scores).collect()
# [(1, ('Alice', 95)), (1, ('Alice', 87)), (2, ('Bob', 70))]

users.leftOuterJoin(scores).collect()` },
      { step: 5, title: "RDD Persistence and Partitioning", explanation: "Custom partitioners control how key-value RDDs distribute data. Persistence avoids recomputation.", code: `from pyspark import StorageLevel

# Persist RDD
rdd.persist(StorageLevel.MEMORY_AND_DISK)
rdd.cache()
rdd.count()  # trigger computation
rdd.unpersist()

# Check lineage (DAG of dependencies)
print(rdd.toDebugString())

# HashPartitioner (default)
kv_rdd.partitionBy(10)

# mapPartitionsWithIndex
def show_partition(idx, iter):
    for item in iter:
        yield f"Partition {idx}: {item}"
rdd.mapPartitionsWithIndex(show_partition).collect()` },
    ],
    keyTakeaways: [
      "Use reduceByKey instead of groupByKey — local pre-aggregation dramatically reduces shuffle data",
      "mapPartitions is more efficient than map for setup-heavy operations (DB connections, ML models)",
      "RDD lineage (toDebugString) shows the full transformation chain — useful for debugging",
    ],
    practiceQuestions: [
      mcq("pyspark-rdd-1", "Why is reduceByKey preferred over groupByKey for summing values per key?",
        ["reduceByKey is syntactically simpler", "reduceByKey performs local pre-aggregation before shuffling, reducing network data", "groupByKey doesn't work with numeric values", "reduceByKey preserves key order"], 1,
        "reduceByKey partially aggregates per partition before shuffle; groupByKey sends ALL values across the network."),
      mcq("pyspark-rdd-2", "What does flatMap() do that map() does not?",
        ["flatMap can return null values", "flatMap can return 0 or more elements per input, while map returns exactly one", "flatMap processes faster than map", "flatMap handles key-value pairs"], 1,
        "flatMap maps each element to a list of elements and flattens the result — one-to-many. map is always one-to-one."),
    ],
  },

  "spark::pyspark::pyspark-dataframes": {
    id: "pyspark-dataframes", title: "PySpark DataFrames — Advanced", courseId: "spark",
    section: "pyspark", prev: "pyspark-rdds", next: "pyspark-advanced",
    introduction: "Building on the DataFrame fundamentals, this topic covers advanced PySpark patterns: schema management with StructType, handling complex nested data, higher-order functions, and interoperability with pandas via Arrow.",
    realWorldAnalogy: {
      title: "Advanced DataFrames as a Swiss Army Knife",
      body: "A basic DataFrame is a kitchen knife — essential for most cooking. Advanced DataFrame skills add a full Swiss Army knife: schema enforcement catches bad data at ingestion (the blade), higher-order functions manipulate arrays without explode overhead (the scissors), pandas conversion bridges to the data science ecosystem (the saw).",
    },
    conceptSteps: [
      { step: 1, title: "Schema Management with StructType", explanation: "Always define schemas explicitly for production pipelines. Inferred schemas are unreliable on empty files.", code: `from pyspark.sql.types import (
    StructType, StructField,
    StringType, IntegerType, LongType, DoubleType,
    BooleanType, DateType, TimestampType,
    ArrayType, MapType
)

schema = StructType([
    StructField("id",       LongType(),   nullable=False),
    StructField("name",     StringType(), nullable=True),
    StructField("tags",     ArrayType(StringType()), nullable=True),
    StructField("address",  StructType([
        StructField("city",    StringType()),
        StructField("country", StringType()),
    ]), nullable=True),
])

df = spark.read.schema(schema).json("data/users.json")
df.printSchema()` },
      { step: 2, title: "Nested Data and Struct Operations", explanation: "JSON and Avro data often have nested structures. Access nested fields with dot notation.", code: `from pyspark.sql.functions import col, struct, to_json, from_json, get_json_object

# Access nested struct field
df.select("address.city", "address.country").show()
df.select(col("address.city").alias("city")).show()

# Flatten a struct
df.select("id", "address.*").show()

# Parse JSON string column
from pyspark.sql.functions import schema_of_json
json_schema = schema_of_json('{"event":"click","page":"home"}')
df = df.withColumn("parsed", from_json(col("json_col"), json_schema))
df.select("parsed.event", "parsed.page").show()

# Get single field from JSON string
df.withColumn("event", get_json_object(col("json_col"), "$.event")).show()

# Convert struct to JSON string
df.withColumn("json_str", to_json(col("address"))).show()` },
      { step: 3, title: "Higher-Order Functions (Spark 2.4+)", explanation: "Higher-order functions transform array and map columns without explode+groupBy. They are significantly more efficient.", code: `from pyspark.sql.functions import transform, filter as array_filter, aggregate, exists, forall

# transform -- apply function to each array element
df.withColumn("doubled_scores",
    transform(col("scores"), lambda x: x * 2)
).show()

# filter -- keep array elements matching a condition
df.withColumn("high_scores",
    array_filter(col("scores"), lambda x: x > 80)
).show()

# aggregate -- reduce array to a single value
df.withColumn("sum_scores",
    aggregate(col("scores"), lit(0), lambda acc, x: acc + x)
).show()

# exists -- check if any element matches
df.withColumn("has_python",
    exists(col("skills"), lambda s: s == "Python")
).show()` },
      { step: 4, title: "PySpark + Pandas Interoperability", explanation: "Converting between Spark DataFrames and pandas is common in ML workflows. Apache Arrow accelerates this conversion.", code: `# Enable Arrow-based conversion (much faster)
spark.conf.set("spark.sql.execution.arrow.pyspark.enabled", "true")

# Spark DataFrame -> pandas
pdf = df.toPandas()

# pandas -> Spark DataFrame
import pandas as pd
pdf = pd.DataFrame({"name": ["Alice", "Bob"], "age": [30, 25]})
spark_df = spark.createDataFrame(pdf)

# Pandas UDFs (vectorised)
from pyspark.sql.functions import pandas_udf
import pandas as pd

@pandas_udf("double")
def normalize(s: pd.Series) -> pd.Series:
    return (s - s.mean()) / s.std()

df.withColumn("norm_salary", normalize(col("salary"))).show()` },
      { step: 5, title: "DataFrame Performance Patterns", explanation: "Six production patterns that improve DataFrame pipeline reliability and speed.", code: `# 1. Avoid Python UDFs
df.withColumn("x", upper(trim(col("name"))))   # GOOD: built-in

# 2. Schema enforcement at ingestion
df = spark.read.schema(schema).json("input/")

# 3. Broadcast small lookup DataFrames
result = large_df.join(broadcast(small_lookup), "key")

# 4. Cache reused DataFrames
df.cache(); df.count()
result1 = df.groupBy("dept").count()
result2 = df.groupBy("region").sum("salary")
df.unpersist()

# 5. Avoid wide transformations in loops
df.groupBy("cat").count().show()  # 1 shuffle (GOOD)

# 6. Write partitioned for downstream reads
df.write.partitionBy("year", "month").parquet("output/")` },
    ],
    keyTakeaways: [
      "Always define schemas explicitly with StructType for production pipelines",
      "Access nested struct fields with dot notation: col('address.city')",
      "Higher-order functions (transform, filter, aggregate) avoid expensive explode+groupBy",
      "Enable Arrow-based pandas conversion with spark.sql.execution.arrow.pyspark.enabled=true",
    ],
    practiceQuestions: [
      mcq("pyspark-df-adv-1", "Which higher-order function applies a lambda to every element of an array column?",
        ["filter", "aggregate", "transform", "exists"], 2,
        "transform(array_col, lambda x: ...) applies the function to each element, returning a new array of the same length."),
      mcq("pyspark-df-adv-2", "What configuration enables Apache Arrow for faster pandas conversion?",
        ["spark.sql.arrow.enabled=true", "spark.sql.execution.arrow.pyspark.enabled=true", "spark.pyspark.arrow=true", "spark.driver.arrow.enabled=true"], 1,
        "spark.sql.execution.arrow.pyspark.enabled=true enables Arrow-based serialisation for toPandas() and createDataFrame(pandas_df)."),
    ],
  },

  "spark::pyspark::pyspark-advanced": {
    id: "pyspark-advanced", title: "PySpark Advanced — MLlib & Streaming", courseId: "spark",
    section: "pyspark", prev: "pyspark-dataframes", next: "beginner-projects",
    introduction: "PySpark's advanced capabilities include MLlib for scalable machine learning and Structured Streaming for real-time data processing. Both are built on the DataFrame API, making them consistent with everything you've already learned.",
    realWorldAnalogy: {
      title: "MLlib and Streaming as Factory Automation and Live Monitoring",
      body: "MLlib is like setting up a factory assembly line: you define each processing step (Pipeline stages), train the line on a batch of examples, and then run new products through automatically. Structured Streaming is the factory's live monitoring system: it continuously processes incoming sensor data without you manually triggering each update.",
    },
    conceptSteps: [
      { step: 1, title: "MLlib Pipelines", explanation: "MLlib's Pipeline API chains feature engineering and model training steps. fit() trains the pipeline; transform() applies it to new data.", code: `from pyspark.ml import Pipeline
from pyspark.ml.feature import VectorAssembler, StandardScaler, StringIndexer
from pyspark.ml.classification import RandomForestClassifier
from pyspark.ml.evaluation import BinaryClassificationEvaluator

df = spark.read.parquet("data/churn.parquet")

label_idx = StringIndexer(inputCol="churn", outputCol="label")
assembler = VectorAssembler(
    inputCols=["tenure", "monthly_charges", "total_charges"],
    outputCol="features_raw")
scaler = StandardScaler(inputCol="features_raw", outputCol="features")
rf     = RandomForestClassifier(featuresCol="features", labelCol="label", numTrees=100)

pipeline = Pipeline(stages=[label_idx, assembler, scaler, rf])

train, test = df.randomSplit([0.8, 0.2], seed=42)
model = pipeline.fit(train)
predictions = model.transform(test)

evaluator = BinaryClassificationEvaluator(labelCol="label")
print(f"AUC: {evaluator.evaluate(predictions):.4f}")` },
      { step: 2, title: "Structured Streaming Basics", explanation: "Structured Streaming treats a stream as an unbounded table. New data is processed incrementally using the same DataFrame transformations.", code: `stream_df = spark.readStream \\
    .format("kafka") \\
    .option("kafka.bootstrap.servers", "broker:9092") \\
    .option("subscribe", "events") \\
    .load()

from pyspark.sql.functions import from_json, col, window, to_timestamp
from pyspark.sql.types import StructType, StructField, StringType, IntegerType

schema = StructType([
    StructField("user_id", IntegerType()),
    StructField("action",  StringType()),
    StructField("ts",      StringType()),
])

events = stream_df.select(
    from_json(col("value").cast("string"), schema).alias("data")
).select("data.*").withColumn("event_ts", to_timestamp("ts"))

counts = events.groupBy(
    window(col("event_ts"), "5 minutes"),
    col("action")
).count()

query = counts.writeStream \\
    .outputMode("update") \\
    .format("console") \\
    .option("truncate", False) \\
    .start()
query.awaitTermination()` },
      { step: 3, title: "Streaming Output Modes", explanation: "Three output modes control which rows are written in each micro-batch: append, complete, and update.", code: `# Append mode: only new rows
query = events.writeStream \\
    .outputMode("append") \\
    .format("parquet") \\
    .option("path", "output/events/") \\
    .option("checkpointLocation", "checkpoints/events/") \\
    .start()

# Complete mode: all result rows every micro-batch (for aggregations)
query = counts.writeStream \\
    .outputMode("complete") \\
    .format("memory") \\
    .queryName("event_counts") \\
    .start()
spark.sql("SELECT * FROM event_counts").show()

# Update mode: only changed rows
query = counts.writeStream \\
    .outputMode("update") \\
    .format("console") \\
    .start()` },
      { step: 4, title: "Watermarking for Late Data", explanation: "Watermarks tell Spark how long to wait for late events before closing a time window.", code: `events_with_wm = events.withWatermark("event_ts", "10 minutes")

counts = events_with_wm.groupBy(
    window(col("event_ts"), "5 minutes", "1 minute"),
    col("action")
).count()

# Spark will:
# 1. Track the max event_ts seen
# 2. Watermark = max_ts - 10_minutes
# 3. Close windows whose end <= watermark
# 4. Discard events with ts < watermark

counts.writeStream \\
    .outputMode("append") \\
    .format("parquet") \\
    .option("path", "output/counts/") \\
    .option("checkpointLocation", "checkpoints/counts/") \\
    .trigger(processingTime="30 seconds") \\
    .start()` },
      { step: 5, title: "Model Saving and Cross-Validation", explanation: "MLlib models are saved to HDFS/S3 and reloaded for inference. CrossValidator finds optimal hyperparameters.", code: `from pyspark.ml.tuning import CrossValidator, ParamGridBuilder
from pyspark.ml.evaluation import BinaryClassificationEvaluator

param_grid = ParamGridBuilder() \\
    .addGrid(rf.numTrees, [50, 100, 200]) \\
    .addGrid(rf.maxDepth, [5, 10, 15]) \\
    .build()

evaluator = BinaryClassificationEvaluator(labelCol="label")
cv = CrossValidator(estimator=pipeline,
                    estimatorParamMaps=param_grid,
                    evaluator=evaluator,
                    numFolds=3,
                    parallelism=4)

cv_model = cv.fit(train)
print(f"Best AUC: {max(cv_model.avgMetrics):.4f}")

# Save model
cv_model.bestModel.save("models/churn_rf_v1/")

# Load and use for batch scoring
from pyspark.ml import PipelineModel
loaded_model = PipelineModel.load("models/churn_rf_v1/")
scored = loaded_model.transform(new_data)
scored.select("customer_id", "prediction", "probability").show()` },
    ],
    keyTakeaways: [
      "MLlib Pipeline chains feature transformers and estimators into reproducible workflows",
      "Structured Streaming uses the same DataFrame API with readStream/writeStream",
      "Checkpoint location is mandatory for fault-tolerant streaming",
      "Watermarks prevent unbounded state accumulation by discarding very late events",
      "CrossValidator + ParamGridBuilder automate hyperparameter tuning in parallel",
    ],
    practiceQuestions: [
      mcq("pyspark-adv-1", "Which streaming output mode writes ALL result rows in every micro-batch?",
        ["append", "complete", "update", "overwrite"], 1,
        "complete mode writes all result rows in every batch — required for global aggregations."),
      mcq("pyspark-adv-2", "What is the purpose of a watermark in Structured Streaming?",
        ["To speed up streaming ingestion", "To define how long to wait for late events before closing a time window", "To encrypt streaming data", "To set the streaming trigger interval"], 1,
        "Watermark(column, delay) tells Spark the maximum expected lateness. Windows whose end time is before (max_ts - delay) are finalized and state is discarded."),
    ],
  },

  // ─── PROJECTS ────────────────────────────────────────────────────────────

  "spark::projects::beginner-projects": {
    id: "beginner-projects", title: "Beginner Spark Projects", courseId: "spark",
    section: "projects", prev: "pyspark-advanced", next: "intermediate-projects",
    introduction: "Hands-on projects cement theoretical knowledge. These three beginner projects cover the core Spark skills: batch processing with DataFrames, data cleaning ETL, and basic SQL analytics.",
    realWorldAnalogy: {
      title: "Projects as Learning to Ride a Bike",
      body: "Reading about Spark is like reading a cycling manual. These projects are your training wheels — structured enough to succeed, challenging enough to teach the real skills.",
    },
    conceptSteps: [
      { step: 1, title: "Project 1: NYC Taxi Data Analysis", explanation: "Analyse NYC Yellow Taxi trip data to find busiest pickup hours, highest-revenue routes, and average trip distances.", code: `from pyspark.sql import SparkSession
from pyspark.sql.functions import col, hour, avg, count, sum, round

spark = SparkSession.builder.appName("NYCTaxi").master("local[*]").getOrCreate()

df = spark.read.csv("yellow_tripdata_2024-01.csv",
    header=True, inferSchema=True)

df = df.filter(
    (col("trip_distance") > 0) &
    (col("fare_amount") > 0) &
    (col("passenger_count") > 0)
).dropna(subset=["pickup_datetime"])

# Busiest pickup hours
df.withColumn("hour", hour(col("pickup_datetime"))) \\
  .groupBy("hour").count() \\
  .orderBy(col("count").desc()).show(5)

# Revenue by payment type
df.groupBy("payment_type").agg(
    count("*").alias("trips"),
    round(sum("total_amount"), 2).alias("total_revenue"),
    round(avg("tip_amount"), 2).alias("avg_tip")
).orderBy(col("total_revenue").desc()).show()

df.write.mode("overwrite").partitionBy("year", "month") \\
  .parquet("output/taxi_cleaned/")` },
      { step: 2, title: "Project 2: E-Commerce Data Pipeline", explanation: "Build an ETL pipeline that reads raw orders CSV, cleans and enriches the data, and produces a daily revenue summary Parquet dataset.", code: `from pyspark.sql.functions import (
    col, to_date, year, month, sum, count,
    when, upper, trim, coalesce, lit
)

orders   = spark.read.csv("raw_orders.csv",   header=True, inferSchema=True)
products = spark.read.csv("products.csv",     header=True, inferSchema=True)
customers= spark.read.csv("customers.csv",    header=True, inferSchema=True)

orders_clean = orders \\
    .withColumn("order_date", to_date(col("order_date_str"), "yyyy-MM-dd")) \\
    .withColumn("status", upper(trim(col("status")))) \\
    .withColumn("amount", coalesce(col("amount"), lit(0.0))) \\
    .filter(col("amount") > 0) \\
    .filter(col("order_date").isNotNull())

enriched = orders_clean \\
    .join(products.select("product_id", "category"), "product_id", "left") \\
    .join(customers.select("customer_id", "country"), "customer_id", "left")

daily_summary = enriched.groupBy(
    year(col("order_date")).alias("year"),
    month(col("order_date")).alias("month"),
    col("category"), col("country")
).agg(
    count("*").alias("orders"),
    sum("amount").alias("revenue")
)

daily_summary.write.mode("overwrite") \\
    .partitionBy("year", "month") \\
    .parquet("output/daily_summary/")` },
      { step: 3, title: "Project 3: Log File Analytics", explanation: "Parse Apache web server logs, extract fields with regex, and report top pages, error rates, and traffic by hour.", code: `from pyspark.sql.functions import regexp_extract, to_timestamp, hour, col, count, when

spark = SparkSession.builder.appName("LogAnalytics").getOrCreate()
raw = spark.read.text("access_log.txt")

LOG_PATTERN = r'(\\S+) \\S+ \\S+ \\[(.+?)\\] "(\\S+) (\\S+) \\S+" (\\d{3}) (\\d+|-)'

df = raw.select(
    regexp_extract("value", LOG_PATTERN, 1).alias("ip"),
    regexp_extract("value", LOG_PATTERN, 2).alias("datetime"),
    regexp_extract("value", LOG_PATTERN, 3).alias("method"),
    regexp_extract("value", LOG_PATTERN, 4).alias("url"),
    regexp_extract("value", LOG_PATTERN, 5).cast("int").alias("status"),
).filter(col("status") > 0)

# Traffic by hour
df.withColumn("ts", to_timestamp(col("datetime"), "dd/MMM/yyyy:HH:mm:ss Z")) \\
  .withColumn("hour", hour(col("ts"))) \\
  .groupBy("hour").count().orderBy("hour").show()

# Top 10 pages
df.groupBy("url").count().orderBy(col("count").desc()).limit(10).show()

# Error rate by status code family
df.withColumn("status_family",
    when(col("status") < 300, "2xx")
    .when(col("status") < 400, "3xx")
    .when(col("status") < 500, "4xx")
    .otherwise("5xx")
).groupBy("status_family").count().show()` },
      { step: 4, title: "Running and Submitting Projects", explanation: "Learn to package and submit these projects as spark-submit jobs, with dependency management.", code: `# Project structure
# my_project/
#   main.py
#   utils/
#     __init__.py
#     helpers.py

# Package utils as a zip
# zip -r utils.zip utils/

# Submit with dependencies
spark-submit \\
    --master yarn \\
    --deploy-mode client \\
    --executor-memory 4g \\
    --num-executors 5 \\
    --py-files utils.zip \\
    main.py

# Monitor on YARN UI
# http://resourcemanager:8088/cluster/apps` },
      { step: 5, title: "Project Tips and Debugging", explanation: "Common issues beginners hit and how to resolve them.", code: `# TIP 1: Profile where time is spent
df.explain("formatted")

# TIP 2: Use small sample during development
df_sample = df.sample(0.01, seed=42)

# TIP 3: Inspect intermediate results
df.cache()
print("Count after join:", df.count())
df.show(5)

# TIP 4: Set descriptive app name
spark = SparkSession.builder \\
    .appName("EcommercePipeline_v2_2024-01-15") \\
    .getOrCreate()

# TIP 5: Avoid cartesian products
# Always check explain() for CartesianProduct node
df1.join(df2, df1.id == df2.id)   # GOOD: explicit condition
# df1.crossJoin(df2)              # BAD unless intentional` },
    ],
    keyTakeaways: [
      "Start with a sample (1%) during development, scale to full data only when logic is verified",
      "Partitioned Parquet output (partitionBy year, month) enables fast downstream reads",
      "Regex extraction (regexp_extract) is the standard pattern for log/text parsing",
      "spark-submit with --py-files is the standard way to include Python modules",
    ],
    practiceQuestions: [
      mcq("spark-beg-proj-1", "Which approach should you take when developing a new Spark transformation on a 500GB dataset?",
        ["Run on the full dataset immediately", "Use df.sample(0.01) to develop and test on 1%, then scale up", "Reduce executor count to slow processing", "Use collect() to bring data to the driver"], 1,
        "Always develop and test transformations on a small sample to get fast feedback. Only run the full dataset once the logic is correct."),
      coding("spark-beg-proj-2", "Write PySpark code to count the number of orders per day from a DataFrame with columns: order_id, customer_id, order_date (DateType), amount.",
        `from pyspark.sql.functions import col, count

# df: order_id, customer_id, order_date, amount
daily_counts = (df
    # your code
)
daily_counts.show()`,
        `from pyspark.sql.functions import col, count

daily_counts = (df
    .groupBy("order_date")
    .agg(count("order_id").alias("num_orders"))
    .orderBy("order_date")
)
daily_counts.show()`),
    ],
  },

  "spark::projects::intermediate-projects": {
    id: "intermediate-projects", title: "Intermediate Spark Projects", courseId: "spark",
    section: "projects", prev: "beginner-projects", next: "advanced-projects",
    introduction: "Intermediate projects tackle real-world complexity: multi-source joins, window analytics, streaming pipelines, and Delta Lake integration.",
    realWorldAnalogy: {
      title: "Intermediate Projects as Real Kitchen Work",
      body: "Beginner projects were cooking from a recipe. Intermediate projects are working a prep shift: you have multiple ingredients (data sources) that need combining at the right time, you're cooking multiple dishes simultaneously (streaming + batch), and you're responsible for quality.",
    },
    conceptSteps: [
      { step: 1, title: "Project: Real-Time Clickstream Analytics", explanation: "Process clickstream events from Kafka, compute page view counts in 5-minute windows, and write results to Delta Lake.", code: `from pyspark.sql import SparkSession
from pyspark.sql.functions import from_json, col, window, to_timestamp, count
from pyspark.sql.types import StructType, StructField, StringType, LongType

spark = SparkSession.builder \\
    .appName("Clickstream") \\
    .config("spark.sql.extensions", "io.delta.sql.DeltaSparkSessionExtension") \\
    .getOrCreate()

schema = StructType([
    StructField("user_id",   StringType()),
    StructField("page",      StringType()),
    StructField("ts_ms",     LongType()),
])

raw = spark.readStream.format("kafka") \\
    .option("kafka.bootstrap.servers", "broker:9092") \\
    .option("subscribe", "clickstream") \\
    .load()

events = raw.select(
    from_json(col("value").cast("string"), schema).alias("d")
).select("d.*") \\
 .withColumn("ts", (col("ts_ms") / 1000).cast("timestamp")) \\
 .withWatermark("ts", "2 minutes")

counts = events.groupBy(
    window("ts", "5 minutes"),
    col("page")
).agg(count("*").alias("views"))

query = counts.writeStream \\
    .format("delta") \\
    .outputMode("append") \\
    .option("checkpointLocation", "/checkpoints/clicks/") \\
    .option("path", "/delta/page_views/") \\
    .trigger(processingTime="30 seconds") \\
    .start()
query.awaitTermination()` },
      { step: 2, title: "Project: Customer 360 Data Mart", explanation: "Join orders, customers, products, and support tickets from different sources to build a unified customer profile.", code: `from pyspark.sql.functions import col, sum, count, avg, datediff, current_date, collect_list, max

orders    = spark.read.parquet("data/orders/")
customers = spark.read.parquet("data/customers/")
tickets   = spark.read.jdbc(url, "support_tickets", properties=jdbc_props)

order_metrics = orders \\
    .filter(col("status") == "COMPLETED") \\
    .groupBy("customer_id").agg(
        count("*").alias("total_orders"),
        sum("amount").alias("lifetime_value"),
        avg("amount").alias("avg_order_value"),
        max("order_date").alias("last_order_date"),
        collect_list("category").alias("categories_purchased")
    )

ticket_metrics = tickets.groupBy("customer_id").agg(
    count("*").alias("support_tickets"),
    avg("resolution_days").alias("avg_resolution")
)

customer_360 = customers \\
    .join(order_metrics,  "customer_id", "left") \\
    .join(ticket_metrics, "customer_id", "left") \\
    .withColumn("days_since_purchase",
        datediff(current_date(), col("last_order_date")))

customer_360.write.mode("overwrite").parquet("output/customer_360/")` },
      { step: 3, title: "Project: Cohort Retention Analysis", explanation: "Calculate monthly retention rates using window functions and pivoting.", code: `from pyspark.sql.functions import col, date_format, min, months_between, floor

first_order = orders.groupBy("customer_id") \\
    .agg(min("order_date").alias("first_order_date"))

first_order = first_order.withColumn(
    "cohort_month", date_format(col("first_order_date"), "yyyy-MM")
)

tagged = orders.join(first_order, "customer_id") \\
    .withColumn("months_since_first",
        floor(months_between(col("order_date"), col("first_order_date"))).cast("int"))

retention = tagged.groupBy("cohort_month", "months_since_first") \\
    .agg(count("customer_id").alias("active_users"))

retention_matrix = retention.groupBy("cohort_month") \\
    .pivot("months_since_first", list(range(0, 12))) \\
    .sum("active_users")

retention_matrix.orderBy("cohort_month").show(truncate=False)` },
      { step: 4, title: "Project: Delta Lake Medallion Architecture", explanation: "Implement Bronze -> Silver -> Gold pipeline with ACID guarantees and schema evolution.", code: `from delta.tables import DeltaTable
from pyspark.sql.functions import col, current_timestamp

# BRONZE: Raw ingest
raw_df = spark.read.json("landing/orders/*.json")
raw_df.withColumn("_ingest_ts", current_timestamp()) \\
      .write.format("delta").mode("append") \\
      .save("delta/bronze/orders/")

# SILVER: Cleaned and deduplicated (MERGE for upsert)
silver = spark.read.format("delta").load("delta/bronze/orders/") \\
    .filter(col("amount") > 0) \\
    .filter(col("order_id").isNotNull()) \\
    .dropDuplicates(["order_id"])

silver_table = DeltaTable.forPath(spark, "delta/silver/orders/")
silver_table.alias("t").merge(
    silver.alias("s"), "t.order_id = s.order_id"
).whenMatchedUpdateAll() \\
 .whenNotMatchedInsertAll() \\
 .execute()

# GOLD: Business aggregates
gold = spark.read.format("delta").load("delta/silver/orders/") \\
    .groupBy("customer_id", "year", "month") \\
    .agg({"amount": "sum", "order_id": "count"})

gold.write.format("delta").mode("overwrite") \\
    .save("delta/gold/customer_monthly/")` },
      { step: 5, title: "Project: Data Quality Framework", explanation: "Build a reusable data quality check framework that validates DataFrames and reports metrics.", code: `from pyspark.sql.functions import col, count

def run_quality_checks(df, table_name):
    total = df.count()
    results = []

    for c in df.columns:
        null_count = df.filter(col(c).isNull()).count()
        pct = null_count / total * 100
        results.append({
            "table": table_name, "column": c,
            "check": "null_count",
            "value": null_count, "pct": round(pct, 2),
            "status": "WARN" if pct > 5 else "OK"
        })

    dup_count = total - df.dropDuplicates(["id"]).count()
    results.append({
        "table": table_name, "column": "id",
        "check": "duplicate_count", "value": dup_count,
        "status": "FAIL" if dup_count > 0 else "OK"
    })

    report = spark.createDataFrame(results)
    report.show(truncate=False)

    if report.filter(col("status") == "FAIL").count() > 0:
        raise ValueError(f"Data quality FAIL for {table_name}")

    return report

run_quality_checks(orders,    "orders")
run_quality_checks(customers, "customers")` },
    ],
    keyTakeaways: [
      "Streaming + Delta Lake + checkpoint = fault-tolerant, exactly-once pipeline",
      "Medallion architecture (Bronze->Silver->Gold) is the standard lakehouse pattern",
      "Cohort analysis uses window functions + pivot to compute retention matrices",
      "Always validate data quality at ingestion — fail fast on bad data",
    ],
    practiceQuestions: [
      mcq("spark-int-proj-1", "In the Medallion architecture, what is the purpose of the Silver layer?",
        ["Raw, unprocessed data ingestion", "Cleaned, validated, and deduplicated data", "Business-level aggregates and metrics", "ML feature engineering"], 1,
        "Silver layer applies cleaning (nulls, deduplication, schema validation) to Bronze raw data. Gold builds business aggregates on Silver."),
      mcq("spark-int-proj-2", "What does MERGE in Delta Lake enable that standard Parquet writes do not?",
        ["Faster write throughput", "UPSERT: update existing rows OR insert new rows in one atomic operation", "Columnar compression", "Streaming ingestion"], 1,
        "MERGE atomically updates matching rows and inserts non-matching rows. Standard Parquet supports only overwrite or append."),
    ],
  },

  "spark::projects::advanced-projects": {
    id: "advanced-projects", title: "Advanced Spark Projects", courseId: "spark",
    section: "projects", prev: "intermediate-projects", next: "capstone-project",
    introduction: "Advanced projects tackle enterprise-scale challenges: large-scale feature engineering, streaming joins between real-time and batch datasets (Lambda architecture), and auto-scaling pipelines with Spark 3's AQE and DPP.",
    realWorldAnalogy: {
      title: "Advanced Projects as Engineering a Bridge",
      body: "Beginner projects were assembling IKEA furniture. Intermediate projects were renovating a room. Advanced projects are engineering a bridge: you deal with structural forces (data skew at scale), safety regulations (exactly-once delivery), and coordination between teams (streaming + batch integration).",
    },
    conceptSteps: [
      { step: 1, title: "Project: Large-Scale Feature Engineering", explanation: "Build a production ML feature store pipeline that computes hundreds of features across billions of rows.", code: `from pyspark.sql.functions import avg, sum, count, stddev, max, datediff, current_date
from pyspark.sql.window import Window
from pyspark.sql.functions import row_number

w_1yr = Window.partitionBy("customer_id") \\
              .orderBy("order_date") \\
              .rangeBetween(-365, 0)

w_30d = Window.partitionBy("customer_id") \\
              .orderBy("order_date") \\
              .rangeBetween(-30, 0)

features = orders \\
    .withColumn("avg_order_1yr",    avg("amount").over(w_1yr)) \\
    .withColumn("total_spend_1yr",  sum("amount").over(w_1yr)) \\
    .withColumn("order_count_1yr",  count("*").over(w_1yr)) \\
    .withColumn("stddev_1yr",       stddev("amount").over(w_1yr)) \\
    .withColumn("avg_order_30d",    avg("amount").over(w_30d)) \\
    .withColumn("recency",
        datediff(current_date(), col("order_date")))

latest = features \\
    .withColumn("rn", row_number().over(
        Window.partitionBy("customer_id").orderBy(col("order_date").desc()))) \\
    .filter(col("rn") == 1)

latest.write.format("delta").mode("overwrite") \\
    .option("mergeSchema", "true") \\
    .save("delta/feature_store/customer_features/")` },
      { step: 2, title: "Project: Lambda Architecture", explanation: "Implement the Lambda architecture with separate batch and speed (streaming) layers, merged at query time.", code: `from pyspark.sql.functions import current_date, lit

# BATCH LAYER: recomputed daily
batch_counts = spark.read.parquet("data/events/") \\
    .groupBy("date", "event_type").count() \\
    .withColumn("source", lit("batch"))

batch_counts.write.mode("overwrite") \\
    .partitionBy("date").parquet("output/batch_layer/")

# SPEED LAYER: streaming for today's data
stream = spark.readStream.format("kafka") \\
    .option("kafka.bootstrap.servers", "broker:9092") \\
    .option("subscribe", "events").load()

today_counts = stream.select(
    from_json(col("value").cast("string"), event_schema).alias("e")
).select("e.event_type") \\
 .withColumn("date", current_date()) \\
 .groupBy("date", "event_type").count() \\
 .withColumn("source", lit("speed"))

today_counts.writeStream \\
    .format("memory").queryName("speed_layer") \\
    .outputMode("complete").start()

# SERVING LAYER: merge batch + speed
batch_df = spark.read.parquet("output/batch_layer/")
speed_df = spark.sql("SELECT * FROM speed_layer")

merged = batch_df.filter(col("date") < current_date()) \\
    .union(speed_df) \\
    .groupBy("date", "event_type").sum("count")
merged.show()` },
      { step: 3, title: "Project: AQE and DPP Optimised Pipeline", explanation: "Leverage Spark 3 Adaptive Query Execution (AQE) and Dynamic Partition Pruning (DPP) for self-optimising pipelines.", code: `# Enable all Spark 3+ optimisations
spark.conf.set("spark.sql.adaptive.enabled", "true")
spark.conf.set("spark.sql.adaptive.coalescePartitions.enabled", "true")
spark.conf.set("spark.sql.adaptive.skewJoin.enabled", "true")
spark.conf.set("spark.sql.adaptive.localShuffleReader.enabled", "true")

# Dynamic Partition Pruning
fact = spark.read.parquet("data/orders/")   # partitioned by date
dim  = spark.read.parquet("data/products/")

# DPP kicks in automatically when:
# 1. fact table is partitioned (by order_date)
# 2. join column is the partition column
# 3. dim has a filter that narrows it significantly
result = fact.join(
    dim.filter(col("category") == "Electronics"),
    "product_id"
)
result.explain("formatted")
# Look for: "DynamicPruningSubquery" in the plan

# Check skew
spark.sql("""
    SELECT spark_partition_id() AS part, COUNT(*) AS cnt
    FROM orders
    GROUP BY 1
    ORDER BY 2 DESC
""").show(5)` },
      { step: 4, title: "Project: Multi-Cluster Job Orchestration", explanation: "Orchestrate multi-step Spark pipelines with Apache Airflow and handle failures with retries.", code: `# Airflow DAG for a multi-step Spark pipeline
from airflow import DAG
from airflow.providers.apache.spark.operators.spark_submit import SparkSubmitOperator
from datetime import datetime, timedelta

default_args = {
    "owner": "data-engineering",
    "retries": 3,
    "retry_delay": timedelta(minutes=5),
    "email_on_failure": True,
    "email": ["data-eng@company.com"],
}

with DAG("spark_pipeline",
         default_args=default_args,
         schedule_interval="0 2 * * *",
         start_date=datetime(2024, 1, 1),
         catchup=False) as dag:

    ingest = SparkSubmitOperator(
        task_id="ingest_bronze",
        application="pipelines/ingest.py",
        conn_id="spark_default",
        executor_memory="4g",
        num_executors=5,
    )

    clean = SparkSubmitOperator(
        task_id="clean_silver",
        application="pipelines/clean.py",
        conn_id="spark_default",
        executor_memory="8g",
        num_executors=10,
    )

    aggregate = SparkSubmitOperator(
        task_id="build_gold",
        application="pipelines/aggregate.py",
        conn_id="spark_default",
    )

    ingest >> clean >> aggregate` },
      { step: 5, title: "Advanced Debugging and Profiling", explanation: "Techniques for diagnosing performance issues in advanced pipelines.", code: `# 1. Spark UI for stage analysis
# http://driver:4040/stages/ -- check Task metrics, skew

# 2. Detect skewed partitions
orders.groupBy(spark_partition_id()).count() \\
      .orderBy(col("count").desc()).show(5)

# 3. Measure time per stage
import time
t0 = time.time()
df.count()
print(f"Stage 1: {time.time()-t0:.2f}s")

# 4. Check for Cartesian products in explain
result.explain("formatted")
# DANGER: CartesianProduct node -> missing join condition

# 5. Monitor streaming query
query.status
query.lastProgress
# {"numInputRows": 1234, "processedRowsPerSecond": 5678, "durationMs": {...}}

# 6. Memory diagnostics
df.persist(StorageLevel.MEMORY_AND_DISK)
df.count()
# Check Storage tab in Spark UI for memory usage` },
    ],
    keyTakeaways: [
      "Feature stores use rolling window functions to compute historical features efficiently",
      "Lambda architecture separates batch (accuracy) and speed (latency) layers, merged at query time",
      "AQE and DPP in Spark 3+ enable self-optimising pipelines — enable them by default",
      "Airflow is the standard orchestrator for multi-step Spark pipelines with retry logic",
    ],
    practiceQuestions: [
      mcq("spark-adv-proj-1", "What does Dynamic Partition Pruning (DPP) in Spark 3 do?",
        ["Dynamically increases the number of partitions", "Uses the result of filtering a dimension table to prune fact table partitions at query runtime", "Automatically repartitions DataFrames based on skew", "Removes empty partitions from the output"], 1,
        "DPP uses a filter on a smaller dimension table to dynamically prune partitions on the large fact table at runtime, avoiding full scans."),
      mcq("spark-adv-proj-2", "In the Lambda architecture, what is the role of the Speed Layer?",
        ["Recomputes all historical data for accuracy", "Processes recent/real-time data with low latency to fill the gap until the batch layer catches up", "Stores the final merged results", "Manages data quality checks"], 1,
        "The Speed Layer processes only recent data (streaming) with low latency. The Batch Layer provides accurate historical data. They are merged at the Serving Layer."),
    ],
  },

  "spark::projects::capstone-project": {
    id: "capstone-project", title: "Spark Developer Capstone Project", courseId: "spark",
    section: "projects", prev: "advanced-projects", next: "interview-beginner",
    introduction: "The capstone integrates everything: Delta Lake ingestion, feature engineering, MLlib model training, Structured Streaming inference, and Airflow orchestration — building a complete recommendation system.",
    realWorldAnalogy: {
      title: "Capstone as Building Your First House",
      body: "Individual projects were building individual rooms. The capstone is assembling a complete house: foundation (Delta Lake storage), plumbing (streaming ingestion), walls (batch feature engineering), electrical (ML model), and the finished interior (real-time recommendation API).",
    },
    conceptSteps: [
      { step: 1, title: "Architecture Overview", explanation: "The capstone builds an e-commerce recommendation system using collaborative filtering, with real-time updates via Structured Streaming.", code: `# ARCHITECTURE:
#
# Kafka (user events) -> Bronze Delta (raw events)
#     |
# Silver Delta (cleaned, deduplicated interactions)
#     |
# Gold Delta (user-item interaction matrix)
#     |
# MLlib ALS model training (collaborative filtering)
#     |
# Model saved to Delta/S3
#     |
# Real-time recommendation service
# (Structured Streaming reads events -> model.transform)
#     |
# Recommendations written to Delta for API reads
#
# ORCHESTRATION: Airflow DAG (daily batch + continuous stream)
# STORAGE: Delta Lake (ACID, time travel, MERGE)` },
      { step: 2, title: "Data Ingestion Pipeline", explanation: "Ingest user click, purchase, and rating events from Kafka into the Bronze Delta table.", code: `from pyspark.sql.functions import from_json, col, current_timestamp
from pyspark.sql.types import StructType, StructField, StringType, IntegerType, DoubleType

spark = SparkSession.builder \\
    .appName("Capstone-Ingest") \\
    .config("spark.sql.extensions", "io.delta.sql.DeltaSparkSessionExtension") \\
    .getOrCreate()

event_schema = StructType([
    StructField("user_id",   IntegerType()),
    StructField("item_id",   IntegerType()),
    StructField("event",     StringType()),
    StructField("rating",    DoubleType()),
    StructField("ts",        StringType()),
])

stream = spark.readStream.format("kafka") \\
    .option("kafka.bootstrap.servers", "broker:9092") \\
    .option("subscribe", "user_events") \\
    .option("startingOffsets", "latest") \\
    .load()

events = stream.select(
    from_json(col("value").cast("string"), event_schema).alias("e")
).select("e.*") \\
 .withColumn("_ingest_ts", current_timestamp())

events.writeStream \\
    .format("delta").outputMode("append") \\
    .option("checkpointLocation", "/checkpoints/bronze_events/") \\
    .option("path", "/delta/bronze/events/") \\
    .trigger(processingTime="30 seconds") \\
    .start()` },
      { step: 3, title: "Feature Engineering and Model Training", explanation: "Build the user-item interaction matrix and train an ALS collaborative filtering model.", code: `from pyspark.ml.recommendation import ALS
from pyspark.ml.evaluation import RegressionEvaluator
from pyspark.sql.functions import when, max

interactions = spark.read.format("delta").load("/delta/silver/events/") \\
    .withColumn("implicit_rating",
        when(col("event") == "purchase", 5.0)
        .when(col("event") == "click",   2.0)
        .when(col("event") == "view",    1.0)
        .when(col("event") == "rating",  col("rating"))
        .otherwise(0.0)) \\
    .filter(col("implicit_rating") > 0) \\
    .groupBy("user_id", "item_id") \\
    .agg(max("implicit_rating").alias("rating"))

als = ALS(maxIter=10, regParam=0.01,
          userCol="user_id", itemCol="item_id", ratingCol="rating",
          coldStartStrategy="drop")

train, test = interactions.randomSplit([0.8, 0.2], seed=42)
model = als.fit(train)

evaluator = RegressionEvaluator(metricName="rmse",
    labelCol="rating", predictionCol="prediction")
print(f"RMSE: {evaluator.evaluate(model.transform(test)):.4f}")

user_recs = model.recommendForAllUsers(10)
user_recs.write.format("delta").mode("overwrite") \\
    .save("/delta/gold/recommendations/")

model.save("/models/als_v1/")` },
      { step: 4, title: "Real-Time Inference Pipeline", explanation: "Stream new user events and generate real-time recommendations using the trained ALS model.", code: `from pyspark.ml.recommendation import ALSModel
from pyspark.sql.functions import explode, col

model = ALSModel.load("/models/als_v1/")

new_events = spark.readStream.format("kafka") \\
    .option("kafka.bootstrap.servers", "broker:9092") \\
    .option("subscribe", "user_events") \\
    .load()

def generate_recs(batch_df, batch_id):
    if batch_df.count() == 0:
        return
    new_users = batch_df.select("user_id").distinct()
    recs = model.recommendForUserSubset(new_users, 10)
    recs_flat = recs.select(
        col("user_id"),
        explode(col("recommendations")).alias("rec")
    ).select("user_id", "rec.item_id", "rec.rating")

    from delta.tables import DeltaTable
    dt = DeltaTable.forPath(spark, "/delta/gold/user_recs/")
    dt.alias("t").merge(recs_flat.alias("s"),
        "t.user_id=s.user_id AND t.item_id=s.item_id") \\
      .whenMatchedUpdateAll().whenNotMatchedInsertAll().execute()

new_events.writeStream \\
    .foreachBatch(generate_recs) \\
    .option("checkpointLocation", "/checkpoints/recs/") \\
    .trigger(processingTime="60 seconds") \\
    .start()` },
      { step: 5, title: "Monitoring and Production Readiness", explanation: "Add observability, data quality checks, and documentation to make the pipeline production-ready.", code: `# 1. Metrics logging with MLflow
import mlflow
mlflow.set_experiment("recommendation_system")

with mlflow.start_run():
    mlflow.log_param("als_max_iter", 10)
    mlflow.log_param("als_reg_param", 0.01)
    mlflow.log_metric("rmse", rmse)
    mlflow.spark.log_model(model, "als_model")

# 2. Delta table OPTIMIZE and VACUUM
spark.sql("OPTIMIZE delta.\`/delta/silver/events/\`")
spark.sql("VACUUM delta.\`/delta/silver/events/\` RETAIN 168 HOURS")

# 3. Monitor streaming query
query.status
query.lastProgress   # throughput, lag, duration

# 4. Data quality check
total = df.count()
null_pct = df.filter(col("user_id").isNull()).count() / total * 100
if null_pct > 1:
    raise ValueError(f"Too many null user_ids: {null_pct:.1f}%")` },
    ],
    keyTakeaways: [
      "Capstone combines streaming ingestion, batch processing, ML, and Delta Lake in one pipeline",
      "ALS collaborative filtering recommends items based on user-item interaction patterns",
      "foreachBatch allows arbitrary processing (MERGE, validation) in each streaming micro-batch",
      "MLflow tracks experiments, parameters, and metrics for reproducible ML pipelines",
    ],
    practiceQuestions: [
      mcq("spark-capstone-1", "What is foreachBatch used for in Structured Streaming?",
        ["To apply a function to each individual event", "To apply arbitrary batch DataFrame operations (MERGE, validation) to each micro-batch", "To count events per batch", "To trigger batches at fixed intervals"], 1,
        "foreachBatch receives each micro-batch as a regular DataFrame, allowing MERGE, multi-table writes, validation, and any other batch operation."),
      mcq("spark-capstone-2", "What does ALS stand for in Spark MLlib?",
        ["Automatic Learning System — classification", "Alternating Least Squares — collaborative filtering / recommendation", "Adaptive Learning Schedule — regression", "Average Likelihood Score — clustering"], 1,
        "ALS (Alternating Least Squares) is a matrix factorisation algorithm for collaborative filtering — it recommends items based on observed ratings/interactions."),
    ],
  },

  // ─── INTERVIEW PREP ──────────────────────────────────────────────────────

  "spark::interview-prep::interview-beginner": {
    id: "interview-beginner", title: "Spark Interview — Beginner Q&A", courseId: "spark",
    section: "interview-prep", prev: "capstone-project", next: "interview-intermediate",
    introduction: "Beginner Spark interview questions test fundamental understanding of the architecture, execution model, and basic API. These questions appear in every Spark interview — you must answer them fluently.",
    realWorldAnalogy: {
      title: "Interview Prep as Rehearsing for a Play",
      body: "A great actor doesn't just know their lines — they know WHY their character says them. Don't just memorise Spark answers; understand why each design decision was made. The WHY shows depth; the WHAT shows only surface familiarity.",
    },
    conceptSteps: [
      { step: 1, title: "Q: What is Apache Spark and how does it differ from Hadoop MapReduce?", explanation: "This is the opening question in almost every Spark interview. Cover in-memory processing, DAG vs 2-stage MR, and the ecosystem.", code: `// KEY DIFFERENCES from Hadoop MapReduce:

// 1. MEMORY vs DISK
//    MapReduce: every stage writes to HDFS -> 10-100x slower
//    Spark:     intermediate data stays in memory

// 2. EXECUTION MODEL
//    MapReduce: rigid 2-stage (Map -> Reduce)
//    Spark:     DAG of tasks -> Catalyst optimises order

// 3. ITERATIVE ALGORITHMS (ML)
//    MapReduce: 100 iterations = 100 separate jobs
//    Spark:     cache dataset -> 100 iterations in memory

// 4. UNIFIED APIs
//    Spark: SQL, Streaming, MLlib, GraphX all in one engine

// 5. SPEED
//    Spark: 10-100x faster for batch, 1000x for iterative` },
      { step: 2, title: "Q: Explain the difference between transformations and actions.", explanation: "Fundamental lazy evaluation question. Know the examples, the DAG concept, and why laziness is beneficial.", code: `// TRANSFORMATIONS (lazy -- build the DAG plan):
// map, filter, flatMap, select, join, groupBy, withColumn
// -> Returns new RDD/DataFrame (no computation yet)

// ACTIONS (trigger execution of the DAG):
// count(), collect(), show(), take(n), write.save()
// -> Executes the entire DAG and returns results

// WHY LAZY?
// 1. Optimization: Spark can reorder, combine, push down
// 2. Efficiency: only compute what's needed
// 3. Fault tolerance: recompute from lineage on failure

// Example:
df.filter("age > 30")   // transformation: no work
  .select("name")        // transformation: no work
  .show()                // ACTION: now Spark executes everything` },
      { step: 3, title: "Q: What is a shuffle and when does it happen?", explanation: "Shuffle is the most expensive Spark operation. Explain its cost and how to minimise it.", code: `// Shuffle = redistribution of data across the network
// so rows with the same key end up on the same executor.

// When shuffles happen:
// - groupBy / groupByKey
// - reduceByKey, aggregateByKey
// - join (sort-merge join, shuffle-hash join)
// - orderBy / sortByKey
// - repartition, distinct

// Why shuffles are expensive:
// 1. Network I/O: data written to disk, sent, read back
// 2. Serialisation/deserialisation overhead
// 3. May spill to disk if partition > executor memory

// How to minimise:
// - Broadcast joins for small tables (eliminates shuffle)
// - Filter early to reduce data before groupBy/join
// - Use reduceByKey instead of groupByKey (local pre-agg)
// - Enable AQE (Spark 3) to auto-tune partition sizes` },
      { step: 4, title: "Q: What is the Catalyst Optimizer?", explanation: "Shows you understand Spark's internal optimisation pipeline.", code: `// Catalyst is Spark SQL's query optimisation framework.
// Every DataFrame/SQL query goes through 4 phases:

// 1. PARSING: SQL/DataFrame API -> Abstract Syntax Tree (AST)

// 2. ANALYSIS: Resolve table/column names against catalog
//    -> Validated logical plan

// 3. LOGICAL OPTIMISATION:
//    - Predicate pushdown (filter at scan, not after)
//    - Projection pruning (read only needed columns)
//    - Constant folding
//    - Join reordering (smaller table first)

// 4. PHYSICAL PLANNING: Choose join strategies
//    (broadcast vs sort-merge)
//    -> Pick lowest estimated cost plan

// 5. CODE GENERATION (Tungsten):
//    -> generate optimised JVM bytecode` },
      { step: 5, title: "Common Beginner Questions — Quick Answers", explanation: "A rapid-fire set of common beginner questions with concise, accurate answers.", code: `// Q: What is a partition in Spark?
// A: The basic unit of parallelism. A chunk of data processed
//    by one task on one executor.

// Q: Narrow vs wide transformations?
// A: Narrow: no shuffle (map, filter, select)
//    Wide: causes shuffle (groupBy, join, distinct)

// Q: What is lazy evaluation?
// A: Transformations build a logical plan (DAG) without executing.
//    Only actions trigger actual computation.

// Q: What is caching/persistence?
// A: cache()/persist() stores a DataFrame in memory after first
//    computation. Subsequent actions reuse cached data.

// Q: What is a DAG in Spark?
// A: Directed Acyclic Graph -- the execution plan of transformations.
//    Nodes = RDDs/DataFrames, edges = transformations.
//    Spark schedules DAG into stages separated by shuffles.` },
    ],
    keyTakeaways: [
      "Spark vs MapReduce: in-memory, DAG, unified APIs, 10-100x faster for iterative workloads",
      "Transformations are lazy (build plan); Actions trigger execution of the entire DAG",
      "Shuffles are expensive (network I/O + disk); minimize with broadcast joins and early filters",
      "Catalyst applies predicate pushdown, projection pruning, join reordering, and code generation",
    ],
    practiceQuestions: [
      mcq("spark-int-beg-1", "Which of the following triggers execution of a Spark DAG?",
        ["map()", "filter()", "groupBy()", "count()"], 3,
        "count() is an action — it triggers execution. map(), filter(), and groupBy() are transformations (lazy)."),
      mcq("spark-int-beg-2", "What is a 'narrow transformation' in Spark?",
        ["A transformation that creates fewer partitions", "A transformation that does not require data shuffle between partitions", "A transformation with few parameters", "A transformation that only reads from one file"], 1,
        "Narrow transformations (map, filter, select) process each partition independently without shuffling data across executors."),
    ],
  },

  "spark::interview-prep::interview-intermediate": {
    id: "interview-intermediate", title: "Spark Interview — Intermediate Q&A", courseId: "spark",
    section: "interview-prep", prev: "interview-beginner", next: "interview-advanced",
    introduction: "Intermediate questions probe your ability to troubleshoot real problems: data skew, OOM errors, partition tuning, and job optimisation. These questions separate candidates who've only read about Spark from those who've run production jobs.",
    realWorldAnalogy: {
      title: "Intermediate Interview as a Driving Test with Real Traffic",
      body: "Beginner questions test if you know the rules of the road. Intermediate questions put you in real traffic: 'the lane is backed up (data skew), what do you do?' The right answer shows situational judgment, not just memorisation.",
    },
    conceptSteps: [
      { step: 1, title: "Q: How do you handle data skew in Spark?", explanation: "Skew is one of the most common production Spark problems. Know both diagnosis and multiple solution approaches.", code: `// DIAGNOSIS:
// - Look for one task taking 10x longer (Spark UI, Stage tab)
// - spark.sql("SELECT spark_partition_id(), COUNT(*) GROUP BY 1 ORDER BY 2 DESC")
//   -> if top partition >> average = skew

// SOLUTIONS:

// 1. ADAPTIVE QUERY EXECUTION (Spark 3, easiest)
spark.conf.set("spark.sql.adaptive.skewJoin.enabled", True)
// AQE auto-detects and splits skewed partitions

// 2. BROADCAST JOIN (if skewed side is small enough)
result = large.join(broadcast(small), "key")

// 3. SALT THE KEY (manual)
from pyspark.sql.functions import rand, concat, col, lit, floor, array, explode
SALT = 10
large = large_df.withColumn("salt", (floor(rand() * SALT)).cast("string")) \\
                .withColumn("jk", concat(col("key"), lit("_"), col("salt")))
small = small_df.withColumn("salts", array(*[lit(str(i)) for i in range(SALT)])) \\
                .withColumn("salt", explode(col("salts"))) \\
                .withColumn("jk", concat(col("key"), lit("_"), col("salt")))
result = large.join(small, "jk")` },
      { step: 2, title: "Q: What causes OOM and how do you fix it?", explanation: "OOM errors are the most common production issue. Know both driver and executor OOM.", code: `// OOM has two locations:

// 1. DRIVER OOM:
//    Cause: collect() on large DataFrame, too many broadcast tables
//    Fix:
//    - Replace collect() with write to storage
//    - Increase driver memory: --driver-memory 4g
//    - Reduce broadcast threshold: spark.sql.autoBroadcastJoinThreshold=-1

// 2. EXECUTOR OOM:
//    Cause: partition too large for executor memory
//    Fix:
//    - Increase executor memory: --executor-memory 8g
//    - Repartition: df.repartition(500)
//    - Tune spark.sql.shuffle.partitions
//    - Enable AQE coalesce: spark.sql.adaptive.coalescePartitions.enabled=true

// DEBUGGING:
// 1. Check Spark UI: which stage/executor failed
// 2. SPILLED_RECORDS in task metrics = memory pressure
// 3. GC_TIME_MILLIS > 10% = Java GC pressure` },
      { step: 3, title: "Q: How does AQE work?", explanation: "Adaptive Query Execution is a key Spark 3 feature that re-optimises at runtime.", code: `// AQE (Adaptive Query Execution, Spark 3.0+)
// re-optimises the physical plan at RUNTIME based on actual statistics.

// Without AQE: plan is fixed at parse time, based on estimates

// AQE optimises THREE things:

// 1. COALESCING SHUFFLE PARTITIONS
//    After shuffle, if actual partitions are smaller than target,
//    AQE merges them automatically.
//    spark.sql.adaptive.coalescePartitions.enabled=true

// 2. SKEW JOIN OPTIMIZATION
//    AQE detects skewed partitions and auto-splits them.
//    spark.sql.adaptive.skewJoin.enabled=true

// 3. JOIN STRATEGY SWITCHING
//    If a table turns out smaller than estimated after filter,
//    AQE switches from sort-merge join to broadcast join.

// Enable all:
spark.conf.set("spark.sql.adaptive.enabled", True)` },
      { step: 4, title: "Q: Explain the Spark job execution model.", explanation: "Understanding the execution hierarchy shows you can reason about performance from the Spark UI.", code: `// HIERARCHY: Application -> Jobs -> Stages -> Tasks

// APPLICATION: One SparkSession / SparkContext

// JOB: Created by each ACTION (count, show, write)
//   -> one job per action call

// STAGE: Set of tasks that can run without a shuffle
//   -> separated by shuffle boundaries
//   -> groupBy creates 2 stages:
//     Stage 1: partial aggregation (no shuffle yet)
//     Stage 2: final aggregation (after shuffle)

// TASK: One unit of work on ONE partition on ONE executor
//   -> Stage with 200 partitions = 200 tasks

// EXAMPLE:
// df.filter(...).groupBy(...).count().show()
// -> Stage 1: filter + partial aggregate (N tasks)
// -> [SHUFFLE]
// -> Stage 2: final aggregate (M tasks = shuffle.partitions)

// Spark UI: http://driver:4040/jobs/` },
      { step: 5, title: "Q: repartition vs coalesce?", explanation: "Partition management question. Show you understand the shuffle vs no-shuffle trade-off.", code: `// repartition(N):
// - Full shuffle -> redistributes data evenly across N partitions
// - Can INCREASE or decrease partition count
// - Use: fixing skewed partitions, repartition on join column
df.repartition(200)
df.repartition(200, "customer_id")  // hash partition by column

// coalesce(N):
// - NO shuffle -> merges adjacent partitions on same executor
// - Can only REDUCE partition count
// - Use: before write to reduce output file count
//        after filter that shrinks data significantly
df.coalesce(10)

// RULE OF THUMB:
// - Increasing partitions -> repartition()
// - Decreasing partitions -> coalesce() (cheaper, no shuffle)
// - Before write to reduce files -> coalesce(N)
// - Fixing skew on join key -> repartition(N, "key")` },
    ],
    keyTakeaways: [
      "Data skew: diagnose with Spark UI task times; fix with AQE, broadcast join, or key salting",
      "OOM: driver OOM from collect(); executor OOM from large partitions",
      "AQE (Spark 3) auto-fixes partition coalescing, skew joins, and join strategy at runtime",
      "Jobs->Stages->Tasks hierarchy: stages separated by shuffles; tasks = partition count per stage",
      "repartition = shuffle (can increase); coalesce = no shuffle (can only decrease)",
    ],
    practiceQuestions: [
      mcq("spark-int-med-1", "A Spark job has one stage taking 10x longer than others. What is the most likely cause?",
        ["Too many executors", "Data skew — one partition has disproportionately more data", "Driver OOM", "Insufficient broadcast threshold"], 1,
        "When one task takes much longer than others in the same stage, it typically means one partition has far more data (skew)."),
      mcq("spark-int-med-2", "Which Spark 3 feature automatically detects skewed partitions and splits them during execution?",
        ["Dynamic Partition Pruning", "Cost-Based Optimizer", "AQE skew join handling", "Tungsten code generation"], 2,
        "AQE's skew join optimization (spark.sql.adaptive.skewJoin.enabled=true) detects and automatically splits skewed shuffle partitions at runtime."),
    ],
  },

  "spark::interview-prep::interview-advanced": {
    id: "interview-advanced", title: "Spark Interview — Advanced Q&A", courseId: "spark",
    section: "interview-prep", prev: "interview-intermediate", next: null,
    introduction: "Advanced interview questions test deep internals knowledge: Tungsten execution engine, fault tolerance mechanisms, exactly-once streaming semantics, and system design for billion-row pipelines.",
    realWorldAnalogy: {
      title: "Advanced Interview as a Senior Engineer Design Review",
      body: "A senior engineer interview isn't 'do you know the API?' — it's 'design a system to process 100TB daily with exactly-once guarantees.' You're expected to reason about trade-offs: throughput vs latency, memory vs CPU, consistency vs availability.",
    },
    conceptSteps: [
      { step: 1, title: "Q: Explain Tungsten and Whole-Stage Code Generation.", explanation: "Tungsten is Spark's execution optimisation that generates JVM bytecode bypassing slow DataFrame boxing.", code: `// TUNGSTEN is Spark's physical execution optimization (since Spark 1.5).

// TWO main components:

// 1. OFF-HEAP MEMORY MANAGEMENT
//    - Manages memory directly (like C) instead of through JVM GC
//    - Avoids GC pauses that pause all executor threads
//    - Uses sun.misc.Unsafe for direct memory access
//    - Stores data in cache-friendly binary format

// 2. WHOLE-STAGE CODE GENERATION (Janino compiler)
//    BEFORE (volcano/iterator model - virtual call per row):
//    for row in scan:
//        row = filter(row)   // virtual call
//        row = project(row)  // virtual call
//        row = agg(row)      // virtual call
//
//    AFTER (code gen - fused into one loop):
//    for row in scan:
//        if row.age > 30:   // inlined - no virtual calls
//            sum += row.salary
//
//    -> 2-10x speedup for CPU-intensive operations

// Verify in explain:
df.explain("formatted")
// Look for: WholeStageCodegen (star symbol)` },
      { step: 2, title: "Q: How does Spark achieve fault tolerance?", explanation: "Cover lineage, checkpointing, and speculative execution.", code: `// SPARK FAULT TOLERANCE has three layers:

// 1. RDD LINEAGE (DAG recomputation)
//    Every RDD/DataFrame knows how it was derived.
//    If a partition is lost, Spark recomputes ONLY that partition
//    from the nearest checkpoint or original source.

// 2. SHUFFLE FILE PERSISTENCE
//    Shuffle output is written to executor local disk.
//    If a downstream task fails, it can re-read shuffle files
//    without re-running the map stage.

// 3. CHECKPOINTING (for long lineage chains)
//    Writes RDD/DataFrame to HDFS, breaking the lineage.
//    Future failures recompute from checkpoint, not from scratch.
//    df.checkpoint()  // requires sc.setCheckpointDir("hdfs://...")

// STRUCTURED STREAMING:
//    WAL (Write-Ahead Log) + offset tracking in checkpoint dir
//    -> Guarantees at-least-once
//    -> + idempotent sinks -> exactly-once end-to-end` },
      { step: 3, title: "Q: Explain exactly-once semantics in Structured Streaming.", explanation: "Exactly-once is a nuanced topic that shows depth of streaming understanding.", code: `// Exactly-once end-to-end requires:
// 1. Source is replayable (Kafka, files)
// 2. Sink is idempotent OR transactional
// 3. Checkpoint is enabled

// HOW IT WORKS:
// Each micro-batch:
// Step 1: Read offsets from checkpoint
// Step 2: Process data from source (exactly those offsets)
// Step 3: Write to sink
// Step 4: Commit offsets to checkpoint
// If failure between step 2-3: replay from checkpoint (at-least-once)
// If sink is idempotent -> duplicate write = same result -> exactly-once

// KAFKA SINK: exactly-once with transactional producer
df.writeStream
  .format("kafka")
  .option("kafka.transactional.id", "my-app-txn-1")

// DELTA LAKE SINK: exactly-once via ACID transactions
df.writeStream.format("delta").outputMode("append").start()
// Delta uses transaction log; duplicate micro-batch is idempotent` },
      { step: 4, title: "Q: Design a system to process 100TB of daily event data.", explanation: "System design question for senior interviews. Show end-to-end thinking.", code: `// ARCHITECTURE:

// INGESTION:
// Kafka (event streaming) -> 100+ partitions, 7-day retention

// STORAGE: Delta Lake on S3/GCS
// - Bronze: raw events (append, schema-on-read)
// - Silver: cleaned, deduplicated (MERGE for upsert)
// - Gold:   aggregated metrics (partitioned by date/region)

// PROCESSING (Spark on EMR/Databricks/GKE):
// - spark.sql.shuffle.partitions = 2000
// - 50 executors x 16 cores x 8GB = 800 cores
// - Estimated: ~1 hour batch for 100TB

// OPTIMISATIONS:
// - AQE enabled (auto-tune partitions, handle skew)
// - Parquet columnar (75% compression -> ~25TB actual read)
// - Partition by date + region (most queries filter these)
// - Broadcast dimension tables (< 100MB)
// - Z-Order on high-cardinality filter columns in Delta

// SERVING:
// - Delta tables via Databricks SQL / Trino
// - Pre-aggregate to Gold for dashboard queries` },
      { step: 5, title: "Advanced Q&A Rapid Fire", explanation: "Common advanced questions with concise answers.", code: `// Q: mapPartitions vs map?
// A: map: one call per ROW
//    mapPartitions: one call per PARTITION (iterator)
//    -> Use mapPartitions for setup-heavy ops (DB connections, models)

// Q: How does Spark handle stragglers?
// A: SPECULATIVE EXECUTION: if a task takes much longer than median,
//    Spark launches a duplicate on another executor.
//    Enable: spark.speculation=true (disabled by default)

// Q: MEMORY_ONLY vs MEMORY_AND_DISK?
// A: MEMORY_ONLY: if evicted, re-compute from scratch
//    MEMORY_AND_DISK: if evicted, spill to local disk
//    -> MEMORY_AND_DISK recommended for production

// Q: Dynamic Partition Pruning (DPP)?
// A: Spark 3+ uses the filter result from a small dim table to
//    dynamically prune (skip) fact table partitions at runtime.

// Q: ORDER BY vs SORT BY in Spark SQL?
// A: ORDER BY: total global sort (one reducer) -- expensive
//    SORT BY: sort within each partition -- no global order, fast` },
    ],
    keyTakeaways: [
      "Tungsten: off-heap memory + whole-stage code generation -> 2-10x faster than interpreter model",
      "Fault tolerance: lineage recomputation + shuffle file persistence + HDFS checkpointing",
      "Exactly-once streaming = replayable source + idempotent sink + checkpoint directory",
      "100TB design: Delta Lake + AQE + columnar compression + partitioned + broadcast dims",
      "Speculative execution handles straggler tasks automatically",
    ],
    practiceQuestions: [
      mcq("spark-int-adv-1", "What is 'whole-stage code generation' in Tungsten?",
        ["Generating Python code from Scala", "Fusing multiple DataFrame operators into one compiled JVM loop, eliminating virtual function call overhead", "Automatically generating test code", "Compiling Spark jobs to native machine code"], 1,
        "Whole-stage code generation fuses multiple operators into a single generated JVM loop, eliminating the virtual function call overhead of the iterator (volcano) model."),
      mcq("spark-int-adv-2", "What two properties are required for end-to-end exactly-once semantics in Structured Streaming?",
        ["Fast source + large executor memory", "Replayable source + idempotent/transactional sink + checkpoint", "High-throughput source + low-latency sink", "Watermarks + window functions"], 1,
        "Exactly-once requires: (1) replayable source so failed batches can be replayed, (2) idempotent or transactional sink so duplicate writes produce the same result, (3) checkpoint to track committed offsets."),
    ],
  },
};

export function getSparkExtrasContent(courseId, section, topicId) {
  return SPARK_EXTRAS_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
