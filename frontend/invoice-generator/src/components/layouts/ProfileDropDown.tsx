import { ChevronDown, LogOut, Settings, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ProfileDropDownProps {
  isOpen: boolean;
  onToggle: (e: React.MouseEvent) => void;
  avatar: string;
  companyName: string;
  email: string;
  onLogout: () => void;
}

const ProfileDropDown = ({
  isOpen,
  onToggle,
  avatar,
  companyName,
  email,
  onLogout,
}: ProfileDropDownProps) => {
  const navigate = useNavigate();

  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className="flex items-center gap-2 rounded-lg p-1.5 transition-colors duration-200 hover:bg-gray-100"
      >
        {avatar ? (
          <img
            src={avatar}
            alt={companyName}
            className="h-8 w-8 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-900 text-sm font-semibold text-white">
            {companyName ? companyName.charAt(0).toUpperCase() : "U"}
          </div>
        )}
        <ChevronDown
          className={`h-4 w-4 text-gray-600 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 z-50 mt-2 w-56 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
          <div className="border-b border-gray-100 px-4 py-3">
            <p className="truncate text-sm font-medium text-gray-900">
              {companyName}
            </p>
            <p className="truncate text-xs text-gray-500">{email}</p>
          </div>

          <button
            onClick={() => navigate("/profile")}
            className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
          >
            <User className="h-4 w-4" />
            Profile
          </button>

          <button
            onClick={() => navigate("/settings")}
            className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
          >
            <Settings className="h-4 w-4" />
            Settings
          </button>

          <button
            onClick={onLogout}
            className="flex w-full items-center gap-2 border-t border-gray-100 px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileDropDown;
