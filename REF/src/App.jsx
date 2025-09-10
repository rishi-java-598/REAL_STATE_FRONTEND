
import { Provider } from "react-redux";
import { store } from "./store/store.js";
import { BrowserRouter as Router, Routes, Route, useParams, useNavigate } from "react-router-dom";

import { Header } from "./components/Header";
import { Filters } from "./components/Filters";
import { PropertiesList } from "./components/PropertiesList";
import { PropertyDetails } from "./components/PropertyDetails";

function PropertyDetailsWrapper() {
  const { id } = useParams();
  const navigate = useNavigate();
  return <PropertyDetails propertyId={id} onBack={() => navigate("/")} />;
}

function AppContent() {
  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Filters />
              <PropertiesList onPropertyClick={()=>{}}/>
            </>
          }
        />
        <Route path="/property/:id" element={<PropertyDetailsWrapper />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <Router>
        <AppContent />
      </Router>
    </Provider>
  );
}
