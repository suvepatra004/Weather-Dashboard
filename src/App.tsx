import { useQuery } from "@tanstack/react-query";
import { getWeather } from "./api";

function App() {
  const { data } = useQuery({
    queryKey: ["weather"],
    queryFn: () => getWeather({ lat: 10.98, lon: 13.09 }),

    // 🛡️ THE PROTECTION LAYER:
    staleTime: 10 * 60 * 1000, // Keep data fresh for 10 minutes
    refetchOnWindowFocus: false, // ❌ STOP calling the API when switching tabs!
    refetchOnReconnect: false, // ❌ STOP calling the API when network drops & returns
  });
  return (
    <>
      <div className="m-4">{JSON.stringify(data)}</div>
    </>
  );
}

export default App;
