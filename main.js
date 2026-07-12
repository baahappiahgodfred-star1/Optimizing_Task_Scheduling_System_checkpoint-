// tasks array
let tasks = [
    { name: "Task1", start: 1, end: 3, priority: "High" },
    { name: "Task2", start: 2, end: 5, priority: "Medium" },
    { name: "Task3", start: 6, end: 8, priority: "Low" },
    { name: "Task4", start: 4, end: 7, priority: "High" }
  ];
  
  
  // sort by start time
  function sortTasks(arr) {
    return arr.sort((a, b) => a.start - b.start);
  }
  
  
  // group by priority
  function groupByPriority(arr) {
    let map = {};
  
    for (let t of arr) {
      if (!map[t.priority]) {
        map[t.priority] = [];
      }
      map[t.priority].push(t);
    }
  
    return map;
  }
  
  
  // detect overlapping tasks
  function findOverlaps(arr) {
    let sorted = sortTasks([...arr]);
    let overlaps = [];
  
    for (let i = 0; i < sorted.length - 1; i++) {
      let current = sorted[i];
      let next = sorted[i + 1];
  
      if (current.end > next.start) {
        overlaps.push([current.name, next.name]);
      }
    }
  
    return overlaps;
  }
  
  
  // estimate memory
  function estimateMemory(arr) {
    // simple estimation 
    return arr.length * 50; // bytes approx
  }
  
  
  console.log("Sorted:");
  console.log(sortTasks([...tasks]));
  
  console.log("\nGrouped:");
  console.log(groupByPriority(tasks));
  
  console.log("\nOverlaps:");
  console.log(findOverlaps(tasks));
  
  console.log("\nMemory estimate:");
  console.log(estimateMemory(tasks), "bytes");
  
  
  // ===== COMPLEXITY NOTES =====
  // sort: O(n log n)
  // grouping: O(n)
  // overlap check: O(n)
  // memory: O(1)