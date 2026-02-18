import logo from "../assets/logo.png";
import "../styles/Header.css";

function Header() {
  return (
    <header className="app-header">
      <img src={logo} alt="App Logo" className="app-logo" />
      <span className="app-name">Food Management</span>
    </header>
  );
}

export default Header;
