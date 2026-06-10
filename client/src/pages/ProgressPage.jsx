import { useData } from '../context/DataContext';

function getPercentage(completed, total) {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}

export default function ProgressPage() {
  const { levelStats } = useData();

  const levels = [
    { key: 'Easy', label: 'Easy' },
    { key: 'Medium', label: 'Medium' },
    { key: 'Tough', label: 'Hard' },
  ];

  return (
    <div className="progress-page">
      <h2 className="page-title">Progress Reports</h2>
      <div className="progress-stats-list">
        {levels.map(({ key, label }) => {
          const { completed, total } = levelStats[key];
          const percentage = getPercentage(completed, total);

          return (
            <p key={key} className="progress-stat-item">
              {label}: {percentage}%
            </p>
          );
        })}
      </div>
    </div>
  );
}
