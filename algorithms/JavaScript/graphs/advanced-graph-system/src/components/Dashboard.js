import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Paper,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from '@mui/material';
import {
  Timeline as TimelineIcon,
  Speed as SpeedIcon,
  AccountTree as GraphIcon,
  TrendingUp as TrendingUpIcon,
  Computer as ComputerIcon,
  School as SchoolIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: 'Interactive Graph Visualizer',
      description: 'Visualize and interact with complex graph structures',
      icon: <GraphIcon sx={{ fontSize: 40 }} />,
      color: '#667eea',
      action: () => navigate('/visualizer'),
    },
    {
      title: 'Algorithm Comparison',
      description: 'Compare performance of different graph algorithms',
      icon: <TimelineIcon sx={{ fontSize: 40 }} />,
      color: '#764ba2',
      action: () => navigate('/comparison'),
    },
    {
      title: 'Performance Analysis',
      description: 'Deep dive into complexity analysis and benchmarks',
      icon: <SpeedIcon sx={{ fontSize: 40 }} />,
      color: '#f093fb',
      action: () => navigate('/performance'),
    },
    {
      title: 'Interactive Tutorials',
      description: 'Learn algorithms step-by-step with guided tutorials',
      icon: <SchoolIcon sx={{ fontSize: 40 }} />,
      color: '#f5576c',
      action: () => navigate('/tutorial'),
    },
  ];

  const algorithms = [
    { name: 'Dijkstra\'s Algorithm', complexity: 'O((V + E) log V)', use: 'Shortest Path' },
    { name: 'A* Search', complexity: 'O(b^d)', use: 'Heuristic Search' },
    { name: 'Floyd-Warshall', complexity: 'O(V³)', use: 'All Pairs Shortest Path' },
    { name: 'Kruskal\'s Algorithm', complexity: 'O(E log E)', use: 'Minimum Spanning Tree' },
    { name: 'Ford-Fulkerson', complexity: 'O(E × max_flow)', use: 'Maximum Flow' },
    { name: 'Topological Sort', complexity: 'O(V + E)', use: 'DAG Ordering' },
  ];

  const recentActivities = [
    { activity: 'Analyzed Dijkstra performance on 1000-node graph', time: '2 hours ago' },
    { activity: 'Completed A* pathfinding tutorial', time: '1 day ago' },
    { activity: 'Compared MST algorithms on dense graphs', time: '2 days ago' },
    { activity: 'Explored network flow applications', time: '3 days ago' },
  ];

  return (
    <Box>
      {/* Welcome Section */}
      <Box mb={4}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700, color: 'white' }}>
          Advanced Graph Algorithms System
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Explore, visualize, and analyze complex graph algorithms with interactive tools and real-time performance metrics.
        </Typography>
      </Box>

      {/* Feature Cards */}
      <Grid container spacing={3} mb={4}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              sx={{
                height: '100%',
                background: `linear-gradient(135deg, ${feature.color}20, ${feature.color}10)`,
                border: `1px solid ${feature.color}40`,
                cursor: 'pointer',
                transition: 'transform 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  background: `linear-gradient(135deg, ${feature.color}30, ${feature.color}20)`,
                },
              }}
              onClick={feature.action}
            >
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Box sx={{ color: feature.color, mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" component="h2" gutterBottom sx={{ fontWeight: 600 }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Algorithms Overview */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 600 }}>
              Available Algorithms
            </Typography>
            <List>
              {algorithms.map((algo, index) => (
                <ListItem key={index} sx={{ px: 0 }}>
                  <ListItemAvatar>
                    <Avatar sx={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
                      <ComputerIcon />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={algo.name}
                    secondary={
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Complexity: {algo.complexity}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Use Case: {algo.use}
                        </Typography>
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 600 }}>
              Recent Activity
            </Typography>
            <List>
              {recentActivities.map((item, index) => (
                <ListItem key={index} sx={{ px: 0 }}>
                  <ListItemAvatar>
                    <Avatar sx={{ background: 'linear-gradient(135deg, #f093fb, #f5576c)' }}>
                      <TrendingUpIcon />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={item.activity}
                    secondary={item.time}
                  />
                </ListItem>
              ))}
            </List>
            <Box mt={2}>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => navigate('/performance')}
                sx={{
                  borderColor: '#667eea',
                  color: '#667eea',
                  '&:hover': {
                    borderColor: '#764ba2',
                    background: 'rgba(102, 126, 234, 0.1)',
                  },
                }}
              >
                View All Analytics
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;