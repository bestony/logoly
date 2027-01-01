import { useState } from 'react';
import {
  autoSplit,
  clean,
  fontOf,
  info,
  lineSplit,
  STYLES,
  sizeParts,
  twoLines,
} from '~/engine/engine.js';
import { ICONS } from '~/engine/icons.js';
import type { ColorKey, FullSpec, LetterCase, Palette } from '~/engine/types';
import { fieldName, optionName, optionValueName } from '~/i18n/engine-labels';
import { fill } from '~/i18n/messages';
import { useI18n } from '~/i18n/use-i18n';
import { colorKeys, palettesFor } from '~/lib/palettes';
import { ALL_ICONS } from '~/lib/specs';
import { DEFAULT_NAME } from '~/stores/generator';
import { IconGlyph } from '../logo-svg';
import { SelectBox } from '../select-box';
import { TextInput } from '../text-input';
import { ColorField } from './color-field';
import { Choices, Section } from './fields';
import { FontPicker } from './font-picker';
import type { ChangeDraft } from './use-draft';

interface Props {
  spec: FullSpec;
  /** 变了就让文字框换成 spec 里的内容 */
  revision: number;
  /** 名字留空时用它 */
  fallbackName: string;
  change: ChangeDraft;
}

export function Controls({ spec, revision, fallbackName, change }: Props) {
  const { t } = useI18n();
  const style = STYLES[spec.style];
  const name = clean(spec.name).t || DEFAULT_NAME;
  const length = [...name].length;
  const font = fontOf(spec, name);
  const two = twoLines(spec, name);
  const parts = sizeParts(spec, name);
  const drawsIcon = style.icon && !(style.id === 'ring' && spec.o.mid !== 'icon');
  const badge = style.id === 'badge' || style.id === 'combo';
  // 这些风格的小图标用图案，不用字
  const pictureMark =
    ['icon', 'pattern', 'overlap', 'play', 'heart'].includes(style.id) ||
    (style.id === 'ring' && drawsIcon);

  const setOption = (key: string, value: string) =>
    change(`o.${key}${value}`, ({ o }) => ({
      o: { ...o, [key]: value },
      ...(key === 'ln' && { split: undefined }),
    }));

  return (
    <>
      <Section label={t.name}>
        <TextInput
          key={revision}
          initial={spec.name}
          maxLength={24}
          aria-label={t.name}
          onCommit={(value) =>
            change('name', () => ({ name: value.trim() || fallbackName, split: undefined }))
          }
        />
      </Section>
      {style.id === 'sub' && (
        <Section label={t.subShort}>
          <TextInput
            key={revision}
            initial={spec.sub}
            maxLength={40}
            aria-label={t.subShort}
            onCommit={(value) => change('sub', () => ({ sub: value.trim() }))}
          />
        </Section>
      )}

      <FontPicker spec={spec} name={name} change={change} />

      <Section label={t.palette}>
        <Colors spec={spec} change={change} />
      </Section>

      {style.opts.map((option) => {
        const [key, , values] = option;
        return (
          <Section key={key} label={optionName(t, style.id, option)}>
            <Choices
              value={spec.o[key]}
              items={values.map((value) => [value[0], optionValueName(t, style.id, key, value)])}
              onChange={(value) => setOption(key, value)}
            />
          </Section>
        );
      })}

      {two !== null && length > 1 && (
        <Section label={t.lines}>
          <Choices
            value={two ? '2' : '1'}
            items={Object.entries(t.lineCounts)}
            onChange={(value) => setOption('ln', value)}
          />
        </Section>
      )}

      {drawsIcon && (
        <Section label={t.icon}>
          <IconPicker
            value={spec.icon}
            onChange={(icon) => change(`icon${icon}`, () => ({ icon }))}
          />
        </Section>
      )}

      {(style.split || two) && length > 2 && (
        <Section label={t.splitAt}>
          <input
            type="range"
            min={1}
            max={length - 1}
            value={spec.split || (two ? lineSplit(name) : autoSplit(name))}
            aria-label={t.splitAt}
            onChange={(event) => {
              const split = Number(event.target.value);
              change('split', () => ({ split }));
            }}
          />
        </Section>
      )}

      {parts && (
        <Section label={t.size}>
          <Sizes
            value={spec.sz ?? [1, 1]}
            labels={
              parts === 'sub'
                ? [t.name, t.subShort]
                : [
                    optionValueName(t, 'pornhub', 'side', ['first', '前半段']),
                    optionValueName(t, 'pornhub', 'side', ['last', '后半段']),
                  ]
            }
            onChange={(part, size) =>
              change(`size${part}`, ({ sz = [1, 1] }) => {
                const next: [number, number] = part ? [sz[0], size] : [size, sz[1]];
                return { sz: next.every((value) => value === 1) ? undefined : next };
              })
            }
          />
        </Section>
      )}

      {/\p{Lu}|\p{Ll}/u.test(name) && !style.noText && (
        <Section label={t.letterCase}>
          <Choices
            value={spec.cs || style.cs || info(font).cs}
            items={Object.entries(t.cases)}
            onChange={(value) => change(`cs${value}`, () => ({ cs: value as LetterCase }))}
          />
        </Section>
      )}

      {!style.noTrack && !style.noText && (
        <Section label={t.tracking}>
          <input
            type="range"
            min={-0.1}
            max={0.5}
            step={0.01}
            value={spec.track ?? info(font).track}
            aria-label={t.tracking}
            onChange={(event) => {
              const track = Number(event.target.value);
              change('track', () => ({ track }));
            }}
          />
        </Section>
      )}

      {/* 拼字爱心不显示名字时，格子里还有字 */}
      {(spec.o.txt !== 'no' || style.id === 'heart') && (
        <Section label={t.flip}>
          <Choices
            value={spec.flip ?? 'none'}
            items={Object.entries(t.flips)}
            onChange={(flip) =>
              change(`flip${flip}`, () => ({
                flip: flip === 'none' ? undefined : (flip as FullSpec['flip']),
              }))
            }
          />
        </Section>
      )}

      {!pictureMark && !badge && length > 1 && (
        <Section label={t.markLetters}>
          <Choices
            value={spec.mk || '1'}
            items={Object.entries(t.markCounts)}
            onChange={(mk) => change(`mk${mk}`, () => ({ mk }))}
          />
        </Section>
      )}
    </>
  );
}

