import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [chapters, setChapters] = useState([]);
  const [progressMap, setProgressMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [chaptersData, progressData] = await Promise.all([
        api.getChapters(),
        api.getProgress(),
      ]);

      setChapters(chaptersData);

      const map = {};
      progressData.forEach((p) => {
        map[`${p.chapterId}_${p.problemId}`] = p.completed;
      });
      setProgressMap(map);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleToggleProgress = async (chapterId, problemId, completed) => {
    const key = `${chapterId}_${problemId}`;
    setProgressMap((prev) => ({ ...prev, [key]: completed }));

    try {
      await api.updateProgress(chapterId, problemId, completed);
    } catch {
      setProgressMap((prev) => ({ ...prev, [key]: !completed }));
    }
  };

  const isProblemCompleted = (chapterId, problemId) =>
    !!progressMap[`${chapterId}_${problemId}`];

  const getChapterStatus = (chapter) => {
    const allDone = chapter.problems.every((p) => isProblemCompleted(chapter._id, p._id));
    return allDone && chapter.problems.length > 0 ? 'Done' : 'Pending';
  };

  const levelStats = useMemo(() => {
    const stats = {
      Easy: { completed: 0, total: 0 },
      Medium: { completed: 0, total: 0 },
      Tough: { completed: 0, total: 0 },
    };

    chapters.forEach((chapter) => {
      chapter.problems.forEach((problem) => {
        const level = problem.level || 'Easy';
        if (stats[level]) {
          stats[level].total += 1;
          if (isProblemCompleted(chapter._id, problem._id)) {
            stats[level].completed += 1;
          }
        }
      });
    });

    return stats;
  }, [chapters, progressMap]);

  const totalProblems = useMemo(
    () => chapters.reduce((sum, ch) => sum + ch.problems.length, 0),
    [chapters]
  );

  const completedCount = useMemo(
    () => Object.values(progressMap).filter(Boolean).length,
    [progressMap]
  );

  return (
    <DataContext.Provider
      value={{
        chapters,
        progressMap,
        loading,
        error,
        loadData,
        handleToggleProgress,
        isProblemCompleted,
        getChapterStatus,
        levelStats,
        totalProblems,
        completedCount,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
