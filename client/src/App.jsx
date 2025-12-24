import { useEffect } from "react";
import api from "./api/axios";

function App() {
  useEffect(() => {
    const pingServer = async () => {
      try {
        const res = await api.get("/test/protected");
        console.log(res.data);
      } catch (error) {
        console.error(error.response?.data || error.message);
      }
    };

    pingServer();
  }, []);

  return <h1>Fullstack Playground</h1>;
}

export default App;