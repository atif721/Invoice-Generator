import { ChervonDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProfileDropDownProps = {
  isOpen: boolean,
  onToggle: () => void,
  avatar: string,
  companyName: string,
  email: string,
  onLogut: () => void
};

const ProfileDropDown = ({
  isOpen,
  onToggle,
  avatar,
  companyName,
  email,
  onLogut,
}) => {
  const navigate = useNavigate();

  return (
    <div className="">
      <button onClick={onToggle}>

      </button>
    </div>
  );
};

export default ProfileDropDown;
