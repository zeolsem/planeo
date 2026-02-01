import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  DollarSign, 
  Save, 
  ChevronDown, 
  ChevronRight,
  Clock,
  Users,
  AlertCircle,
  Plus,
  Link2,
  CheckCircle2,
  Trash2
} from 'lucide-react';
import type { ScheduledEvent, Task, Activity } from '../types';

type ModifyScheduleProps = {
  event: ScheduledEvent;
  onSave: (updatedEvent: ScheduledEvent) => void;
  onCancel: () => void;
};

export function ModifySchedule({ event, onSave, onCancel }: ModifyScheduleProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'activities' | 'tasks' | 'critical-path'>('overview');
  const [expandedActivities, setExpandedActivities] = useState<Set<string>>(new Set(['act-1', 'act-2']));
  const [expandedTasks, setExpandedTasks] = useState<Set<string>>(new Set());

  // Mock data for demonstration
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: 'act-1',
      name: 'Opening Keynote',
      isPublic: true,
      isSurprise: false,
      startTime: '09:00',
      endTime: '10:30',
      date: '2025-06-15',
      budget: 15000,
      dependencies: [],
      isOnCriticalPath: true,
      description: 'Main stage keynote address from industry leader'
    },
    {
      id: 'act-2',
      name: 'Product Demo Sessions',
      isPublic: true,
      isSurprise: false,
      startTime: '11:00',
      endTime: '13:00',
      date: '2025-06-15',
      budget: 8000,
      dependencies: ['act-1'],
      isOnCriticalPath: true,
      description: 'Interactive product demonstrations in breakout rooms'
    },
    {
      id: 'act-3',
      name: 'Networking Lunch',
      isPublic: true,
      isSurprise: false,
      startTime: '13:00',
      endTime: '14:30',
      date: '2025-06-15',
      budget: 12000,
      dependencies: ['act-2'],
      isOnCriticalPath: false,
      description: 'Catered lunch with networking opportunities'
    },
    {
      id: 'act-4',
      name: 'Special Guest Performance',
      isPublic: true,
      isSurprise: true,
      startTime: '19:00',
      endTime: '20:30',
      date: '2025-06-15',
      budget: 25000,
      dependencies: ['task-6'],
      isOnCriticalPath: true,
      description: 'Surprise entertainment for attendees'
    }
  ]);

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 'task-1',
      name: 'Venue Setup - Main Stage',
      phase: 'before',
      startDate: '2025-06-14',
      endDate: '2025-06-14',
      budget: 5000,
      assignedTo: 'Setup Crew A',
      linkedActivityId: 'act-1',
      dependencies: [],
      isOnCriticalPath: true,
      status: 'completed'
    },
    {
      id: 'task-2',
      name: 'AV Equipment Testing',
      phase: 'before',
      startDate: '2025-06-14',
      endDate: '2025-06-14',
      budget: 2000,
      assignedTo: 'Tech Team',
      linkedActivityId: 'act-1',
      dependencies: ['task-1'],
      isOnCriticalPath: true,
      status: 'completed'
    },
    {
      id: 'task-3',
      name: 'Breakout Room Configuration',
      phase: 'before',
      startDate: '2025-06-14',
      endDate: '2025-06-14',
      budget: 3000,
      assignedTo: 'Setup Crew B',
      linkedActivityId: 'act-2',
      dependencies: ['task-1'],
      isOnCriticalPath: true,
      status: 'in-progress'
    },
    {
      id: 'task-4',
      name: 'Catering Coordination',
      phase: 'before',
      startDate: '2025-06-14',
      endDate: '2025-06-15',
      budget: 1500,
      assignedTo: 'Event Manager',
      linkedActivityId: 'act-3',
      dependencies: [],
      isOnCriticalPath: false,
      status: 'in-progress'
    },
    {
      id: 'task-5',
      name: 'Registration Desk Setup',
      phase: 'before',
      startDate: '2025-06-14',
      endDate: '2025-06-15',
      budget: 1000,
      assignedTo: 'Reception Team',
      dependencies: [],
      isOnCriticalPath: false,
      status: 'pending'
    },
    {
      id: 'task-6',
      name: 'Guest Artist Coordination',
      phase: 'before',
      startDate: '2025-06-10',
      endDate: '2025-06-15',
      budget: 3000,
      assignedTo: 'Entertainment Coordinator',
      linkedActivityId: 'act-4',
      dependencies: [],
      isOnCriticalPath: true,
      status: 'in-progress'
    },
    {
      id: 'task-7',
      name: 'Real-time Tech Support',
      phase: 'during',
      startDate: '2025-06-15',
      endDate: '2025-06-17',
      budget: 4000,
      assignedTo: 'Tech Team',
      dependencies: ['task-2'],
      isOnCriticalPath: false,
      status: 'pending'
    },
    {
      id: 'task-8',
      name: 'Venue Teardown',
      phase: 'after',
      startDate: '2025-06-17',
      endDate: '2025-06-18',
      budget: 3500,
      assignedTo: 'Cleanup Crew',
      dependencies: ['act-4'],
      isOnCriticalPath: false,
      status: 'pending'
    },
    {
      id: 'task-9',
      name: 'Post-Event Survey Distribution',
      phase: 'after',
      startDate: '2025-06-18',
      endDate: '2025-06-20',
      budget: 500,
      assignedTo: 'Marketing Team',
      dependencies: [],
      isOnCriticalPath: false,
      status: 'pending'
    }
  ]);

  const toggleActivity = (id: string) => {
    const newExpanded = new Set(expandedActivities);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedActivities(newExpanded);
  };

  const toggleTask = (id: string) => {
    const newExpanded = new Set(expandedTasks);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedTasks(newExpanded);
  };

  const getLinkedTasks = (activityId: string) => {
    return tasks.filter(task => task.linkedActivityId === activityId);
  };

  const getTotalBudget = () => {
    const activitiesBudget = activities.reduce((sum, act) => sum + act.budget, 0);
    const tasksBudget = tasks.reduce((sum, task) => sum + task.budget, 0);
    return activitiesBudget + tasksBudget;
  };

  const getCriticalPathItems = () => {
    return {
      activities: activities.filter(act => act.isOnCriticalPath),
      tasks: tasks.filter(task => task.isOnCriticalPath)
    };
  };

  const formatDate = (date: string) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'completed':
        return 'text-[#4CAF50]';
      case 'in-progress':
        return 'text-[#2196F3]';
      case 'pending':
        return 'text-[#FF9800]';
    }
  };

  const getPhaseLabel = (phase: Task['phase']) => {
    switch (phase) {
      case 'before':
        return 'Pre-Event';
      case 'during':
        return 'During Event';
      case 'after':
        return 'Post-Event';
    }
  };

  const handleDeleteActivity = (activityId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const activity = activities.find(a => a.id === activityId);
    const linkedTasks = getLinkedTasks(activityId);
    
    let confirmMessage = `Are you sure you want to delete "${activity?.name}"?`;
    if (linkedTasks.length > 0) {
      confirmMessage += `\n\nThis activity has ${linkedTasks.length} linked task(s). These tasks will be unlinked but not deleted.`;
    }
    if (activity?.isOnCriticalPath) {
      confirmMessage += '\n\n⚠️ This activity is on the critical path. Removing it may affect the event timeline.';
    }
    
    if (window.confirm(confirmMessage)) {
      // Unlink tasks
      setTasks(tasks.map(task => 
        task.linkedActivityId === activityId 
          ? { ...task, linkedActivityId: undefined }
          : task
      ));
      // Remove activity
      setActivities(activities.filter(a => a.id !== activityId));
    }
  };

  const handleDeleteTask = (taskId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const task = tasks.find(t => t.id === taskId);
    
    let confirmMessage = `Are you sure you want to delete "${task?.name}"?`;
    if (task?.isOnCriticalPath) {
      confirmMessage += '\n\n⚠️ This task is on the critical path. Removing it may affect the event timeline.';
    }
    if (task?.dependencies && task.dependencies.length > 0) {
      confirmMessage += `\n\nThis task has ${task.dependencies.length} dependencies.`;
    }
    
    if (window.confirm(confirmMessage)) {
      setTasks(tasks.filter(t => t.id !== taskId));
    }
  };

  return (
    <div className="min-h-screen p-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="mb-4">Event Schedule Management</h1>
          <p className="text-[#333333] mb-8">
            {event.name} • {formatDate(event.startDate)} - {formatDate(event.finishDate)}
          </p>
          
          {/* Summary Cards */}
          <div className="grid grid-cols-4 gap-4">
            <div className="p-6 bg-[#F5F5F5]">
              <div className="text-[#333333] mb-2">Total Budget</div>
              <div className="text-2xl">{formatCurrency(getTotalBudget())}</div>
            </div>
            <div className="p-6 bg-[#F5F5F5]">
              <div className="text-[#333333] mb-2">Activities</div>
              <div className="text-2xl">{activities.length}</div>
              <div className="text-sm text-[#333333] mt-1">
                {activities.filter(a => a.isSurprise).length} surprise
              </div>
            </div>
            <div className="p-6 bg-[#F5F5F5]">
              <div className="text-[#333333] mb-2">Tasks</div>
              <div className="text-2xl">{tasks.length}</div>
              <div className="text-sm text-[#333333] mt-1">
                {tasks.filter(t => t.status === 'completed').length} completed
              </div>
            </div>
            <div className="p-6 bg-[#F5F5F5]">
              <div className="text-[#333333] mb-2">Critical Path</div>
              <div className="text-2xl">
                {getCriticalPathItems().activities.length + getCriticalPathItems().tasks.length}
              </div>
              <div className="text-sm text-[#333333] mt-1">items</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-[#F5F5F5] mb-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-4 transition-colors ${
                activeTab === 'overview'
                  ? 'border-b-2 border-[#1E1E1E]'
                  : 'text-[#333333] hover:text-[#1E1E1E]'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('activities')}
              className={`pb-4 transition-colors ${
                activeTab === 'activities'
                  ? 'border-b-2 border-[#1E1E1E]'
                  : 'text-[#333333] hover:text-[#1E1E1E]'
              }`}
            >
              Activities
            </button>
            <button
              onClick={() => setActiveTab('tasks')}
              className={`pb-4 transition-colors ${
                activeTab === 'tasks'
                  ? 'border-b-2 border-[#1E1E1E]'
                  : 'text-[#333333] hover:text-[#1E1E1E]'
              }`}
            >
              Tasks
            </button>
            <button
              onClick={() => setActiveTab('critical-path')}
              className={`pb-4 transition-colors ${
                activeTab === 'critical-path'
                  ? 'border-b-2 border-[#1E1E1E]'
                  : 'text-[#333333] hover:text-[#1E1E1E]'
              }`}
            >
              Critical Path
            </button>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2>Activities & Linked Tasks</h2>
                <button className="px-6 py-3 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Add Activity
                </button>
              </div>

              <div className="space-y-4">
                {activities.map((activity) => {
                  const linkedTasks = getLinkedTasks(activity.id);
                  const isExpanded = expandedActivities.has(activity.id);

                  return (
                    <div key={activity.id} className="border border-[#F5F5F5]">
                      {/* Activity Header */}
                      <div
                        onClick={() => toggleActivity(activity.id)}
                        className={`p-6 cursor-pointer hover:bg-[#F5F5F5] transition-colors ${
                          activity.isOnCriticalPath ? 'border-l-4 border-l-[#F44336]' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4 flex-1">
                            {isExpanded ? (
                              <ChevronDown className="w-5 h-5 text-[#333333] mt-1" />
                            ) : (
                              <ChevronRight className="w-5 h-5 text-[#333333] mt-1" />
                            )}
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3>{activity.name}</h3>
                                {activity.isSurprise && (
                                  <span className="px-3 py-1 bg-[#FF9800] text-white text-sm">
                                    Surprise
                                  </span>
                                )}
                                {activity.isOnCriticalPath && (
                                  <span className="px-3 py-1 bg-[#F44336] text-white text-sm">
                                    Critical Path
                                  </span>
                                )}
                              </div>
                              <p className="text-[#333333] mb-3">{activity.description}</p>
                              <div className="flex items-center gap-6 text-sm text-[#333333]">
                                <div className="flex items-center gap-2">
                                  <Calendar className="w-4 h-4" />
                                  {formatDate(activity.date)}
                                </div>
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4" />
                                  {activity.startTime} - {activity.endTime}
                                </div>
                                <div className="flex items-center gap-2">
                                  <DollarSign className="w-4 h-4" />
                                  {formatCurrency(activity.budget)}
                                </div>
                                {linkedTasks.length > 0 && (
                                  <div className="flex items-center gap-2">
                                    <Link2 className="w-4 h-4" />
                                    {linkedTasks.length} linked task{linkedTasks.length !== 1 ? 's' : ''}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Trash2 className="w-4 h-4 text-[#F44336] cursor-pointer" onClick={(e) => handleDeleteActivity(activity.id, e)} />
                          </div>
                        </div>
                      </div>

                      {/* Linked Tasks */}
                      {isExpanded && linkedTasks.length > 0 && (
                        <div className="px-6 pb-6 pl-20 space-y-3">
                          <div className="text-sm text-[#333333] mb-3">Linked Tasks:</div>
                          {linkedTasks.map((task) => (
                            <div
                              key={task.id}
                              className="p-4 bg-[#F5F5F5] border-l-2 border-l-[#333333]"
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center gap-3 mb-2">
                                    <h4 className="text-sm">{task.name}</h4>
                                    <span className={`text-xs ${getStatusColor(task.status)}`}>
                                      {task.status}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-6 text-xs text-[#333333]">
                                    <div className="flex items-center gap-2">
                                      <Users className="w-3 h-3" />
                                      {task.assignedTo}
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Calendar className="w-3 h-3" />
                                      {formatDate(task.startDate)} - {formatDate(task.endDate)}
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <DollarSign className="w-3 h-3" />
                                      {formatCurrency(task.budget)}
                                    </div>
                                    <div className="px-2 py-1 bg-white text-xs">
                                      {getPhaseLabel(task.phase)}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Trash2 className="w-4 h-4 text-[#F44336] cursor-pointer" onClick={(e) => handleDeleteTask(task.id, e)} />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Standalone Tasks */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2>Standalone Tasks (Not Linked to Activities)</h2>
                <button className="px-6 py-3 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Add Task
                </button>
              </div>

              <div className="space-y-3">
                {tasks
                  .filter((task) => !task.linkedActivityId)
                  .map((task) => (
                    <div
                      key={task.id}
                      className={`p-6 border border-[#F5F5F5] hover:bg-[#F5F5F5] transition-colors ${
                        task.isOnCriticalPath ? 'border-l-4 border-l-[#F44336]' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3>{task.name}</h3>
                            <span className={`text-sm ${getStatusColor(task.status)}`}>
                              {task.status}
                            </span>
                            {task.isOnCriticalPath && (
                              <span className="px-3 py-1 bg-[#F44336] text-white text-sm">
                                Critical Path
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-6 text-sm text-[#333333]">
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4" />
                              {task.assignedTo}
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              {formatDate(task.startDate)} - {formatDate(task.endDate)}
                            </div>
                            <div className="flex items-center gap-2">
                              <DollarSign className="w-4 h-4" />
                              {formatCurrency(task.budget)}
                            </div>
                            <div className="px-3 py-1 bg-[#F5F5F5] text-sm">
                              {getPhaseLabel(task.phase)}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Trash2 className="w-4 h-4 text-[#F44336] cursor-pointer" onClick={(e) => handleDeleteTask(task.id, e)} />
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* Activities Tab */}
        {activeTab === 'activities' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <div className="text-[#333333]">
                {activities.length} activities • {formatCurrency(activities.reduce((sum, a) => sum + a.budget, 0))} total budget
              </div>
              <button className="px-6 py-3 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add Activity
              </button>
            </div>

            {activities.map((activity) => (
              <div
                key={activity.id}
                className={`p-6 border border-[#F5F5F5] hover:bg-[#F5F5F5] transition-colors ${
                  activity.isOnCriticalPath ? 'border-l-4 border-l-[#F44336]' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3>{activity.name}</h3>
                      {activity.isSurprise && (
                        <span className="px-3 py-1 bg-[#FF9800] text-white text-sm">
                          Surprise
                        </span>
                      )}
                      {activity.isOnCriticalPath && (
                        <span className="px-3 py-1 bg-[#F44336] text-white text-sm">
                          Critical Path
                        </span>
                      )}
                    </div>
                    <p className="text-[#333333]">{activity.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Trash2 className="w-4 h-4 text-[#F44336] cursor-pointer hover:text-[#D32F2F]" onClick={(e) => handleDeleteActivity(activity.id, e)} />
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm text-[#333333]">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {formatDate(activity.date)}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {activity.startTime} - {activity.endTime}
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    {formatCurrency(activity.budget)}
                  </div>
                  {activity.dependencies.length > 0 && (
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      Depends on {activity.dependencies.length} item{activity.dependencies.length !== 1 ? 's' : ''}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === 'tasks' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div className="text-[#333333]">
                {tasks.length} tasks • {formatCurrency(tasks.reduce((sum, t) => sum + t.budget, 0))} total budget
              </div>
              <button className="px-6 py-3 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add Task
              </button>
            </div>

            {/* Group by phase */}
            {(['before', 'during', 'after'] as const).map((phase) => {
              const phaseTasks = tasks.filter((t) => t.phase === phase);
              if (phaseTasks.length === 0) return null;

              return (
                <div key={phase}>
                  <h3 className="mb-4">{getPhaseLabel(phase)}</h3>
                  <div className="space-y-3">
                    {phaseTasks.map((task) => (
                      <div
                        key={task.id}
                        className={`p-6 border border-[#F5F5F5] hover:bg-[#F5F5F5] transition-colors ${
                          task.isOnCriticalPath ? 'border-l-4 border-l-[#F44336]' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4>{task.name}</h4>
                              <span className={`text-sm ${getStatusColor(task.status)}`}>
                                {task.status}
                              </span>
                              {task.isOnCriticalPath && (
                                <span className="px-3 py-1 bg-[#F44336] text-white text-sm">
                                  Critical Path
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-6 text-sm text-[#333333]">
                              <div className="flex items-center gap-2">
                                <Users className="w-4 h-4" />
                                {task.assignedTo}
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                {formatDate(task.startDate)} - {formatDate(task.endDate)}
                              </div>
                              <div className="flex items-center gap-2">
                                <DollarSign className="w-4 h-4" />
                                {formatCurrency(task.budget)}
                              </div>
                              {task.linkedActivityId && (
                                <div className="flex items-center gap-2">
                                  <Link2 className="w-4 h-4" />
                                  Linked to activity
                                </div>
                              )}
                              {task.dependencies.length > 0 && (
                                <div className="flex items-center gap-2">
                                  <AlertCircle className="w-4 h-4" />
                                  {task.dependencies.length} dependencies
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Trash2 className="w-4 h-4 text-[#F44336] cursor-pointer" onClick={(e) => handleDeleteTask(task.id, e)} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Critical Path Tab */}
        {activeTab === 'critical-path' && (
          <div className="space-y-8">
            <div className="p-6 bg-[#FFF3E0] border border-[#FF9800]">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#FF9800] mt-1" />
                <div>
                  <h3 className="mb-2">Critical Path Analysis</h3>
                  <p className="text-[#333333]">
                    These activities and tasks are on the critical path. Any delays will impact the overall event timeline.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4">Critical Activities</h3>
              <div className="space-y-3">
                {getCriticalPathItems().activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="p-6 border-l-4 border-l-[#F44336] bg-[#F5F5F5]"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h4>{activity.name}</h4>
                          {activity.isSurprise && (
                            <span className="px-3 py-1 bg-[#FF9800] text-white text-sm">
                              Surprise
                            </span>
                          )}
                        </div>
                        <p className="text-[#333333] mb-3">{activity.description}</p>
                        <div className="flex items-center gap-6 text-sm text-[#333333]">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {formatDate(activity.date)}
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {activity.startTime} - {activity.endTime}
                          </div>
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4" />
                            {formatCurrency(activity.budget)}
                          </div>
                          {activity.dependencies.length > 0 && (
                            <div className="flex items-center gap-2">
                              <Link2 className="w-4 h-4" />
                              Depends on {activity.dependencies.length} item{activity.dependencies.length !== 1 ? 's' : ''}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-4">Critical Tasks</h3>
              <div className="space-y-3">
                {getCriticalPathItems().tasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-6 border-l-4 border-l-[#F44336] bg-[#F5F5F5]"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4>{task.name}</h4>
                          <span className={`text-sm ${getStatusColor(task.status)}`}>
                            {task.status}
                          </span>
                          <span className="px-3 py-1 bg-white text-sm">
                            {getPhaseLabel(task.phase)}
                          </span>
                        </div>
                        <div className="flex items-center gap-6 text-sm text-[#333333]">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            {task.assignedTo}
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {formatDate(task.startDate)} - {formatDate(task.endDate)}
                          </div>
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4" />
                            {formatCurrency(task.budget)}
                          </div>
                          {task.dependencies.length > 0 && (
                            <div className="flex items-center gap-2">
                              <Link2 className="w-4 h-4" />
                              {task.dependencies.length} dependencies
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-12 flex gap-4 border-t border-[#F5F5F5] mt-12">
          <button
            onClick={onCancel}
            className="flex-1 px-8 py-4 bg-white text-[#1E1E1E] border border-[#1E1E1E] hover:bg-[#F5F5F5] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave(event)}
            className="flex-1 px-8 py-4 bg-[#1E1E1E] text-white hover:bg-[#333333] transition-colors flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}