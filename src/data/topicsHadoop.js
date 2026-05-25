function mcq(id, question, options, answerIndex, explanation) {
  return { type: "mcq", id, question, options, answerIndex, explanation };
}
function coding(id, question, starterCode, sampleSolution) {
  return { type: "coding", id, question, starterCode, sampleSolution };
}

const INTRO_HADOOP = {
  id: "intro-hadoop", title: "Introduction to Hadoop",
  courseId: "hadoop", section: "basics", prev: null, next: "hdfs",
  introduction: "Apache Hadoop is an open-source framework for distributed storage and processing of large datasets using clusters of commodity hardware. Created in 2006 by Doug Cutting (inspired by Google's GFS and MapReduce papers), it became the foundation of the Big Data ecosystem.",
  realWorldAnalogy: { title: "Postal Service", body: "A single post office (single server) can handle a small town. A national postal network (Hadoop cluster) distributes work across thousands of post offices (nodes), each handling local mail, with a central coordinator (NameNode) managing routing." },
  conceptSteps: [
    { step: 1, title: "What is Hadoop?", explanation: "Hadoop lets you store and process petabytes of data across hundreds of machines. It treats commodity servers as replaceable units — if one fails, the work continues on others. Originally built at Yahoo to power web search.", code: `# Hadoop core components:
# 1. HDFS  – Hadoop Distributed File System (storage)
# 2. YARN  – Yet Another Resource Negotiator (resource mgmt)
# 3. MapReduce – Distributed computation engine

# Scale example:
# 1 node  →  4 TB storage
# 100 nodes → 400 TB storage (linear scaling!)` },
    { step: 2, title: "Hadoop Versions", explanation: "Hadoop 1.x: HDFS + MapReduce only (JobTracker was single point of failure). Hadoop 2.x: Added YARN to separate resource management from computation. Hadoop 3.x: Erasure coding (saves 50% storage vs replication), HDFS federation, >2 NameNodes.", code: `Hadoop 1.x: HDFS + MapReduce (2011)
  - JobTracker = scheduler + resource manager (SPOF)

Hadoop 2.x: HDFS + YARN + MapReduce (2013)
  - YARN separates resource management
  - Enables Spark, Hive, HBase on same cluster

Hadoop 3.x: (2017+)
  - Erasure coding (3x data → 1.5x overhead)
  - Multiple NameNodes (no SPOF)` },
    { step: 3, title: "Hadoop Ecosystem", explanation: "Hadoop is a platform, not just one tool. The ecosystem includes: Hive (SQL queries), HBase (NoSQL), Pig (scripting), Sqoop (RDBMS import/export), Flume (log collection), Oozie (workflow), ZooKeeper (coordination), Spark (fast processing).", code: `Data Flow in Hadoop Ecosystem:

Source DB → [Sqoop] → HDFS ← [Flume] ← Log Files
                          ↓
                    [Hive / Spark]
                          ↓
                    [Reports / ML]
                          ↓
                    [Oozie DAG schedules it all]` },
    { step: 4, title: "When to Use Hadoop", explanation: "Use Hadoop when: data > 1 TB, batch processing is acceptable (not real-time), you need fault-tolerant storage, or you're processing unstructured data. Don't use it for OLTP, small datasets, or when low-latency queries are required.", code: `USE Hadoop for:
✓ Nightly ETL of 10 TB logs
✓ Historical analysis of years of data
✓ Storing diverse data types (images, JSON, CSV)

DON'T use for:
✗ Sub-second query response (use Redis/Cassandra)
✗ Transactional workloads (use PostgreSQL)
✗ Datasets < 1 GB (overhead not worth it)` },
  ],
  keyTakeaways: [
    "Hadoop = HDFS (storage) + YARN (resource mgmt) + MapReduce (compute)",
    "Built on commodity hardware — failures are expected and handled automatically",
    "Hadoop 2.x introduced YARN, enabling multiple compute engines beyond MapReduce",
    "The Hadoop ecosystem includes Hive, HBase, Spark, Sqoop, Flume, and Oozie",
  ],
  practiceQuestions: [
    mcq("h-1","Who created Apache Hadoop and what inspired it?",["Jeff Dean inspired by Amazon Dynamo","Doug Cutting inspired by Google GFS & MapReduce papers","James Gosling for Yahoo search","Matei Zaharia for UC Berkeley AMPLab"],1,"Doug Cutting created Hadoop in 2006, inspired by Google's published papers on GFS (storage) and MapReduce (computation)."),
    mcq("h-2","What was the major improvement in Hadoop 2.x over 1.x?",["Faster MapReduce jobs","Addition of YARN to separate resource management","Built-in SQL support","Erasure coding"],1,"Hadoop 2.x introduced YARN (Yet Another Resource Negotiator), separating resource management from MapReduce and enabling other frameworks like Spark to run on the same cluster."),
    mcq("h-3","Which Hadoop version introduced Erasure Coding to reduce storage overhead?",["Hadoop 1.x","Hadoop 2.x","Hadoop 3.x","Hadoop 4.x"],2,"Hadoop 3.x introduced Erasure Coding, reducing storage overhead from 3x (replication) to ~1.5x while maintaining fault tolerance."),
    coding("h-c1","List the 3 core Hadoop components and describe their roles.","components = {\n  'HDFS': '',\n  'YARN': '',\n  'MapReduce': ''\n}","components = {\n  'HDFS': 'Distributed file system — stores data across cluster nodes in replicated blocks',\n  'YARN': 'Resource manager — allocates CPU/memory to applications running on cluster',\n  'MapReduce': 'Computation engine — processes data in parallel using Map and Reduce phases'\n}"),
  ],
};

