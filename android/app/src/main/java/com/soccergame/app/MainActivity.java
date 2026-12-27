package com.soccergame.app;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.webkit.WebViewAssetLoader;

import org.json.JSONArray;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;

/**
 * SoccerGame para Android: o jogo roda dentro do APK (pasta assets/www) num WebView em tela cheia.
 * O progresso fica no armazenamento do WebView e também em arquivos na memória interna do app (files/save),
 * para não se perder se o WebView for limpo.
 */
public class MainActivity extends Activity {
    private static final String START = "https://appassets.androidplatform.net/assets/www/index.html";
    private WebView web;
    private ValueCallback<Uri[]> fileCb;
    private static final int PICK_FILE = 4242;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setBackgroundColor(0xFF0B1220);
        // o Android não rebaixa a prioridade do jogo enquanto ele está na tela
        if (Build.VERSION.SDK_INT >= 26) web.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, false);
        steadyRefresh();
        setContentView(web);
        hideBars();

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true); // para ler a imagem escolhida no editor (logos)
        s.setTextZoom(100);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE); // sempre os arquivos da versão instalada
        web.clearCache(true);

        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                return loader.shouldInterceptRequest(req.getUrl());
            }
        });
        // escolher arquivos do celular: imagem para o logo do time (editor) ou músicas para a playlist (uma ou várias)
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                String type = "image/*";
                String[] acc = params != null ? params.getAcceptTypes() : null;
                if (acc != null && acc.length > 0 && acc[0] != null && acc[0].trim().length() > 0) type = acc[0].trim();
                boolean multi = params != null && params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType(type);
                if (multi) i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                try {
                    startActivityForResult(Intent.createChooser(i, type.startsWith("audio") ? "Músicas" : "Logo"), PICK_FILE);
                } catch (Exception e) {
                    fileCb = null;
                    cb.onReceiveValue(null);
                    return false;
                }
                return true;
            }
        });
        web.addJavascriptInterface(new Store(new File(getFilesDir(), "save")), "SGNative");
        if (state != null) web.restoreState(state);
        else web.loadUrl(START);
    }

    /**
     * A partida desenha 60 quadros por segundo. Em telas de 90 Hz isso não divide certo e o movimento treme;
     * quando o aparelho oferece 60 Hz, o jogo pede essa taxa.
     */
    @SuppressWarnings("deprecation")
    private void steadyRefresh() {
        try {
            for (android.view.Display.Mode m : getWindowManager().getDefaultDisplay().getSupportedModes()) {
                if (Math.abs(m.getRefreshRate() - 60f) < 1.5f) {
                    android.view.WindowManager.LayoutParams lp = getWindow().getAttributes();
                    lp.preferredRefreshRate = m.getRefreshRate();
                    getWindow().setAttributes(lp);
                    return;
                }
            }
        } catch (RuntimeException ignored) { }
    }

    /** Salva cada chave do jogo num arquivo na memória interna do celular. */
    static class Store {
        private final File dir;
        Store(File dir) { this.dir = dir; dir.mkdirs(); }
        private File f(String key) {
            String n = Base64.encodeToString(key.getBytes(StandardCharsets.UTF_8), Base64.URL_SAFE | Base64.NO_WRAP | Base64.NO_PADDING);
            return new File(dir, n + ".json");
        }
        @JavascriptInterface public synchronized void save(String key, String value) {
            File tmp = new File(dir, "tmp.part");
            try (FileOutputStream o = new FileOutputStream(tmp)) {
                o.write(value.getBytes(StandardCharsets.UTF_8));
                o.getFD().sync();
            } catch (IOException e) { return; }
            File dst = f(key);
            if (!tmp.renameTo(dst)) { dst.delete(); tmp.renameTo(dst); }
        }
        @JavascriptInterface public synchronized String load(String key) {
            File src = f(key);
            if (!src.exists()) return null;
            try (FileInputStream i = new FileInputStream(src)) {
                byte[] b = new byte[(int) src.length()];
                int n = 0; while (n < b.length) { int r = i.read(b, n, b.length - n); if (r < 0) break; n += r; }
                return new String(b, 0, n, StandardCharsets.UTF_8);
            } catch (IOException e) { return null; }
        }
        @JavascriptInterface public synchronized void remove(String key) { f(key).delete(); }
        @JavascriptInterface public synchronized void clear() {
            File[] fs = dir.listFiles(); if (fs != null) for (File x : fs) x.delete();
        }
        @JavascriptInterface public synchronized String keys() {
            JSONArray a = new JSONArray();
            File[] fs = dir.listFiles();
            if (fs != null) for (File x : fs) {
                String n = x.getName();
                if (!n.endsWith(".json")) continue;
                try { a.put(new String(Base64.decode(n.substring(0, n.length() - 5), Base64.URL_SAFE | Base64.NO_WRAP | Base64.NO_PADDING), StandardCharsets.UTF_8)); }
                catch (IllegalArgumentException ignored) { }
            }
            return a.toString();
        }
    }

    @SuppressWarnings("deprecation")
    private void hideBars() {
        Window w = getWindow();
        if (Build.VERSION.SDK_INT >= 30) {
            w.setDecorFitsSystemWindows(false);
            WindowInsetsController c = w.getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            w.getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
        }
    }

    @Override public void onWindowFocusChanged(boolean focus) { super.onWindowFocusChanged(focus); if (focus) hideBars(); }

    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() {
        web.evaluateJavascript("window.sgBack?sgBack():false", v -> { if (!"true".equals(v)) moveTaskToBack(true); });
    }

    @SuppressWarnings("deprecation")
    @Override protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req != PICK_FILE || fileCb == null) return;
        Uri[] r = null;
        if (res == RESULT_OK && data != null) {
            ClipData c = data.getClipData();
            if (c != null && c.getItemCount() > 0) {
                r = new Uri[c.getItemCount()];
                for (int k = 0; k < c.getItemCount(); k++) r[k] = c.getItemAt(k).getUri();
            } else if (data.getData() != null) r = new Uri[]{ data.getData() };
        }
        fileCb.onReceiveValue(r);
        fileCb = null;
    }

    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); hideBars(); }
    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
