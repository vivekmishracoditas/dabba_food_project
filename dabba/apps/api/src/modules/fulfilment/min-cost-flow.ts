/**
 * BE-012 — minimum-cost maximum-flow.
 *
 * Successive shortest paths with Bellman-Ford, which tolerates the negative
 * arc costs used to express preferences such as continuity. At the scale this
 * system runs at — tens of cooks, thousands of boxes — this is comfortably
 * fast and far easier to verify than a faster variant.
 *
 * Costs are integers. Floating point in an optimiser makes runs
 * non-reproducible, and a nightly allocation nobody can reproduce is a
 * nightly allocation nobody can explain to a cook.
 */

interface Edge {
  readonly to: number;
  readonly rev: number;
  capacity: number;
  readonly cost: number;
}

export class MinCostFlow {
  readonly #graph: Edge[][];

  constructor(nodeCount: number) {
    this.#graph = Array.from({ length: nodeCount }, () => []);
  }

  /** Returns a handle that can be asked afterwards how much flowed. */
  addEdge(from: number, to: number, capacity: number, cost: number): () => number {
    if (!Number.isSafeInteger(cost)) throw new Error("Arc costs must be integers");
    if (capacity < 0) throw new Error("Arc capacity must not be negative");

    const forward: Edge = { to, rev: this.#graph[to]?.length ?? 0, capacity, cost };
    const backward: Edge = {
      to: from,
      rev: this.#graph[from]?.length ?? 0,
      capacity: 0,
      cost: -cost,
    };
    this.#graph[from]?.push(forward);
    this.#graph[to]?.push(backward);

    return () => capacity - forward.capacity;
  }

  /** Pushes as much flow as possible, as cheaply as possible. */
  run(source: number, sink: number): { flow: number; cost: number } {
    const n = this.#graph.length;
    let flow = 0;
    let cost = 0;

    for (;;) {
      const dist = new Array<number>(n).fill(Number.POSITIVE_INFINITY);
      const prevNode = new Array<number>(n).fill(-1);
      const prevEdge = new Array<number>(n).fill(-1);
      dist[source] = 0;

      // Bellman-Ford, run to a fixed point.
      for (let pass = 0; pass < n; pass++) {
        let changed = false;
        for (let u = 0; u < n; u++) {
          const du = dist[u];
          if (du === undefined || du === Number.POSITIVE_INFINITY) continue;
          const edges = this.#graph[u];
          if (edges === undefined) continue;
          for (let i = 0; i < edges.length; i++) {
            const e = edges[i];
            if (e === undefined || e.capacity <= 0) continue;
            const candidate = du + e.cost;
            if (candidate < (dist[e.to] ?? Number.POSITIVE_INFINITY)) {
              dist[e.to] = candidate;
              prevNode[e.to] = u;
              prevEdge[e.to] = i;
              changed = true;
            }
          }
        }
        if (!changed) break;
      }

      if (dist[sink] === Number.POSITIVE_INFINITY) break;

      // Widest amount we can push along the path we just found.
      let push = Number.POSITIVE_INFINITY;
      for (let v = sink; v !== source; v = prevNode[v] ?? source) {
        const u = prevNode[v];
        const ei = prevEdge[v];
        if (u === undefined || ei === undefined) break;
        const e = this.#graph[u]?.[ei];
        if (e !== undefined) push = Math.min(push, e.capacity);
      }
      if (push === Number.POSITIVE_INFINITY || push <= 0) break;

      for (let v = sink; v !== source; v = prevNode[v] ?? source) {
        const u = prevNode[v];
        const ei = prevEdge[v];
        if (u === undefined || ei === undefined) break;
        const e = this.#graph[u]?.[ei];
        if (e === undefined) break;
        e.capacity -= push;
        const back = this.#graph[e.to]?.[e.rev];
        if (back !== undefined) back.capacity += push;
      }

      flow += push;
      cost += push * (dist[sink] ?? 0);
    }

    return { flow, cost };
  }
}
