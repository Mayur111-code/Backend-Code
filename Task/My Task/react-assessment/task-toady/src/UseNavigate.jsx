import { useNavigate } from "react-router-dom";

const UseNevigate = () => {
  const navigate = useNavigate();
  return (
    <button onClick={() => navigate("/home")}>
      Go Home
    </button>
  );
};

export default UseNevigate;
