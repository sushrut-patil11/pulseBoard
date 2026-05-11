import { useState ,useEffect} from 'react'


function App() {
  const [status, setStatus] = useState('checking...');

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL.replace('/api', '')}/health`)
      .then((r) => r.json())
      .then((data) => setStatus(data.ok ? '✅ Connected' : '❌ Failed'))
      .catch(() => setStatus('❌ Cannot reach server'));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-4">Poll Platform</h1>
        <p>Server status: {status}</p>
      </div>
    </div>
  );
}

export default App;
