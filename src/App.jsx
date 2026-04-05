import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Order from "./pages/Order";
// import Admin from "./pages/Admin";
import GetStarted from "./pages/GetStarted/GetStarted";
import "./App.css"
import UserInfo from "./pages/UserInfo/UserInfo";
import Home from "./pages/Home/Home";
import Layout from "./Layout/Layout";
import Orders from "./pages/Orders/Orders";
import Menu from "./pages/Menu/Menu";
import RequireUser from "./components/RequireUser/RequireUser";
import Admin from "./pages/Admin/Admin";

function App() {
  return (
    <Routes>
      <Route path="/" element={<GetStarted />} />
      <Route path="/User-Info" element={<UserInfo />} />

      {/* Layout route */}
      <Route element={<Layout />}>
        <Route path="/Home" 
          element={
            <RequireUser>
              <Home />
            </RequireUser>

          }
        >
          <Route path="Menu" element={<Menu />}/>
          <Route path="Admin" element={<Admin />}/>
        </Route>

        <Route path="/Orders" 
          element={
            <RequireUser>
              <Orders />
            </RequireUser>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;