import { FlowProvider, useFlow } from "./state/flow";
import AppFrame from "./components/ui/AppFrame";
import Landing from "./components/screens/Landing";
import Scan from "./components/screens/Scan";
import Autofill from "./components/screens/Autofill";
import FallbackEntry from "./components/screens/FallbackEntry";
import Select from "./components/screens/Select";
import Review from "./components/screens/Review";
import Otp from "./components/screens/Otp";
import Pay from "./components/screens/Pay";
import Success from "./components/screens/Success";

function Router() {
  const { state } = useFlow();
  switch (state.step) {
    case "landing":
      return <Landing />;
    case "scan":
      return <Scan />;
    case "autofill":
      return <Autofill />;
    case "fallback-entry":
      return <FallbackEntry />;
    case "select":
      return <Select />;
    case "review":
      return <Review />;
    case "otp":
      return <Otp />;
    case "pay":
      return <Pay />;
    case "success":
      return <Success />;
    default:
      return <Landing />;
  }
}

export default function App() {
  return (
    <FlowProvider>
      <AppFrame>
        <Router />
      </AppFrame>
    </FlowProvider>
  );
}