const HDFS = {
  id: "hdfs", title: "HDFS Architecture",
  courseId: "hadoop", section: "basics", prev: "intro-hadoop", next: "hdfs-commands",
  introduction: "HDFS (Hadoop Distributed File System) is the primary storage layer of Hadoop. It splits large files into fixed-size blocks, distributes them across DataNodes, and replicates each block multiple times for fault tolerance.",
  realWorldAnalogy: { title: "Library with Photocopies", body: "A NameNode is like a library catalog — it knows which books (file blocks) are on which shelves (DataNodes). Each book is photocopied 3 times and stored in 3 different rooms (nodes) so if one room floods (node fails), the book is still available." },
  conceptSteps: [
    { step: 1, title: "NameNode (Master)", explanation: "The NameNode stores the filesystem namespace (directory tree, file→block mapping, block→DataNode mapping). It does NOT store actual data. It keeps metadata in memory for fast access. fsimage (snapshot) + edit log (changes) = current state.", code: `NameNode metadata (stored in RAM):
  /user/alice/sales.csv → [Block1, Block2, Block3]
  Block1 → [DataNode2, DataNode5, DataNode8]
  Block2 → [DataNode1, DataNode4, DataNode7]
  Block3 → [DataNode3, DataNode6, DataNode9]

fsimage: complete snapshot of namespace
edit log: incremental changes since last snapshot` },
    { step: 2, title: "DataNode (Worker)", explanation: "DataNodes store actual data blocks. They send heartbeats every 3 seconds to the NameNode. Block reports sent every hour. If NameNode misses 10 heartbeats (30s), it marks the DataNode as dead and replicates its blocks elsewhere.", code: `DataNode lifecycle:
1. Startup: register with NameNode, report blocks
2. Heartbeat every 3s: "I'm alive, here's my load"
3. Block report every 1hr: full list of blocks stored
4. Serve read/write requests from clients
5. If missed 10 heartbeats → marked DEAD
   → NameNode re-replicates blocks to other nodes` },
    { step: 3, title: "Block Storage & Replication", explanation: "Default block size: 128MB (Hadoop 2+). Default replication factor: 3. Rack awareness: 1 replica on local rack, 1 on different rack (protects against rack switch failure). This means losing 2 of 3 replicas is needed to lose data.", code: `file.csv (384 MB) → 3 blocks × 128MB
  Block1: DataNode1 (rack1), DataNode4 (rack2), DataNode7 (rack2)
  Block2: DataNode2 (rack1), DataNode5 (rack2), DataNode8 (rack1)
  Block3: DataNode3 (rack1), DataNode6 (rack2), DataNode9 (rack1)

Rack-aware placement:
  Replica 1: Same node as writer
  Replica 2: Different rack
  Replica 3: Same rack as replica 2 (different node)` },
    { step: 4, title: "Read & Write Pipeline", explanation: "Write: client→NameNode (gets block locations) → client writes Block1 to DataNode1 → DN1 pipelines to DN2 → DN2 to DN3 → acknowledgments flow back. Read: client→NameNode (gets locations) → client reads from nearest DataNode directly.", code: `WRITE pipeline:
  Client → NameNode: "Create /data/file.csv"
  NameNode → Client: "Write Block1 to DN1,DN4,DN7"
  Client → DN1 → DN4 → DN7 (pipeline)
  DN7 → DN4 → DN1 → Client (ack)

READ pipeline:
  Client → NameNode: "Where is /data/file.csv?"
  NameNode → Client: "Block1 on DN1,DN4,DN7"
  Client → DN1 (closest): reads Block1 directly` },
  ],
  keyTakeaways: [
    "NameNode stores metadata only; DataNodes store actual data blocks",
    "Default block size is 128MB; default replication factor is 3",
    "Rack awareness distributes replicas across racks for double fault tolerance",
    "Heartbeat (3s) and block reports (1hr) keep NameNode aware of cluster health",
  ],
  practiceQuestions: [
    mcq("hdfs-1","What does the NameNode store?",["Actual data blocks","File system metadata (directory tree, block locations)","Replication copies","YARN resource information"],1,"The NameNode stores only metadata — the filesystem namespace, file-to-block mapping, and block-to-DataNode mapping. Actual data lives on DataNodes."),
    mcq("hdfs-2","What is the default block size in Hadoop 2.x+?",["64 MB","128 MB","256 MB","512 MB"],1,"The default HDFS block size is 128MB in Hadoop 2.x+. Larger blocks reduce NameNode metadata overhead and improve throughput for large sequential reads."),
    mcq("hdfs-3","How often do DataNodes send heartbeats to the NameNode?",["Every 1 second","Every 3 seconds","Every 10 seconds","Every 1 minute"],1,"DataNodes send heartbeats every 3 seconds. If the NameNode misses 10 consecutive heartbeats (30 seconds total), it marks the DataNode as dead."),
    coding("hdfs-c1","A 1GB file is stored in HDFS with default settings. How many blocks are created and how much total disk space is used (including replication)?","file_size_mb = 1024\nblock_size_mb = 128\nreplication_factor = 3\n# Calculate:\nnum_blocks = ?\ntotal_disk_mb = ?","file_size_mb = 1024\nblock_size_mb = 128\nreplication_factor = 3\nnum_blocks = file_size_mb // block_size_mb  # 8 blocks\ntotal_disk_mb = file_size_mb * replication_factor  # 3072 MB = 3 GB\nprint(f'Blocks: {num_blocks}, Total disk: {total_disk_mb} MB ({total_disk_mb//1024} GB)')"),
  ],
};

