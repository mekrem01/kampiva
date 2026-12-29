# Kampiva Resmi Web Sitesi (v3.2.0)

Bu klasör, **GitHub Pages** veya **Vercel** üzerinde sıfır maliyetle yayınlanmaya hazır statik web sitesini ve Google Play / App Store uyumlu **Gizlilik Politikası** sayfasını içerir.

## Güvenli Yayın Adımları

1. **Release APK'nın SHA-256 Parmak İzini Al (Mac Terminal):**
   ```bash
   shasum -a 256 outputs/Kampiva-v3.2.0.apk
   ```
2. **APK'yı GitHub Releases'a Yükle:**
   * GitHub reposunda (`mekrem01/kampiva`) **Releases → Draft a new release** → `v3.2.0` etiketiyle `Kampiva-v3.2.0.apk` dosyasını ekle ve yayınla.
3. **`release.js` ve `index.html` Değerlerini Doğrula:**
   * `release.js` içindeki `version`, `sizeLabel`, `apkUrl` ve `sha256` değerlerinin yayınlanan `Kampiva-v3.2.0.apk` ile birebir aynı olduğunu kontrol et.
4. **GitHub Pages Üzerinden Yayına Al:**
   * Değişiklikleri onay sonrası `main` dalına göndererek yayına al.
