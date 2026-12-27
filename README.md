# Ember Vault

A procedural dungeon puzzle from MKS Entertainment. Open index.html with maze.js beside it. Use arrows, swipes or the on-screen controls. Collect three crystals and reach the teal gate. H reveals the next step. N generates the next vault.

## Generation and navigation

A seeded iterative depth-first traversal carves 100 rooms and 99 corridors. Each new room connects to exactly one previously visited room. The remaining stack lets the generator backtrack without recursion. The hint system uses breadth-first search to route to the closest remaining crystal, then the exit. It does not optimize the entire collection order.

## Test

Run node test.cjs with Node 22 or newer. The suite checks deterministic layouts, movement blocking and completion by following hints across seeds 1 through 200.
