import { useCallback, useEffect, useState } from 'react';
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
  fileName,
  PNG_SIZES,
  pngBlob,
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
      ['pornhub', 'block', 'combo', 'stack', 'icon', 'tiles', 'split'].includes(id));
  const textOnAccent =
    keys.includes('on') &&
    !(id === 'stack' && o.base === 'none') &&
    !(id === 'icon' && o.base !== 'fill');
  return (
    (textOnBackground && contrast(p.fg, p.bg) < LOWEST_CONTRAST) ||
    (textOnAccent && p.on && p.ac && contrast(p.on, p.ac) < LOWEST_CONTRAST)
  );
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
  const [size, setSize] = useState(1024);
  const [background, setBackground] = useState(true);
  const [square, setSquare] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');

  // biome-ignore lint/correctness/useExhaustiveDependencies: 设计一改，上次导出的结果就过时了
  useEffect(() => setStatus(''), [spec]);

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
  const draw = (length: number) => drawForExport(spec, { size: length, background, square });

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
      download(fileName(spec.name, 'png'), await pngBlob(await draw(size), size));
      trackDownload('png');
    }, t.savedPng);
  const saveSvg = () =>
    run(async () => {
      download(fileName(spec.name, 'svg'), svgBlob((await draw(1024)).svg));
      trackDownload('svg');
    }, t.savedSvg);
  const savePdf = () =>
    run(async () => {
      download(fileName(spec.name, 'pdf'), pdfBlob(await draw(1024)));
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
    run(async () => navigator.clipboard.writeText((await draw(1024)).svg), t.copied, t.copyFailed);

  const missing = [
    ...new Set([...clean(spec.name).bad, ...(spec.style === 'sub' ? clean(spec.sub).bad : [])]),
  ];
  const warning = problem
    ? fill(t.notFit, { name: spec.name, style: styleName(t, spec.style), why: problem })
    : missing.length
      ? fill(t.fontMissing, { chars: missing.join(' ') })
      : hasLowContrast(spec)
        ? t.lowContrast
        : '';
  const disabled = Boolean(problem);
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
            label={t.pngSize}
            value={String(size)}
            items={PNG_SIZES.map((value) => ({ value: String(value), label: String(value) }))}
            onChange={(value) => setSize(Number(value))}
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
              checked={square}
              onChange={(event) => setSquare(event.target.checked)}
            />
            <span>{t.square}</span>
          </label>
        </div>
        <div className="row">
          <button type="button" className="plain" disabled={disabled} onClick={savePng}>
            PNG
          </button>
          <button type="button" className="plain" disabled={disabled} onClick={saveSvg}>
            SVG
          </button>
          <button type="button" className="plain" disabled={disabled} onClick={savePdf}>
            PDF
          </button>
          <button type="button" className="plain" disabled={disabled} onClick={copySvg}>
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
      <p className="hint" role="status" data-clarity-mask="true">
        {status || warning}
      </p>
    </div>
  );
}
