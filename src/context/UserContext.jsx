import { createContext, useCallback, useMemo, useState } from "react";
import { users } from "../data/users";
import { permissions } from "../constants/permissions";

export const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(users[0]);

  const switchRole = useCallback((role) => {
    const user = users.find((user) => user.role === role);

    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const hasPermission = useCallback(
    (action) => {
      return Boolean(permissions[currentUser.role]?.[action]);
    },
    [currentUser],
  );

  const value = useMemo(
    () => ({
      currentUser,
      switchRole,
      hasPermission,
    }),
    [currentUser, switchRole, hasPermission],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
