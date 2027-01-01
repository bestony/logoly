import { useCallback, useEffect, useId, useState } from 'react';
import { clean, contrast, mark, STYLES } from '~/engine/engine.js';
import type { FullSpec } from '~/engine/types';
import { styleName } from '~/i18n/engine-labels';
import { fill } from '~/i18n/messages';
import { useI18n } from '~/i18n/use-i18n';
import { trackDownload } from '~/lib/analytics';
import {
  buildFavicon,
  buildIconPack,
  buildKit,
  download,
  drawForExport,
  type ExportSize,
  fileName,
  gifBlob,
  pixelSize,
  pngBlob,
  SIZE_LIMIT,
  SIZES,
  svgBlob,
} from '~/lib/export';
import { pdfBlob } from '~/lib/pdf';
import { iconMarkup } from '~/lib/specs';
import { Markup, useDrawing } from '../logo-svg';
import { SelectBox } from '../select-box';

/** 低于这个对比度，字基本看不清 */
const LOWEST_CONTRAST = 1.6;

/** 按实际大小摆出来，看得清才好用：浏览器标签上是 16，高分屏和书签里是 32 */
const PREVIEW_SIZES = [16, 32];

/** 压在底色上的文字，或压在色块上的字，颜色是不是太接近 */
export function hasLowContrast({ style: id, p, o }: FullSpec) {
  const keys = STYLES[id].keys.split(',');
  const textOnBackground =
    keys.includes('fg') &&
    (!keys.includes('on') ||
      (id === 'heart' && o.txt === 'yes') ||
      ['pornhub', 'youtube', 'block', 'combo', 'stack', 'icon', 'tiles', 'split'].includes(id));
  const textOnAccent =
    keys.includes('on') &&
    !(id === 'stack' && o.base === 'none') &&
    !(id === 'heart' && o.kind === 'bare') &&
    !(id === 'icon' && o.base !== 'fill');
  return (
    (textOnBackground && contrast(p.fg, p.bg) < LOWEST_CONTRAST) ||
    (textOnAccent && p.on && p.ac && contrast(p.on, p.ac) < LOWEST_CONTRAST)
  );
}

const CUSTOM = 'custom';

const inLimit = (length: number) => length >= SIZE_LIMIT.min && length <= SIZE_LIMIT.max;

/** 填的宽或高。空着是 undefined，不能用的是 NaN。中文输入法打出来的全角数字也认 */
function readLength(text: string) {
  const digits = text.normalize('NFKC').trim();
  if (!digits) return undefined;
  const length = /^\d+$/.test(digits) ? Number(digits) : Number.NaN;
  return inLimit(length) ? length : Number.NaN;
}

interface Props {
  spec: FullSpec;
  /** 名字不适合这种风格的原因，适合时是空串 */
  problem: string;
}

