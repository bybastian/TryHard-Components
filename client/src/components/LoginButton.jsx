import { Link } from "react-router-dom";

const LoginButton = () => {
  return (
    <Link to="/login" className="bg-cyan-600 text-white px-4 py-2 rounded hover:bg-cyan-700 transition-colors">
      Iniciar Sesión
    </Link>
  );
};

export default LoginButton;