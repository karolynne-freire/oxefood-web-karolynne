import { BrowserRouter, Route, Routes } from "react-router-dom";
import ClientePage from "./features/cliente/page/ClientePage";
import Home from "./features/home/page/Home";
import ClienteForm from "./features/cliente/page/ClienteForm";
import ProdutoForm from "./features/produto/page/ProdutoForm";
import ProdutoPage from "./features/produto/page/ProdutoPage";
import EmpresaPage from "./features/empresa/page/EmpresaPage";
import EmpresaForm from "./features/empresa/page/EmpresaForm";
import VotoPage from "./features/voto/page/VotoPage";
import VotoForm from "./features/voto/page/VotoForm";
import AuthenticationForm from "./features/authentication/page/AuthenticationForm";
import ProtectedRoute from "./shared/util/ProtectedRoute";
import CategoriaProdutoPage from "./features/categoriaproduto/page/CategoriaProdutoPage";
import CategoriaProdutoForm from "./features/categoriaproduto/page/CategoriaProdutoForm";





export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
         <Route path="/" element={<AuthenticationForm />} />
         <Route 
                    path="/home" 
                    element={
                        <ProtectedRoute>
                            <Home />
                        </ProtectedRoute>
                    } 
                />

        <Route path="/cliente" element={
           <ProtectedRoute>
             <ClientePage />
           </ProtectedRoute>
          
          } />
        <Route path="/cliente-form/:idCliente?" element={
          <ProtectedRoute>
            <ClienteForm />
          </ProtectedRoute>
        } />
        <Route path="/produto" element={
          <ProtectedRoute>
            <ProdutoPage />
          </ProtectedRoute>
        } />
        <Route path="/produto-form/:idProduto?" element={
          <ProtectedRoute>
          <ProdutoForm />
          </ProtectedRoute>} 
          />
        <Route path="/empresa" element={
          <ProtectedRoute>
          <EmpresaPage />
          </ProtectedRoute>
          }/>
        <Route path="/empresa-form/:idEmpresa?" element={
          <ProtectedRoute>
            <EmpresaForm />
          </ProtectedRoute>
        } />
       <Route
  path="/categoria"
  element={
    <ProtectedRoute>
      <CategoriaProdutoPage />
    </ProtectedRoute>
  }
/>
<Route
  path="/categoria-form/:idCategoria?"
  element={
    <ProtectedRoute>
      <CategoriaProdutoForm />
    </ProtectedRoute>
  }
/>
        <Route path="/voto" element={<VotoPage />} />
        <Route path="/voto-form/:idVoto?" element={<VotoForm />} />

      </Routes>
    </BrowserRouter>
  );
}
