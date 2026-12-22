import React, { useEffect, useState } from 'react';

import {
  Header,
  Footer
} from '../../shared-ui/src';

import API from './services/api';

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...');
  const [databaseStatus, setDatabaseStatus] = useState('');

  useEffect(() => {
    const checkAPI = async () => {
      try {
        const response = await API.get('/health');

        setApiStatus(response.data.message);
        setDatabaseStatus(response.data.database);
      } catch (error) {
        setApiStatus('Backend connection failed');
        setDatabaseStatus('Disconnected');
        console.error(error);
      }
    };

    checkAPI();
  }, []);

  return (
    <>
      <Header />

      <main className="container py-5 text-center">
        <h1 className="fw-bold text-success">
          Welcome to SunNext
        </h1>

        <p className="lead mt-3">
          Solar Energy Management Platform
        </p>

        <p>
          Smart Solar Energy Solutions for Everyone.
        </p>

        <div className="card shadow-sm p-4 mt-4">
          <h4>System Connection Status</h4>

          <p className="mb-2">
            **Backend:** {apiStatus}
          </p>

          <p className="mb-0">
            **Database:** {databaseStatus}
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default App;