const HDFS_COMMANDS = {
  id: "hdfs-commands", title: "HDFS Commands",
  courseId: "hadoop", section: "basics", prev: "hdfs", next: "yarn",
  introduction: "HDFS commands follow the pattern `hdfs dfs -<command>` and mimic Unix filesystem commands. They allow you to interact with the distributed filesystem — listing, uploading, downloading, and managing files across the cluster.",
  realWorldAnalogy: { title: "FTP Client", body: "HDFS commands are like FTP commands (ls, put, get, rm) but instead of a single remote server, you're working with a distributed cluster. The `hdfs dfs` prefix is like the FTP client, and HDFS is the server." },
  conceptSteps: [
    { step: 1, title: "Navigation & Listing", explanation: "Browse HDFS directories just like Unix. The HDFS root is `/`. Each user gets a home directory at `/user/<username>/`. Use -ls for listing, -du for disk usage, -df for free space.", code: `# List root directory
hdfs dfs -ls /

# List home directory (equivalent to ~/  in Unix)
hdfs dfs -ls /user/hadoop/

# List recursively
hdfs dfs -ls -R /user/hadoop/data/

# Disk usage of a directory
hdfs dfs -du -s -h /user/hadoop/

# Cluster free space
hdfs dfs -df -h /` },
    { step: 2, title: "Uploading & Downloading", explanation: "Upload local files to HDFS with -put or -copyFromLocal. Download with -get or -copyToLocal. These copy files between your local filesystem and HDFS. For moving, use -moveFromLocal (deletes local after upload).", code: `# Upload local file to HDFS
hdfs dfs -put /local/path/sales.csv /user/hadoop/data/

# Upload entire local directory
hdfs dfs -put /local/data/ /user/hadoop/

# Download from HDFS to local
hdfs dfs -get /user/hadoop/data/sales.csv /local/output/

# View file without downloading
hdfs dfs -cat /user/hadoop/data/sales.csv

# View last 1KB of file
hdfs dfs -tail /user/hadoop/logs/app.log` },
    { step: 3, title: "File Management", explanation: "Create directories with -mkdir. Remove files with -rm. Move/rename with -mv. Copy within HDFS with -cp. Use -chmod/-chown for permissions (follows Unix model).", code: `# Create directory (and parents)
hdfs dfs -mkdir -p /user/hadoop/data/2024/

# Remove file
hdfs dfs -rm /user/hadoop/data/old_file.csv

# Remove directory recursively
hdfs dfs -rm -r /user/hadoop/data/archive/

# Move/rename file within HDFS
hdfs dfs -mv /user/hadoop/data/file.csv /user/hadoop/data/renamed.csv

# Copy within HDFS
hdfs dfs -cp /user/hadoop/data/sales.csv /user/hadoop/backup/

# Change permissions
hdfs dfs -chmod 755 /user/hadoop/data/
hdfs dfs -chown hadoop:hadoop /user/hadoop/data/` },
    { step: 4, title: "Advanced Commands", explanation: "Check file replication with -checksum. Set replication factor with -setrep. Use fsck to check filesystem health. getmerge merges multiple HDFS files into one local file.", code: `# Check replication factor of a file
hdfs dfs -stat %r /user/hadoop/data/sales.csv

# Change replication factor
hdfs dfs -setrep -w 2 /user/hadoop/data/sales.csv

# Check filesystem health (run as HDFS superuser)
hdfs fsck /user/hadoop/ -files -blocks -locations

# Merge multiple HDFS files into one local file
hdfs dfs -getmerge /user/hadoop/output/ /local/merged_output.txt

# Count files and directories
hdfs dfs -count /user/hadoop/data/` },
  ],
  keyTakeaways: [
    "All HDFS commands follow the pattern: hdfs dfs -<command> <hdfs-path>",
    "Use -put to upload local files and -get to download from HDFS",
    "HDFS home directory is /user/<username>/ similar to Unix ~/",
    "hdfs fsck checks filesystem health and identifies under-replicated blocks",
  ],
  practiceQuestions: [
    mcq("hdfs-cmd-1","Which command uploads a local file to HDFS?",["hdfs dfs -get","hdfs dfs -put","hdfs dfs -cp","hdfs dfs -mv"],1,"hdfs dfs -put <local-path> <hdfs-path> uploads a local file to HDFS. The alternative -copyFromLocal is equivalent."),
    mcq("hdfs-cmd-2","What does hdfs dfs -rm -r do?",["Remove a single file","Remove a directory and all its contents recursively","Rename a directory","Reset replication factor"],1,"hdfs dfs -rm -r removes a directory and all its contents recursively, similar to rm -rf in Unix."),
    mcq("hdfs-cmd-3","Which command checks HDFS filesystem health and block integrity?",["hdfs dfs -checksum","hdfs fsck /","hdfs dfs -verify","hdfs admin -check"],1,"hdfs fsck <path> checks the filesystem for corrupted or under-replicated blocks. It's the primary tool for HDFS health diagnostics."),
    coding("hdfs-c1","Write HDFS commands to: 1) Create /data/sales/2024/ directory, 2) Upload local sales.csv, 3) Verify it's there, 4) Check disk usage.","# Write the 4 HDFS commands:\ncmd1 = ''\ncmd2 = ''\ncmd3 = ''\ncmd4 = ''","cmd1 = 'hdfs dfs -mkdir -p /data/sales/2024/'\ncmd2 = 'hdfs dfs -put /local/sales.csv /data/sales/2024/'\ncmd3 = 'hdfs dfs -ls /data/sales/2024/'\ncmd4 = 'hdfs dfs -du -s -h /data/sales/2024/'"),
  ],
};

const YARN = {
  id: "yarn", title: "YARN",
  courseId: "hadoop", section: "basics", prev: "hdfs-commands", next: "mapreduce",
  introduction: "YARN (Yet Another Resource Negotiator) is the resource management layer of Hadoop 2.x+. It separates cluster resource management from data processing, allowing multiple frameworks (MapReduce, Spark, Hive, Flink) to share the same cluster.",
  realWorldAnalogy: { title: "Airport Control Tower", body: "YARN's ResourceManager is like an airport control tower — it decides which planes (applications) can use which runways (resources). Each plane has its own co-pilot (ApplicationMaster) who manages the flight. Ground crew (NodeManagers) report runway availability." },
  conceptSteps: [
    { step: 1, title: "ResourceManager (Global Scheduler)", explanation: "The ResourceManager is the master daemon — one per cluster. It accepts job submissions from clients, negotiates resources (containers) across NodeManagers, and schedules applications. Manages the global view of cluster resources.", code: `ResourceManager responsibilities:
  1. Accept app submissions (spark-submit, hadoop jar)
  2. Schedule resources fairly across applications
  3. Monitor cluster health via NodeManager heartbeats
  4. Handle application lifecycle (start → run → complete)

ResourceManager components:
  - Scheduler: allocates resources (FIFO/Fair/Capacity)
  - ApplicationsManager: manages ApplicationMaster lifecycle` },
    { step: 2, title: "NodeManager (Per-Node Agent)", explanation: "One NodeManager per worker node. Reports available CPU/memory to ResourceManager via heartbeats. Launches and monitors Containers (units of resources: CPU cores + RAM). Kills containers when they exceed limits.", code: `NodeManager per worker node:
  - Reports resources: 8 cores, 64GB RAM available
  - Receives: "Launch Container with 2 cores, 4GB"
  - Starts container process (JVM, Python, etc.)
  - Monitors container resource usage
  - Kills containers that exceed limits
  - Reports container exit status to ResourceManager` },
    { step: 3, title: "ApplicationMaster (Per-App Coordinator)", explanation: "One ApplicationMaster per running application. Negotiates with ResourceManager for containers, monitors task progress, handles task failures by requesting replacement containers. For MapReduce, it's MRAppMaster; for Spark, it's the SparkContext.", code: `ApplicationMaster lifecycle:
  1. Client submits app → ResourceManager
  2. RM allocates container, starts ApplicationMaster
  3. AM negotiates containers for actual tasks
  4. AM monitors tasks, re-requests on failure
  5. AM reports completion to ResourceManager

For Spark: SparkContext = ApplicationMaster
For MapReduce: MRAppMaster handles all task tracking` },
    { step: 4, title: "YARN Schedulers", explanation: "FIFO Scheduler: first-in-first-out, simple but no fairness. Capacity Scheduler (default): multiple queues with guaranteed capacity. Fair Scheduler: all apps get equal share of resources dynamically. Most enterprises use Capacity Scheduler.", code: `# yarn-site.xml scheduler config
<property>
  <name>yarn.resourcemanager.scheduler.class</name>
  <value>org.apache.hadoop.yarn.server.resourcemanager.scheduler.capacity.CapacityScheduler</value>
</property>

# Capacity Scheduler queues:
Queue: root
  ├── engineering  (60% capacity)
  └── analytics    (40% capacity)

# Check running applications
yarn application -list
yarn application -kill application_1234567890_0001` },
  ],
  keyTakeaways: [
    "YARN separates resource management (YARN) from computation (MapReduce/Spark)",
    "ResourceManager = global scheduler; NodeManager = per-node agent; ApplicationMaster = per-app coordinator",
    "Containers are units of resources (CPU + RAM) allocated to tasks",
    "Capacity Scheduler (default) supports multiple queues with resource guarantees",
  ],
  practiceQuestions: [
    mcq("yarn-1","How many ResourceManagers exist in a standard YARN cluster?",["One per application","One per node","One per cluster (master)","One per rack"],2,"There is exactly one ResourceManager per cluster. It's the global scheduler and single point of coordination for all resource allocation (HA mode can have a standby RM)."),
    mcq("yarn-2","What is a YARN Container?",["A Docker container","An allocation of CPU + Memory on a NodeManager","The ApplicationMaster process","A Hadoop configuration unit"],1,"A YARN Container is a unit of resources (CPU cores + memory) allocated on a NodeManager to run a specific task."),
    mcq("yarn-3","Which component manages the lifecycle of a single Spark application in YARN?",["ResourceManager","NodeManager","ApplicationMaster (SparkContext)","NameNode"],2,"The ApplicationMaster (for Spark: the SparkContext/driver) manages a single application — negotiating containers, tracking tasks, and handling failures."),
    coding("yarn-c1","Match each YARN component to its description.","components = {\n  'ResourceManager': '',\n  'NodeManager': '',\n  'ApplicationMaster': '',\n  'Container': ''\n}","components = {\n  'ResourceManager': 'Global cluster scheduler — accepts jobs, allocates resources cluster-wide',\n  'NodeManager': 'Per-node agent — launches containers, reports resource availability via heartbeat',\n  'ApplicationMaster': 'Per-application coordinator — negotiates containers, monitors task progress',\n  'Container': 'Unit of resources (CPU + RAM) allocated on a node for one task'\n}"),
  ],
};

