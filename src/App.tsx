import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import WhiskeyList from "./components/WhiskeyList";
import WhiskeyDetail from "./components/WhiskeyDetail";
import WriteReview from "./pages/WriteReview";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<WhiskeyList />} />
          <Route path="whiskey/:id" element={<WhiskeyDetail />} />
          <Route path="whiskey/:id/review" element={<WriteReview />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
