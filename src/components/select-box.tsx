import { Select } from '@base-ui/react/select';

interface Props<T extends string> {
  /** 上面显示的标题。标题已经写在别处时用 hideLabel，只给读屏软件听 */
  label: string;
  hideLabel?: boolean;
  value: T;
  items: { value: T; label: string; lang?: string }[];
  onChange: (value: T) => void;
  className?: string;
}

/** 下拉选择框 */
export function SelectBox<T extends string>({
  label,
  hideLabel,
  value,
  items,
  onChange,
  className = '',
}: Props<T>) {
  return (
    <div className={`select ${className}`}>
      <Select.Root
        items={items}
        value={value}
        onValueChange={(next) => {
          if (next !== null) onChange(next);
        }}
      >
        {!hideLabel && <Select.Label className="label">{label}</Select.Label>}
        <Select.Trigger className="select-trigger" aria-label={hideLabel ? label : undefined}>
          <Select.Value />
          <Select.Icon className="select-icon">
            <Caret />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner
            className="popup-layer"
            sideOffset={4}
            alignItemWithTrigger={false}
            align="start"
          >
            <Select.Popup className="popup">
              <Select.List className="select-list">
                {items.map((item) => (
                  <Select.Item
                    key={item.value}
                    value={item.value}
                    className="select-item"
                    lang={item.lang}
                  >
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator className="select-check">
                      <Check />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}

export const Caret = () => (
  <svg className="glyph" viewBox="0 0 24 24" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const Check = () => (
  <svg className="glyph" viewBox="0 0 24 24" aria-hidden="true">
    <path d="m5 12.5 5 5 9-11" />
  </svg>
);