const MAPREDUCE = {
  id: "mapreduce", title: "MapReduce",
  courseId: "hadoop", section: "basics", prev: "yarn", next: "hadoop-setup",
  introduction: "MapReduce is Hadoop's built-in batch processing engine. It processes data in two phases: Map (transform/filter each record independently) and Reduce (aggregate results by key). Data flows through: Input → Map → Shuffle & Sort → Reduce → Output.",
  realWorldAnalogy: { title: "Vote Counting", body: "In an election, each polling station (Mapper) counts votes locally and creates a tally by candidate. Tallies from all stations are then shipped to central offices (Shuffle), sorted by candidate, and summed (Reducer) to produce the final national count." },
  conceptSteps: [
    { step: 1, title: "Map Phase", explanation: "Each Mapper reads a split of input data (one HDFS block). For each line/record, it emits zero or more (key, value) pairs. Mappers run in parallel across the cluster — one per input split. The map function must be stateless and side-effect-free.", code: `# Python Mapper for Word Count
import sys

for line in sys.stdin:
    line = line.strip()
    words = line.split()
    for word in words:
        # Emit: key=word, value=1
        print(f'{word}\\t1')

# Input:  "hello world hello"
# Output: hello\t1
#         world\t1
#         hello\t1` },
    { step: 2, title: "Shuffle & Sort", explanation: "After Map phase, the framework automatically shuffles mapper outputs: groups all values by the same key and sorts them. All (key, value) pairs with the same key are sent to the same Reducer. This is the most expensive phase (network I/O).", code: `# Shuffle & Sort (done automatically by Hadoop framework)

# Mapper outputs from all nodes:
# hello\t1   (from node 1)
# world\t1   (from node 2)
# hello\t1   (from node 1)
# hello\t1   (from node 3)

# After shuffle & sort → sent to Reducer:
# hello → [1, 1, 1]  (all hellos grouped)
# world → [1]        (all worlds grouped)` },
    { step: 3, title: "Reduce Phase", explanation: "Each Reducer receives all values for a given key (sorted). It aggregates them and emits the final output. Number of reducers is configurable. Output is written to HDFS. Combiner (optional mini-reducer on mapper side) reduces shuffle data volume.", code: `# Python Reducer for Word Count
import sys
from itertools import groupby
from operator import itemgetter

data = []
for line in sys.stdin:
    word, count = line.strip().split('\\t', 1)
    data.append((word, int(count)))

data.sort(key=itemgetter(0))

for word, group in groupby(data, itemgetter(0)):
    total = sum(count for _, count in group)
    print(f'{word}\\t{total}')

# Input:  hello\t[1,1,1]
# Output: hello\t3` },
    { step: 4, title: "Run MapReduce Job", explanation: "Submit jobs with `hadoop jar` or Python streaming with hadoop-streaming.jar. The Combiner is a local Reducer that runs on each Mapper's output before shuffle, reducing network transfer. Partitioner controls which Reducer gets which keys.", code: `# Run Java MapReduce (Word Count example)
hadoop jar hadoop-mapreduce-examples.jar wordcount \\
  /input/text/ \\
  /output/wordcount/

# Run Python Streaming MapReduce
hadoop jar $HADOOP_HOME/share/hadoop/tools/lib/hadoop-streaming-*.jar \\
  -input /input/text/ \\
  -output /output/wordcount/ \\
  -mapper mapper.py \\
  -reducer reducer.py \\
  -file mapper.py \\
  -file reducer.py

# Check output
hdfs dfs -cat /output/wordcount/part-00000` },
  ],
  keyTakeaways: [
    "MapReduce = Map (parallel transform) + Shuffle & Sort + Reduce (aggregate)",
    "Mappers run in parallel; all values for same key go to same Reducer",
    "Combiner is a mini-Reducer on Mapper side that reduces shuffle data volume",
    "Shuffle & Sort is done automatically by the framework — the most expensive phase",
  ],
  practiceQuestions: [
    mcq("mr-1","In MapReduce, which phase groups all values with the same key together?",["Map phase","Shuffle & Sort phase","Reduce phase","Combine phase"],1,"The Shuffle & Sort phase automatically groups all mapper output values by key and sorts them, ensuring all values for a key go to the same Reducer."),
    mcq("mr-2","What is the purpose of a Combiner in MapReduce?",["To replace the Reducer","To sort map output","To reduce data volume before shuffle by doing local aggregation","To partition data across Reducers"],2,"A Combiner is a mini-Reducer that runs on each Mapper's output locally, reducing the amount of data shuffled across the network to Reducers."),
    mcq("mr-3","How many Mappers typically run for a file in HDFS?",["Always 1","Equal to number of DataNodes","One per HDFS block (input split)","Equal to number of Reducers"],2,"By default, one Mapper runs per HDFS input split (usually one block = 128MB). A 1GB file would have approximately 8 Mappers."),
    coding("mr-c1","Trace the Word Count MapReduce pipeline for input 'cat sat cat'.","input = 'cat sat cat'\n# Step 1 - Map output:\nmap_output = []\n# Step 2 - After shuffle & sort:\nshuffled = {}\n# Step 3 - Reduce output:\nreduce_output = {}","input = 'cat sat cat'\nmap_output = [('cat',1),('sat',1),('cat',1)]\nshuffled = {'cat': [1,1], 'sat': [1]}\nreduce_output = {'cat': 2, 'sat': 1}"),
  ],
};

