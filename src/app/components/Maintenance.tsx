import { useEffect, useState } from 'react';
import { Calendar, Clock, User, CheckCircle, AlertCircle, List } from 'lucide-react';
import { db } from '../../lib/firebase';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';

interface MaintenanceTask {
  id: string;
  assetId: string;
  assetName: string;
  type: 'Scheduled' | 'Urgent' | 'Preventive';
  assignedTo: string;
  dueDate: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Overdue';
  description: string;
}

export function Maintenance() {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [tasks, setTasks] = useState<MaintenanceTask[]>([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const snapshot = await getDocs(collection(db, "maintenance_tasks"));

    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as MaintenanceTask[];

    setTasks(data);
  };

  const markComplete = async (taskId: string) => {
    await updateDoc(doc(db, "maintenance_tasks", taskId), {
      status: "Completed"
    });

    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, status: "Completed" }
          : task
      )
    );
  };

  const today = new Date();

  const overdueTasks = tasks.filter(
    t =>
      new Date(t.dueDate) < today &&
      t.status !== "Completed"
  );

  const upcomingTasks = tasks.filter(
    t =>
      new Date(t.dueDate) >= today &&
      t.status !== "Completed"
  );

  const completedTasks = tasks.filter(t => t.status === 'Completed');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'In Progress': return 'bg-blue-100 text-blue-700';
      case 'Overdue': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Urgent': return 'bg-red-50 border-red-200 text-red-700';
      case 'Scheduled': return 'bg-blue-50 border-blue-200 text-blue-700';
      case 'Preventive': return 'bg-green-50 border-green-200 text-green-700';
      default: return 'bg-gray-50 border-gray-200 text-gray-700';
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Maintenance Management</h1>
          <p className="text-gray-600 mt-1">Track and manage Tiruchirappalli infrastructure maintenance tasks</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white rounded-lg border border-gray-200 p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <List className="w-4 h-4" />
              List View
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'calendar' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Calendar View
            </button>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Schedule Maintenance
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Upcoming Tasks</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{upcomingTasks.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Overdue Tasks</p>
              <p className="text-3xl font-bold text-red-600 mt-2">{overdueTasks.length}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed (This Month)</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{completedTasks.length}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="space-y-6">
          {/* Overdue Tasks */}
          {overdueTasks.length > 0 && (
            <div className="bg-white rounded-lg border border-red-200">
              <div className="px-6 py-4 border-b border-red-200 bg-red-50">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <h2 className="font-semibold text-gray-900">Overdue Maintenance ({overdueTasks.length})</h2>
                </div>
              </div>
              <div className="p-6 space-y-4">
                {overdueTasks.map((task) => (
                  <TaskCard 
                    key={task.id} 
                    task={task} 
                    getStatusColor={getStatusColor} 
                    getTypeColor={getTypeColor}
                    onMarkComplete={markComplete}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Tasks */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900">Upcoming & In Progress ({upcomingTasks.length})</h2>
            </div>
            <div className="p-6 space-y-4">
              {upcomingTasks.length > 0 ? (
                upcomingTasks.map((task) => (
                  <TaskCard 
                    key={task.id} 
                    task={task} 
                    getStatusColor={getStatusColor} 
                    getTypeColor={getTypeColor}
                    onMarkComplete={markComplete}
                  />
                ))
              ) : (
                <div className="text-center py-12 text-gray-500">
                  No upcoming tasks
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Calendar View */
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2">March 2026</h2>
            <div className="grid grid-cols-7 gap-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
                  {day}
                </div>
              ))}
              
              {/* Calendar days */}
              {Array.from({ length: 35 }, (_, i) => {
                const day = i - 5; // Start from Feb 23
                const isCurrentMonth = day >= 1 && day <= 31;
                const tasksOnDay = tasks.filter(t => {
                  const dueDay = new Date(t.dueDate).getDate();
                  return dueDay === day;
                });

                return (
                  <div
                    key={i}
                    className={`min-h-24 border rounded-lg p-2 ${
                      isCurrentMonth ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-100'
                    }`}
                  >
                    <div className={`text-sm ${isCurrentMonth ? 'text-gray-900' : 'text-gray-400'}`}>
                      {day > 0 && day <= 31 ? day : ''}
                    </div>
                    <div className="mt-1 space-y-1">
                      {tasksOnDay.map((task) => (
                        <div
                          key={task.id}
                          className={`text-xs p-1 rounded truncate ${
                            task.status === 'Overdue' ? 'bg-red-100 text-red-700' :
                            task.type === 'Urgent' ? 'bg-orange-100 text-orange-700' :
                            'bg-blue-100 text-blue-700'
                          }`}
                          title={task.assetName}
                        >
                          {task.assetName}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TaskCard({ 
  task, 
  getStatusColor, 
  getTypeColor,
  onMarkComplete
}: { 
  task: MaintenanceTask; 
  getStatusColor: (status: string) => string;
  getTypeColor: (type: string) => string;
  onMarkComplete: (taskId: string) => void;
}) {
  return (
    <div className={`border rounded-lg p-4 ${getTypeColor(task.type)}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold text-gray-900">{task.assetName}</h3>
            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
              {task.status}
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-2">{task.description}</p>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </div>
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              {task.assignedTo}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 ml-4">
          <button className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-white">
            Edit
          </button>
          <button
            onClick={() => onMarkComplete(task.id)}
            className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Mark Complete
          </button>
        </div>
      </div>
    </div>
  );
}