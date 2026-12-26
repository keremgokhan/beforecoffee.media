// The invitation page: shows the room code that stands after the # of the address.
// That part never leaves the browser, so this website's host does not learn which
// room was opened. No statistics, no cookies, nothing stored.
(function () {
  'use strict';
  // The game's words for its buttons are taken from its own translations.
  var TEXT = {
   "de": {
    "t": "Du bist zu einer Runde Batack eingeladen!",
    "c": "Raumcode",
    "o": "IN BATACK ÖFFNEN",
    "h": "Oder öffne Batack, wähle ONLINE, dann RAUM BETRETEN, und gib den Code ein. EINFÜGEN nimmt auch diesen Link.",
    "k": "LINK KOPIEREN",
    "d": "KOPIERT",
    "n": "Noch kein Spiel? Batack ist vorerst in einem geschlossenen Test.",
    "e": "Dieser Link enthält keinen Raumcode. Bitte deinen Freund, ihn noch einmal zu schicken."
   },
   "el": {
    "t": "Σε προσκάλεσαν σε μια παρτίδα Batack!",
    "c": "Κωδικός δωματίου",
    "o": "ΑΝΟΙΓΜΑ ΣΤΟ BATACK",
    "h": "Ή άνοιξε το Batack, διάλεξε ΟΝΛΑΙΝ, μετά ΕΙΣΟΔΟΣ ΣΕ ΔΩΜΑΤΙΟ, και γράψε τον κωδικό. Το ΕΠΙΚΟΛΛΗΣΗ δέχεται και αυτόν τον σύνδεσμο.",
    "k": "ΑΝΤΙΓΡΑΦΗ ΣΥΝΔΕΣΜΟΥ",
    "d": "ΑΝΤΙΓΡΑΦΗΚΕ",
    "n": "Δεν έχεις ακόμα το παιχνίδι; Το Batack είναι προς το παρόν σε κλειστή δοκιμή.",
    "e": "Αυτός ο σύνδεσμος δεν έχει κωδικό δωματίου. Ζήτα από τον φίλο σου να τον στείλει ξανά."
   },
   "en": {
    "t": "You are invited to a game of Batack!",
    "c": "Room code",
    "o": "OPEN IN BATACK",
    "h": "Or open Batack, choose ONLINE, then JOIN ROOM, and enter the code. PASTE also takes this link.",
    "k": "COPY LINK",
    "d": "COPIED",
    "n": "No game yet? Batack is in a closed test for now.",
    "e": "This link has no room code. Ask your friend to send it again."
   },
   "es": {
    "t": "¡Te han invitado a una partida de Batack!",
    "c": "Código de sala",
    "o": "ABRIR EN BATACK",
    "h": "O abre Batack, elige EN LÍNEA, luego UNIRSE A SALA, y escribe el código. PEGAR también acepta este enlace.",
    "k": "COPIAR ENLACE",
    "d": "COPIADO",
    "n": "¿Aún no tienes el juego? Batack está por ahora en una prueba cerrada.",
    "e": "Este enlace no tiene código de sala. Pide a tu amigo que te lo envíe otra vez."
   },
   "fr": {
    "t": "Tu es invité à une partie de Batack !",
    "c": "Code du salon",
    "o": "OUVRIR DANS BATACK",
    "h": "Ou ouvre Batack, choisis EN LIGNE, puis REJOINDRE UN SALON, et saisis le code. COLLER accepte aussi ce lien.",
    "k": "COPIER LE LIEN",
    "d": "COPIÉ",
    "n": "Pas encore le jeu ? Batack est pour l’instant en test fermé.",
    "e": "Ce lien ne contient pas de code de salon. Demande à ton ami de le renvoyer."
   },
   "id": {
    "t": "Kamu diundang bermain Batack!",
    "c": "Kode ruang",
    "o": "BUKA DI BATACK",
    "h": "Atau buka Batack, pilih ONLINE, lalu GABUNG RUANG, dan masukkan kodenya. TEMPEL juga menerima tautan ini.",
    "k": "SALIN TAUTAN",
    "d": "TERSALIN",
    "n": "Belum punya gamenya? Batack untuk saat ini masih dalam uji tertutup.",
    "e": "Tautan ini tidak berisi kode ruang. Minta temanmu mengirimkannya lagi."
   },
   "it": {
    "t": "Sei invitato a una partita di Batack!",
    "c": "Codice stanza",
    "o": "APRI IN BATACK",
    "h": "Oppure apri Batack, scegli ONLINE, poi ENTRA IN STANZA, e inserisci il codice. INCOLLA accetta anche questo link.",
    "k": "COPIA LINK",
    "d": "COPIATO",
    "n": "Non hai ancora il gioco? Batack per ora è in un test chiuso.",
    "e": "Questo link non contiene un codice stanza. Chiedi al tuo amico di inviarlo di nuovo."
   },
   "ja": {
    "t": "Batackのゲームに招待されました！",
    "c": "ルームコード",
    "o": "BATACKで開く",
    "h": "または、Batackを開いてオンライン、ルームに入るの順に選び、コードを入力してください。貼り付けはこのリンクにも使えます。",
    "k": "リンクをコピー",
    "d": "コピーしました",
    "n": "まだゲームを持っていませんか？ Batackは現在クローズドテスト中です。",
    "e": "このリンクにはルームコードがありません。友だちにもう一度送ってもらってください。"
   },
   "ko": {
    "t": "Batack 게임에 초대되었어요!",
    "c": "방 코드",
    "o": "BATACK에서 열기",
    "h": "또는 Batack을 열고 온라인, 방 들어가기을 차례로 고른 뒤 코드를 입력하세요. 붙여넣기는 이 링크도 받아요.",
    "k": "링크 복사",
    "d": "복사됨",
    "n": "아직 게임이 없나요? Batack은 지금 비공개 테스트 중이에요.",
    "e": "이 링크에는 방 코드가 없어요. 친구에게 다시 보내 달라고 하세요."
   },
   "nl": {
    "t": "Je bent uitgenodigd voor een potje Batack!",
    "c": "Kamercode",
    "o": "OPENEN IN BATACK",
    "h": "Of open Batack, kies ONLINE, dan KAMER BINNENGAAN, en vul de code in. PLAKKEN werkt ook met deze link.",
    "k": "LINK KOPIËREN",
    "d": "GEKOPIEERD",
    "n": "Heb je het spel nog niet? Batack is voorlopig in een gesloten test.",
    "e": "In deze link staat geen kamercode. Vraag je vriend om hem opnieuw te sturen."
   },
   "pl": {
    "t": "Masz zaproszenie do gry w Batack!",
    "c": "Kod pokoju",
    "o": "OTWÓRZ W BATACK",
    "h": "Albo otwórz Batack, wybierz ONLINE, potem DOŁĄCZ DO POKOJU, i wpisz kod. WKLEJ przyjmuje też ten link.",
    "k": "KOPIUJ LINK",
    "d": "SKOPIOWANO",
    "n": "Nie masz jeszcze gry? Batack jest na razie w zamkniętych testach.",
    "e": "W tym linku nie ma kodu pokoju. Poproś znajomego, żeby wysłał go jeszcze raz."
   },
   "pt": {
    "t": "Foste convidado para um jogo de Batack!",
    "c": "Código da sala",
    "o": "ABRIR NO BATACK",
    "h": "Ou abre o Batack, escolhe ONLINE, depois ENTRAR NA SALA, e escreve o código. COLAR também aceita este link.",
    "k": "COPIAR LINK",
    "d": "COPIADO",
    "n": "Ainda não tens o jogo? O Batack está, por agora, num teste fechado.",
    "e": "Este link não tem código de sala. Pede ao teu amigo que o envie outra vez."
   },
   "ru": {
    "t": "Тебя пригласили сыграть в Batack!",
    "c": "Код комнаты",
    "o": "ОТКРЫТЬ В BATACK",
    "h": "Или открой Batack, выбери ОНЛАЙН, затем ВОЙТИ В КОМНАТУ и введи код. ВСТАВИТЬ принимает и эту ссылку.",
    "k": "КОПИРОВАТЬ ССЫЛКУ",
    "d": "СКОПИРОВАНО",
    "n": "Ещё нет игры? Batack пока в закрытом тесте.",
    "e": "В этой ссылке нет кода комнаты. Попроси друга отправить её ещё раз."
   },
   "tr": {
    "t": "Bir Batack oyununa davetlisin!",
    "c": "Oda kodu",
    "o": "BATACK’TE AÇ",
    "h": "Ya da Batack’i aç, ÇEVRİMİÇİ ve ardından ODAYA KATIL seç, kodu gir. YAPIŞTIR bu bağlantıyı da kabul eder.",
    "k": "BAĞLANTIYI KOPYALA",
    "d": "KOPYALANDI",
    "n": "Oyun sende yok mu? Batack şimdilik kapalı testte.",
    "e": "Bu bağlantıda oda kodu yok. Arkadaşından yeniden göndermesini iste."
   },
   "uk": {
    "t": "Тебе запросили зіграти в Batack!",
    "c": "Код кімнати",
    "o": "ВІДКРИТИ В BATACK",
    "h": "Або відкрий Batack, вибери ОНЛАЙН, потім УВІЙТИ В КІМНАТУ і введи код. ВСТАВИТИ приймає і це посилання.",
    "k": "КОПІЮВАТИ ПОСИЛАННЯ",
    "d": "СКОПІЙОВАНО",
    "n": "Ще немає гри? Batack поки що в закритому тесті.",
    "e": "У цьому посиланні немає коду кімнати. Попроси друга надіслати його ще раз."
   },
   "zh_hans": {
    "t": "你被邀请来玩一局 Batack！",
    "c": "房间码",
    "o": "在 BATACK 中打开",
    "h": "或者打开 Batack，依次选择在线和加入房间，再输入房间码。粘贴也能识别这个链接。",
    "k": "复制链接",
    "d": "已复制",
    "n": "还没有游戏？Batack 目前处于封闭测试阶段。",
    "e": "这个链接里没有房间码。请让朋友重新发送。"
   },
   "zh_hant": {
    "t": "你被邀請來玩一局 Batack！",
    "c": "房間碼",
    "o": "在 BATACK 中開啟",
    "h": "或者開啟 Batack，依序選擇線上和加入房間，再輸入房間碼。貼上也能辨識這個連結。",
    "k": "複製連結",
    "d": "已複製",
    "n": "還沒有遊戲？Batack 目前處於封閉測試階段。",
    "e": "這個連結裡沒有房間碼。請讓朋友重新傳送。"
   }
  };
  var ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';
  var APP = 'media.beforecoffee.batack';

  function language() {
    var asked = new URLSearchParams(location.search).get('lang');
    var list = (asked ? [asked] : []).concat(navigator.languages || [navigator.language || 'en']);
    for (var i = 0; i < list.length; i++) {
      var l = String(list[i]).toLowerCase().replace('-', '_');
      if (l.indexOf('zh') === 0) return /hant|tw|hk|mo/.test(l) ? 'zh_hant' : 'zh_hans';
      if (TEXT[l.slice(0, 2)]) return l.slice(0, 2);
    }
    return 'en';
  }
  // The code after the #, or as ?r=, when it is one the game could have made.
  function roomCode() {
    var raw = location.hash.replace(/^#/, '') || new URLSearchParams(location.search).get('r') || '';
    raw = raw.toLowerCase();
    if (raw.length !== 7) return null;
    for (var i = 0; i < raw.length; i++) if (ALPHABET.indexOf(raw.charAt(i)) < 0) return null;
    return raw;
  }
  function byId(id) { return document.getElementById(id); }

  function show() {
    var lang = language(), t = TEXT[lang], code = roomCode();
    document.documentElement.lang = lang.replace('_hans', '-Hans').replace('_hant', '-Hant');
    byId('t').textContent = t.t;
    byId('room').hidden = !code;
    byId('e').hidden = !!code;
    byId('e').textContent = t.e;
    if (!code) return;
    byId('c').textContent = t.c;
    byId('code').textContent = (code.slice(0, 3) + ' ' + code.slice(3)).toUpperCase();
    byId('h').textContent = t.h;
    byId('n').textContent = t.n;
    var copy = byId('k');
    copy.textContent = t.k;
    copy.onclick = function () {
      var link = location.origin + location.pathname + '#' + code;
      var done = function () { copy.textContent = t.d; setTimeout(function () { copy.textContent = t.k; }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, function () {});
    };
    // Android: a button that hands the link to the game. Without the game it leads
    // to its store page, which carries the code through the install.
    var open = byId('o');
    if (/Android/.test(navigator.userAgent)) {
      var store = 'https://play.google.com/store/apps/details?id=' + APP + '&referrer=' + encodeURIComponent('room=' + code);
      open.href = 'intent://' + location.host + location.pathname + '?r=' + code +
        '#Intent;scheme=https;package=' + APP + ';S.browser_fallback_url=' + encodeURIComponent(store) + ';end';
      open.textContent = t.o;
      open.hidden = false;
    } else open.hidden = true;
  }
  window.addEventListener('hashchange', show);
  show();
})();
