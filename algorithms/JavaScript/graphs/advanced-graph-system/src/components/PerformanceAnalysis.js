import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  LinearProgress,
  Chip,
  Alert,
  AlertTitle,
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
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  Cell,
  PieChart,
  Pie,
} from 'recharts';
import {
  Memory as MemoryIcon,
  Speed as SpeedIcon,
  TrendingUp as TrendingUpIcon,
  Assessment as AssessmentIcon,
} from '@mui/icons-material';

const PerformanceAnalysis = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedScenario, setSelectedScenario] = useState('shortest-path');
  const [benchmarkData, setBenchmarkData] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  const scenarios = [
    {
      id: 'shortest-path',
      name: 'Shortest Path Analysis',
      description: 'GPS navigation, network routing, game AI pathfinding',
      algorithms: ['Dijkstra', 'A*', 'Bellman-Ford'],
      metrics: ['Execution Time', 'Memory Usage', 'Path Optimality', 'Convergence Rate']
    },
    {
      id: 'social-network',
      name: 'Social Network Analysis',
      description: 'Friend recommendations, influence propagation, community detection',
      algorithms: ['BFS', 'DFS', 'PageRank', 'Betweenness Centrality'],
      metrics: ['Network Density', 'Clustering Coefficient', 'Centrality Measures', 'Component Analysis']
    },
    {
      id: 'logistics',
      name: 'Logistics & Supply Chain',
      description: 'Route optimization, warehouse placement, delivery scheduling',
      algorithms: ['MST', 'TSP Approximation', 'Network Flow', 'Shortest Path'],
      metrics: ['Cost Optimization', 'Time Efficiency', 'Resource Utilization', 'Scalability']
    },
    {
      id: 'network-flow',
      name: 'Network Flow Optimization',
      description: 'Internet traffic, water distribution, electrical grids',
      algorithms: ['Ford-Fulkerson', 'Edmonds-Karp', 'Push-Relabel', 'Dinic'],
      metrics: ['Max Flow Value', 'Convergence Speed', 'Memory Efficiency', 'Edge Capacity Utilization']
    }
  ];

  // Generate realistic benchmark data
  const generateBenchmarkData = (scenarioId) => {
    const scenario = scenarios.find(s => s.id === scenarioId);
    const graphSizes = [100, 500, 1000, 2500, 5000, 10000];
    
    const performanceData = graphSizes.map(size => {
      const baseTime = Math.log(size) * 0.1;
      const baseMemory = size * 0.8;
      
      return {
        graphSize: size,
        executionTime: Number((baseTime + Math.random() * baseTime * 0.3).toFixed(2)),
        memoryUsage: Number((baseMemory + Math.random() * baseMemory * 0.2).toFixed(1)),
        cpuUsage: Number((30 + Math.random() * 40).toFixed(1)),
        cacheHitRate: Number((75 + Math.random() * 20).toFixed(1)),
        throughput: Number((1000 / (baseTime + 1)).toFixed(0)),
      };
    });

    const complexityAnalysis = scenario.algorithms.map((alg, index) => ({
      algorithm: alg,
      timeComplexity: ['O(V log V)', 'O(V²)', 'O(VE)', 'O(E log V)'][index] || 'O(V log V)',
      spaceComplexity: ['O(V)', 'O(V²)', 'O(V)', 'O(E)'][index] || 'O(V)',
      worstCase: Number((Math.random() * 100 + 50).toFixed(1)),
      averageCase: Number((Math.random() * 50 + 25).toFixed(1)),
      bestCase: Number((Math.random() * 25 + 5).toFixed(1)),
      scalabilityScore: Number((Math.random() * 40 + 60).toFixed(0)),
    }));

    const memoryProfile = Array.from({ length: 20 }, (_, i) => ({
      timestamp: i * 5,
      heapUsed: Number((50 + Math.sin(i * 0.3) * 20 + Math.random() * 10).toFixed(1)),
      heapTotal: Number((80 + Math.sin(i * 0.2) * 15 + Math.random() * 8).toFixed(1)),
      external: Number((10 + Math.random() * 5).toFixed(1)),
    }));

    const bottleneckAnalysis = [
      { component: 'Graph Traversal', impact: 35, severity: 'high' },
      { component: 'Memory Allocation', impact: 25, severity: 'medium' },
      { component: 'Priority Queue Operations', impact: 20, severity: 'medium' },
      { component: 'Edge Weight Calculations', impact: 15, severity: 'low' },
      { component: 'Result Serialization', impact: 5, severity: 'low' },
    ];

    return {
      performanceData,
      complexityAnalysis,
      memoryProfile,
      bottleneckAnalysis,
      recommendations: [
        'Consider using A* with admissible heuristics for better performance',
        'Implement bidirectional search for long-distance pathfinding',
        'Use memory pooling to reduce garbage collection overhead',
        'Pre-compute distance matrices for frequently accessed node pairs',
        'Implement parallel processing for independent subgraph operations',
      ]
    };
  };

  const runBenchmark = async () => {
    setIsRunning(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    const data = generateBenchmarkData(selectedScenario);
    setBenchmarkData(data);
    setIsRunning(false);
  };

  useEffect(() => {
    if (selectedScenario) {
      const data = generateBenchmarkData(selectedScenario);
      setBenchmarkData(data);
    }
  }, [selectedScenario]);

  const getPerformanceGrade = (score) => {
    if (score >= 90) return { grade: 'A+', color: '#4caf50' };
    if (score >= 80) return { grade: 'A', color: '#8bc34a' };
    if (score >= 70) return { grade: 'B', color: '#ff9800' };
    if (score >= 60) return { grade: 'C', color: '#ff5722' };
    return { grade: 'D', color: '#f44336' };
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return '#f44336';
      case 'medium': return '#ff9800';
      case 'low': return '#4caf50';
      default: return '#757575';
    }
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: 'white', fontWeight: 600 }}>
        Performance Analysis & Benchmarking
      </Typography>
      
      <Typography variant="subtitle1" color="text.secondary" paragraph>
        Deep dive into algorithm performance with real-world scenarios, complexity analysis, and optimization recommendations.
      </Typography>

      {/* Scenario Selection */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>Analysis Scenario</InputLabel>
                <Select
                  value={selectedScenario}
                  onChange={(e) => setSelectedScenario(e.target.value)}
                >
                  {scenarios.map(scenario => (
                    <MenuItem key={scenario.id} value={scenario.id}>
                      {scenario.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">
                {scenarios.find(s => s.id === selectedScenario)?.description}
              </Typography>
            </Grid>
            <Grid item xs={12} md={2}>
              <Button
                variant="contained"
                fullWidth
                onClick={runBenchmark}
                disabled={isRunning}
                sx={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}
              >
                {isRunning ? 'Running...' : 'Run Benchmark'}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
          <Tab label="Performance Metrics" />
          <Tab label="Complexity Analysis" />
          <Tab label="Memory Profiling" />
          <Tab label="Bottleneck Analysis" />
        </Tabs>
      </Box>

      {benchmarkData && (
        <>
          {/* Performance Metrics Tab */}
          {activeTab === 0 && (
            <Grid container spacing={3}>
              {/* Performance Overview Cards */}
              <Grid item xs={12} md={3}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <SpeedIcon sx={{ fontSize: 40, color: '#667eea', mb: 1 }} />
                    <Typography variant="h4" component="div">
                      {benchmarkData.performanceData[benchmarkData.performanceData.length - 1]?.executionTime}ms
                    </Typography>
                    <Typography color="text.secondary">
                      Average Execution Time
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} md={3}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <MemoryIcon sx={{ fontSize: 40, color: '#f093fb', mb: 1 }} />
                    <Typography variant="h4" component="div">
                      {benchmarkData.performanceData[benchmarkData.performanceData.length - 1]?.memoryUsage}MB
                    </Typography>
                    <Typography color="text.secondary">
                      Peak Memory Usage
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} md={3}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <TrendingUpIcon sx={{ fontSize: 40, color: '#43e97b', mb: 1 }} />
                    <Typography variant="h4" component="div">
                      {benchmarkData.performanceData[benchmarkData.performanceData.length - 1]?.throughput}
                    </Typography>
                    <Typography color="text.secondary">
                      Operations/sec
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} md={3}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <AssessmentIcon sx={{ fontSize: 40, color: '#fa709a', mb: 1 }} />
                    <Typography variant="h4" component="div">
                      {benchmarkData.performanceData[benchmarkData.performanceData.length - 1]?.cacheHitRate}%
                    </Typography>
                    <Typography color="text.secondary">
                      Cache Hit Rate
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              {/* Performance Charts */}
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Execution Time vs Graph Size
                    </Typography>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={benchmarkData.performanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="graphSize" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line 
                          type="monotone" 
                          dataKey="executionTime" 
                          stroke="#667eea" 
                          strokeWidth={3}
                          name="Execution Time (ms)"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Resource Utilization
                    </Typography>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={benchmarkData.performanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="graphSize" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Area 
                          type="monotone" 
                          dataKey="memoryUsage" 
                          stackId="1"
                          stroke="#f093fb" 
                          fill="#f093fb"
                          name="Memory (MB)"
                        />
                        <Area 
                          type="monotone" 
                          dataKey="cpuUsage" 
                          stackId="1"
                          stroke="#43e97b" 
                          fill="#43e97b"
                          name="CPU (%)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {/* Complexity Analysis Tab */}
          {activeTab === 1 && (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Algorithm Complexity Comparison
                    </Typography>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Algorithm</TableCell>
                          <TableCell>Time Complexity</TableCell>
                          <TableCell>Space Complexity</TableCell>
                          <TableCell>Best Case (ms)</TableCell>
                          <TableCell>Average Case (ms)</TableCell>
                          <TableCell>Worst Case (ms)</TableCell>
                          <TableCell>Scalability</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {benchmarkData.complexityAnalysis.map((row) => {
                          const grade = getPerformanceGrade(row.scalabilityScore);
                          return (
                            <TableRow key={row.algorithm}>
                              <TableCell>{row.algorithm}</TableCell>
                              <TableCell>
                                <Typography variant="body2" fontFamily="monospace">
                                  {row.timeComplexity}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2" fontFamily="monospace">
                                  {row.spaceComplexity}
                                </Typography>
                              </TableCell>
                              <TableCell>{row.bestCase}</TableCell>
                              <TableCell>{row.averageCase}</TableCell>
                              <TableCell>{row.worstCase}</TableCell>
                              <TableCell>
                                <Chip
                                  label={grade.grade}
                                  size="small"
                                  sx={{ 
                                    backgroundColor: grade.color,
                                    color: 'white',
                                    fontWeight: 'bold'
                                  }}
                                />
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {/* Memory Profiling Tab */}
          {activeTab === 2 && (
            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Memory Usage Over Time
                    </Typography>
                    <ResponsiveContainer width="100%" height={400}>
                      <AreaChart data={benchmarkData.memoryProfile}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="timestamp" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Area 
                          type="monotone" 
                          dataKey="heapUsed" 
                          stackId="1"
                          stroke="#667eea" 
                          fill="#667eea"
                          name="Heap Used (MB)"
                        />
                        <Area 
                          type="monotone" 
                          dataKey="external" 
                          stackId="1"
                          stroke="#f093fb" 
                          fill="#f093fb"
                          name="External (MB)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Memory Insights
                    </Typography>
                    <Box mb={2}>
                      <Typography variant="body2" color="text.secondary">
                        Peak Heap Usage
                      </Typography>
                      <Typography variant="h5">
                        {Math.max(...benchmarkData.memoryProfile.map(d => d.heapUsed)).toFixed(1)} MB
                      </Typography>
                    </Box>
                    <Box mb={2}>
                      <Typography variant="body2" color="text.secondary">
                        Average Memory Efficiency
                      </Typography>
                      <Box display="flex" alignItems="center" gap={1}>
                        <LinearProgress 
                          variant="determinate" 
                          value={75} 
                          sx={{ flexGrow: 1, height: 8, borderRadius: 4 }}
                        />
                        <Typography variant="body2">75%</Typography>
                      </Box>
                    </Box>
                    <Alert severity="info">
                      <AlertTitle>Memory Optimization</AlertTitle>
                      Consider implementing object pooling to reduce garbage collection pressure.
                    </Alert>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {/* Bottleneck Analysis Tab */}
          {activeTab === 3 && (
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Performance Bottlenecks
                    </Typography>
                    <Box>
                      {benchmarkData.bottleneckAnalysis.map((bottleneck, index) => (
                        <Box key={index} mb={2}>
                          <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                            <Typography variant="body2">{bottleneck.component}</Typography>
                            <Chip
                              label={bottleneck.severity}
                              size="small"
                              sx={{
                                backgroundColor: getSeverityColor(bottleneck.severity),
                                color: 'white',
                                fontSize: '0.7rem'
                              }}
                            />
                          </Box>
                          <LinearProgress
                            variant="determinate"
                            value={bottleneck.impact}
                            sx={{
                              height: 8,
                              borderRadius: 4,
                              '& .MuiLinearProgress-bar': {
                                backgroundColor: getSeverityColor(bottleneck.severity)
                              }
                            }}
                          />
                          <Typography variant="caption" color="text.secondary">
                            {bottleneck.impact}% impact
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Optimization Recommendations
                    </Typography>
                    <Box>
                      {benchmarkData.recommendations.map((recommendation, index) => (
                        <Alert key={index} severity="info" sx={{ mb: 1 }}>
                          {recommendation}
                        </Alert>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}
        </>
      )}
    </Box>
  );
};

export default PerformanceAnalysis;