package com.mediatvstudio.portfolio;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;

import java.io.File;
import java.io.FileNotFoundException;

/**
 * Serves exactly one file: the APK copy the app puts in its own cache/shared directory when the
 * user taps "share the app". The URI is never exported; access is granted per-intent with
 * FLAG_GRANT_READ_URI_PERMISSION. The path in the URI is ignored on purpose, so no caller can
 * ask for anything else inside the app (no traversal, no other files).
 */
public class ApkProvider extends ContentProvider {

    public static final String AUTHORITY = "com.mediatvstudio.portfolio.apkshare";
    public static final String SHARE_DIR = "shared";
    public static final String MIME_APK = "application/vnd.android.package-archive";

    @Override
    public boolean onCreate() {
        return true;
    }

    private File sharedApk() {
        File dir = new File(getContext().getCacheDir(), SHARE_DIR);
        File[] files = dir.listFiles();
        if (files == null) return null;
        for (File file : files) {
            if (file.isFile() && file.getName().endsWith(".apk")) return file;
        }
        return null;
    }

    @Override
    public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        if (mode == null || !mode.startsWith("r")) throw new FileNotFoundException("read only");
        File apk = sharedApk();
        if (apk == null) throw new FileNotFoundException("nothing to share");
        return ParcelFileDescriptor.open(apk, ParcelFileDescriptor.MODE_READ_ONLY);
    }

    @Override
    public String getType(Uri uri) {
        return MIME_APK;
    }

    @Override
    public Cursor query(Uri uri, String[] projection, String selection, String[] selectionArgs, String sortOrder) {
        return null;
    }

    @Override
    public Uri insert(Uri uri, ContentValues values) {
        return null;
    }

    @Override
    public int delete(Uri uri, String selection, String[] selectionArgs) {
        return 0;
    }

    @Override
    public int update(Uri uri, ContentValues values, String selection, String[] selectionArgs) {
        return 0;
    }
}
