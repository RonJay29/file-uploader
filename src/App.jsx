import { BrowserRouter, Routes, Route } from "react-router-dom";
import Table from './components/table';
import RetrieveTable from './components/retrieve';

function App() {

  return (
    <>
     <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Table />} />
        <Route path="/retrieve" element={<RetrieveTable />} />
       
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
