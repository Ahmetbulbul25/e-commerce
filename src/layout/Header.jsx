import NavbarDark from "./Header/NavbarDark";
import NavbarLight from "./Header/NavbarLight";

const Header = () => {
  return (
    <header className="w-full flex flex-col">
      <NavbarDark />
      <NavbarLight />
    </header>
  );
};

export default Header;