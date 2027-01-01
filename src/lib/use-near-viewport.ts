import { useEffect, useRef, useState } from 'react';

/** 离画面还有这么远就算快滚到了，大约是电脑上三排、手机上四排卡片，够把图先画好 */
const MARGIN = '600px 0px';

/** 元素在画面里，或者快滚到了。藏起来（display: none）的不算 */
export function useNearViewport<T extends Element>() {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => setNear(entries[entries.length - 1].isIntersecting),
      { rootMargin: MARGIN },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, near] as const;
}