const HADOOP_SETUP = {
  id: "hadoop-setup", title: "Hadoop Installation",
  courseId: "hadoop", section: "basics", prev: "mapreduce", next: "hdfs-ui",
  introduction: "Setting up Hadoop involves configuring Java, SSH passwordless login, and four XML configuration files. A pseudo-distributed (single-node) setup runs all daemons on one machine and is ideal for learning and development.",
  realWorldAnalogy: { title: "Setting Up a Home Server", body: "Installing Hadoop is like setting up a home media server — you configure the network (SSH), storage locations (HDFS paths), and services (daemons). Once configured, everything starts with one command and is accessible from any device on your network." },
  conceptSteps: [
    { step: 1, title: "Prerequisites", explanation: "Hadoop requires Java 8+ (Java 11 recommended for Hadoop 3.x). SSH passwordless login is required because daemons communicate via SSH. Install Java, set JAVA_HOME, and configure SSH keys.", code: `# 1. Install Java (Ubuntu/Debian)
sudo apt update && sudo apt install -y openjdk-11-jdk

# 2. Set JAVA_HOME
echo 'export JAVA_HOME=/usr/lib/jvm/java-11-openjdk-amd64' >> ~/.bashrc
echo 'export PATH=\$PATH:\$JAVA_HOME/bin' >> ~/.bashrc
source ~/.bashrc

# 3. Setup passwordless SSH
ssh-keygen -t rsa -P '' -f ~/.ssh/id_rsa
cat ~/.ssh/id_rsa.pub >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
ssh localhost  # Should connect without password` },
    { step: 2, title: "Download & Configure Hadoop", explanation: "Download Hadoop 3.x, extract it, set HADOOP_HOME. The four core XML config files determine how Hadoop operates.", code: `# Download and extract
wget https://downloads.apache.org/hadoop/common/hadoop-3.3.6/hadoop-3.3.6.tar.gz
tar -xzf hadoop-3.3.6.tar.gz
sudo mv hadoop-3.3.6 /usr/local/hadoop

# Set environment variables
echo 'export HADOOP_HOME=/usr/local/hadoop' >> ~/.bashrc
echo 'export PATH=\$PATH:\$HADOOP_HOME/bin:\$HADOOP_HOME/sbin' >> ~/.bashrc
source ~/.bashrc

# Set JAVA_HOME in Hadoop config
echo 'export JAVA_HOME=/usr/lib/jvm/java-11-openjdk-amd64' >> \$HADOOP_HOME/etc/hadoop/hadoop-env.sh` },
    { step: 3, title: "XML Configuration Files", explanation: "Four key XML files: core-site.xml (NameNode address), hdfs-site.xml (replication, data directories), mapred-site.xml (MapReduce framework), yarn-site.xml (ResourceManager, NodeManager settings).", code: `# core-site.xml
<configuration>
  <property>
    <name>fs.defaultFS</name>
    <value>hdfs://localhost:9000</value>
  </property>
</configuration>

# hdfs-site.xml
<configuration>
  <property><name>dfs.replication</name><value>1</value></property>
  <property><name>dfs.namenode.name.dir</name><value>/usr/local/hadoop/data/namenode</value></property>
  <property><name>dfs.datanode.data.dir</name><value>/usr/local/hadoop/data/datanode</value></property>
</configuration>

# yarn-site.xml
<configuration>
  <property><name>yarn.nodemanager.aux-services</name><value>mapreduce_shuffle</value></property>
  <property><name>yarn.resourcemanager.hostname</name><value>localhost</value></property>
</configuration>` },
    { step: 4, title: "Format & Start Hadoop", explanation: "Format the NameNode (first time only — this erases all HDFS data!). Start HDFS and YARN daemons. Verify all 5 daemons are running: NameNode, DataNode, SecondaryNameNode, ResourceManager, NodeManager.", code: `# Format NameNode (FIRST TIME ONLY - erases HDFS!)
hdfs namenode -format

# Start HDFS
start-dfs.sh
# Starts: NameNode, DataNode, SecondaryNameNode

# Start YARN
start-yarn.sh
# Starts: ResourceManager, NodeManager

# Verify all 5 daemons are running
jps
# Expected output:
# 12345 NameNode
# 12456 DataNode
# 12567 SecondaryNameNode
# 12678 ResourceManager
# 12789 NodeManager

# Test: create a directory in HDFS
hdfs dfs -mkdir -p /user/hadoop
hdfs dfs -ls /` },
  ],
  keyTakeaways: [
    "Prerequisites: Java 8+, SSH passwordless login, HADOOP_HOME env var",
    "Four XML files: core-site.xml, hdfs-site.xml, mapred-site.xml, yarn-site.xml",
    "Format NameNode only once — it erases all HDFS data if done again",
    "5 daemons should run: NameNode, DataNode, SecondaryNameNode, ResourceManager, NodeManager",
  ],
  practiceQuestions: [
    mcq("hs-1","How many times should you format the NameNode?",["Every time you start Hadoop","Only once during initial setup","Once per month","Every time you change hdfs-site.xml"],1,"Format the NameNode only once during initial setup. Formatting again erases all HDFS data and resets the filesystem from scratch."),
    mcq("hs-2","Which file configures the NameNode's address (fs.defaultFS)?",["hdfs-site.xml","mapred-site.xml","core-site.xml","yarn-site.xml"],2,"core-site.xml contains fs.defaultFS which sets the default filesystem URI, pointing to the NameNode's address and port."),
    mcq("hs-3","After starting Hadoop, how many JVM daemons should jps show?",["2 (NameNode, DataNode)","3 (+ SecondaryNameNode)","5 (+ ResourceManager, NodeManager)","7"],2,"A fully running single-node Hadoop setup has 5 daemons: NameNode, DataNode, SecondaryNameNode, ResourceManager, NodeManager."),
    coding("hs-c1","Write the correct sequence of commands to start a fresh Hadoop cluster.","# Order these commands correctly:\ncommands = [\n  'start-yarn.sh',\n  'hdfs namenode -format',\n  'start-dfs.sh',\n  'jps'\n]","# Correct order:\ncommands = [\n  'hdfs namenode -format',  # 1. Format NameNode (first time only)\n  'start-dfs.sh',           # 2. Start HDFS daemons\n  'start-yarn.sh',          # 3. Start YARN daemons\n  'jps'                     # 4. Verify all 5 daemons running\n]"),
  ],
};

