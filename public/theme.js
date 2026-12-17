// The theme a visitor picked with the toggle, before anything paints. Without a
// choice (the toggle's “system”) the page follows prefers-color-scheme, live.
try {
  const theme = localStorage.getItem('theme')
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme
} catch {
  // Storage can be off; the system theme still applies.
}

// The language a visitor picked in the switcher, kept the same way: a front page, the
// gallery, or a pay page in another language goes to theirs before it paints. The wiki
// and the legal pages are English only, so they stay. A pay page opens from a link in
// the game, so without a choice it follows the browser's language.
try {
  const other = ['ru', 'es']
  const parts = location.pathname.split('/')
  const current = other.includes(parts[1]) ? parts[1] : 'en'
  const rest = (current === 'en' ? parts.slice(1) : parts.slice(2)).join('/')
  const pay = /^pay\/[^/]+\/$/.test(rest)
  let picked = null
  try {
    picked = localStorage.getItem('locale')
  } catch {
    // Storage can be off; a pay page still follows the browser.
  }
  if (!picked && pay && current === 'en') {
    const browser = (navigator.languages || [navigator.language]).map((tag) =>
      String(tag).slice(0, 2),
    )
    picked = browser.find((code) => code === 'en' || other.includes(code)) || 'en'
  }
  if (picked === 'en' || other.includes(picked)) {
    if (picked !== current && (rest === '' || rest === 'gallery/' || pay)) {
      location.replace(
        `${picked === 'en' ? '' : `/${picked}`}/${rest}${location.search}${location.hash}`,
      )
    }
  }
} catch {
  // Storage can be off; the page's own language stays.
}
