import { Link } from "react-router-dom";
import './styles/top.css';

export default function TopNavigation() {
  return (
    <div className="top">
      <div className="top-center">
  <div
  className="top-center-item"
  onClick={() => {
    window.location.hash = "#page1";
    window.dispatchEvent(new Event("hashchange"));
  }}
>
  Home
</div>

        <Link to="/contact" className="top-center-item">Contact</Link>
        <Link to="https://urnest.space/login" className="top-center-item">작가신청</Link>
        <Link to="/" className="top-center-item">KR /</Link>
        <Link to="/eng" className="top-center-item">EN</Link>
      </div>
    </div>
  );
}
