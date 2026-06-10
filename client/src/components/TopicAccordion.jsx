import ProblemsTable from './ProblemsTable';

export default function TopicAccordion({
  chapter,
  status,
  expanded,
  onToggle,
  isProblemCompleted,
  onToggleProgress,
}) {
  return (
    <div className={`topic-accordion ${expanded ? 'expanded' : ''}`}>
      <button type="button" className="topic-accordion-header" onClick={onToggle}>
        <div className="topic-header-left">
          <span className="topic-name">{chapter.title}</span>
          <span className={`topic-status-badge ${status === 'Done' ? 'done' : 'pending'}`}>
            {status}
          </span>
        </div>
        <span className="topic-chevron">{expanded ? '\u25BE' : '\u25B8'}</span>
      </button>

      {expanded && (
        <div className="topic-accordion-body">
          <h3 className="subtopics-title">Sub Topics</h3>
          <ProblemsTable
            chapter={chapter}
            isProblemCompleted={isProblemCompleted}
            onToggleProgress={onToggleProgress}
          />
        </div>
      )}
    </div>
  );
}