const HDFS_UI = {
  id: "hdfs-ui", title: "HDFS Web UI",
  courseId: "hadoop", section: "ui", prev: "hadoop-setup", next: "yarn-ui",
  introduction: "The HDFS NameNode Web UI provides a browser-based view of your HDFS cluster — browse the filesystem, monitor storage capacity, check DataNode health, and view replication status without using command-line tools.",
  realWorldAnalogy: { title: "File Explorer GUI", body: "The HDFS Web UI is like Windows Explorer or macOS Finder for your distributed filesystem. Instead of using CLI commands, you can point-and-click to browse directories, check storage usage, and see which files are healthy." },
  conceptSteps: [
    { step: 1, title: "Accessing the UI", explanation: "The NameNode Web UI runs on port 9870 (Hadoop 3.x) or 50070 (Hadoop 2.x). Open a browser and navigate to http://localhost:9870. Requires Hadoop to be running (NameNode daemon).", code: `# Access HDFS Web UI
Hadoop 3.x: http://localhost:9870
Hadoop 2.x: http://localhost:50070

# If running on a remote server:
http://<namenode-hostname>:9870

# Key pages in the UI:
# Overview    → cluster summary, version, uptime
# Datanodes   → list of all DataNodes + health
# Datanode Volume Failures → failed disks
# Snapshot    → snapshot management
# Startup Progress → NameNode startup status
# Utilities   → Browse Filesystem, Logs` },
    { step: 2, title: "Overview Tab", explanation: "The Overview page shows: cluster summary (capacity, used, remaining), NameNode uptime, Hadoop version, configured capacity per node, live/dead DataNode count, and under-replicated blocks.", code: `Overview page key metrics:
  Security: Off (or Kerberos)
  Safemode: OFF (if ON = NameNode starting up)

  Configured Capacity: 800 GB
  DFS Used:           250 GB (31%)
  Non DFS Used:        50 GB
  DFS Remaining:      500 GB (62%)

  Live Datanodes:  8
  Dead Datanodes:  0
  Decommissioning: 0

  Under Replicated Blocks: 0 (healthy)
  Corrupt Blocks:          0 (healthy)` },
    { step: 3, title: "Browse Filesystem", explanation: "Under Utilities → Browse the file system, you can navigate HDFS directories, see file sizes, replication factors, block counts, and modification times. You can also download files directly from the UI.", code: `# Navigate to: Utilities → Browse the file system
# URL: http://localhost:9870/explorer.html

# Directory listing shows:
Permission  Replication  Owner  Group  Size    Modified     Name
drwxr-xr-x  -           hadoop hadoop  0B      2024-01-15   data/
-rw-r--r--  3           hadoop hadoop  256MB   2024-01-15   sales.csv

# Click a file → see block locations:
Block 0: DataNode1 (192.168.1.101), DataNode3, DataNode5
Block 1: DataNode2 (192.168.1.102), DataNode4, DataNode6` },
    { step: 4, title: "DataNode Monitoring", explanation: "The Datanodes tab shows each DataNode's hostname, port, storage capacity, used space, last contact time, and admin state (In Service / Decommissioned). Use this to identify unhealthy or overloaded nodes.", code: `# DataNodes tab: http://localhost:9870/dfshealth.html#tab-datanode

DataNode list:
  Hostname         Capacity   Used   Remaining  Last Contact  State
  datanode1:50010  1 TB       400GB  600GB      0s ago        In Service
  datanode2:50010  1 TB       380GB  620GB      1s ago        In Service
  datanode3:50010  1 TB       0      1TB        DEAD (30+s)   Dead

# Under-replicated blocks appear when a DataNode dies
# NameNode automatically starts re-replication from remaining nodes` },
  ],
  keyTakeaways: [
    "HDFS Web UI: http://localhost:9870 (Hadoop 3.x) or :50070 (Hadoop 2.x)",
    "Overview tab shows cluster capacity, used space, and DataNode health summary",
    "Browse Filesystem under Utilities lets you navigate HDFS like a file explorer",
    "Under-replicated or corrupt blocks indicate cluster health issues to investigate",
  ],
  practiceQuestions: [
    mcq("hdfs-ui-1","What port does the HDFS NameNode Web UI use in Hadoop 3.x?",["50070","8088","9870","9000"],2,"The HDFS NameNode Web UI runs on port 9870 in Hadoop 3.x (changed from 50070 in Hadoop 2.x)."),
    mcq("hdfs-ui-2","What does 'Safemode: ON' mean in the HDFS UI?",["Security is enabled","NameNode is still loading/starting up — no writes allowed","A DataNode has failed","Under-replicated blocks detected"],1,"Safemode ON means the NameNode is loading fsimage and edit logs during startup. No write operations are allowed. It exits safemode automatically after confirming minimum replication."),
    mcq("hdfs-ui-3","Where in the HDFS UI can you browse directories and see block locations?",["Overview tab","Datanodes tab","Utilities → Browse the file system","Startup Progress tab"],2,"The file browser is at Utilities → Browse the file system (or /explorer.html), where you can navigate directories and see block-level details."),
    coding("hdfs-c1","What 3 metrics on the HDFS Overview page indicate cluster storage health?","health_metrics = {\n  'metric1': '',\n  'metric2': '',\n  'metric3': ''\n}","health_metrics = {\n  'DFS Remaining': 'Available storage space — alert if below 15%',\n  'Under Replicated Blocks': 'Blocks with fewer copies than replication factor — should be 0',\n  'Corrupt Blocks': 'Blocks with checksum errors — should always be 0 (data loss risk)'\n}"),
  ],
};

