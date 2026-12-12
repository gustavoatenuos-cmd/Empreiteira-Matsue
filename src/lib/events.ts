/* Eventos internos da interface (sem dependências externas). */

export const TOAST_EVENT = "matsue:toast";
export const OPEN_DIAGNOSTIC_EVENT = "matsue:open-diagnostic";

export function showToast(message: string): void {
  window.dispatchEvent(new CustomEvent<string>(TOAST_EVENT, { detail: message }));
}

export function openDiagnostic(source: string): void {
  window.dispatchEvent(new CustomEvent<string>(OPEN_DIAGNOSTIC_EVENT, { detail: source }));
}
