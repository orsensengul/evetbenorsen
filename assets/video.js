(function () {
  var kartlar = [].slice.call(document.querySelectorAll('.dosya'));
  var onbellek = {};
  function getir(url) {
    if (!onbellek[url]) onbellek[url] = fetch(url).then(function (r) { return r.text(); });
    return onbellek[url];
  }
  kartlar.forEach(function (k) {
    var kb = k.querySelector('.kopyala'), ky = kb.querySelector('span');
    kb.onclick = function () {
      getir(k.dataset.url).then(function (t) { return navigator.clipboard.writeText(t); }).then(function () {
        ky.textContent = 'Kopyalandı ✓'; kb.classList.add('tamam');
        setTimeout(function () { ky.textContent = 'Kopyala'; kb.classList.remove('tamam'); }, 1600);
      });
    };
    var ob = k.querySelector('.onizle'), pre = k.querySelector('.onizleme');
    ob.onclick = function () {
      var acik = pre.hidden;
      if (acik) getir(k.dataset.url).then(function (t) { pre.textContent = t; });
      pre.hidden = !acik; ob.setAttribute('aria-expanded', acik);
      ob.querySelector('span').textContent = acik ? 'Gizle' : 'Önizle';
    };
  });

  // Bağımlılıksız ZIP (sıkıştırmasız)
  var crcT = (function () { var t = [], c; for (var n = 0; n < 256; n++) { c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = crcT[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(dosyalar) {
    var enc = new TextEncoder(), parcalar = [], merkez = [], ofs = 0;
    function u16(v) { return [v & 255, (v >> 8) & 255]; }
    function u32(v) { return [v & 255, (v >> 8) & 255, (v >> 16) & 255, (v >>> 24) & 255]; }
    dosyalar.forEach(function (d) {
      var ad = enc.encode(d.ad), veri = d.veri, crc = crc32(veri);
      var ortak = [].concat(u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(crc), u32(veri.length), u32(veri.length), u16(ad.length), u16(0));
      var yerel = new Uint8Array([].concat(u32(0x04034b50), ortak));
      parcalar.push(yerel, ad, veri);
      merkez.push(new Uint8Array([].concat(u32(0x02014b50), u16(20), ortak, u16(0), u16(0), u16(0), u32(0), u32(ofs))), ad);
      ofs += yerel.length + ad.length + veri.length;
    });
    var mBoy = merkez.reduce(function (s, p) { return s + p.length; }, 0);
    var son = new Uint8Array([].concat(u32(0x06054b50), u16(0), u16(0), u16(dosyalar.length), u16(dosyalar.length), u32(mBoy), u32(ofs), u16(0)));
    return new Blob(parcalar.concat(merkez, [son]), { type: 'application/zip' });
  }
  var hepsi = document.querySelector('.hepsi');
  if (hepsi) hepsi.onclick = function () {
    var yazi = hepsi.querySelector('span'); yazi.textContent = 'Hazırlanıyor…';
    Promise.all(kartlar.map(function (k) {
      return fetch(k.dataset.url).then(function (r) { return r.arrayBuffer(); })
        .then(function (b) { return { ad: k.dataset.ad, veri: new Uint8Array(b) }; });
    })).then(function (l) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(zip(l)); a.download = hepsi.dataset.zip;
      document.body.appendChild(a); a.click(); a.remove();
      yazi.textContent = 'Tüm dosyaları indir';
    });
  };
})();
