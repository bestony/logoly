import { useSelector } from '@tanstack/react-store';
import { useI18n } from '~/i18n/use-i18n';
import { hideToast, toastStore } from '~/stores/toast';

export function Toast() {
  const { t } = useI18n();
  const toast = useSelector(toastStore, (state) => state);
  return (
    <div className="toast" role="status" hidden={!toast}>
      {toast && (
        <>
          <span>{t.toasts[toast.message]}</span>
          <button
            type="button"
            onClick={() => {
              hideToast();
              toast.undo();
            }}
          >
            {t.undo}
          </button>
        </>
      )}
    </div>
  );
}