interface SizesProps {
  value: [number, number];
  labels: [string, string];
  onChange: (part: number, size: number) => void;
}

/** 前后两段各一个滑块 */
function Sizes({ value, labels, onChange }: SizesProps) {
  return (
    <div className="sizes">
      {labels.map((label, part) => (
        <label key={label}>
          <span>{label}</span>
          <input
            type="range"
            min={0.4}
            max={1.6}
            step={0.05}
            value={value[part]}
            aria-label={label}
            aria-valuetext={`${Math.round(value[part] * 100)}%`}
            onChange={(event) => onChange(part, Number(event.target.value))}
          />
          <small>{Math.round(value[part] * 100)}%</small>
        </label>
      ))}
    </div>
  );
}

function Colors({ spec, change }: Pick<Props, 'spec' | 'change'>) {
  const { t } = useI18n();
  const style = STYLES[spec.style];
  const keys = colorKeys(style);
  const swatch = ({ fg, ac, c1, c2, c3 }: Palette) =>
    style.tri
      ? `conic-gradient(${c1} 33%, ${c2} 0 66%, ${c3} 0)`
      : `linear-gradient(90deg, ${fg} 50%, ${ac} 50%)`;
  const setColor = (key: ColorKey, value: string) =>
    change(`color-${key}`, ({ p }) => ({ p: { ...p, [key]: value } }));

  return (
    <>
      <div className="palettes">
        {palettesFor(style).map((palette, index) => (
          <button
            key={Object.values(palette).join()}
            type="button"
            aria-label={fill(t.paletteItem, { number: index + 1 })}
            aria-pressed={keys.every((key) => palette[key] === spec.p[key])}
            style={{ background: palette.bg }}
            onClick={() => change(`palette${index}`, () => ({ p: { ...palette } }))}
          >
            <i style={{ background: swatch(palette) }} />
          </button>
        ))}
      </div>
      <div className="colors">
        {keys.map((key) => (
          <ColorField
            key={key}
            label={t.colors[key]}
            // 有的方案没有这种颜色，引擎也不画
            value={spec.p[key] ?? '#000000'}
            onChange={(value) => setColor(key, value)}
          />
        ))}
        {keys.includes('fg') && (
          <button
            type="button"
            className="plain swap"
            onClick={() =>
              change(`swap${Date.now()}`, ({ p }) => ({ p: { ...p, bg: p.fg, fg: p.bg } }))
            }
          >
            {t.swapColors}
          </button>
        )}
      </div>
    </>
  );
}

interface IconPickerProps {
  value: string | undefined;
  onChange: (icon: string) => void;
}

function IconPicker({ value, onChange }: IconPickerProps) {
  const { t } = useI18n();
  const [category, setCategory] = useState('');
  return (
    <>
      <SelectBox
        className="icon-category"
        label={t.iconCategory}
        hideLabel
        value={category}
        items={[
          { value: '', label: t.allIcons },
          ...Object.keys(ICONS).map((key) => ({ value: key, label: fieldName(t, key) })),
        ]}
        onChange={setCategory}
      />
      <div className="icons">
        {(ICONS[category] ?? ALL_ICONS).map(([key, markup]) => (
          <button
            key={key}
            type="button"
            aria-label={key}
            aria-pressed={key === value}
            onClick={() => onChange(key)}
          >
            <IconGlyph markup={markup} />
          </button>
        ))}
      </div>
    </>
  );
}