const YARN_UI = {
  id: "yarn-ui", title: "YARN Web UI",
  courseId: "hadoop", section: "ui", prev: "hdfs-ui", next: "hadoop-ecosystem",
  introduction: "The YARN ResourceManager Web UI (port 8088) lets you monitor all running and completed applications on the cluster — view job progress, resource usage, application logs, and queue capacity without SSH access.",
  realWorldAnalogy: { title: "Airport Departures Board", body: "The YARN UI is like an airport departures board — you can see all flights (applications) currently running or recently completed, their status (on time, delayed, landed), gate assignments (nodes), and resource usage, all from one screen." },
  conceptSteps: [
    { step: 1, title: "Accessing YARN UI", explanation: "The ResourceManager Web UI runs on port 8088. It shows all applications (running, completed, failed, killed) with filtering options. Each application has a unique ID like application_<timestamp>_<sequence>.", code: `# Access YARN ResourceManager UI
http://localhost:8088

# Key pages:
# /cluster         → cluster overview, metrics
# /cluster/apps    → all applications
# /cluster/nodes   → NodeManager list
# /cluster/scheduler → queue configuration

# Application states you'll see:
# ACCEPTED  → submitted, waiting for resources
# RUNNING   → actively executing
# FINISHED  → completed successfully
# FAILED    → terminated with error
# KILLED    → manually terminated` },
    { step: 2, title: "Application Tracking", explanation: "The Applications page lists all jobs with their: application ID, name, type (MAPREDUCE/SPARK), user, queue, start time, elapsed time, and final status. Click an application to see detailed progress, logs, and container information.", code: `Applications table columns:
  ID                          Name     Type       User   Queue   Progress  State
  application_1700000000_0001 WordCount MAPREDUCE  hadoop default 75%      RUNNING
  application_1700000000_0002 ETL_Job   SPARK      alice  etl     100%     FINISHED

# Click application → see:
#   ApplicationMaster tracking URL
#   Container list (which nodes running tasks)
#   Diagnostics (error messages if failed)
#   Memory/CPU used vs requested

# Kill a running application:
yarn application -kill application_1700000000_0001` },
    { step: 3, title: "Node Monitoring", explanation: "The Nodes page lists all NodeManagers with their: hostname, state (RUNNING/LOST/UNHEALTHY), containers running, memory used vs available, CPU used vs available, and last heartbeat time.", code: `Nodes page (http://localhost:8088/cluster/nodes):
  Node               State    Containers  Mem Used  Mem Avail  vCores Used
  datanode1:45454    RUNNING  3           12 GB     52 GB      6
  datanode2:45454    RUNNING  5           20 GB     44 GB      10
  datanode3:45454    UNHEALTHY 0          0 GB      64 GB      0

# Check container logs (NodeManager):
yarn logs -applicationId application_1700000000_0001

# Or via UI: Application → Container → Logs` },
    { step: 4, title: "Queue Management", explanation: "The Scheduler page shows queue hierarchy (for Capacity/Fair Scheduler), each queue's configured capacity, used capacity, and maximum capacity. Helps identify resource bottlenecks and queue saturation.", code: `Scheduler page (http://localhost:8088/cluster/scheduler):

Queue: root (100% total capacity)
  ├── default   configured: 40%  used: 35%  max: 100%
  ├── engineering configured: 40%  used: 38%  max: 80%
  └── analytics  configured: 20%  used: 5%   max: 40%

# If a queue shows 100% used → jobs will queue/wait
# Solution: increase queue capacity or add nodes

# Submit to specific queue:
spark-submit --queue engineering --master yarn my_job.py` },
  ],
  keyTakeaways: [
    "YARN ResourceManager UI: http://localhost:8088 — monitor all cluster applications",
    "Applications tab shows running/completed/failed jobs with progress and resource usage",
    "Nodes tab shows NodeManager health, containers, and resource availability per node",
    "Scheduler tab shows queue capacity to diagnose resource contention",
  ],
  practiceQuestions: [
    mcq("yarn-ui-1","What port does the YARN ResourceManager Web UI use?",["9870","9000","8088","50030"],2,"The YARN ResourceManager Web UI runs on port 8088. The NameNode UI is on 9870 and the JobHistory Server UI is on 19888."),
    mcq("yarn-ui-2","What does application state 'ACCEPTED' mean in YARN UI?",["Application completed successfully","Application is waiting for resources to be allocated","Application failed","Application was manually stopped"],1,"ACCEPTED means the application has been submitted and accepted by YARN but is waiting for the ResourceManager to allocate containers to start the ApplicationMaster."),
    mcq("yarn-ui-3","How do you view application logs in YARN from command line?",["hdfs dfs -cat /logs/","yarn logs -applicationId <app-id>","hadoop log <app-id>","mapreduce -logs <app-id>"],1,"yarn logs -applicationId <application_id> retrieves all logs (stdout, stderr) from all containers of a completed application."),
    coding("yarn-c1","Write the YARN command to: 1) list all running apps, 2) kill a specific app, 3) get logs for a completed app.","app_id = 'application_1700000000_0001'\ncmd_list = ''\ncmd_kill = ''\ncmd_logs = ''","app_id = 'application_1700000000_0001'\ncmd_list = 'yarn application -list -appStates RUNNING'\ncmd_kill = f'yarn application -kill {app_id}'\ncmd_logs = f'yarn logs -applicationId {app_id}'"),
  ],
};

