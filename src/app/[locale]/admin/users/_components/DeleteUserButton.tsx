"use client";

import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { deleteUser } from "../_actions/user";
import {toast} from "sonner"

function DeleteUserButton({ userId }: { userId: string }) {
  const [state, setState] = useState<{
    pending: boolean;
    status: null | number;
    message: string;
  }>({
    pending: false,
    status: null,
    message: "",
  });
  const handleDelete = async (id: string) => {
    try {
      setState((prev) => {
        return { ...prev, pending: true };
      });
      const res = await deleteUser(id);
      setState((prev) => {
        return { ...prev, status: res.status, message: res.message };
      });
    } catch (error) {
      console.log(error);
    } finally {
      setState((prev) => {
        return { ...prev, pending: false };
      });
    }
  };

  useEffect(() => {
    if (state.message && state.status && !state.pending) {
        toast(state.message, {
            className: state.status === 200 ? "text-green" : "text-red",
            style: {
              color: state.status === 200 ? "#4CAF50" : "#F44336", // Texte vert pour succès, rouge pour erreur
              backgroundColor: "#ffffff", // Toujours blanc
              border: `1px solid ${state.status === 200 ? "#388E3C" : "#D32F2F"}`, 
              borderRadius: "8px",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
              padding: "16px",
              fontSize: "16px",
              fontWeight: "600",
              transition: "all 0.3s ease-in-out",
            },
            icon: state.status === 200 ? "✅" : "❌", // Icône succès ou erreur
          });
    }
  }, [state.pending, state.message, state.status]);
  return (
    <Button
      type="button"
      variant="outline"
      disabled={state.pending}
      onClick={() => handleDelete(userId)}
    >
      <Trash2 />
    </Button>
  );
}

export default DeleteUserButton;