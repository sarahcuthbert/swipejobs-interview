import Header from "./components/Header.tsx";
import JobCards from "./components/JobCards.tsx";
import { JobsProvider } from "./hooks/jobs/JobsProvider.tsx";
import { WorkerProvider } from "./hooks/worker/WorkerProvider.tsx";

function App() {
  const workerId = "7f90df6e-b832-44e2-b624-3143d428001f";

  return (
    <WorkerProvider workerId={workerId}>
      <Header></Header>
      <JobsProvider workerId={workerId}>
        <JobCards />
      </JobsProvider>
    </WorkerProvider>
  );
}

export default App;