export function ExportBar({ spec, problem }: Props) {
  const { t } = useI18n();
  // 手机上先收起单个文件，给上面的调节留地方
  const [showSingle, setShowSingle] = useState(() => window.innerWidth > 860);
  const [preset, setPreset] = useState(1024);
  const [custom, setCustom] = useState(false);
  const [widthText, setWidthText] = useState(String(preset));
  const [heightText, setHeightText] = useState('');
  const [background, setBackground] = useState(true);
  const [square, setSquare] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');

  const hintId = useId();

  // biome-ignore lint/correctness/useExhaustiveDependencies: 设计或尺寸一改，上次导出的结果就过时了
  useEffect(() => setStatus(''), [spec, custom, widthText, heightText]);

  const disabled = Boolean(problem);
  const width = readLength(widthText);
  const height = readLength(heightText);
  const fixed = custom && Boolean(width && height);
  const size: ExportSize = custom ? { width, height } : preset;
  const { value: shape } = useDrawing(
    useCallback(
      async () =>
        disabled || !custom || fixed
          ? undefined
          : drawForExport(spec, { size: SIZE_LIMIT.max, background, square }),
      [spec, disabled, custom, fixed, background, square],
    ),
  );
  // 只填了一边时，另一边会是多少
  const pixels = shape && !fixed && (width || height) ? pixelSize(shape, size) : undefined;
  const wrongSize =
    custom &&
    (Number.isNaN(width) ||
      Number.isNaN(height) ||
      !(width || height) ||
      (pixels && Math.max(pixels.width, pixels.height) > SIZE_LIMIT.max));

  const run = async (task: () => Promise<void>, done: string, failed = t.saveFailed) => {
    if (busy) return;
    setBusy(true);
    setStatus(t.working);
    try {
      await task();
      setStatus(done);
    } catch (error) {
      console.error(error);
      setStatus(failed);
    } finally {
      setBusy(false);
    }
  };
  const blocked = disabled || Boolean(wrongSize);
  const draw = () => drawForExport(spec, { size, background, square });

  const saveKit = () =>
    run(async () => {
      const kit = await buildKit(spec, t, (step, total) =>
        setStatus(fill(t.packing, { step, total })),
      );
      download(fileName(spec.name, 'zip'), kit);
      trackDownload('zip');
    }, t.savedKit);
  const savePng = () =>
    run(async () => {
      download(fileName(spec.name, 'png'), await pngBlob(await draw(), size));
      trackDownload('png');
    }, t.savedPng);
  const saveGif = () =>
    run(async () => {
      download(fileName(spec.name, 'gif'), await gifBlob(await draw(), size));
      trackDownload('gif');
    }, t.savedGif);
  const saveSvg = () =>
    run(async () => {
      download(fileName(spec.name, 'svg'), svgBlob((await draw()).svg));
      trackDownload('svg');
    }, t.savedSvg);
  const savePdf = () =>
    run(async () => {
      download(fileName(spec.name, 'pdf'), pdfBlob(await draw()));
      trackDownload('pdf');
    }, t.savedPdf);
  const saveIco = () =>
    run(async () => {
      download('favicon.ico', await buildFavicon(spec));
      trackDownload('ico');
    }, t.savedIco);
  const saveIcons = () =>
    run(async () => {
      download(fileName(spec.name, 'zip', 'favicon'), await buildIconPack(spec, t));
      trackDownload('icons');
    }, t.savedIcons);
  const copySvg = () =>
    run(async () => navigator.clipboard.writeText((await draw()).svg), t.copied, t.copyFailed);

  const missing = [
    ...new Set([...clean(spec.name).bad, ...(spec.style === 'sub' ? clean(spec.sub).bad : [])]),
  ];
  const warning = problem
    ? fill(t.notFit, { name: spec.name, style: styleName(t, spec.style), why: problem })
    : wrongSize
      ? fill(t.sizeRange, SIZE_LIMIT)
      : missing.length
        ? fill(t.fontMissing, { chars: missing.join(' ') })
        : hasLowContrast(spec)
          ? t.lowContrast
          : '';
  const { value: icon } = useDrawing(
    useCallback(
      async () => (disabled ? undefined : (await mark(spec, spec.name, iconMarkup(spec.icon))).svg),
      [spec, disabled],
    ),
  );

  return (
    <div className="export">
      <div className="row primary">
        <button type="button" className="main" disabled={disabled} onClick={saveKit}>
          {t.downloadKit}
        </button>
        <button
          type="button"
          className="plain"
          aria-expanded={showSingle}
          aria-controls="single-file"
          onClick={() => setShowSingle(!showSingle)}
        >
          {t.singleFile}
        </button>
      </div>
      <div id="single-file" hidden={!showSingle}>
        <div className="row">
          <SelectBox
            className="inline"
            label={t.exportSize}
            value={custom ? CUSTOM : String(preset)}
            items={[
              ...SIZES.map((value) => ({ value: String(value), label: String(value) })),
              { value: CUSTOM, label: t.customSize },
            ]}
            onChange={(value) => {
              setCustom(value === CUSTOM);
              if (value !== CUSTOM) setPreset(Number(value));
            }}
          />
          <label>
            <input
              type="checkbox"
              checked={background}
              onChange={(event) => setBackground(event.target.checked)}
            />
            <span>{t.withBackground}</span>
          </label>
          <label>
            <input
              type="checkbox"
              checked={square && !fixed}
              disabled={fixed}
              onChange={(event) => setSquare(event.target.checked)}
            />
            <span>{t.square}</span>
          </label>
        </div>
        {custom && (
          <div className="row size">
            <SizeInput
              label={t.width}
              value={widthText}
              placeholder={pixels?.width}
              hintId={hintId}
              wrong={Number.isNaN(width)}
              onChange={setWidthText}
            />
            <span aria-hidden="true">×</span>
            <SizeInput
              label={t.height}
              value={heightText}
              placeholder={pixels?.height}
              hintId={hintId}
              wrong={Number.isNaN(height)}
              onChange={setHeightText}
            />
          </div>
        )}
        <div className="row formats">
          <button type="button" className="plain" disabled={blocked} onClick={savePng}>
            PNG
          </button>
          <button type="button" className="plain" disabled={blocked} onClick={saveGif}>
            GIF
          </button>
          <button type="button" className="plain" disabled={blocked} onClick={saveSvg}>
            SVG
          </button>
          <button type="button" className="plain" disabled={blocked} onClick={savePdf}>
            PDF
          </button>
          <button type="button" className="plain" disabled={blocked} onClick={copySvg}>
            {t.copySvg}
          </button>
        </div>
        {/* biome-ignore lint/a11y/useSemanticElements: 一排按钮，不是表单 */}
        <div className="row site-icons" role="group" aria-label="Favicon">
          <span className="icon-sizes">
            {PREVIEW_SIZES.map((length) => (
              <Markup key={length} svg={icon} style={{ width: length, height: length }} />
            ))}
          </span>
          <button type="button" className="plain" disabled={disabled} onClick={saveIco}>
            favicon.ico
          </button>
          <button type="button" className="plain" disabled={disabled} onClick={saveIcons}>
            {t.downloadIcons}
          </button>
        </div>
      </div>
      <p id={hintId} className="hint" role="status" data-clarity-mask="true">
        {status || warning}
      </p>
    </div>
  );
}

interface SizeInputProps {
  label: string;
  value: string;
  /** 空着时显示按比例算出来的数 */
  placeholder?: number;
  hintId: string;
  wrong: boolean;
  onChange: (value: string) => void;
}

const SizeInput = ({ label, value, placeholder, hintId, wrong, onChange }: SizeInputProps) => (
  <label>
    <span>{label}</span>
    <input
      type="text"
      inputMode="numeric"
      autoComplete="off"
      dir="ltr"
      value={value}
      placeholder={placeholder === undefined ? undefined : String(placeholder)}
      aria-invalid={wrong}
      aria-describedby={hintId}
      onChange={(event) => onChange(event.target.value)}
    />
  </label>
);
