import {build as esbuild} from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import {build as viteBuild} from 'vite';

const rootDir = process.cwd();
const tempEntry = path.join(rootDir, '.vite-entry.html');
const tempOutDir = path.join(rootDir, '.tmp-static-dist');

async function generateStandaloneHtml() {
  const entryHtml = `<!doctype html>
<html lang="tr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Dijital Ayak İzi Atölyesi — 5. Sınıf Etkileşimli Ders</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;

  fs.writeFileSync(tempEntry, entryHtml, 'utf8');

  try {
    await viteBuild({
      base: './',
      logLevel: 'silent',
      build: {
        outDir: tempOutDir,
        emptyOutDir: true,
        rollupOptions: {
          input: tempEntry,
        },
      },
    });

    const assetsDir = path.join(tempOutDir, 'assets');
    const cssFiles = fs
      .readdirSync(assetsDir)
      .filter((f) => f.endsWith('.css'));

    if (cssFiles.length === 0) {
      throw new Error('Compiled CSS file not found in temporary Vite build.');
    }

    const compiledCss = cssFiles
      .map((f) => fs.readFileSync(path.join(assetsDir, f), 'utf8'))
      .join('\n')
      .replace(/<\/style/gi, '<\\/style');

    const jsResult = await esbuild({
      entryPoints: [path.join(rootDir, 'src/main.tsx')],
      bundle: true,
      minify: true,
      legalComments: 'none',
      write: false,
      format: 'iife',
      platform: 'browser',
      target: ['es2020', 'chrome90', 'firefox90', 'safari14'],
      jsx: 'automatic',
      define: {
        'process.env.NODE_ENV': '"production"',
      },
      loader: {
        '.jpg': 'dataurl',
        '.jpeg': 'dataurl',
        '.png': 'dataurl',
        '.svg': 'dataurl',
        '.webp': 'dataurl',
        '.css': 'empty',
      },
    });

    const bundledJs = jsResult.outputFiles[0].text
      .replace(/<\/script/gi, '<\\/script')
      .replace(/<!--/g, '<\\!--');

    const errorGuardScript = `(function(){window.addEventListener("error",function(ev){var r=document.getElementById("root");if(r&&r.childElementCount===0){r.innerHTML='<div style="max-width:520px;margin:48px auto;padding:20px;background:#fff;border:1px solid #fecdd3;border-radius:12px;font-family:system-ui,sans-serif;color:#0f172a"><h2 style="margin:0 0 8px;font-size:18px;color:#be123c">Sayfa yüklenemedi</h2><p style="margin:0;font-size:14px;color:#475569">'+(ev&&ev.message?ev.message:"Bilinmeyen tarayıcı hatası")+'</p></div>';}});})();`;

    const standaloneHtml = `<!doctype html>
<html lang="tr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Dijital Ayak İzi Atölyesi — 5. Sınıf Etkileşimli Ders</title>
    <meta name="description" content="5. sınıf Bilişim Teknolojileri dersi için dijital ayak izi kavramını keşfeden etkileşimli simülatör ve soru-cevap uygulaması." />
    <meta property="og:title" content="Dijital Ayak İzi Atölyesi — 5. Sınıf Etkileşimli Ders" />
    <meta property="og:description" content="5. sınıf Bilişim Teknolojileri dersi için dijital ayak izi kavramını keşfeden etkileşimli simülatör ve soru-cevap uygulaması." />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <style>${compiledCss}</style>
  </head>
  <body class="bg-slate-50 text-slate-900 antialiased selection:bg-sky-100 selection:text-sky-900">
    <div id="root"></div>
    <noscript>
      <div style="max-width:520px;margin:48px auto;padding:20px;background:#fff;border:1px solid #cbd5e1;border-radius:12px;font-family:system-ui,sans-serif;color:#0f172a">
        Bu etkileşimli ders uygulamasını görüntülemek için tarayıcınızda JavaScript'i etkinleştirin.
      </div>
    </noscript>
    <script>${errorGuardScript}</script>
    <script>${bundledJs}</script>
  </body>
</html>
`;

    fs.writeFileSync(path.join(rootDir, 'index.html'), standaloneHtml, 'utf8');

    const docsDir = path.join(rootDir, 'docs');
    fs.mkdirSync(docsDir, {recursive: true});
    fs.writeFileSync(path.join(docsDir, 'index.html'), standaloneHtml, 'utf8');

    console.log(
      `Generated standalone index.html and docs/index.html (${Math.round(
        Buffer.byteLength(standaloneHtml, 'utf8') / 1024,
      )} KB)`,
    );
  } finally {
    if (fs.existsSync(tempEntry)) fs.unlinkSync(tempEntry);
    if (fs.existsSync(tempOutDir)) {
      fs.rmSync(tempOutDir, {recursive: true, force: true});
    }
  }
}

generateStandaloneHtml().catch((err) => {
  console.error(err);
  process.exit(1);
});
