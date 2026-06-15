import { Link } from "react-router-dom";
import CarViewer from "../components/common/CarViewer";
function Home() {
  return (
    <div>
      <h1>Strona główna firmy</h1>
      <p>Witamy w naszym serwisie zajmującym się drukiem 3D i obróbką części.</p>
      <Link to="/admin">Przejdź do panelu administratora</Link>
          <CarViewer></CarViewer>

    </div>
  );
}

export default Home;
