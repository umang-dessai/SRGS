import { X, Home, FileText, User, Settings, HelpCircle, LogOut, ArrowLeft } from 'lucide-react';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentScreen: string;
  onNavigate: (screen: string) => void;
  onLogout?: () => void;
  onBackToPortalSelector?: () => void;
}

export function SideMenu({ isOpen, onClose, currentScreen, onNavigate, onLogout, onBackToPortalSelector }: SideMenuProps) {
  // Get user data from localStorage
  const userName = localStorage.getItem('userName') || 'User';
  const userEmail = localStorage.getItem('userEmail') || 'user@example.com';
  
  const menuItems = [
    { icon: Home, label: 'Home', screen: 'home' },
    { icon: FileText, label: 'My Grievances', screen: 'grievances' },
    { icon: User, label: 'Profile', screen: 'profile' },
    { icon: Settings, label: 'Settings', screen: 'settings' },
    { icon: HelpCircle, label: 'Help & Support', screen: 'help' }
  ];

  const handleNavigation = (screen: string) => {
    onNavigate(screen);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}
      
      {/* Side Menu */}
      <div className={`fixed top-0 left-0 h-full w-64 bg-white z-50 shadow-xl transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Header */}
        <div className="bg-blue-600 text-white p-4">
          <div className="flex items-center justify-between mb-4">
            <h2>Menu</h2>
            <button onClick={onClose} className="p-2 hover:bg-blue-700 rounded-lg transition-colors">
              <X size={20} />
            </button>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <User size={24} />
            </div>
            <div>
              <p>{userName}</p>
              <p className="text-sm text-blue-100">{userEmail}</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => handleNavigation(item.screen)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                    currentScreen === item.screen
                      ? 'bg-blue-50 text-blue-600' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100">
          <button className="w-full flex items-center gap-3 p-3 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors" onClick={onLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
}