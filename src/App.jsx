import { BrowserRouter, Route, Routes } from "react-router-dom"
import Menu from "./components/Menu"
import Contatos from "./page/Contatos"
import Home from "./page/Home"
import Sobre from "./page/Sobre"


function App() {

  return (
    <>
     <BrowserRouter>
     <Menu />
     <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/sobre" element={<Sobre />}/>
      <Route path="/contatos" element={<Contatos />}/>
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
