import { Toast } from '@base-ui/react/toast';
import { useI18n } from '~/i18n/use-i18n';
import { type ToastData, toastManager } from '~/stores/toast';

/** 底部的提示条，带撤销。鼠标停在上面、或者离开页面时不计时，手机上可以往下滑走 */
export function Toasts() {
  return (
    <Toast.Provider toastManager={toastManager} limit={1}>
      <Toast.Portal>
        <Toast.Viewport className="toasts">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

function ToastList() {
  const { t } = useI18n();
  const { toasts, close } = Toast.useToastManager<ToastData>();
  return toasts.map(
    (toast) =>
      toast.data && (
        <Toast.Root key={toast.id} toast={toast} className="toast" swipeDirection={['down', 'up']}>
          <Toast.Content className="toast-content">
            <Toast.Description render={<span />}>{t.toasts[toast.data.message]}</Toast.Description>
            <Toast.Action
              onClick={() => {
                close(toast.id);
                toast.data?.undo();
              }}
            >
              {t.undo}
            </Toast.Action>
          </Toast.Content>
        </Toast.Root>
      ),
  );
}
