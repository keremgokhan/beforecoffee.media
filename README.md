# beforecoffee.media

The website of Before Coffee, served by GitHub Pages.

- `index.html`: the home page, with the animated Before Coffee wordmark inline.
- `before-coffee.svg`: the wordmark as a still vector image. `favicon.svg` and `apple-touch-icon.png`: the eye from the wordmark.
- The palette is the coffee house one: dark wood, paper and latte, with a serif text face (`style.css`).
- The wordmark is drawn by the Batack repository (`src/ui/intro.lua`); `love . --introexport=<dir> --ground=coffee` there writes these SVG files again. Do not edit them by hand.
- `batack/privacy/index.html`: the Batack privacy policy. The game links to this address, so do not move it.
- `batack/join/index.html` and `join.js`: the page a room's invitation link opens (`/batack/join/#<code>`). It shows the room code, which stands after the `#` and so never reaches the host, in the visitor's language (the game's 17; `?lang=` chooses one). On Android a button hands the link to the game. No statistics, no cookies, no outside files. The game writes these links (`src/online/invite.lua` in the Batack repository), so do not move the page. The button words in `join.js` are copied from the game's translations: change them together.
- `.well-known/assetlinks.json`: tells Android that the Batack app (`media.beforecoffee.batack`) may open `/batack/join` links itself. It lists the SHA-256 fingerprints of the three keys Google Play signs the game with (Play Console, Play app signing): two classical ones and the post-quantum one. Phones with Android 16 or lower and phones with Android 17 or higher are served different keys, so all three stay. A wrong or missing fingerprint only means the link opens this website's page first. It must stay at this address, served as JSON without a redirect; `.nojekyll` keeps GitHub Pages from leaving the folder out.
