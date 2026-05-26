import { useEffect, useState } from "react";

export const useIsAuthenticated = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setIsAuthenticated(
      document.cookie.includes("campaigncue_session=") ||
        document.cookie.includes("next-auth.session-token=") ||
        document.cookie.includes("__Secure-next-auth.session-token="),
    );
  }, []);

  return isAuthenticated;
};
