# Day 9 – Linux Troubleshooting
## Context: Recipe Planning App

### 1. Project Overview
Created a simple Recipe Planner API using Node.js.
It provides recipes, grocery lists, and ingredient substitutions.

### 2. Five Commands Used

1. `ps aux` – Inspected running processes.
2. `df -h` – Checked disk space. C: had 95% usage and 8.7 GB available.
3. `netstat -ano | findstr :3000` – Checked port 3000 and identified PID 29860.
4. `ls -l src/server.js` – Inspected file permissions.
5. `cat logs/service.log` – Inspected the verification log.

Note: Git Bash was used on Windows. The netstat command used Windows networking tools to identify the process occupying the port.

### 3. Port Conflict Troubleshooting

Problem:
The Recipe Planner server could not start another instance on port 3000.

Error:
EADDRINUSE – Address already in use.

Investigation:
- Found port 3000 in LISTENING state.
- Identified PID 29860.
- Confirmed that PID belonged to node.exe.

Root Cause:
The first Recipe Planner server was already using port 3000.

Solution:
Stopped the first server using Ctrl + C.
Started the second server again on port 3000.

Result:
The second server started successfully.

### 4. API Verification

| Method | Endpoint | Purpose |
| GET | /recipes | Display available recipes |
| GET | /grocery-list | Display combined ingredients |
| GET | /substitutions | Display ingredient alternatives |

All three endpoints returned the expected JSON responses.

### 5. Application Flow

User
  |
  v
Recipe Planner API (Port 3000)
  |
  +---- GET /recipes
  |
  +---- GET /grocery-list
  |
  +---- GET /substitutions
  |
  v
JSON Response

### 6. Example API Request

GET http://127.0.0.1:3000/grocery-list

Example response:

{
  "groceryList": [
    "Flour",
    "Milk",
    "Eggs",
    "Pasta",
    "Tomatoes",
    "Cheese"
  ]
}

### 7. Logs and Evidence

Created and inspected logs/service.log.

The file contains a manually written verification record confirming that the Recipe Planner API was tested on port 3000.

Verified:
- /recipes – Working
- /grocery-list – Working
- /substitutions – Working
- Port 3000 – Conflict resolved

### 8. Conclusion

This task demonstrated process inspection, disk monitoring,
port troubleshooting, file permission inspection, and log checking
for a Recipe Planner application.
