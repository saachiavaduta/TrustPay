import { useEffect, useState } from "react";
import { checkApiHealth } from "./services/api";

function App() {
  const [apiStatus, setApiStatus] = useState("Checking connection...");

  useEffect(() => {
    checkApiHealth()
      .then((data) => {
        setApiStatus(data.message);
      })
      .catch((error) => {
        setApiStatus(`Connection failed: ${error.message}`);
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-4">
      <h1 className="text-5xl font-bold text-white">
        TrustPay is Coming!
      </h1>
      <p className="text-white">
        Backend status: {apiStatus}
      </p>
    </div>
  );
}

export default App;
