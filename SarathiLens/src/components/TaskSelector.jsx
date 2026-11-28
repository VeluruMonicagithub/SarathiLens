// SarathiLens — TaskSelector.jsx

import { t } from '../utils/translations';
import { SUPPORTED_TASKS } from '../utils/intentDetection';

export default function TaskSelector({ language, activeTask, onSelectTask }) {
  return (
    <div className="card">
      <div className="card-title">⚡ {t(language, 'sampleTasks')}</div>
      <div className="task-grid">
        {SUPPORTED_TASKS.map((task) => (
          <button
            key={task.id}
            className={`task-btn ${activeTask === task.id ? 'active' : ''}`}
            onClick={() => onSelectTask(task.id)}
            aria-label={`Start task: ${task.label}`}
            aria-pressed={activeTask === task.id}
          >
            <span className="task-btn-emoji">{task.emoji}</span>
            {task.label}
          </button>
        ))}
      </div>
    </div>
  );
}
