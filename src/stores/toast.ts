import { Toast } from '@base-ui/react/toast';

/** 提示写成代号，文字由界面按当前语言翻译 */
export type ToastMessage = 'favoriteRemoved' | 'favoriteUpdated' | 'changesKept';

export interface ToastData {
  message: ToastMessage;
  undo: () => void;
}

export const toastManager = Toast.createToastManager<ToastData>();

const VISIBLE_FOR = 7000;
/** 一次只留一条，新的替换旧的 */
const ID = 'notice';

export const showToast = (message: ToastMessage, undo: () => void) =>
  toastManager.add({ id: ID, data: { message, undo }, timeout: VISIBLE_FOR });
