import UpperNav from "./UpperNav";
import LowerNav from "./LowerNav";

const Navbar = () => {
  return (
    <div className="relative z-100">
      <UpperNav />
      <LowerNav />
    </div>
  );
};

export default Navbar;
