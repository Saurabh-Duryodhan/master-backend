// DB Indexes and Query Execution

// Definition:
// An index is an auxiliary data structure that helps the database locate rows without scanning the entire table.
// The win depends on selective, access pattern, index pattern, query shape and what the optimizer decides is cheapest.


// Key points to keep in mind:

// 1) Indexes reduces the number of rows scanned.
// Helps speed up SELECT, JOIN, ORDER BY, GROUP BY.
// Too many indexes can slow down INSERT/UPDATE/DELETE
// Composite indexes follow the leftmost-prefix rule. 
