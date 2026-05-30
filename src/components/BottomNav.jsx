import { useNavigate, useLocation } from "react-router-dom";
import { Map, Wallet, QrCode, Clock, Trophy } from "lucide-react";

const TABS = [
  { id: "map",     label: "Map",     Icon: Map,    path: "/map"      },
  { id: "wallet",  label: "Wallet",  Icon: Wallet, path: "/wallet"   },
  { id: "scan",    label: "Scan",    Icon: QrCode, path: "/scan"     },
  { id: "history", label: "History", Icon: Clock,  path: "/wallet"   },
  { id: "rewards", label: "Rewards", Icon: Trophy, path: "/rewards"  },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();  // tells us the current URL path

  return (
    <nav
      className="
        fixed bottom-0 left-0 right-0 z-50
        flex items-center justify-around
        h-16 px-2
        bg-bg-base/90 backdrop-blur-md
        border-t border-border
      "
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {TABS.map(({ id, label, Icon, path }) => {
        // Tab is active when the current URL matches its path
        const isActive = location.pathname === path ||
          (id === "history" && location.pathname === "/wallet");

        return (
          <button
            key={id}
            onClick={() => navigate(path)}
            className="flex flex-col items-center justify-center gap-1 flex-1 h-full"
          >
            <Icon
              size={22}
              className={isActive ? "text-accent" : "text-text-secondary"}
            />
            <span className={`text-[10px] font-medium ${
              isActive ? "text-accent" : "text-text-secondary"
            }`}>
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}