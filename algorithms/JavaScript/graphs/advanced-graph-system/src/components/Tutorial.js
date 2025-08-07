import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Alert,
  AlertTitle,
  Code,
} from '@mui/material';
import {
  PlayArrow as PlayIcon,
  ExpandMore as ExpandMoreIcon,
  CheckCircle as CheckCircleIcon,
  School as SchoolIcon,
  Code as CodeIcon,
  Quiz as QuizIcon,
  Psychology as PsychologyIcon,
} from '@mui/icons-material';

const Tutorial = () => {
  const [selectedTutorial, setSelectedTutorial] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());

  const tutorials = [
    {
      id: 'dijkstra-basics',
      title: "Dijkstra's Algorithm Fundamentals",
      description: 'Learn the basics of shortest path algorithms',
      difficulty: 'Beginner',
      duration: '30 min',
      topics: ['Graph Theory', 'Shortest Path', 'Priority Queues'],
      steps: [
        {
          title: 'Introduction to Shortest Path Problems',
          content: `
            <p>Shortest path algorithms are fundamental in computer science and have countless real-world applications:</p>
            <ul>
              <li><strong>GPS Navigation:</strong> Finding the shortest route between two locations</li>
              <li><strong>Network Routing:</strong> Optimizing data packet paths in networks</li>
              <li><strong>Game AI:</strong> Pathfinding for NPCs and player characters</li>
              <li><strong>Social Networks:</strong> Finding connections between users</li>
            </ul>
            <p>Dijkstra's algorithm, invented by Edsger Dijkstra in 1956, solves the single-source shortest path problem for graphs with non-negative edge weights.</p>
          `,
          code: null,
          interactive: false
        },
        {
          title: 'Algorithm Overview',
          content: `
            <p>Dijkstra's algorithm works by maintaining a set of vertices whose shortest distances from the source are known:</p>
            <ol>
              <li>Initialize distances to all vertices as infinite, except the source (distance 0)</li>
              <li>Create a priority queue with all vertices</li>
              <li>While the queue is not empty:</li>
              <ul>
                <li>Extract the vertex with minimum distance</li>
                <li>Update distances to all its neighbors if a shorter path is found</li>
                <li>Mark the vertex as visited</li>
              </ul>
            </ol>
            <p><strong>Time Complexity:</strong> O((V + E) log V) with a binary heap</p>
            <p><strong>Space Complexity:</strong> O(V)</p>
          `,
          code: `
function dijkstra(graph, start) {
  const distances = new Map();
  const previous = new Map();
  const visited = new Set();
  const pq = new PriorityQueue();
  
  // Initialize distances
  for (let vertex of graph.vertices) {
    distances.set(vertex, vertex === start ? 0 : Infinity);
    pq.enqueue(vertex, distances.get(vertex));
  }
  
  while (!pq.isEmpty()) {
    const current = pq.dequeue();
    
    if (visited.has(current)) continue;
    visited.add(current);
    
    for (let neighbor of graph.getNeighbors(current)) {
      const newDistance = distances.get(current) + graph.getWeight(current, neighbor);
      
      if (newDistance < distances.get(neighbor)) {
        distances.set(neighbor, newDistance);
        previous.set(neighbor, current);
        pq.enqueue(neighbor, newDistance);
      }
    }
  }
  
  return { distances, previous };
}
          `,
          interactive: true
        },
        {
          title: 'Step-by-Step Execution',
          content: `
            <p>Let's trace through Dijkstra's algorithm on a small example:</p>
            <p>Consider a graph with vertices A, B, C, D and edges:</p>
            <ul>
              <li>A → B (weight: 4)</li>
              <li>A → C (weight: 2)</li>
              <li>B → C (weight: 1)</li>
              <li>B → D (weight: 5)</li>
              <li>C → D (weight: 8)</li>
            </ul>
            <p>Starting from vertex A, the algorithm proceeds as follows:</p>
            <ol>
              <li><strong>Initialize:</strong> distances = {A: 0, B: ∞, C: ∞, D: ∞}</li>
              <li><strong>Visit A:</strong> Update B to 4, C to 2</li>
              <li><strong>Visit C:</strong> distances = {A: 0, B: 3, C: 2, D: 10}</li>
              <li><strong>Visit B:</strong> Update D to 8</li>
              <li><strong>Visit D:</strong> Algorithm complete</li>
            </ol>
          `,
          code: null,
          interactive: true
        },
        {
          title: 'Common Pitfalls and Optimizations',
          content: `
            <h3>Common Mistakes:</h3>
            <ul>
              <li><strong>Negative Edges:</strong> Dijkstra's doesn't work with negative edge weights</li>
              <li><strong>Not Using Priority Queue:</strong> Naive implementation is O(V²)</li>
              <li><strong>Processing Visited Nodes:</strong> Can lead to incorrect results</li>
            </ul>
            
            <h3>Optimizations:</h3>
            <ul>
              <li><strong>Bidirectional Search:</strong> Search from both ends simultaneously</li>
              <li><strong>A* Algorithm:</strong> Use heuristics to guide the search</li>
              <li><strong>Fibonacci Heap:</strong> Reduces time complexity to O(E + V log V)</li>
            </ul>
          `,
          code: `
// Bidirectional Dijkstra optimization
function bidirectionalDijkstra(graph, start, end) {
  const forwardSearch = initializeDijkstra(graph, start);
  const backwardSearch = initializeDijkstra(graph, end);
  
  let shortestPath = Infinity;
  
  while (!forwardSearch.pq.isEmpty() && !backwardSearch.pq.isEmpty()) {
    // Alternate between forward and backward search
    const forwardNode = expandNode(forwardSearch);
    const backwardNode = expandNode(backwardSearch);
    
    // Check if searches meet
    if (forwardSearch.visited.has(backwardNode) || 
        backwardSearch.visited.has(forwardNode)) {
      shortestPath = Math.min(shortestPath, 
        forwardSearch.distances.get(backwardNode) + 
        backwardSearch.distances.get(backwardNode));
    }
    
    // Early termination condition
    if (forwardSearch.distances.get(forwardNode) + 
        backwardSearch.distances.get(backwardNode) >= shortestPath) {
      break;
    }
  }
  
  return reconstructPath(forwardSearch, backwardSearch, shortestPath);
}
          `,
          interactive: false
        },
        {
          title: 'Practice Exercise',
          content: `
            <p>Now it's time to practice! Try implementing Dijkstra's algorithm for the following scenario:</p>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 10px 0;">
              <strong>Problem:</strong> You're developing a GPS navigation system. Given a road network with intersections and roads (with travel times), 
              find the fastest route from a starting intersection to a destination.
            </div>
            <p><strong>Your task:</strong></p>
            <ol>
              <li>Implement the algorithm with proper priority queue usage</li>
              <li>Handle the case where no path exists</li>
              <li>Return both the shortest distance and the actual path</li>
              <li>Add comments explaining each major step</li>
            </ol>
          `,
          code: `
// Your implementation here
function findFastestRoute(roadNetwork, start, destination) {
  // TODO: Implement Dijkstra's algorithm
  // Consider edge cases and optimal data structures
  
  return {
    distance: null,
    path: [],
    success: false
  };
}

// Test your implementation
const network = {
  // Define your test graph here
};

console.log(findFastestRoute(network, 'A', 'D'));
          `,
          interactive: true
        }
      ]
    },
    {
      id: 'graph-representations',
      title: 'Graph Representations & Data Structures',
      description: 'Master different ways to represent and store graphs',
      difficulty: 'Intermediate',
      duration: '45 min',
      topics: ['Adjacency Matrix', 'Adjacency List', 'Edge List', 'Performance Trade-offs'],
      steps: [
        {
          title: 'Graph Representation Overview',
          content: `
            <p>Choosing the right graph representation is crucial for algorithm performance. The three main representations are:</p>
            <ul>
              <li><strong>Adjacency Matrix:</strong> 2D array where matrix[i][j] represents edge weight</li>
              <li><strong>Adjacency List:</strong> Array of lists, where each list contains neighbors</li>
              <li><strong>Edge List:</strong> List of all edges with source, destination, and weight</li>
            </ul>
            <p>Each representation has different time/space complexity trade-offs for various operations.</p>
          `,
          code: `
// Adjacency Matrix
const adjMatrix = [
  [0, 4, 2, 0],
  [4, 0, 1, 5],
  [2, 1, 0, 8],
  [0, 5, 8, 0]
];

// Adjacency List
const adjList = {
  0: [{node: 1, weight: 4}, {node: 2, weight: 2}],
  1: [{node: 0, weight: 4}, {node: 2, weight: 1}, {node: 3, weight: 5}],
  2: [{node: 0, weight: 2}, {node: 1, weight: 1}, {node: 3, weight: 8}],
  3: [{node: 1, weight: 5}, {node: 2, weight: 8}]
};

// Edge List
const edgeList = [
  {from: 0, to: 1, weight: 4},
  {from: 0, to: 2, weight: 2},
  {from: 1, to: 2, weight: 1},
  {from: 1, to: 3, weight: 5},
  {from: 2, to: 3, weight: 8}
];
          `,
          interactive: true
        }
      ]
    },
    {
      id: 'advanced-algorithms',
      title: 'Advanced Graph Algorithms',
      description: 'Explore complex algorithms like network flow and matching',
      difficulty: 'Advanced',
      duration: '60 min',
      topics: ['Network Flow', 'Bipartite Matching', 'Strongly Connected Components'],
      steps: [
        {
          title: 'Introduction to Network Flow',
          content: `
            <p>Network flow problems model the movement of items through a network with capacity constraints:</p>
            <ul>
              <li><strong>Maximum Flow:</strong> Find the maximum amount of flow from source to sink</li>
              <li><strong>Minimum Cut:</strong> Find the minimum capacity cut separating source and sink</li>
              <li><strong>Applications:</strong> Traffic routing, supply chains, image segmentation</li>
            </ul>
            <p>The Ford-Fulkerson method is the foundation for many flow algorithms.</p>
          `,
          code: `
function maxFlow(graph, source, sink) {
  let totalFlow = 0;
  const residualGraph = createResidualGraph(graph);
  
  while (true) {
    const path = findAugmentingPath(residualGraph, source, sink);
    if (!path) break;
    
    const pathFlow = getPathFlow(path, residualGraph);
    updateResidualGraph(residualGraph, path, pathFlow);
    totalFlow += pathFlow;
  }
  
  return totalFlow;
}
          `,
          interactive: true
        }
      ]
    }
  ];

  const difficultyColors = {
    'Beginner': '#4caf50',
    'Intermediate': '#ff9800',
    'Advanced': '#f44336'
  };

  const handleTutorialSelect = (tutorial) => {
    setSelectedTutorial(tutorial);
    setActiveStep(0);
    setCompletedSteps(new Set());
  };

  const handleNext = () => {
    setCompletedSteps(prev => new Set([...prev, activeStep]));
    setActiveStep(prev => prev + 1);
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const handleStepComplete = (stepIndex) => {
    setCompletedSteps(prev => new Set([...prev, stepIndex]));
  };

  if (!selectedTutorial) {
    return (
      <Box>
        <Typography variant="h4" component="h1" gutterBottom sx={{ color: 'white', fontWeight: 600 }}>
          Interactive Algorithm Tutorials
        </Typography>
        
        <Typography variant="subtitle1" color="text.secondary" paragraph>
          Learn graph algorithms through hands-on tutorials with interactive examples and coding exercises.
        </Typography>

        <Grid container spacing={3}>
          {tutorials.map((tutorial) => (
            <Grid item xs={12} md={6} lg={4} key={tutorial.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                    <SchoolIcon sx={{ fontSize: 32, color: '#667eea' }} />
                    <Chip
                      label={tutorial.difficulty}
                      size="small"
                      sx={{
                        backgroundColor: difficultyColors[tutorial.difficulty],
                        color: 'white',
                        fontWeight: 'bold'
                      }}
                    />
                  </Box>
                  
                  <Typography variant="h6" component="h2" gutterBottom>
                    {tutorial.title}
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {tutorial.description}
                  </Typography>
                  
                  <Box mb={2}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Duration: {tutorial.duration}
                    </Typography>
                    <Box display="flex" flexWrap="wrap" gap={0.5}>
                      {tutorial.topics.map((topic, index) => (
                        <Chip
                          key={index}
                          label={topic}
                          size="small"
                          variant="outlined"
                        />
                      ))}
                    </Box>
                  </Box>
                </CardContent>
                
                <CardActions>
                  <Button
                    variant="contained"
                    fullWidth
                    startIcon={<PlayIcon />}
                    onClick={() => handleTutorialSelect(tutorial)}
                    sx={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}
                  >
                    Start Tutorial
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Learning Path Recommendations */}
        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              <PsychologyIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
              Recommended Learning Path
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Alert severity="info">
                  <AlertTitle>Beginner Path</AlertTitle>
                  Start with graph representations and basic traversal algorithms (BFS, DFS), then move to shortest path algorithms.
                </Alert>
              </Grid>
              <Grid item xs={12} md={4}>
                <Alert severity="warning">
                  <AlertTitle>Intermediate Path</AlertTitle>
                  Master shortest path algorithms, then explore minimum spanning trees and topological sorting.
                </Alert>
              </Grid>
              <Grid item xs={12} md={4}>
                <Alert severity="error">
                  <AlertTitle>Advanced Path</AlertTitle>
                  Dive into network flow, bipartite matching, and specialized algorithms for specific problem domains.
                </Alert>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" alignItems="center" mb={3}>
        <Button 
          onClick={() => setSelectedTutorial(null)}
          sx={{ mr: 2 }}
        >
          ← Back to Tutorials
        </Button>
        <Typography variant="h4" component="h1" sx={{ color: 'white', fontWeight: 600 }}>
          {selectedTutorial.title}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Progress
              </Typography>
              <Box mb={2}>
                <Typography variant="body2" color="text.secondary">
                  {completedSteps.size} of {selectedTutorial.steps.length} steps completed
                </Typography>
              </Box>
              
              <List dense>
                {selectedTutorial.steps.map((step, index) => (
                  <ListItem key={index} button onClick={() => setActiveStep(index)}>
                    <ListItemIcon>
                      {completedSteps.has(index) ? (
                        <CheckCircleIcon color="success" />
                      ) : (
                        <SchoolIcon color={activeStep === index ? 'primary' : 'disabled'} />
                      )}
                    </ListItemIcon>
                    <ListItemText 
                      primary={step.title}
                      primaryTypographyProps={{
                        color: activeStep === index ? 'primary' : 'inherit',
                        fontWeight: activeStep === index ? 'bold' : 'normal'
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={9}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                {selectedTutorial.steps[activeStep]?.title}
              </Typography>
              
              <Box 
                dangerouslySetInnerHTML={{ 
                  __html: selectedTutorial.steps[activeStep]?.content 
                }}
                sx={{ mb: 3 }}
              />

              {selectedTutorial.steps[activeStep]?.code && (
                <Paper sx={{ p: 2, mb: 3, backgroundColor: '#1e1e1e' }}>
                  <Typography variant="body2" component="pre" sx={{ 
                    color: '#f8f8f2',
                    fontFamily: 'monospace',
                    overflow: 'auto',
                    whiteSpace: 'pre-wrap'
                  }}>
                    {selectedTutorial.steps[activeStep].code}
                  </Typography>
                </Paper>
              )}

              {selectedTutorial.steps[activeStep]?.interactive && (
                <Alert severity="info" sx={{ mb: 3 }}>
                  <AlertTitle>
                    <CodeIcon sx={{ mr: 1 }} />
                    Interactive Exercise
                  </AlertTitle>
                  Try implementing this algorithm in the Graph Visualizer to see it in action!
                </Alert>
              )}

              <Box display="flex" justifyContent="space-between">
                <Button 
                  onClick={handleBack}
                  disabled={activeStep === 0}
                >
                  Previous
                </Button>
                
                <Box display="flex" gap={1}>
                  <Button 
                    variant="outlined"
                    onClick={() => handleStepComplete(activeStep)}
                    disabled={completedSteps.has(activeStep)}
                  >
                    Mark Complete
                  </Button>
                  
                  <Button 
                    variant="contained"
                    onClick={handleNext}
                    disabled={activeStep === selectedTutorial.steps.length - 1}
                    sx={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}
                  >
                    Next
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Tutorial;