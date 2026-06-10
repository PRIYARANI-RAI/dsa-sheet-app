import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="welcome-page">
      <h2 className="page-title">Welcome {user?.name}</h2>
      <p className="user-email">Email: {user?.email}</p>
    </div>
  );
}
