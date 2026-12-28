package com.mediatvstudio.portfolio;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.KeyEvent;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;

public class MainActivity extends Activity {

    private static final String START_URL = "file:///android_asset/index.html";
    private WebView web;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#080808"));

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setAllowFileAccessFromFileURLs(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        s.setSupportMultipleWindows(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setLoadWithOverviewMode(false);
        s.setUseWideViewPort(true);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return handleUri(request.getUrl());
            }

            @SuppressWarnings("deprecation")
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return handleUri(Uri.parse(url));
            }
        });

        // Only the local page can call this: the app has no INTERNET permission and every outside
        // link is handed to the phone's browser instead of being loaded here.
        web.addJavascriptInterface(new Bridge(), "MediaTVApp");

        setContentView(web);

        if (savedInstanceState != null) {
            web.restoreState(savedInstanceState);
        } else {
            web.loadUrl(START_URL);
        }
    }

    /** In-app pages stay in the WebView; anything else opens in the phone's own browser or app. */
    private boolean handleUri(Uri uri) {
        if (uri == null) return false;
        String scheme = uri.getScheme();
        if (scheme == null || "file".equals(scheme) || "about".equals(scheme) || "javascript".equals(scheme)) {
            return false;
        }
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri));
        } catch (Exception ignored) {
            // no app can handle it; keep the WebView where it is
        }
        return true;
    }

    /** Bridge used by the page's "share the app" control. */
    private class Bridge {
        /**
         * Copies the installed APK into the app cache and opens the system share sheet with it.
         * Returns true when the sheet was opened, so the page can fall back to copying a link.
         */
        @JavascriptInterface
        public boolean shareApk(final String text) {
            final File copy;
            try {
                copy = copyInstalledApk();
            } catch (Exception e) {
                return false;
            }
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        Uri uri = new Uri.Builder()
                                .scheme("content")
                                .authority(ApkProvider.AUTHORITY)
                                .appendPath(copy.getName())
                                .build();
                        Intent send = new Intent(Intent.ACTION_SEND);
                        send.setType(ApkProvider.MIME_APK);
                        send.putExtra(Intent.EXTRA_STREAM, uri);
                        send.putExtra(Intent.EXTRA_SUBJECT, "Media TV Studio");
                        if (text != null && text.length() > 0) send.putExtra(Intent.EXTRA_TEXT, text);
                        send.setClipData(ClipData.newRawUri("apk", uri));
                        send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        Intent chooser = Intent.createChooser(send, "Media TV Studio");
                        chooser.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        startActivity(chooser);
                    } catch (Exception ignored) {
                        // nothing can receive it; the page's copy fallback stays available
                    }
                }
            });
            return true;
        }

        @JavascriptInterface
        public String versionName() {
            try {
                PackageInfo info = getPackageManager().getPackageInfo(getPackageName(), 0);
                return info.versionName;
            } catch (Exception e) {
                return "";
            }
        }
    }

    /**
     * Copies the installed APK (ApplicationInfo.sourceDir) into cache/shared under a versioned name,
     * clearing older copies first, so the provider never has to expose the private install path.
     */
    private File copyInstalledApk() throws Exception {
        File dir = new File(getCacheDir(), ApkProvider.SHARE_DIR);
        if (!dir.exists() && !dir.mkdirs()) throw new Exception("cache dir");
        File[] old = dir.listFiles();
        if (old != null) {
            for (File file : old) {
                //noinspection ResultOfMethodCallIgnored
                file.delete();
            }
        }
        String version;
        try {
            version = getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
        } catch (Exception e) {
            version = "";
        }
        File out = new File(dir, "MediaTVStudio-Portfolio-" + version + ".apk");
        InputStream in = new FileInputStream(new File(getApplicationInfo().sourceDir));
        try {
            OutputStream os = new FileOutputStream(out);
            try {
                byte[] buffer = new byte[64 * 1024];
                int read;
                while ((read = in.read(buffer)) != -1) os.write(buffer, 0, read);
                os.flush();
            } finally {
                os.close();
            }
        } finally {
            in.close();
        }
        return out;
    }

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK && web != null && web.canGoBack()) {
            web.goBack();
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (web != null) web.saveState(outState);
    }

    @Override
    protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
