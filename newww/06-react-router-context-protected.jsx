// Practical 6: React Router, Route Params, Context API & Protected Routes
// Install: npm install react-router-dom
import { createContext, useContext, useState } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate, useParams } from "react-router-dom";

const AuthContext = createContext();

function ProtectedRoute({ children }) {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
}

function Home() {
  return <h2>Home Page</h2>;
}

function Product() {
  const { id } = useParams();
  return <h2>Product ID: {id}</h2>;
}

function Login() {
  const { setUser } = useContext(AuthContext);
  return <button onClick={() => setUser("Aryan")}>Login</button>;
}

function Dashboard() {
  const { user, setUser } = useContext(AuthContext);
  return (
    <div>
      <h2>Welcome {user}</h2>
      <button onClick={() => setUser(null)}>Logout</button>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      <BrowserRouter>
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/product/101">Product 101</Link> |{" "}
          <Link to="/dashboard">Dashboard</Link> |{" "}
          <Link to="/login">Login</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}