const HADOOP_ECOSYSTEM = {
  id: "hadoop-ecosystem", title: "Hadoop Ecosystem Tools",
  courseId: "hadoop", section: "advanced", prev: "yarn-ui", next: null,
  introduction: "The Hadoop ecosystem is a collection of complementary tools built on top of HDFS and YARN. Each tool solves a specific data engineering problem — from SQL queries to NoSQL storage, workflow orchestration, and data ingestion.",
  realWorldAnalogy: { title: "Kitchen Appliances", body: "Hadoop (HDFS+YARN) is the kitchen itself. Hive is the stovetop for cooking (querying) data. HBase is the refrigerator for quick retrieval. Sqoop is the delivery truck bringing in groceries (RDBMS data). Flume is the food processor for continuous input. Oozie is the recipe book and timer." },
  conceptSteps: [
    { step: 1, title: "SQL & Query Tools", explanation: "Hive: SQL-on-Hadoop, translates HiveQL to MapReduce/Tez/Spark jobs. Best for batch analytics on large datasets. Presto/Trino: fast interactive SQL, reads from HDFS/S3/databases without moving data. Pig: dataflow scripting language for ETL pipelines.", code: `# Hive — batch SQL analytics
hive> SELECT dept, SUM(salary) FROM employees GROUP BY dept;
-- Translates to MapReduce/Tez job, runs on cluster

# Presto/Trino — interactive SQL (seconds, not minutes)
presto> SELECT * FROM hive.default.employees LIMIT 10;
-- Reads HDFS directly, no MapReduce translation

# Pig — dataflow scripting
employees = LOAD '/data/employees' USING PigStorage(',');
result = GROUP employees BY dept;
DUMP result;` },
    { step: 2, title: "NoSQL Storage: HBase", explanation: "HBase is a distributed, column-family NoSQL database on top of HDFS. Provides random read/write access in milliseconds — unlike HDFS which is optimized for sequential batch reads. Used for: user profiles, sensor data, time-series, any high-volume random access.", code: `# HBase shell commands
hbase shell

# Create table with column families
create 'users', 'profile', 'activity'

# Insert data (Put)
put 'users', 'user001', 'profile:name', 'Alice'
put 'users', 'user001', 'profile:email', 'alice@example.com'
put 'users', 'user001', 'activity:last_login', '2024-01-15'

# Read data (Get)
get 'users', 'user001'
# Returns row key + all column families

# Scan table
scan 'users', {LIMIT => 10}` },
    { step: 3, title: "Data Ingestion: Sqoop & Flume", explanation: "Sqoop: imports/exports data between relational databases (MySQL, Oracle, PostgreSQL) and HDFS/Hive. Flume: collects and aggregates log data from multiple sources (web servers, apps) and delivers to HDFS in real time.", code: `# Sqoop: Import MySQL table to HDFS
sqoop import \\
  --connect jdbc:mysql://localhost/sales_db \\
  --username root --password secret \\
  --table orders \\
  --target-dir /user/hadoop/orders \\
  --m 4  # 4 parallel mappers

# Sqoop: Export HDFS to MySQL
sqoop export \\
  --connect jdbc:mysql://localhost/results_db \\
  --table aggregated_sales \\
  --export-dir /user/hadoop/results/

# Flume: tail web server logs → HDFS
# flume.conf:
agent.sources = apache_log
agent.sources.apache_log.type = exec
agent.sources.apache_log.command = tail -F /var/log/apache2/access.log
agent.sinks.hdfs_sink.type = hdfs
agent.sinks.hdfs_sink.hdfs.path = /logs/%Y/%m/%d/` },
    { step: 4, title: "Workflow: Oozie & ZooKeeper", explanation: "Oozie: workflow scheduler for Hadoop jobs — defines DAGs of MapReduce/Hive/Pig/Spark actions with time-based or event-based triggers. ZooKeeper: distributed coordination service — provides distributed locks, leader election, and configuration management for distributed systems.", code: `# Oozie workflow (workflow.xml)
<workflow-app name="daily-etl">
  <start to="extract"/>
  <action name="extract">
    <hive><job-xml>hive-config.xml</job-xml>
      <script>extract.hql</script>
    </hive>
    <ok to="transform"/>
    <error to="kill"/>
  </action>
  <action name="transform">
    <spark><master>yarn</master>
      <jar>transform.jar</jar>
    </spark>
    <ok to="end"/>
    <error to="kill"/>
  </action>
  <end name="end"/>
</workflow-app>

# ZooKeeper — distributed coordination
# Used internally by: HBase, Kafka, HDFS HA, YARN HA
# Provides: leader election, distributed locks, service discovery` },
  ],
  keyTakeaways: [
    "Hive provides SQL interface on HDFS; Presto/Trino provides faster interactive SQL",
    "HBase enables random read/write in milliseconds on top of HDFS",
    "Sqoop transfers data between RDBMS and HDFS; Flume streams logs to HDFS",
    "Oozie orchestrates multi-step workflows; ZooKeeper coordinates distributed services",
  ],
  practiceQuestions: [
    mcq("he-1","Which tool provides low-latency random read/write access on top of HDFS?",["Hive","Sqoop","HBase","Flume"],2,"HBase is a NoSQL database on HDFS providing millisecond random access. HDFS itself is optimized for sequential batch reads, not random access."),
    mcq("he-2","Which tool imports data from a relational database (MySQL) into HDFS?",["Flume","Sqoop","Oozie","ZooKeeper"],1,"Sqoop (SQL-to-Hadoop) is specifically designed to transfer data between relational databases and HDFS/Hive using parallel MapReduce jobs."),
    mcq("he-3","What is Oozie used for in the Hadoop ecosystem?",["NoSQL storage","Log ingestion","Workflow scheduling and orchestration of Hadoop jobs","Distributed coordination and locking"],2,"Oozie is a workflow scheduler that defines and runs multi-step Hadoop pipelines (MapReduce, Hive, Pig, Spark) with dependencies, time scheduling, and error handling."),
    coding("he-c1","Match each ecosystem tool to its primary use case.","tools = {\n  'Hive': '',\n  'HBase': '',\n  'Sqoop': '',\n  'Flume': '',\n  'Oozie': '',\n  'ZooKeeper': ''\n}","tools = {\n  'Hive': 'SQL queries on HDFS data (batch analytics)',\n  'HBase': 'Random read/write NoSQL storage on HDFS',\n  'Sqoop': 'Import/export between RDBMS and HDFS',\n  'Flume': 'Real-time log and event collection to HDFS',\n  'Oozie': 'Workflow scheduler for multi-step Hadoop pipelines',\n  'ZooKeeper': 'Distributed coordination, leader election, locking'\n}"),
  ],
};

const HADOOP_REGISTRY = {
  "hadoop::basics::intro-hadoop":     INTRO_HADOOP,
  "hadoop::basics::hdfs":             HDFS,
  "hadoop::basics::hdfs-commands":    HDFS_COMMANDS,
  "hadoop::basics::yarn":             YARN,
  "hadoop::basics::mapreduce":        MAPREDUCE,
  "hadoop::basics::hadoop-setup":     HADOOP_SETUP,
  "hadoop::ui::hdfs-ui":              HDFS_UI,
  "hadoop::ui::yarn-ui":              YARN_UI,
  "hadoop::advanced::hadoop-ecosystem": HADOOP_ECOSYSTEM,
};

export function getHadoopContent(courseId, section, topicId) {
  return HADOOP_REGISTRY[`${courseId}::${section}::${topicId}`] || null;
}
