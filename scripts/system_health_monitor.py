import psutil

CPU_THRESHOLD = 80
MEMORY_THRESHOLD = 80
DISK_THRESHOLD = 80

print("===== System Health Report =====\n")

# CPU Usage
cpu_usage = psutil.cpu_percent(interval=1)
print(f"CPU Usage         : {cpu_usage}%")

# Memory Usage
memory = psutil.virtual_memory()
memory_usage = memory.percent
print(f"Memory Usage      : {memory_usage}%")

# Disk Usage
disk = psutil.disk_usage("/")
disk_usage = disk.percent
print(f"Disk Usage        : {disk_usage}%")

# Running Processes
running_processes = len(psutil.pids())
print(f"Running Processes : {running_processes}")

print("\n===== Health Status =====")

if cpu_usage > CPU_THRESHOLD:
    print(f"WARNING: CPU usage is above {CPU_THRESHOLD}%")

if memory_usage > MEMORY_THRESHOLD:
    print(f"WARNING: Memory usage is above {MEMORY_THRESHOLD}%")

if disk_usage > DISK_THRESHOLD:
    print(f"WARNING: Disk usage is above {DISK_THRESHOLD}%")

if (
    cpu_usage <= CPU_THRESHOLD
    and memory_usage <= MEMORY_THRESHOLD
    and disk_usage <= DISK_THRESHOLD
):
    print("System Status     : HEALTHY")
else:
    print("System Status     : ATTENTION REQUIRED")