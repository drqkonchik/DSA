import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import {
  Box,
  Paper,
  Typography,
  Button,
  ButtonGroup,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  Grid,
  Chip,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Stop as StopIcon,
  Refresh as RefreshIcon,
  Add as AddIcon,
} from '@mui/icons-material';

const GraphVisualizer = () => {
  const svgRef = useRef();
  const [graph, setGraph] = useState({ nodes: [], links: [] });
  const [algorithm, setAlgorithm] = useState('dijkstra');
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(50);
  const [nodeCount, setNodeCount] = useState(10);
  const [density, setDensity] = useState(0.3);
  const [showWeights, setShowWeights] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [algorithmSteps, setAlgorithmSteps] = useState([]);
  const [selectedNodes, setSelectedNodes] = useState([]);

  const algorithms = [
    { value: 'dijkstra', label: "Dijkstra's Shortest Path" },
    { value: 'astar', label: 'A* Search' },
    { value: 'bfs', label: 'Breadth-First Search' },
    { value: 'dfs', label: 'Depth-First Search' },
    { value: 'kruskal', label: "Kruskal's MST" },
    { value: 'prim', label: "Prim's MST" },
  ];

  // Generate random graph
  const generateGraph = () => {
    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      id: i,
      x: Math.random() * 800 + 100,
      y: Math.random() * 500 + 100,
      visited: false,
      distance: i === 0 ? 0 : Infinity,
      previous: null,
    }));

    const links = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (Math.random() < density) {
          const distance = Math.sqrt(
            Math.pow(nodes[i].x - nodes[j].x, 2) + Math.pow(nodes[i].y - nodes[j].y, 2)
          );
          links.push({
            source: i,
            target: j,
            weight: Math.round(distance / 10),
            highlighted: false,
          });
        }
      }
    }

    setGraph({ nodes, links });
    setCurrentStep(0);
    setAlgorithmSteps([]);
  };

  // Initialize D3 visualization
  useEffect(() => {
    if (!graph.nodes.length) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 1000;
    const height = 600;

    svg.attr('width', width).attr('height', height);

    // Create links
    const links = svg
      .selectAll('.link')
      .data(graph.links)
      .enter()
      .append('line')
      .attr('class', 'link')
      .attr('stroke', '#666')
      .attr('stroke-width', 2)
      .attr('x1', (d) => graph.nodes[d.source].x)
      .attr('y1', (d) => graph.nodes[d.source].y)
      .attr('x2', (d) => graph.nodes[d.target].x)
      .attr('y2', (d) => graph.nodes[d.target].y);

    // Create link weights
    if (showWeights) {
      svg
        .selectAll('.link-weight')
        .data(graph.links)
        .enter()
        .append('text')
        .attr('class', 'link-weight')
        .attr('x', (d) => (graph.nodes[d.source].x + graph.nodes[d.target].x) / 2)
        .attr('y', (d) => (graph.nodes[d.source].y + graph.nodes[d.target].y) / 2)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('fill', '#999')
        .attr('font-size', '12px')
        .attr('font-weight', 'bold')
        .text((d) => d.weight);
    }

    // Create nodes
    const nodes = svg
      .selectAll('.node')
      .data(graph.nodes)
      .enter()
      .append('circle')
      .attr('class', 'node')
      .attr('r', 20)
      .attr('cx', (d) => d.x)
      .attr('cy', (d) => d.y)
      .attr('fill', (d) => getNodeColor(d))
      .attr('stroke', '#fff')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .on('click', (event, d) => handleNodeClick(d));

    // Create node labels
    svg
      .selectAll('.node-label')
      .data(graph.nodes)
      .enter()
      .append('text')
      .attr('class', 'node-label')
      .attr('x', (d) => d.x)
      .attr('y', (d) => d.y + 5)
      .attr('text-anchor', 'middle')
      .attr('fill', '#fff')
      .attr('font-size', '14px')
      .attr('font-weight', 'bold')
      .text((d) => d.id);
  }, [graph, showWeights]);

  const getNodeColor = (node) => {
    if (selectedNodes.includes(node.id)) return '#f5576c';
    if (node.visited) return '#4caf50';
    if (node.distance === 0) return '#667eea';
    if (node.distance !== Infinity) return '#ff9800';
    return '#764ba2';
  };

  const handleNodeClick = (node) => {
    if (selectedNodes.length < 2 && !selectedNodes.includes(node.id)) {
      setSelectedNodes([...selectedNodes, node.id]);
    } else {
      setSelectedNodes([]);
    }
  };

  // Dijkstra's Algorithm Implementation
  const runDijkstra = () => {
    if (selectedNodes.length < 2) return;

    const steps = [];
    const nodes = [...graph.nodes];
    const startId = selectedNodes[0];
    const endId = selectedNodes[1];

    // Initialize distances
    nodes.forEach((node) => {
      node.distance = node.id === startId ? 0 : Infinity;
      node.visited = false;
      node.previous = null;
    });

    const unvisited = new Set(nodes.map((n) => n.id));

    while (unvisited.size > 0) {
      // Find unvisited node with minimum distance
      let current = null;
      unvisited.forEach((nodeId) => {
        const node = nodes[nodeId];
        if (!current || node.distance < current.distance) {
          current = node;
        }
      });

      if (current.distance === Infinity) break;

      unvisited.delete(current.id);
      current.visited = true;

      steps.push({
        type: 'visit',
        nodeId: current.id,
        distance: current.distance,
        nodes: nodes.map((n) => ({ ...n })),
      });

      if (current.id === endId) break;

      // Update neighbors
      graph.links.forEach((link) => {
        let neighbor = null;
        if (link.source === current.id) neighbor = nodes[link.target];
        else if (link.target === current.id) neighbor = nodes[link.source];

        if (neighbor && unvisited.has(neighbor.id)) {
          const alt = current.distance + link.weight;
          if (alt < neighbor.distance) {
            neighbor.distance = alt;
            neighbor.previous = current.id;
            steps.push({
              type: 'update',
              nodeId: neighbor.id,
              distance: alt,
              from: current.id,
              nodes: nodes.map((n) => ({ ...n })),
            });
          }
        }
      });
    }

    setAlgorithmSteps(steps);
  };

  // Animation control
  useEffect(() => {
    if (!isPlaying || !algorithmSteps.length) return;

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < algorithmSteps.length - 1) {
          const step = algorithmSteps[prev + 1];
          setGraph((prevGraph) => ({
            ...prevGraph,
            nodes: step.nodes,
          }));
          return prev + 1;
        } else {
          setIsPlaying(false);
          return prev;
        }
      });
    }, 2000 - speed * 20);

    return () => clearInterval(interval);
  }, [isPlaying, algorithmSteps, speed, currentStep]);

  const startAlgorithm = () => {
    if (algorithm === 'dijkstra') {
      runDijkstra();
    }
    setIsPlaying(true);
  };

  const pauseAlgorithm = () => {
    setIsPlaying(false);
  };

  const resetAlgorithm = () => {
    setIsPlaying(false);
    setCurrentStep(0);
    setSelectedNodes([]);
    generateGraph();
  };

  useEffect(() => {
    generateGraph();
  }, [nodeCount, density]);

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: 'white', fontWeight: 600 }}>
        Interactive Graph Visualizer
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2, minHeight: 650 }}>
            <svg ref={svgRef} className="graph-container" />
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Algorithm Controls
              </Typography>

              <FormControl fullWidth margin="normal">
                <InputLabel>Algorithm</InputLabel>
                <Select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)}>
                  {algorithms.map((algo) => (
                    <MenuItem key={algo.value} value={algo.value}>
                      {algo.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <ButtonGroup fullWidth sx={{ mt: 2, mb: 2 }}>
                <Button
                  variant="contained"
                  startIcon={<PlayIcon />}
                  onClick={startAlgorithm}
                  disabled={isPlaying || selectedNodes.length < 2}
                >
                  Start
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<PauseIcon />}
                  onClick={pauseAlgorithm}
                  disabled={!isPlaying}
                >
                  Pause
                </Button>
                <Button variant="outlined" startIcon={<StopIcon />} onClick={resetAlgorithm}>
                  Reset
                </Button>
              </ButtonGroup>

              <Box mb={2}>
                <Typography gutterBottom>Animation Speed</Typography>
                <Slider
                  value={speed}
                  onChange={(e, value) => setSpeed(value)}
                  min={1}
                  max={100}
                  valueLabelDisplay="auto"
                />
              </Box>

              <FormControlLabel
                control={<Switch checked={showWeights} onChange={(e) => setShowWeights(e.target.checked)} />}
                label="Show Edge Weights"
              />
            </CardContent>
          </Card>

          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Graph Settings
              </Typography>

              <Box mb={2}>
                <Typography gutterBottom>Nodes: {nodeCount}</Typography>
                <Slider
                  value={nodeCount}
                  onChange={(e, value) => setNodeCount(value)}
                  min={5}
                  max={20}
                  valueLabelDisplay="auto"
                />
              </Box>

              <Box mb={2}>
                <Typography gutterBottom>Edge Density: {Math.round(density * 100)}%</Typography>
                <Slider
                  value={density}
                  onChange={(e, value) => setDensity(value)}
                  min={0.1}
                  max={0.8}
                  step={0.1}
                  valueLabelDisplay="auto"
                />
              </Box>

              <Button
                variant="outlined"
                fullWidth
                startIcon={<RefreshIcon />}
                onClick={generateGraph}
              >
                Generate New Graph
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Instructions
              </Typography>
              <Typography variant="body2" paragraph>
                1. Click two nodes to select start and end points
              </Typography>
              <Typography variant="body2" paragraph>
                2. Choose an algorithm from the dropdown
              </Typography>
              <Typography variant="body2" paragraph>
                3. Click Start to begin visualization
              </Typography>
              
              {selectedNodes.length > 0 && (
                <Box mt={2}>
                  <Typography variant="subtitle2">Selected Nodes:</Typography>
                  {selectedNodes.map((nodeId) => (
                    <Chip
                      key={nodeId}
                      label={`Node ${nodeId}`}
                      size="small"
                      sx={{ mr: 1, mt: 1 }}
                    />
                  ))}
                </Box>
              )}

              {algorithmSteps.length > 0 && (
                <Box mt={2}>
                  <Typography variant="subtitle2">
                    Step {currentStep + 1} of {algorithmSteps.length}
                  </Typography>
                  {algorithmSteps[currentStep] && (
                    <Typography variant="body2" color="text.secondary">
                      {algorithmSteps[currentStep].type === 'visit'
                        ? `Visiting node ${algorithmSteps[currentStep].nodeId} (distance: ${algorithmSteps[currentStep].distance})`
                        : `Updated node ${algorithmSteps[currentStep].nodeId} distance to ${algorithmSteps[currentStep].distance}`}
                    </Typography>
                  )}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default GraphVisualizer;