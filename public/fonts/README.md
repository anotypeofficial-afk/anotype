The original `.woff2` files (`/_next/static/media/*.woff2`) were not included in the capture, so `css/01` and `css/02` reference missing files.
`index.html` loads the same families (Inter, Cormorant Garamond, Playfair Display, Lato, Jost, Great Vibes, Pinyon Script, Tenor Sans, Caveat) from Google Fonts as a fallback.
To self-host, download those fonts here and update the `src:url(...)` paths in the CSS.
