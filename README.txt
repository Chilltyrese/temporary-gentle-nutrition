Self-hosting Manrope (replaces the Google Fonts import in style.css).
1. Download Manrope as .woff2, weights 500, 700 and 800, latin subset.
2. Save as manrope-500.woff2, manrope-700.woff2, manrope-800.woff2 in this folder.
3. In style.css delete the first line (@import url('https://fonts.googleapis.com/...')) and put these at the top:

@font-face{font-family:'Manrope';src:url('assets/fonts/manrope-500.woff2') format('woff2');font-weight:500;font-style:normal;font-display:swap}
@font-face{font-family:'Manrope';src:url('assets/fonts/manrope-700.woff2') format('woff2');font-weight:700;font-style:normal;font-display:swap}
@font-face{font-family:'Manrope';src:url('assets/fonts/manrope-800.woff2') format('woff2');font-weight:800;font-style:normal;font-display:swap}

4. Open a page with the browser Network tab: there must be no request to any google domain.
