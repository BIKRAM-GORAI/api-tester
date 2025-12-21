import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/test-api";

function App() {
  const [url, setUrl] = useState("");
  const [method, setMethod] = useState("");
  const [response, setResponse] = useState(null);

  const newRequest = async () => {
    if (!url || !method) return;

    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, method })
    });

    const newResponse = await res.json();
    setResponse(newResponse);
    setUrl("");
    setMethod("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>API Tester</h1>

      <input
        value={url}
        onChange={e => setUrl(e.target.value)}
        placeholder="Enter URL"
      />
      <input
        value={method}
        onChange={e => setMethod(e.target.value)}
        placeholder="Enter method (GET/POST)"
      />
      <button onClick={newRequest}>Send request</button>

      {response && !response.error &&
        <>
          <h4>Response:</h4>
          <p>Status: {response.status}</p>
          <pre>{response.body}</pre>
        </>
      }
    </div>
  );
}

export default App;

