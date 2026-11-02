import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { logout } from "../../../features/authSlice";
import NavItem from "../../molecules/NavItem/NavItem";
import Button from "../../atoms/Button/Button";
import type { RootState } from "../../../store/store";

function Sidebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const role = useSelector((state: RootState) => state.auth.role);

  const handleLogout = () => {
    dispatch(logout());

    navigate("/login", {
      replace: true,
      state: null,
    });
  };
  return (
    <aside className="border-r border-slate-200 bg-white p-3 md:w-56 flex flex-col justify-between">
      <nav aria-label="Sidebar navigation" className="space-y-1">
        <NavItem label="Dashboard" to="/dashboard" />
        {role === "admin" && <NavItem label="Users" to="/users" />}
      </nav>
      <Button type="button" onClick={handleLogout}>
        Logout
      </Button>
    </aside>
  );
}

export default Sidebar;
