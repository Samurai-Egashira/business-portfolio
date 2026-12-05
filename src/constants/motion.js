// アニメーションの遅延（ms）。時間・移動距離は styles/tokens.css の --motion-* で管理する

// 順番に表示する要素どうしの間隔
export const STAGGER_MS = 150

// ページ読み込み時、背景画像の表示開始からキャッチコピー表示までの待ち時間
// キャッチコピー → 説明文 → ボタンは STAGGER_MS ずつ遅らせる（150ms → 300ms → 450ms）
export const HERO_COPY_DELAY_MS = 150

// ページ読み込み時のフォーカスイン（motion-focus-in）に渡す遅延。step は表示順（0 から）
export const heroDelayStyle = (step) => ({
  '--motion-delay': `${HERO_COPY_DELAY_MS + STAGGER_MS * step}ms`,
})
