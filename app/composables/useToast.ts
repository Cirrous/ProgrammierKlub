export type Toast = {
  id: number;
  type: "success" | "error";
  message: string;
};

let nextId = 0;

/** Kleine Toast-Benachrichtigungen, angezeigt von components/AppToaster.vue */
export function useToast() {
  const toasts = useState<Toast[]>("toasts", () => []);

  function dismiss(id: number) {
    toasts.value = toasts.value.filter((toast) => toast.id !== id);
  }

  function show(type: Toast["type"], message: string) {
    const id = nextId++;
    toasts.value = [...toasts.value, { id, type, message }];
    setTimeout(() => dismiss(id), 4000);
  }

  return {
    toasts,
    dismiss,
    success: (message: string) => show("success", message),
    error: (message: string) => show("error", message),
  };
}
