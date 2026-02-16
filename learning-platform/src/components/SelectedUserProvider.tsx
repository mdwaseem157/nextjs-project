"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { User, getUsers } from "@/lib/platformApi";
import { getStoredSelectedUserId, setStoredSelectedUserId } from "@/lib/userSelection";

interface SelectedUserContextType {
  users: User[];
  selectedUserId: number;
  selectedUser: User | null;
  setSelectedUserId: (userId: number) => void;
}

const SelectedUserContext = createContext<SelectedUserContextType | undefined>(undefined);

export function SelectedUserProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserIdState] = useState<number>(1);

  useEffect(() => {
    async function loadUsers() {
      try {
        const userList = await getUsers();
        setUsers(userList);
        if (userList.length === 0) {
          return;
        }

        const stored = getStoredSelectedUserId();
        const resolved = stored && userList.some((user) => user.id === stored) ? stored : userList[0].id;
        setSelectedUserIdState(resolved);
        setStoredSelectedUserId(resolved);
      } catch {
        setUsers([]);
      }
    }

    void loadUsers();
  }, []);

  const selectedUser = useMemo(
    () => users.find((user) => user.id === selectedUserId) ?? null,
    [users, selectedUserId]
  );

  function setSelectedUserId(userId: number) {
    setSelectedUserIdState(userId);
    setStoredSelectedUserId(userId);
  }

  return (
    <SelectedUserContext.Provider value={{ users, selectedUserId, selectedUser, setSelectedUserId }}>
      {children}
    </SelectedUserContext.Provider>
  );
}

export function useSelectedUser() {
  const context = useContext(SelectedUserContext);
  if (!context) {
    throw new Error("useSelectedUser must be used within a SelectedUserProvider");
  }
  return context;
}
