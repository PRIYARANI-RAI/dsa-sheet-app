export default function ProblemsTable({ chapter, isProblemCompleted, onToggleProgress }) {
  const sortedProblems = [...chapter.problems].sort((a, b) => a.order - b.order);

  return (
    <div className="problems-table-wrapper">
      <table className="problems-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>LeetCode Link</th>
            <th>YouTube Link</th>
            <th>Article Link</th>
            <th>Level</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {sortedProblems.map((problem) => {
            const completed = isProblemCompleted(chapter._id, problem._id);
            const practiseLink = problem.leetcodeLink || problem.codeforcesLink;

            return (
              <tr key={problem._id} className={completed ? 'row-done' : ''}>
                <td className="name-cell">
                  <label className="checkbox-wrapper table-checkbox">
                    <input
                      type="checkbox"
                      checked={completed}
                      onChange={() =>
                        onToggleProgress(chapter._id, problem._id, !completed)
                      }
                    />
                    <span className="checkmark" />
                  </label>
                  <span>{problem.title}</span>
                </td>
                <td>
                  {practiseLink ? (
                    <a href={practiseLink} target="_blank" rel="noopener noreferrer">
                      Practise
                    </a>
                  ) : (
                    '-'
                  )}
                </td>
                <td>
                  {problem.youtubeLink ? (
                    <a href={problem.youtubeLink} target="_blank" rel="noopener noreferrer">
                      Watch
                    </a>
                  ) : (
                    '-'
                  )}
                </td>
                <td>
                  {problem.articleLink ? (
                    <a href={problem.articleLink} target="_blank" rel="noopener noreferrer">
                      Read
                    </a>
                  ) : (
                    '-'
                  )}
                </td>
                <td>{problem.level === 'Tough' ? 'HARD' : problem.level.toUpperCase()}</td>
                <td>{completed ? 'Done' : 'Pending'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
