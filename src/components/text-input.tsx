import { type ComponentProps, useState } from 'react';

interface Props extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange'> {
  initial: string;
  onCommit: (value: string) => void;
}

/**
 * 输入框里的文字自己管，用输入法拼写时不往外报，选定了字才算数。
 * 要从外面换掉文字，就换一个 key。
 */
export function TextInput({ initial, onCommit, ...props }: Props) {
  const [text, setText] = useState(initial);
  return (
    <input
      type="text"
      autoComplete="off"
      spellCheck={false}
      // 按输入的文字定方向；空着时跟着页面走
      dir={text ? 'auto' : undefined}
      {...props}
      value={text}
      onChange={(event) => {
        setText(event.target.value);
        if (!(event.nativeEvent as InputEvent).isComposing) onCommit(event.target.value);
      }}
      onCompositionEnd={(event) => {
        setText(event.currentTarget.value);
        onCommit(event.currentTarget.value);
      }}
    />
  );
}
