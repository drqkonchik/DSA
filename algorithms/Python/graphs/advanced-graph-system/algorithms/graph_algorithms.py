"""
Advanced Graph Algorithms Implementation
=======================================

Comprehensive collection of graph algorithms with performance optimization,
step-by-step execution tracking, and real-world applications.
"""

import heapq
import networkx as nx
import numpy as np
from typing import Dict, List, Tuple, Optional, Any, Set
from dataclasses import dataclass
from collections import defaultdict, deque
import time
import logging

logger = logging.getLogger(__name__)

@dataclass
class AlgorithmStep:
    """Represents a single step in algorithm execution"""
    step_type: str
    node_id: Optional[int] = None
    edge: Optional[Tuple[int, int]] = None
    distance: Optional[float] = None
    message: str = ""
    data: Dict[str, Any] = None

@dataclass
class AlgorithmResult:
    """Result of algorithm execution"""
    success: bool
    steps: List[AlgorithmStep]
    result_data: Dict[str, Any]
    execution_time: float
    memory_usage: float
    complexity_analysis: Dict[str, str]

class GraphAlgorithms:
    """Advanced graph algorithms with step-by-step execution tracking"""
    
    def __init__(self, graph: nx.Graph):
        self.graph = graph
        self.steps = []
        self.start_time = 0
        
    def _add_step(self, step_type: str, **kwargs):
        """Add a step to the execution trace"""
        step = AlgorithmStep(step_type=step_type, **kwargs)
        self.steps.append(step)
        logger.debug(f"Algorithm step: {step_type} - {step.message}")
    
    def dijkstra_shortest_path(self, start: int, end: int) -> AlgorithmResult:
        """
        Dijkstra's shortest path algorithm with step-by-step execution.
        
        Time Complexity: O((V + E) log V)
        Space Complexity: O(V)
        """
        self.start_time = time.time()
        self.steps = []
        
        # Initialize distances and previous nodes
        distances = {node: float('inf') for node in self.graph.nodes()}
        distances[start] = 0
        previous = {node: None for node in self.graph.nodes()}
        visited = set()
        
        # Priority queue: (distance, node)
        pq = [(0, start)]
        
        self._add_step("initialize", message=f"Starting Dijkstra from node {start} to {end}")
        
        while pq:
            current_distance, current_node = heapq.heappop(pq)
            
            if current_node in visited:
                continue
                
            visited.add(current_node)
            self._add_step("visit", node_id=current_node, distance=current_distance,
                         message=f"Visiting node {current_node} with distance {current_distance}")
            
            if current_node == end:
                break
            
            # Check all neighbors
            for neighbor in self.graph.neighbors(current_node):
                if neighbor not in visited:
                    edge_weight = self.graph[current_node][neighbor].get('weight', 1)
                    new_distance = current_distance + edge_weight
                    
                    if new_distance < distances[neighbor]:
                        distances[neighbor] = new_distance
                        previous[neighbor] = current_node
                        heapq.heappush(pq, (new_distance, neighbor))
                        
                        self._add_step("update", node_id=neighbor, distance=new_distance,
                                     edge=(current_node, neighbor),
                                     message=f"Updated distance to node {neighbor}: {new_distance}")
        
        # Reconstruct path
        path = []
        current = end
        while current is not None:
            path.append(current)
            current = previous[current]
        path.reverse()
        
        execution_time = time.time() - self.start_time
        
        return AlgorithmResult(
            success=distances[end] != float('inf'),
            steps=self.steps,
            result_data={
                'path': path,
                'distance': distances[end],
                'distances': distances,
                'previous': previous
            },
            execution_time=execution_time,
            memory_usage=len(distances) * 8,  # Approximate
            complexity_analysis={
                'time': 'O((V + E) log V)',
                'space': 'O(V)',
                'nodes_visited': len(visited),
                'edges_relaxed': len([s for s in self.steps if s.step_type == 'update'])
            }
        )
    
    def a_star_search(self, start: int, end: int, heuristic_func=None) -> AlgorithmResult:
        """
        A* search algorithm with customizable heuristic function.
        
        Time Complexity: O(b^d) where b is branching factor, d is depth
        Space Complexity: O(b^d)
        """
        self.start_time = time.time()
        self.steps = []
        
        if heuristic_func is None:
            # Default Euclidean distance heuristic
            def heuristic_func(node1, node2):
                try:
                    pos1 = self.graph.nodes[node1].get('pos', (0, 0))
                    pos2 = self.graph.nodes[node2].get('pos', (0, 0))
                    return np.sqrt((pos1[0] - pos2[0])**2 + (pos1[1] - pos2[1])**2)
                except:
                    return 0
        
        # Initialize data structures
        open_set = [(0, start)]
        came_from = {}
        g_score = defaultdict(lambda: float('inf'))
        g_score[start] = 0
        f_score = defaultdict(lambda: float('inf'))
        f_score[start] = heuristic_func(start, end)
        
        self._add_step("initialize", message=f"Starting A* search from {start} to {end}")
        
        while open_set:
            current_f, current = heapq.heappop(open_set)
            
            self._add_step("visit", node_id=current, distance=g_score[current],
                         message=f"Exploring node {current} (f={current_f:.2f}, g={g_score[current]:.2f})")
            
            if current == end:
                # Reconstruct path
                path = []
                while current in came_from:
                    path.append(current)
                    current = came_from[current]
                path.append(start)
                path.reverse()
                
                execution_time = time.time() - self.start_time
                
                return AlgorithmResult(
                    success=True,
                    steps=self.steps,
                    result_data={
                        'path': path,
                        'distance': g_score[end],
                        'nodes_explored': len([s for s in self.steps if s.step_type == 'visit'])
                    },
                    execution_time=execution_time,
                    memory_usage=len(g_score) * 8,
                    complexity_analysis={
                        'time': 'O(b^d)',
                        'space': 'O(b^d)',
                        'heuristic_calls': len(self.steps)
                    }
                )
            
            for neighbor in self.graph.neighbors(current):
                tentative_g = g_score[current] + self.graph[current][neighbor].get('weight', 1)
                
                if tentative_g < g_score[neighbor]:
                    came_from[neighbor] = current
                    g_score[neighbor] = tentative_g
                    f_score[neighbor] = tentative_g + heuristic_func(neighbor, end)
                    heapq.heappush(open_set, (f_score[neighbor], neighbor))
                    
                    self._add_step("update", node_id=neighbor, distance=tentative_g,
                                 edge=(current, neighbor),
                                 message=f"Updated node {neighbor}: g={tentative_g:.2f}, f={f_score[neighbor]:.2f}")
        
        execution_time = time.time() - self.start_time
        return AlgorithmResult(
            success=False,
            steps=self.steps,
            result_data={'path': [], 'distance': float('inf')},
            execution_time=execution_time,
            memory_usage=len(g_score) * 8,
            complexity_analysis={'time': 'O(b^d)', 'space': 'O(b^d)'}
        )
    
    def kruskal_mst(self) -> AlgorithmResult:
        """
        Kruskal's Minimum Spanning Tree algorithm.
        
        Time Complexity: O(E log E)
        Space Complexity: O(V)
        """
        self.start_time = time.time()
        self.steps = []
        
        # Get all edges and sort by weight
        edges = []
        for u, v, data in self.graph.edges(data=True):
            weight = data.get('weight', 1)
            edges.append((weight, u, v))
        
        edges.sort()
        self._add_step("initialize", message=f"Sorted {len(edges)} edges by weight")
        
        # Union-Find data structure
        parent = {node: node for node in self.graph.nodes()}
        rank = {node: 0 for node in self.graph.nodes()}
        
        def find(x):
            if parent[x] != x:
                parent[x] = find(parent[x])
            return parent[x]
        
        def union(x, y):
            px, py = find(x), find(y)
            if px == py:
                return False
            if rank[px] < rank[py]:
                px, py = py, px
            parent[py] = px
            if rank[px] == rank[py]:
                rank[px] += 1
            return True
        
        mst_edges = []
        total_weight = 0
        
        for weight, u, v in edges:
            self._add_step("consider", edge=(u, v), distance=weight,
                         message=f"Considering edge ({u}, {v}) with weight {weight}")
            
            if union(u, v):
                mst_edges.append((u, v, weight))
                total_weight += weight
                self._add_step("accept", edge=(u, v), distance=weight,
                             message=f"Added edge ({u}, {v}) to MST")
                
                if len(mst_edges) == len(self.graph.nodes()) - 1:
                    break
            else:
                self._add_step("reject", edge=(u, v), distance=weight,
                             message=f"Rejected edge ({u}, {v}) - would create cycle")
        
        execution_time = time.time() - self.start_time
        
        return AlgorithmResult(
            success=len(mst_edges) == len(self.graph.nodes()) - 1,
            steps=self.steps,
            result_data={
                'mst_edges': mst_edges,
                'total_weight': total_weight,
                'num_components': len(set(find(node) for node in self.graph.nodes()))
            },
            execution_time=execution_time,
            memory_usage=len(parent) * 8,
            complexity_analysis={
                'time': 'O(E log E)',
                'space': 'O(V)',
                'edges_considered': len(edges),
                'edges_accepted': len(mst_edges)
            }
        )
    
    def floyd_warshall_all_pairs(self) -> AlgorithmResult:
        """
        Floyd-Warshall algorithm for all-pairs shortest paths.
        
        Time Complexity: O(V³)
        Space Complexity: O(V²)
        """
        self.start_time = time.time()
        self.steps = []
        
        nodes = list(self.graph.nodes())
        n = len(nodes)
        node_to_idx = {node: i for i, node in enumerate(nodes)}
        
        # Initialize distance matrix
        dist = [[float('inf')] * n for _ in range(n)]
        
        # Distance from node to itself is 0
        for i in range(n):
            dist[i][i] = 0
        
        # Set initial distances for edges
        for u, v, data in self.graph.edges(data=True):
            i, j = node_to_idx[u], node_to_idx[v]
            weight = data.get('weight', 1)
            dist[i][j] = weight
            if not self.graph.is_directed():
                dist[j][i] = weight
        
        self._add_step("initialize", message=f"Initialized {n}x{n} distance matrix")
        
        # Floyd-Warshall algorithm
        for k in range(n):
            self._add_step("iteration", node_id=nodes[k],
                         message=f"Using node {nodes[k]} as intermediate vertex")
            
            for i in range(n):
                for j in range(n):
                    if dist[i][k] + dist[k][j] < dist[i][j]:
                        old_dist = dist[i][j]
                        dist[i][j] = dist[i][k] + dist[k][j]
                        
                        self._add_step("update", 
                                     edge=(nodes[i], nodes[j]),
                                     distance=dist[i][j],
                                     message=f"Updated distance {nodes[i]} → {nodes[j]}: {old_dist} → {dist[i][j]} via {nodes[k]}")
        
        execution_time = time.time() - self.start_time
        
        # Convert result back to node names
        result_distances = {}
        for i, u in enumerate(nodes):
            result_distances[u] = {}
            for j, v in enumerate(nodes):
                result_distances[u][v] = dist[i][j] if dist[i][j] != float('inf') else None
        
        return AlgorithmResult(
            success=True,
            steps=self.steps,
            result_data={
                'distances': result_distances,
                'matrix_size': n,
                'has_negative_cycle': any(dist[i][i] < 0 for i in range(n))
            },
            execution_time=execution_time,
            memory_usage=n * n * 8,
            complexity_analysis={
                'time': 'O(V³)',
                'space': 'O(V²)',
                'iterations': n,
                'comparisons': n ** 3
            }
        )
    
    def ford_fulkerson_max_flow(self, source: int, sink: int) -> AlgorithmResult:
        """
        Ford-Fulkerson algorithm for maximum flow.
        
        Time Complexity: O(E × max_flow)
        Space Complexity: O(V²)
        """
        self.start_time = time.time()
        self.steps = []
        
        # Create residual graph
        residual = defaultdict(lambda: defaultdict(int))
        for u, v, data in self.graph.edges(data=True):
            capacity = data.get('capacity', data.get('weight', 1))
            residual[u][v] = capacity
            if not self.graph.is_directed():
                residual[v][u] = capacity
        
        self._add_step("initialize", message=f"Created residual graph with source {source} and sink {sink}")
        
        def bfs_find_path():
            """Find augmenting path using BFS"""
            visited = set()
            queue = deque([(source, [source])])
            
            while queue:
                node, path = queue.popleft()
                if node in visited:
                    continue
                visited.add(node)
                
                if node == sink:
                    return path
                
                for neighbor in residual[node]:
                    if neighbor not in visited and residual[node][neighbor] > 0:
                        queue.append((neighbor, path + [neighbor]))
            
            return None
        
        max_flow = 0
        flow_paths = []
        
        while True:
            # Find augmenting path
            path = bfs_find_path()
            if not path:
                break
            
            # Find minimum capacity along the path
            path_flow = float('inf')
            for i in range(len(path) - 1):
                u, v = path[i], path[i + 1]
                path_flow = min(path_flow, residual[u][v])
            
            self._add_step("augment", 
                         message=f"Found augmenting path: {' → '.join(map(str, path))} with flow {path_flow}")
            
            # Update residual capacities
            for i in range(len(path) - 1):
                u, v = path[i], path[i + 1]
                residual[u][v] -= path_flow
                residual[v][u] += path_flow
            
            max_flow += path_flow
            flow_paths.append({'path': path, 'flow': path_flow})
        
        execution_time = time.time() - self.start_time
        
        return AlgorithmResult(
            success=True,
            steps=self.steps,
            result_data={
                'max_flow': max_flow,
                'flow_paths': flow_paths,
                'residual_graph': dict(residual)
            },
            execution_time=execution_time,
            memory_usage=len(residual) * len(residual) * 8,
            complexity_analysis={
                'time': 'O(E × max_flow)',
                'space': 'O(V²)',
                'augmenting_paths': len(flow_paths)
            }
        )