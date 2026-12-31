import { type ReactNode, useCallback, useState } from 'react';
import {
  autoSplit,
  CJK,
  clean,
  FONTS,
  fontOf,
  fontsFor,
  lineSplit,
  render,
  STYLES,
  twoLines,
} from '~/engine/engine.js';
import { ICONS } from '~/engine/icons.js';
import type { ColorKey, FontId, FullSpec, LetterCase, Palette } from '~/engine/types';
import { fieldName, fontName, optionName, optionValueName } from '~/i18n/engine-labels';
import { useI18n } from '~/i18n/use-i18n';
import { colorKeys, palettesFor } from '~/lib/palettes';
import { ALL_ICONS } from '~/lib/specs';
import { DEFAULT_NAME } from '~/stores/generator';
import { IconGlyph, Markup, useDrawing } from '../logo-svg';
import { TextInput } from '../text-input';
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
  const { locale, t } = useI18n();
  const style = STYLES[spec.style];
  const name = clean(spec.name).t || DEFAULT_NAME;
  const length = [...name].length;
  const font = fontOf(spec, name);
  const fonts = fontsFor(style.id, name);
  const two = twoLines(spec, name);
  const drawsIcon = style.icon && !(style.id === 'ring' && spec.o.mid !== 'icon');
  const badge = style.id === 'badge' || style.id === 'combo';
  // 这些风格的小图标用图案，不用字
  const pictureMark =
    ['icon', 'pattern', 'overlap'].includes(style.id) || (style.id === 'ring' && drawsIcon);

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

      {fonts.length > 1 && (
        <Section label={t.font}>
          <div className="fonts">
            {fonts.map((id) => (
              <FontButton
                key={id}
                id={id}
                name={name}
                pressed={id === font}
                onPress={() =>
                  change(`font${id}`, () => ({
                    [CJK.test(name) ? 'fc' : 'fl']: id,
                    track: undefined,
                    cs: undefined,
                  }))
                }
              />
            ))}
          </div>
        </Section>
      )}

      <Section label={t.palette}>
        <Colors spec={spec} change={change} />
      </Section>

      {style.opts.map((option) => {
        const [key, , values] = option;
        return (
          <Section key={key} label={optionName(locale, style.id, option)}>
            <Choices
              value={spec.o[key]}
              items={values.map((value) => [
                value[0],
                optionValueName(locale, style.id, key, value),
              ])}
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

      {/[A-Za-z]/.test(name) && !style.noText && (
        <Section label={t.letterCase}>
          <Choices
            value={spec.cs || style.cs || FONTS[font].cs}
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
            value={spec.track ?? FONTS[font].track}
            aria-label={t.tracking}
            onChange={(event) => {
              const track = Number(event.target.value);
              change('track', () => ({ track }));
            }}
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

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section>
      <span className="label">{label}</span>
      {children}
    </section>
  );
}

interface ChoicesProps {
  value: string;
  items: [value: string, label: string][];
  onChange: (value: string) => void;
}

function Choices({ value, items, onChange }: ChoicesProps) {
  return (
    <div className="choices">
      {items.map(([item, label]) => (
        <button
          key={item}
          type="button"
          aria-pressed={item === value}
          onClick={() => onChange(item)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

interface FontButtonProps {
  id: FontId;
  name: string;
  pressed: boolean;
  onPress: () => void;
}

/** 直接用这款字体写出名字 */
function FontButton({ id, name, pressed, onPress }: FontButtonProps) {
  const { locale } = useI18n();
  const label = fontName(locale, id);
  const draw = useCallback(
    () =>
      render(
        { style: 'word', fl: id, fc: id, p: { fg: 'currentColor', bg: '#ffffff' }, o: { ln: '1' } },
        name,
      ),
    [id, name],
  );
  const { value, failed } = useDrawing(draw);
  return (
    <button type="button" aria-label={label} title={label} aria-pressed={pressed} onClick={onPress}>
      {failed ? label : <Markup svg={value?.svg} />}
    </button>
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
            aria-label={t.paletteItem(index + 1)}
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
          <label key={key}>
            <input
              type="color"
              value={spec.p[key]}
              onChange={(event) => setColor(key, event.target.value)}
            />
            <span>{t.colors[key]}</span>
          </label>
        ))}
        {keys.includes('fg') && (
          <button
            type="button"
            className="plain"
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
  const { locale, t } = useI18n();
  const [category, setCategory] = useState('');
  return (
    <>
      <select
        className="icon-category"
        aria-label={t.iconCategory}
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      >
        <option value="">{t.allIcons}</option>
        {Object.keys(ICONS).map((key) => (
          <option key={key} value={key}>
            {fieldName(locale, key)}
          </option>
        ))}
      </select>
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
