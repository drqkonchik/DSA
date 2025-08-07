import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
} from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import { CompareArrows, PlayArrow, Assessment } from '@mui/icons-material';

const AlgorithmComparison = () => {
  const [selectedAlgorithms, setSelectedAlgorithms] = useState(['dijkstra', 'astar']);
  const [graphSizes, setGraphSizes] = useState([10, 25, 50, 100, 250]);
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState(null);
  const [currentTest, setCurrentTest] = useState('');

  const algorithms = [
    { 
      id: 'dijkstra', 
      name: "Dijkstra's Algorithm", 
      category: 'shortest-path',
      complexity: 'O((V + E) log V)',
      description: 'Guaranteed shortest path, works with non-negative weights'
    },
    { 
      id: 'astar', 
      name: 'A* Search', 
      category: 'shortest-path',
      complexity: 'O(b^d)',
      description: 'Heuristic search, faster when good heuristic available'
    },
    { 
      id: 'bellman-ford', 
      name: 'Bellman-Ford', 
      category: 'shortest-path',
      complexity: 'O(VE)',
      description: 'Handles negative weights, detects negative cycles'
    },
    { 
      id: 'floyd-warshall', 
      name: 'Floyd-Warshall', 
      category: 'all-pairs',
      complexity: 'O(V³)',
      description: 'All-pairs shortest paths, dense graphs'
    },
    { 
      id: 'kruskal', 
      name: "Kruskal's MST", 
      category: 'mst',
      complexity: 'O(E log E)',
      description: 'Minimum spanning tree using edge sorting'
    },
    { 
      id: 'prim', 
      name: "Prim's MST", 
      category: 'mst',
      complexity: 'O((V + E) log V)',
      description: 'Minimum spanning tree using vertex growing'
    },
  ];

  const categories = {
    'shortest-path': 'Shortest Path',
    'all-pairs': 'All-Pairs Shortest Path',
    'mst': 'Minimum Spanning Tree',
  };

  // Mock performance data generation
  const generateMockResults = () => {
    const data = {};
    
    selectedAlgorithms.forEach(algId => {
      const algorithm = algorithms.find(a => a.id === algId);
      data[algId] = {
        name: algorithm.name,
        executionTimes: [],
        memoryUsage: [],
        complexity: algorithm.complexity,
        category: algorithm.category
      };
      
      graphSizes.forEach(size => {
        // Simulate different complexity curves
        let executionTime, memoryUsage;
        
        switch (algId) {
          case 'dijkstra':
            executionTime = (size + size * Math.log(size)) * Math.random() * 0.1 + 0.05;
            memoryUsage = size * 8 + Math.random() * 100;
            break;
          case 'astar':
            executionTime = Math.pow(2, Math.log2(size) * 0.8) * Math.random() * 0.1 + 0.03;
            memoryUsage = Math.pow(2, Math.log2(size) * 0.8) * 8 + Math.random() * 100;
            break;
          case 'floyd-warshall':
            executionTime = Math.pow(size, 2.8) * 0.0001 + Math.random() * 0.1;
            memoryUsage = size * size * 8 + Math.random() * 200;
            break;
          case 'kruskal':
            const edges = size * (size - 1) / 4; // Approximate edge count
            executionTime = edges * Math.log(edges) * 0.0001 + Math.random() * 0.05;
            memoryUsage = size * 16 + Math.random() * 80;
            break;
          default:
            executionTime = size * Math.log(size) * 0.01 + Math.random() * 0.1;
            memoryUsage = size * 10 + Math.random() * 100;
        }
        
        data[algId].executionTimes.push({
          graphSize: size,
          time: Number(executionTime.toFixed(3)),
          memory: Number(memoryUsage.toFixed(1))
        });
        
        data[algId].memoryUsage.push({
          graphSize: size,
          memory: Number(memoryUsage.toFixed(1))
        });
      });
    });
    
    return data;
  };

  const runComparison = async () => {
    setIsRunning(true);
    setResults(null);
    
    // Simulate progressive testing
    for (let i = 0; i < graphSizes.length; i++) {
      setCurrentTest(`Testing graph size: ${graphSizes[i]} nodes`);
      await new Promise(resolve => setTimeout(resolve, 800));
    }
    
    setCurrentTest('Analyzing results...');
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockResults = generateMockResults();
    setResults(mockResults);
    setIsRunning(false);
    setCurrentTest('');
  };

  // Prepare chart data
  const getChartData = () => {
    if (!results) return [];
    
    return graphSizes.map(size => {
      const dataPoint = { graphSize: size };
      selectedAlgorithms.forEach(algId => {
        const algData = results[algId].executionTimes.find(d => d.graphSize === size);
        dataPoint[algId] = algData ? algData.time : 0;
        dataPoint[`${algId}_memory`] = algData ? algData.memory : 0;
      });
      return dataPoint;
    });
  };

  const getRadarData = () => {
    if (!results) return [];
    
    const metrics = ['Speed', 'Memory Efficiency', 'Scalability', 'Versatility', 'Accuracy'];
    
    return selectedAlgorithms.map(algId => {
      const algorithm = algorithms.find(a => a.id === algId);
      const avgTime = results[algId].executionTimes.reduce((sum, d) => sum + d.time, 0) / results[algId].executionTimes.length;
      const avgMemory = results[algId].memoryUsage.reduce((sum, d) => sum + d.memory, 0) / results[algId].memoryUsage.length;
      
      // Mock scoring based on algorithm characteristics
      const scores = {
        dijkstra: { Speed: 75, 'Memory Efficiency': 80, Scalability: 70, Versatility: 85, Accuracy: 100 },
        astar: { Speed: 90, 'Memory Efficiency': 75, Scalability: 60, Versatility: 80, Accuracy: 100 },
        'floyd-warshall': { Speed: 40, 'Memory Efficiency': 30, Scalability: 20, Versatility: 95, Accuracy: 100 },
        kruskal: { Speed: 85, 'Memory Efficiency': 90, Scalability: 85, Versatility: 60, Accuracy: 100 },
        prim: { Speed: 80, 'Memory Efficiency': 85, Scalability: 80, Versatility: 60, Accuracy: 100 },
      };
      
      return {
        algorithm: algorithm.name,
        ...scores[algId] || { Speed: 70, 'Memory Efficiency': 70, Scalability: 70, Versatility: 70, Accuracy: 100 }
      };
    });
  };

  const algorithmColors = {
    dijkstra: '#667eea',
    astar: '#f093fb',
    'bellman-ford': '#4facfe',
    'floyd-warshall': '#43e97b',
    kruskal: '#fa709a',
    prim: '#ffecd2',
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: 'white', fontWeight: 600 }}>
        Algorithm Performance Comparison
      </Typography>
      
      <Typography variant="subtitle1" color="text.secondary" paragraph>
        Compare the performance characteristics of different graph algorithms across various graph sizes and structures.
      </Typography>

      {/* Algorithm Selection */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Select Algorithms to Compare
          </Typography>
          
          <Grid container spacing={2} mb={2}>
            {Object.entries(categories).map(([categoryId, categoryName]) => (
              <Grid item xs={12} md={4} key={categoryId}>
                <Typography variant="subtitle2" gutterBottom>
                  {categoryName}
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={1}>
                  {algorithms.filter(alg => alg.category === categoryId).map(algorithm => (
                    <Chip
                      key={algorithm.id}
                      label={algorithm.name}
                      color={selectedAlgorithms.includes(algorithm.id) ? 'primary' : 'default'}
                      onClick={() => {
                        if (selectedAlgorithms.includes(algorithm.id)) {
                          setSelectedAlgorithms(prev => prev.filter(id => id !== algorithm.id));
                        } else if (selectedAlgorithms.length < 4) {
                          setSelectedAlgorithms(prev => [...prev, algorithm.id]);
                        }
                      }}
                      sx={{
                        cursor: 'pointer',
                        '&:hover': { transform: 'scale(1.05)' }
                      }}
                    />
                  ))}
                </Box>
              </Grid>
            ))}
          </Grid>

          <Box display="flex" gap={2} alignItems="center">
            <Button
              variant="contained"
              startIcon={<PlayArrow />}
              onClick={runComparison}
              disabled={isRunning || selectedAlgorithms.length < 2}
              sx={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}
            >
              Run Comparison
            </Button>
            
            {isRunning && (
              <Box display="flex" alignItems="center" gap={1}>
                <CircularProgress size={20} />
                <Typography variant="body2" color="text.secondary">
                  {currentTest}
                </Typography>
              </Box>
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Results */}
      {results && (
        <Grid container spacing={3}>
          {/* Execution Time Chart */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Execution Time vs Graph Size
                </Typography>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={getChartData()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="graphSize" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [`${value}ms`, algorithms.find(a => a.id === name)?.name]} />
                    <Legend />
                    {selectedAlgorithms.map(algId => (
                      <Line
                        key={algId}
                        type="monotone"
                        dataKey={algId}
                        stroke={algorithmColors[algId]}
                        strokeWidth={3}
                        name={algorithms.find(a => a.id === algId)?.name}
                      />
                    ))}
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Memory Usage Chart */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Memory Usage vs Graph Size
                </Typography>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={getChartData()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="graphSize" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [`${value}KB`, algorithms.find(a => a.id === name.replace('_memory', ''))?.name]} />
                    <Legend />
                    {selectedAlgorithms.map(algId => (
                      <Bar
                        key={`${algId}_memory`}
                        dataKey={`${algId}_memory`}
                        fill={algorithmColors[algId]}
                        name={algorithms.find(a => a.id === algId)?.name}
                        opacity={0.8}
                      />
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Performance Radar Chart */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Algorithm Characteristics
                </Typography>
                <ResponsiveContainer width="100%" height={400}>
                  <RadarChart data={getRadarData()}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="algorithm" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    {['Speed', 'Memory Efficiency', 'Scalability', 'Versatility', 'Accuracy'].map((metric, index) => (
                      <Radar
                        key={metric}
                        dataKey={metric}
                        stroke={Object.values(algorithmColors)[index]}
                        fill={Object.values(algorithmColors)[index]}
                        fillOpacity={0.1}
                        strokeWidth={2}
                      />
                    ))}
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Summary Table */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Performance Summary
                </Typography>
                <Paper sx={{ overflow: 'hidden' }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Algorithm</TableCell>
                        <TableCell>Avg Time (ms)</TableCell>
                        <TableCell>Avg Memory (KB)</TableCell>
                        <TableCell>Complexity</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {selectedAlgorithms.map(algId => {
                        const algorithm = algorithms.find(a => a.id === algId);
                        const avgTime = results[algId].executionTimes.reduce((sum, d) => sum + d.time, 0) / results[algId].executionTimes.length;
                        const avgMemory = results[algId].memoryUsage.reduce((sum, d) => sum + d.memory, 0) / results[algId].memoryUsage.length;
                        
                        return (
                          <TableRow key={algId}>
                            <TableCell>
                              <Box display="flex" alignItems="center" gap={1}>
                                <Box
                                  width={12}
                                  height={12}
                                  borderRadius="50%"
                                  bgcolor={algorithmColors[algId]}
                                />
                                {algorithm.name}
                              </Box>
                            </TableCell>
                            <TableCell>{avgTime.toFixed(2)}</TableCell>
                            <TableCell>{avgMemory.toFixed(1)}</TableCell>
                            <TableCell>
                              <Typography variant="body2" fontFamily="monospace">
                                {algorithm.complexity}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </Paper>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Algorithm Details */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Selected Algorithms Details
          </Typography>
          <Grid container spacing={2}>
            {selectedAlgorithms.map(algId => {
              const algorithm = algorithms.find(a => a.id === algId);
              return (
                <Grid item xs={12} md={6} key={algId}>
                  <Box
                    p={2}
                    border={1}
                    borderColor="divider"
                    borderRadius={2}
                    sx={{ background: `${algorithmColors[algId]}10` }}
                  >
                    <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                      {algorithm.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {algorithm.description}
                    </Typography>
                    <Typography variant="body2" fontFamily="monospace">
                      Time Complexity: {algorithm.complexity}
                    </Typography>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AlgorithmComparison;