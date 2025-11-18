import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabase.js';

function LeadDetails({ lead, onBack }) {
  const [activities, setActivities] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [newNote, setNewNote] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeadData();
  }, [lead.id]);

  const fetchLeadData = async () => {
    setLoading(true);

    // Fetch activities
    const { data: activitiesData } = await supabase
      .from('activities')
      .select('*')
      .eq('lead_id', lead.id)
      .order('created_at', { ascending: false });

    // Fetch tasks
    const { data: tasksData } = await supabase
      .from('tasks')
      .select('*')
      .eq('lead_id', lead.id)
      .order('created_at', { ascending: false });

    setActivities(activitiesData || []);
    setTasks(tasksData || []);
    setLoading(false);
  };

  const addTask = async () => {
    if (!newTask.trim()) return;

    const { data, error } = await supabase
      .from('tasks')
      .insert([{
        lead_id: lead.id,
        description: newTask,
        status: 'pending'
      }])
      .select();

    if (!error) {
      setTasks([data[0], ...tasks]);
      setNewTask('');
    }
  };

  const addNote = async () => {
    if (!newNote.trim()) return;

    const { data, error } = await supabase
      .from('activities')
      .insert([{
        lead_id: lead.id,
        type: 'note',
        description: newNote
      }])
      .select();

    if (!error) {
      setActivities([data[0], ...activities]);
      setNewNote('');
    }
  };

  const updateTaskStatus = async (taskId, status) => {
    const { error } = await supabase
      .from('tasks')
      .update({ status })
      .eq('id', taskId);

    if (!error) {
      setTasks(tasks.map(task =>
        task.id === taskId ? { ...task, status } : task
      ));
    }
  };

  if (loading) return <div className="p-8">Loading lead details...</div>;

  return (
    <div className="p-8">
      <div className="flex items-center mb-6">
        <button
          onClick={onBack}
          className="mr-4 px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
        >
          ← Back
        </button>
        <h2 className="text-3xl font-bold">Lead Details</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Lead Summary */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold mb-4">Lead Summary</h3>
          <div className="space-y-3">
            <div><strong>Name:</strong> {lead.full_name}</div>
            <div><strong>Email:</strong> {lead.email}</div>
            <div><strong>Phone:</strong> {lead.phone || 'N/A'}</div>
            <div><strong>Company:</strong> {lead.company_name || 'N/A'}</div>
            <div><strong>Country:</strong> {lead.country || 'N/A'}</div>
            <div><strong>Type:</strong> {lead.type_of_inquiry}</div>
            <div><strong>Stage:</strong> {lead.stage}</div>
            <div><strong>Asset Type:</strong> {lead.asset_type || 'N/A'}</div>
            <div><strong>Description:</strong> {lead.description || 'N/A'}</div>
            <div><strong>Lead Score:</strong> {lead.lead_score}</div>
            <div><strong>Created:</strong> {new Date(lead.created_at).toLocaleString()}</div>
          </div>
        </div>

        {/* Tasks */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold mb-4">Tasks & Follow-ups</h3>
          <div className="mb-4">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Add new task..."
              className="w-full px-3 py-2 border rounded mb-2"
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
            />
            <button
              onClick={addTask}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Add Task
            </button>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-2 border rounded">
                <span className={task.status === 'completed' ? 'line-through text-gray-500' : ''}>
                  {task.description}
                </span>
                <select
                  value={task.status}
                  onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                  className="ml-2 px-2 py-1 border rounded text-sm"
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Lead Timeline */}
        <div className="bg-white rounded-lg shadow p-6 lg:col-span-2">
          <h3 className="text-xl font-semibold mb-4">Lead Timeline</h3>
          <div className="mb-4">
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Add internal note..."
              className="w-full px-3 py-2 border rounded mb-2"
              rows="3"
            />
            <button
              onClick={addNote}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Add Note
            </button>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {activities.map((activity) => (
              <div key={activity.id} className="border-l-4 border-blue-500 pl-4 py-2">
                <div className="font-semibold">{activity.type}</div>
                <div className="text-gray-600">{activity.description}</div>
                <div className="text-sm text-gray-400">
                  {new Date(activity.created_at).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeadDetails;