import { useState } from 'react';
import { useData } from '../context/DataContext';
import TopicAccordion from '../components/TopicAccordion';

export default function TopicsPage() {
  const { chapters, isProblemCompleted, getChapterStatus, handleToggleProgress } = useData();
  const [expandedId, setExpandedId] = useState(null);

  const toggleAccordion = (chapterId) => {
    setExpandedId((prev) => (prev === chapterId ? null : chapterId));
  };

  const sortedChapters = [...chapters].sort((a, b) => a.order - b.order);

  return (
    <div className="topics-page">
      <div className="topics-header">
        <h2 className="page-title centered">Topics</h2>
        <p className="topics-subtitle">Explore these exciting topics!</p>
      </div>

      <div className="topics-list">
        {sortedChapters.map((chapter) => (
          <TopicAccordion
            key={chapter._id}
            chapter={chapter}
            status={getChapterStatus(chapter)}
            expanded={expandedId === chapter._id}
            onToggle={() => toggleAccordion(chapter._id)}
            isProblemCompleted={isProblemCompleted}
            onToggleProgress={handleToggleProgress}
          />
        ))}
      </div>
    </div>
  );
}
