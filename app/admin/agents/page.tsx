'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Plus, Users, Mail, Phone, MapPin, Calendar, Edit, Trash2, Eye } from 'lucide-react'

interface TravelAgent {
  id: string
  name: string
  email: string
  phone: string
  company: string
  location: string
  status: 'active' | 'inactive' | 'pending'
  joinDate: string
  totalBookings: number
  rating: number
  specialties: string[]
}

export default function TravelAgentsPage() {
  const [agents, setAgents] = useState<TravelAgent[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah@travelpro.com',
      phone: '+1 (555) 123-4567',
      company: 'Travel Pro Agency',
      location: 'New York, NY',
      status: 'active',
      joinDate: '2024-01-15',
      totalBookings: 156,
      rating: 4.8,
      specialties: ['Luxury Travel', 'Adventure Tours', 'Business Travel']
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'michael@wanderlust.com',
      phone: '+1 (555) 987-6543',
      company: 'Wanderlust Adventures',
      location: 'San Francisco, CA',
      status: 'active',
      joinDate: '2024-02-20',
      totalBookings: 89,
      rating: 4.6,
      specialties: ['Cultural Tours', 'Food & Wine', 'Photography Tours']
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      email: 'emily@exploremore.com',
      phone: '+1 (555) 456-7890',
      company: 'Explore More Travel',
      location: 'Miami, FL',
      status: 'pending',
      joinDate: '2024-03-10',
      totalBookings: 0,
      rating: 0,
      specialties: ['Beach Destinations', 'Family Travel']
    }
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingAgent, setEditingAgent] = useState<TravelAgent | null>(null)

  const handleAddAgent = (agentData: Partial<TravelAgent>) => {
    const newAgent: TravelAgent = {
      id: Date.now().toString(),
      name: agentData.name || '',
      email: agentData.email || '',
      phone: agentData.phone || '',
      company: agentData.company || '',
      location: agentData.location || '',
      status: 'pending',
      joinDate: new Date().toISOString().split('T')[0],
      totalBookings: 0,
      rating: 0,
      specialties: agentData.specialties || []
    }
    setAgents([...agents, newAgent])
    setIsAddDialogOpen(false)
  }

  const handleUpdateAgent = (agentData: Partial<TravelAgent>) => {
    if (!editingAgent) return

    setAgents(agents.map(agent =>
      agent.id === editingAgent.id
        ? { ...agent, ...agentData }
        : agent
    ))
    setEditingAgent(null)
  }

  const handleDeleteAgent = (agentId: string) => {
    setAgents(agents.filter(agent => agent.id !== agentId))
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      active: 'default',
      inactive: 'secondary',
      pending: 'outline'
    } as const

    return (
      <Badge variant={variants[status as keyof typeof variants]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Travel Agents</h1>
              <p className="text-slate-600">Manage travel agents and their access</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Travel Agent
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Travel Agent</DialogTitle>
                </DialogHeader>
                <AgentForm onSubmit={handleAddAgent} />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Agents</p>
                  <p className="text-2xl font-bold text-slate-900">{agents.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Active Agents</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {agents.filter(a => a.status === 'active').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Pending Approval</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {agents.filter(a => a.status === 'pending').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Bookings</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {agents.reduce((sum, agent) => sum + agent.totalBookings, 0)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Agents Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Travel Agents</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Agent</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Bookings</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {agents.map((agent) => (
                  <TableRow key={agent.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{agent.name}</div>
                        <div className="text-sm text-slate-500 flex items-center">
                          <Mail className="h-3 w-3 mr-1" />
                          {agent.email}
                        </div>
                        <div className="text-sm text-slate-500 flex items-center">
                          <Phone className="h-3 w-3 mr-1" />
                          {agent.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{agent.company}</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {agent.location}
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(agent.status)}</TableCell>
                    <TableCell>{agent.totalBookings}</TableCell>
                    <TableCell>
                      {agent.rating > 0 ? (
                        <div className="flex items-center">
                          <span className="text-sm font-medium">{agent.rating}</span>
                          <div className="flex ml-1">
                            {[...Array(5)].map((_, i) => (
                              <div
                                key={i}
                                className={`h-3 w-3 rounded-full ${
                                  i < Math.floor(agent.rating) ? 'bg-yellow-400' : 'bg-slate-200'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400">No rating</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingAgent(agent)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(`/admin/agents/${agent.id}`, '_blank')}
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeleteAgent(agent.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Edit Agent Dialog */}
        {editingAgent && (
          <Dialog open={!!editingAgent} onOpenChange={() => setEditingAgent(null)}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Edit Travel Agent</DialogTitle>
              </DialogHeader>
              <AgentForm
                agent={editingAgent}
                onSubmit={handleUpdateAgent}
                onCancel={() => setEditingAgent(null)}
              />
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}

interface AgentFormProps {
  agent?: TravelAgent
  onSubmit: (data: Partial<TravelAgent>) => void
  onCancel?: () => void
}

function AgentForm({ agent, onSubmit, onCancel }: AgentFormProps) {
  const [formData, setFormData] = useState({
    name: agent?.name || '',
    email: agent?.email || '',
    phone: agent?.phone || '',
    company: agent?.company || '',
    location: agent?.location || '',
    status: agent?.status || 'pending',
    specialties: agent?.specialties || []
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Full Name</label>
          <Input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter full name"
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium">Email</label>
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="Enter email"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Phone</label>
          <Input
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="Enter phone number"
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium">Company</label>
          <Input
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Enter company name"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Location</label>
          <Input
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            placeholder="Enter location"
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium">Status</label>
          <Select
            value={formData.status}
            onValueChange={(value) => setFormData({ ...formData, status: value as any })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end space-x-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit">
          {agent ? 'Update Agent' : 'Add Agent'}
        </Button>
      </div>
    </form>
  )
}
