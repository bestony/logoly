import { useId, useState } from 'react';
import { fill } from '~/i18n/messages';
import { useI18n } from '~/i18n/use-i18n';
import { parseColor } from '~/lib/palettes';

interface Props {
  label: string;
  /** #rrggbb */
  value: string;
  onChange: (color: string) => void;
}

/** 已经不可能是色号了：有别的字符，或者太长 */
const hopeless = (text: string) => !/^#?[0-9a-f]{0,6}$/i.test(text.normalize('NFKC').trim());

/** 一种颜色：左边是浏览器的取色器，右边能直接填色号 */
export function ColorField({ label, value, onChange }: Props) {
  const { t } = useI18n();
  const id = useId();
  // 正在填的内容。at 是填的时候的颜色，颜色从别处换掉以后，填到一半的就不要了
  const [draft, setDraft] = useState<{ text: string; at: string; done?: boolean }>();
  const typing = draft?.at === value ? draft : undefined;
  const wrong = Boolean(
    typing && !parseColor(typing.text) && (typing.done || hopeless(typing.text)),
  );

  const apply = (text: string) => {
    const color = parseColor(text);
    if (color && color !== value) onChange(color);
    return color ?? value;
  };
  /** 填完了：能用就换上，写成完整的样子；不能用就留着，说明怎么写 */
  const finish = () => {
    if (!typing) return;
    if (!typing.text.trim() || parseColor(typing.text)) {
      apply(typing.text);
      setDraft(undefined);
    } else setDraft({ ...typing, done: true });
  };

  return (
    <div className="color">
      <input
        id={`${id}-pick`}
        type="color"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <div>
        <label htmlFor={`${id}-pick`}>{label}</label>
        <input
          type="text"
          className="code"
          dir="ltr"
          aria-label={fill(t.colorCode, { color: label })}
          aria-invalid={wrong}
          aria-describedby={wrong ? id : undefined}
          autoComplete="off"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="done"
          value={typing?.text ?? value.toUpperCase()}
          onChange={(event) => {
            const text = event.target.value;
            // 三位的可能还没打完，等填完再换；粘贴进来的马上换
            const pasted = (event.nativeEvent as InputEvent).inputType === 'insertFromPaste';
            const full = text.replace(/[^0-9a-f]/gi, '').length === 6;
            setDraft({ text, at: pasted || full ? apply(text) : value });
          }}
          // 点进来就全选，直接打或粘贴就换掉
          onFocus={(event) => event.target.select()}
          onBlur={finish}
          onKeyDown={(event) => {
            if (event.key === 'Enter') finish();
          }}
        />
      </div>
      {wrong && (
        <p id={id} role="alert">
          {t.badColor}
        </p>
      )}
    </div>
  );
}
