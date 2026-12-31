/**
 * 访客是不是在需要先征得同意的地方：欧洲经济区、英国和瑞士。
 *
 * 页面都是静态的，自己不知道访客在哪。Vercel 会按 IP 判断国家，vercel.json 里的规则据此
 * 把 /region 指到 public/geo 里的一个文件。国家只用来选文件，不存也不发给别人。
 *
 * 判断不出来、网络出错或者不在 Vercel 上时，一律当成需要询问。
 */
export async function mustAskConsent() {
  try {
    const response = await fetch('/region', {
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    });
    return !response.ok || (await response.text()).trim() !== 'other';
  } catch {
    return true;
  }
}
