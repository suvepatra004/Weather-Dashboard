import { useQuery } from "@tanstack/react-query";
import { getWeather } from "./api";
import Card from "./components/Cards/Card";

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
    <div className="flex flex-col gap-2.5 text-black flex-wrap">
      <Card title="Weather Details">
        <pre className="text-xs overflow-auto max-h-60">
          {JSON.stringify(data, null, 2)}
        </pre>
      </Card>

      {/* 2. Latitude Field Output */}
      <Card title="">
        <div className="flex justify-between items-center p-2">
          <span className="font-semibold text-gray-800">Latitude:</span>
          <span className="font-mono font-bold">{data?.lat ?? "N/A"}</span>
        </div>
      </Card>

      {/* 3. Longitude Field Output */}
      <Card title="">
        <div className="flex justify-between items-center p-2">
          <span className="font-semibold text-gray-800">Longitude:</span>
          <span className="font-mono font-bold">{data?.lon ?? "N/A"}</span>
        </div>
      </Card>
    </div>
  );
}

export default App;
