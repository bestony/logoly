import { createStore } from '@tanstack/react-store';

/** 提示写成代号，文字由界面按当前语言翻译 */
export type ToastMessage = 'favoriteRemoved' | 'favoriteUpdated' | 'changesKept';

export interface Toast {
  message: ToastMessage;
  undo: () => void;
}

export const toastStore = createStore<Toast | null>(null);

const VISIBLE_FOR = 7000;
let timer: ReturnType<typeof setTimeout> | undefined;

export const hideToast = () => toastStore.setState(() => null);

export function showToast(message: ToastMessage, undo: () => void) {
  clearTimeout(timer);
  toastStore.setState(() => ({ message, undo }));
  timer = setTimeout(hideToast, VISIBLE_FOR);
}
