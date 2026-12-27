
"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { deleteMenu, type ActionState } from "./actions";

const initialState: ActionState = {
  success: false,
  message: "",
};

type Props = {
  menuId: string;
  menuName: string;
};

function DeleteButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        padding: "11px 17px",
        borderRadius: 9,
        border: "none",
        background: "#fb7272",
        color: "#190707",
        fontWeight: 800,
        cursor: pending ? "not-allowed" : "pointer",
        opacity: pending ? 0.6 : 1,
      }}
    >
      {pending ? "Menghapus..." : "Ya, Hapus Menu"}
    </button>
  );
}

export default function DeleteMenuDialog({
  menuId,
  menuName,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const [state, formAction] = useActionState(
    deleteMenu,
    initialState
  );

  useEffect(() => {
    if (!state.message) return;

    if (state.success) {
      setIsOpen(false);
    }

    window.dispatchEvent(
      new CustomEvent("menu-toast", {
        detail: {
          message: state.message,
          success: state.success,
        },
      })
    );
  }, [state]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        style={{
          padding: "8px 13px",
          borderRadius: 8,
          border: "1px solid rgba(251,114,114,.3)",
          background: "rgba(251,114,114,.08)",
          color: "#fb7272",
          fontSize: 12,
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        Hapus
      </button>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(0,0,0,.75)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={`delete-menu-title-${menuId}`}
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 420,
              padding: 26,
              borderRadius: 16,
              border: "1px solid rgba(251,114,114,.25)",
              background: "#0d1521",
              boxShadow: "0 20px 70px rgba(0,0,0,.5)",
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 12,
                background: "rgba(251,114,114,.1)",
                color: "#fb7272",
                fontSize: 24,
                marginBottom: 18,
              }}
            >
              !
            </div>

            <span className="admin-eyebrow">
              MENU MANAGEMENT
            </span>

            <h3
              id={`delete-menu-title-${menuId}`}
              style={{
                fontSize: 19,
                marginTop: 10,
                marginBottom: 12,
              }}
            >
              Hapus Menu?
            </h3>

            <p
              style={{
                color: "#8291a8",
                fontSize: 13,
                lineHeight: 1.7,
                marginBottom: 22,
              }}
            >
              Kamu yakin ingin menghapus menu{" "}
              <strong style={{ color: "#edf5ff" }}>
                {menuName}
              </strong>
              ? Tindakan ini tidak dapat dibatalkan.
            </p>

            {state.message && !state.success && (
              <div
                style={{
                  padding: 12,
                  marginBottom: 18,
                  borderRadius: 9,
                  background: "rgba(251,114,114,.08)",
                  border: "1px solid rgba(251,114,114,.2)",
                  color: "#fb7272",
                  fontSize: 12,
                  lineHeight: 1.6,
                }}
              >
                {state.message}
              </div>
            )}

            <form action={formAction}>
              <input
                type="hidden"
                name="id"
                value={menuId}
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 10,
                }}
              >
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  style={cancelButtonStyle}
                >
                  Batal
                </button>

                <DeleteButton />
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

const cancelButtonStyle = {
  padding: "11px 17px",
  borderRadius: 9,
  border: "1px solid rgba(130,145,168,.3)",
  background: "transparent",
  color: "#aab8ca",
  cursor: "pointer",
};
