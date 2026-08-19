import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("foodyUser");

    if (!savedUser) {
      return null;
    }

    try {
      return JSON.parse(savedUser);
    } catch {
      localStorage.removeItem("foodyUser");
      return null;
    }
  });

  const login = (email, password) => {
    const savedUser = localStorage.getItem("foodyUser");

    if (!savedUser) {
      return {
        success: false,
        message: "No account found. Please signup first.",
      };
    }

    let userData;

    try {
      userData = JSON.parse(savedUser);
    } catch {
      return {
        success: false,
        message: "Account data is invalid.",
      };
    }

    if (
      userData.email.trim().toLowerCase() !==
        email.trim().toLowerCase() ||
      userData.password !== password
    ) {
      return {
        success: false,
        message: "Invalid email or password.",
      };
    }

    setUser(userData);

    return {
      success: true,
      message: "Login successful!",
    };
  };

  const signup = (name, email, password) => {
    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    localStorage.setItem(
      "foodyUser",
      JSON.stringify(newUser)
    );

    setUser(newUser);

    return {
      success: true,
      message: "Account created successfully!",
    };
  };

  const logout = () => {
    localStorage.removeItem("foodyUser");
    localStorage.removeItem("foodyRemember");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}