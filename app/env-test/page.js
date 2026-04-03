'use client';

import { useEffect, useState } from 'react';

export default function EnvTest() {
  const [envVars, setEnvVars] = useState({});
  
  useEffect(() => {
    setEnvVars({
      supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ? "✅ Set" : "❌ Missing",
      supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "✅ Set" : "❌ Missing",
    });
  }, []);
  
  return (
    <div style={{ padding: '20px' }}>
      <h1>Environment Variables Test</h1>
      <pre>{JSON.stringify(envVars, null, 2)}</pre>
    </div>
  );
}
