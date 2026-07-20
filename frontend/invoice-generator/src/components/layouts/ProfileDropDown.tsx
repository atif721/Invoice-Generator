import { ChervonDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProfileDropDown = ({
  isOpen,
  onToggle,
  avatar,
  companyName,
  email,
  onLogut,
}) => {
  const navigate = useNavigate();
  return <div>ProfileDropDown</div>;
};

export default ProfileDropDown;
