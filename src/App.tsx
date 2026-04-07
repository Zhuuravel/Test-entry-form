import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom";
import {PATHS_FOR_PAGES} from "./const";
import {FormPage, SuccessPage} from "./pages";

function App() {

  return (
      <BrowserRouter>
        <Routes>
          <Route path={PATHS_FOR_PAGES.FORM} element={<FormPage />} />
          <Route
              path={PATHS_FOR_PAGES.SUCCESS} element={<SuccessPage />}  />
          <Route path="*" element={<Navigate to={PATHS_FOR_PAGES.FORM} replace />} />
        </Routes>
      </BrowserRouter>
  )
}

export default App
