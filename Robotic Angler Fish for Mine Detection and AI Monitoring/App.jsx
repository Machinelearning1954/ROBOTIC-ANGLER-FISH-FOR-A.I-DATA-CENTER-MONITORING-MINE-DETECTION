import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert.jsx'
import { 
  Activity, 
  Brain, 
  Network, 
  Radar, 
  Shield, 
  Target, 
  Zap, 
  Eye, 
  Clock, 
  MapPin,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Cpu,
  Satellite,
  Plane,
  Car,
  Ship
} from 'lucide-react'
import './App.css'

// Import generated images
import systemOverview from './assets/5d_system_overview.png'
import metaAndurilIntegration from './assets/meta_anduril_integration.png'
import dimensionalInteractions from './assets/dimensional_interactions.png'
import autonomousPlatformCoordination from './assets/autonomous_platform_coordination.png'
import mathematicalModel from './assets/5d_mathematical_model.png'
import performanceDashboard from './assets/system_performance_dashboard.png'
import systemLayers from './assets/5d_system_layers.png'
import metaAndurilSynergy from './assets/meta_anduril_synergy.png'

function App() {
  const [systemStatus, setSystemStatus] = useState('operational')
  const [threats, setThreats] = useState([
    { id: 'THREAT-001', type: 'missile', confidence: 85, interceptTime: 26.4, status: 'tracking' },
    { id: 'THREAT-002', type: 'aircraft', confidence: 72, interceptTime: 64.5, status: 'monitoring' }
  ])
  const [platforms, setPlatforms] = useState([
    { id: 'UAV-001', type: 'air', status: 'active', battery: 80, position: [100, 200, 50] },
    { id: 'UGV-001', type: 'ground', status: 'active', battery: 90, position: [500, 300, 0] },
    { id: 'USV-001', type: 'maritime', status: 'active', battery: 85, position: [800, 100, -10] },
    { id: 'SAT-001', type: 'space', status: 'active', battery: 95, position: [0, 0, 35786] }
  ])
  const [systemMetrics, setSystemMetrics] = useState({
    effectiveness: 92,
    responseTime: 2.3,
    coverageEfficiency: 100,
    networkEfficiency: 99.33,
    synergyFactor: 1.35
  })

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemMetrics(prev => ({
        ...prev,
        effectiveness: Math.max(85, Math.min(98, prev.effectiveness + (Math.random() - 0.5) * 2)),
        responseTime: Math.max(1.5, Math.min(3.0, prev.responseTime + (Math.random() - 0.5) * 0.2)),
        networkEfficiency: Math.max(95, Math.min(100, prev.networkEfficiency + (Math.random() - 0.5) * 1))
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getDimensionIcon = (dimension) => {
    switch (dimension) {
      case 'spatial': return <MapPin className="h-5 w-5" />
      case 'temporal': return <Clock className="h-5 w-5" />
      case 'sensory': return <Eye className="h-5 w-5" />
      case 'cognitive': return <Brain className="h-5 w-5" />
      case 'network': return <Network className="h-5 w-5" />
      default: return <Activity className="h-5 w-5" />
    }
  }

  const getPlatformIcon = (type) => {
    switch (type) {
      case 'air': return <Plane className="h-4 w-4" />
      case 'ground': return <Car className="h-4 w-4" />
      case 'maritime': return <Ship className="h-4 w-4" />
      case 'space': return <Satellite className="h-4 w-4" />
      default: return <Activity className="h-4 w-4" />
    }
  }

  const dimensions = [
    {
      id: 'spatial',
      name: 'Spatial Intelligence',
      description: '3D terrain mapping and platform positioning',
      status: 'optimal',
      efficiency: 98
    },
    {
      id: 'temporal',
      name: 'Temporal Intelligence',
      description: 'Predictive algorithms and time-based optimization',
      status: 'optimal',
      efficiency: 94
    },
    {
      id: 'sensory',
      name: 'Sensory Fusion',
      description: 'Multi-modal sensor data integration',
      status: 'optimal',
      efficiency: 96
    },
    {
      id: 'cognitive',
      name: 'Cognitive Processing',
      description: 'AI decision-making and autonomous coordination',
      status: 'optimal',
      efficiency: 92
    },
    {
      id: 'network',
      name: 'Network Connectivity',
      description: 'Mesh topology and communication optimization',
      status: 'optimal',
      efficiency: 99
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Shield className="h-8 w-8 text-blue-400" />
              <div>
                <h1 className="text-2xl font-bold">5D Integrated Defense System</h1>
                <p className="text-sm text-slate-400">Meta × Anduril Convergence Platform</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant={systemStatus === 'operational' ? 'default' : 'destructive'}>
                {systemStatus === 'operational' ? <CheckCircle className="h-3 w-3 mr-1" /> : <AlertTriangle className="h-3 w-3 mr-1" />}
                {systemStatus.toUpperCase()}
              </Badge>
              <div className="text-right">
                <div className="text-sm font-medium">{systemMetrics.effectiveness}% Effective</div>
                <div className="text-xs text-slate-400">{systemMetrics.responseTime}s Response</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-slate-800/50">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="dimensions">5D Dimensions</TabsTrigger>
            <TabsTrigger value="platforms">Platforms</TabsTrigger>
            <TabsTrigger value="threats">Threats</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="integration">Integration</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-blue-400" />
                    <span>System Overview</span>
                  </CardTitle>
                  <CardDescription>
                    Comprehensive 5D defense system architecture
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <img 
                    src={systemOverview} 
                    alt="5D System Overview" 
                    className="w-full rounded-lg border border-slate-600"
                  />
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-green-400" />
                    <span>Real-time Metrics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-400">{systemMetrics.effectiveness}%</div>
                      <div className="text-sm text-slate-400">System Effectiveness</div>
                    </div>
                    <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                      <div className="text-2xl font-bold text-green-400">{systemMetrics.responseTime}s</div>
                      <div className="text-sm text-slate-400">Response Time</div>
                    </div>
                    <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-400">{systemMetrics.coverageEfficiency}%</div>
                      <div className="text-sm text-slate-400">Coverage</div>
                    </div>
                    <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-400">{systemMetrics.synergyFactor}x</div>
                      <div className="text-sm text-slate-400">Synergy Factor</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Network Efficiency</span>
                      <span>{systemMetrics.networkEfficiency.toFixed(1)}%</span>
                    </div>
                    <Progress value={systemMetrics.networkEfficiency} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Alert className="bg-blue-900/20 border-blue-700">
              <Zap className="h-4 w-4" />
              <AlertTitle>System Status</AlertTitle>
              <AlertDescription>
                All 5D dimensions operational. Meta AI processing at 1000 TFLOPS. 
                Anduril coordination efficiency at 95%. Synergy factor: 1.35x performance enhancement.
              </AlertDescription>
            </Alert>
          </TabsContent>

          {/* 5D Dimensions Tab */}
          <TabsContent value="dimensions" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dimensions.map((dimension) => (
                <Card key={dimension.id} className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center space-x-2 text-lg">
                      {getDimensionIcon(dimension.id)}
                      <span>{dimension.name}</span>
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {dimension.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Efficiency</span>
                        <Badge variant={dimension.status === 'optimal' ? 'default' : 'secondary'}>
                          {dimension.efficiency}%
                        </Badge>
                      </div>
                      <Progress value={dimension.efficiency} className="h-2" />
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                        <span className="text-sm text-green-400">Operational</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle>Dimensional Interactions</CardTitle>
                  <CardDescription>
                    Complex interactions between the five dimensions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <img 
                    src={dimensionalInteractions} 
                    alt="Dimensional Interactions" 
                    className="w-full rounded-lg border border-slate-600"
                  />
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle>System Layers</CardTitle>
                  <CardDescription>
                    Layered architecture of the 5D system
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <img 
                    src={systemLayers} 
                    alt="5D System Layers" 
                    className="w-full rounded-lg border border-slate-600"
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Platforms Tab */}
          <TabsContent value="platforms" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {platforms.map((platform) => (
                <Card key={platform.id} className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center space-x-2 text-lg">
                      {getPlatformIcon(platform.type)}
                      <span>{platform.id}</span>
                    </CardTitle>
                    <CardDescription className="capitalize">
                      {platform.type} Platform
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Status</span>
                        <Badge variant={platform.status === 'active' ? 'default' : 'secondary'}>
                          {platform.status}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Battery</span>
                          <span>{platform.battery}%</span>
                        </div>
                        <Progress value={platform.battery} className="h-2" />
                      </div>
                      <div className="text-xs text-slate-400">
                        Position: [{platform.position.join(', ')}]
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle>Platform Coordination</CardTitle>
                <CardDescription>
                  Autonomous platform coordination and communication
                </CardDescription>
              </CardHeader>
              <CardContent>
                <img 
                  src={autonomousPlatformCoordination} 
                  alt="Platform Coordination" 
                  className="w-full rounded-lg border border-slate-600"
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Threats Tab */}
          <TabsContent value="threats" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {threats.map((threat) => (
                <Card key={threat.id} className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center space-x-2 text-lg">
                      <Target className="h-5 w-5 text-red-400" />
                      <span>{threat.id}</span>
                    </CardTitle>
                    <CardDescription className="capitalize">
                      {threat.type} - {threat.status}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Confidence</span>
                        <Badge variant={threat.confidence > 80 ? 'destructive' : 'secondary'}>
                          {threat.confidence}%
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Intercept Time</span>
                          <span>{threat.interceptTime}s</span>
                        </div>
                        <Progress value={(120 - threat.interceptTime) / 120 * 100} className="h-2" />
                      </div>
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="h-4 w-4 text-orange-400" />
                        <span className="text-sm text-orange-400">Active Tracking</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Alert className="bg-red-900/20 border-red-700">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Threat Assessment</AlertTitle>
              <AlertDescription>
                {threats.length} active threats detected. Optimal intercept times calculated. 
                All platforms coordinated for defensive response.
              </AlertDescription>
            </Alert>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle>Performance Dashboard</CardTitle>
                  <CardDescription>
                    Real-time system performance metrics
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <img 
                    src={performanceDashboard} 
                    alt="Performance Dashboard" 
                    className="w-full rounded-lg border border-slate-600"
                  />
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle>Mathematical Model</CardTitle>
                  <CardDescription>
                    5D system mathematical foundations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <img 
                    src={mathematicalModel} 
                    alt="Mathematical Model" 
                    className="w-full rounded-lg border border-slate-600"
                  />
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center space-x-2">
                    <Cpu className="h-5 w-5 text-blue-400" />
                    <span>Meta AI</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-400">35%</div>
                      <div className="text-sm text-slate-400">AI Processing</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm">Computer Vision: 28%</div>
                      <div className="text-sm">XR Interface: 22%</div>
                      <div className="text-sm">NLP: 15%</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-green-400" />
                    <span>Anduril</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">40%</div>
                      <div className="text-sm text-slate-400">Coordination</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm">Sensor Fusion: 25%</div>
                      <div className="text-sm">Lattice Mesh: 20%</div>
                      <div className="text-sm">Integration: 15%</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-purple-400" />
                    <span>Synergy</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-400">1.35x</div>
                      <div className="text-sm text-slate-400">Enhancement</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm">Emergent Capabilities</div>
                      <div className="text-sm">35% Performance Boost</div>
                      <div className="text-sm">Integrated AI-Defense</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Integration Tab */}
          <TabsContent value="integration" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle>Meta × Anduril Integration</CardTitle>
                  <CardDescription>
                    Technology convergence and synergistic capabilities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <img 
                    src={metaAndurilIntegration} 
                    alt="Meta Anduril Integration" 
                    className="w-full rounded-lg border border-slate-600"
                  />
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle>Synergy Visualization</CardTitle>
                  <CardDescription>
                    Dynamic synergistic effects and enhanced capabilities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <img 
                    src={metaAndurilSynergy} 
                    alt="Meta Anduril Synergy" 
                    className="w-full rounded-lg border border-slate-600"
                  />
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-blue-400">Meta Technologies</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Brain className="h-5 w-5 text-blue-400" />
                      <div>
                        <div className="font-medium">Llama 4 Language Models</div>
                        <div className="text-sm text-slate-400">Advanced AI reasoning and decision-making</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Eye className="h-5 w-5 text-blue-400" />
                      <div>
                        <div className="font-medium">Computer Vision</div>
                        <div className="text-sm text-slate-400">Real-time object detection and classification</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Activity className="h-5 w-5 text-blue-400" />
                      <div>
                        <div className="font-medium">VR/AR Interfaces</div>
                        <div className="text-sm text-slate-400">Immersive command and control systems</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Network className="h-5 w-5 text-blue-400" />
                      <div>
                        <div className="font-medium">Social Networking</div>
                        <div className="text-sm text-slate-400">Advanced communication algorithms</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-green-400">Anduril Technologies</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Cpu className="h-5 w-5 text-green-400" />
                      <div>
                        <div className="font-medium">Lattice OS Platform</div>
                        <div className="text-sm text-slate-400">Autonomous coordination and control</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Plane className="h-5 w-5 text-green-400" />
                      <div>
                        <div className="font-medium">Autonomous Drones</div>
                        <div className="text-sm text-slate-400">Multi-domain autonomous platforms</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Radar className="h-5 w-5 text-green-400" />
                      <div>
                        <div className="font-medium">Sensor Networks</div>
                        <div className="text-sm text-slate-400">Advanced multi-modal sensing</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Shield className="h-5 w-5 text-green-400" />
                      <div>
                        <div className="font-medium">Command & Control</div>
                        <div className="text-sm text-slate-400">Integrated defense systems</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Alert className="bg-purple-900/20 border-purple-700">
              <Zap className="h-4 w-4" />
              <AlertTitle>Integration Benefits</AlertTitle>
              <AlertDescription>
                The convergence of Meta's AI capabilities with Anduril's defense systems creates 
                emergent capabilities that exceed the sum of individual technologies by 35%, 
                enabling unprecedented autonomous defense coordination and decision-making.
              </AlertDescription>
            </Alert>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default App

