package ro.stochastica.app;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.content.pm.ActivityInfo;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

/** One full-screen web view that reads the app from its own files. The network is used only by sign-in and saved progress. */
public class MainActivity extends Activity {
    /** A domain Google reserves for this purpose: it gives the pages a normal, secure address without any server. */
    private static final String HOST = "appassets.androidplatform.net", HOME = "https://" + HOST + "/index.html";
    private static final int SAVE = 1, OPEN = 2;
    private static final Map<String, String> TYPES = new HashMap<>();
    static { TYPES.put("html", "text/html"); TYPES.put("js", "text/javascript"); TYPES.put("css", "text/css"); TYPES.put("png", "image/png"); TYPES.put("jpg", "image/jpeg"); TYPES.put("webp", "image/webp"); TYPES.put("woff2", "font/woff2"); TYPES.put("svg", "image/svg+xml"); TYPES.put("webmanifest", "application/manifest+json"); }
    private WebView web;
    private String pending;
    private ValueCallback<Uri[]> chosen;
    private View film;
    private WebChromeClient.CustomViewCallback filmDone;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setBackgroundColor(0xFF09090A);
        setContentView(web, new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.addJavascriptInterface(new Bridge(), "QLApp");
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return HOST.equals(r.getUrl().getHost()) ? asset(r.getUrl().getPath()) : null;
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) return false;
                /* books and papers open in the browser, never inside the app */
                if ("https".equals(u.getScheme()) || "http".equals(u.getScheme())) try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { /* no browser */ }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            /* a lesson video in full screen: turn the phone and hide the bars */
            @Override public void onShowCustomView(View v, CustomViewCallback done) {
                if (film != null) { done.onCustomViewHidden(); return; }
                film = v; filmDone = done; v.setBackgroundColor(0xFF000000);
                ((ViewGroup) getWindow().getDecorView()).addView(v, new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
                v.setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
                setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
            }
            @Override public void onHideCustomView() { closeFilm(); }
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> done, FileChooserParams p) {
                if (chosen != null) chosen.onReceiveValue(null);
                chosen = done;
                try { startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), OPEN); }
                catch (Exception e) { chosen = null; return false; }
                return true;
            }
        });
        if (state == null || web.restoreState(state) == null) web.loadUrl(HOME);
    }

    private void closeFilm() {
        if (film == null) return;
        ((ViewGroup) getWindow().getDecorView()).removeView(film);
        film = null; WebChromeClient.CustomViewCallback done = filmDone; filmDone = null;
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
        if (done != null) done.onCustomViewHidden();
    }

    private WebResourceResponse asset(String path) {
        if (path == null || path.endsWith("/")) path = (path == null ? "/" : path) + "index.html";
        String type = TYPES.get(path.substring(path.lastIndexOf('.') + 1));
        try {
            return new WebResourceResponse(type == null ? "application/octet-stream" : type, "utf-8", getAssets().open("www" + path));
        } catch (IOException e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", new HashMap<>(), new ByteArrayInputStream(new byte[0]));
        }
    }

    /** Saves a file that a page has made: a backup of the progress or the data of a chart. */
    private class Bridge {
        @JavascriptInterface public void save(String name, String text) {
            runOnUiThread(() -> {
                pending = text;
                try { startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(name.endsWith(".csv") ? "text/csv" : name.endsWith(".txt") ? "text/plain" : "application/json").putExtra(Intent.EXTRA_TITLE, name), SAVE); }
                catch (Exception e) { pending = null; }
            });
        }
    }

    @Override protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        Uri u = result == RESULT_OK && data != null ? data.getData() : null;
        if (code == OPEN && chosen != null) { chosen.onReceiveValue(u == null ? null : new Uri[]{u}); chosen = null; }
        if (code == SAVE && pending != null) {
            if (u != null) try (OutputStream o = getContentResolver().openOutputStream(u)) { o.write(pending.getBytes(StandardCharsets.UTF_8)); } catch (Exception e) { android.widget.Toast.makeText(this, "The file could not be saved", android.widget.Toast.LENGTH_LONG).show(); }
            pending = null;
        }
    }

    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() { if (film != null) closeFilm(); else if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }
}
