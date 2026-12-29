package com.kathware.workspace;

import android.content.Context;
import android.content.SharedPreferences;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import android.app.Activity;
import android.content.Intent;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.ActivityCallback;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.security.KeyStore;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;

@CapacitorPlugin(name = "WorkspaceSecureStore")
public class WorkspaceSecureStore extends Plugin {
    private static final String ALIAS = "kathware.workspace.v1";
    // KWComment El intento OAuth temporal usa un slot propio y no reemplaza la conexión ya autorizada.
    private static final Set<String> ALLOWED = new HashSet<>(Arrays.asList("gemini", "openai", "dropbox", "dropbox-oauth", "backup"));
    private SharedPreferences prefs() {
        return getContext().getSharedPreferences("workspace_secure_v1", Context.MODE_PRIVATE);
    }
    private String slot(PluginCall call) {
        String s = call.getString("slot");
        if (!ALLOWED.contains(s)) throw new IllegalArgumentException("Proveedor inválido");
        return s;
    }
    private SecretKey key(boolean create) throws Exception {
        KeyStore store = KeyStore.getInstance("AndroidKeyStore");
        store.load(null);
        if (store.containsAlias(ALIAS)) return (SecretKey) store.getKey(ALIAS, null);
        if (!create) throw new IllegalStateException("Clave del dispositivo ausente");
        KeyGenerator gen = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore");
        gen.init(new KeyGenParameterSpec.Builder(ALIAS, KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
            .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
            .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
            .setRandomizedEncryptionRequired(true).build());
        return gen.generateKey();
    }
    @PluginMethod
    public synchronized void save(PluginCall call) {
        try {
            String s = slot(call), value = call.getString("value");
            if (value == null || value.isEmpty() || value.length() > 16384) throw new IllegalArgumentException();
            Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
            cipher.init(Cipher.ENCRYPT_MODE, key(true));
            cipher.updateAAD(s.getBytes(StandardCharsets.UTF_8));
            byte[] data = cipher.doFinal(value.getBytes(StandardCharsets.UTF_8));
            String encoded = Base64.encodeToString(cipher.getIV(), Base64.NO_WRAP) + ":" +
                Base64.encodeToString(data, Base64.NO_WRAP);
            if (!prefs().edit().putString(s, encoded).commit()) throw new IllegalStateException();
            call.resolve();
        } catch (Exception e) { call.reject("No se pudo guardar en Android Keystore."); }
    }
    @PluginMethod
    public synchronized void load(PluginCall call) {
        try {
            String s = slot(call), stored = prefs().getString(s, null);
            JSObject result = new JSObject();
            if (stored == null) { call.resolve(result); return; }
            String[] parts = stored.split(":", 2);
            Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
            cipher.init(Cipher.DECRYPT_MODE, key(false), new GCMParameterSpec(128, Base64.decode(parts[0], Base64.NO_WRAP)));
            cipher.updateAAD(s.getBytes(StandardCharsets.UTF_8));
            byte[] plain = cipher.doFinal(Base64.decode(parts[1], Base64.NO_WRAP));
            result.put("value", new String(plain, StandardCharsets.UTF_8));
            Arrays.fill(plain, (byte) 0);
            call.resolve(result);
        } catch (Exception e) { call.reject("No se pudo recuperar la clave del dispositivo. Volvé a guardarla."); }
    }
    @PluginMethod
    public synchronized void remove(PluginCall call) {
        try {
            if (!prefs().edit().remove(slot(call)).commit()) throw new IllegalStateException();
            call.resolve();
        } catch (Exception e) { call.reject("No se pudo borrar la clave."); }
    }
    @PluginMethod
    public void publicConfig(PluginCall call) {
        try (InputStream in = getContext().getAssets().open("workspace-config.json")) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[1024]; int n;
            while ((n = in.read(buf)) != -1) out.write(buf, 0, n);
            call.resolve(new JSObject(out.toString("UTF-8")));
        } catch (Exception e) { call.resolve(new JSObject()); }
    }
    @PluginMethod
    public void openExternal(PluginCall call) {
        try {
            android.net.Uri uri = android.net.Uri.parse(call.getString("url", ""));
            if (!"https".equals(uri.getScheme()) || !"www.dropbox.com".equals(uri.getHost()) || !"/oauth2/authorize".equals(uri.getPath())) throw new IllegalArgumentException();
            android.content.Intent intent = new android.content.Intent(android.content.Intent.ACTION_VIEW, uri);
            getActivity().startActivity(intent); call.resolve();
        } catch (Exception e) { call.reject("No se pudo abrir Dropbox en el navegador."); }
    }

    // El selector del sistema concede acceso solo al documento elegido.
    @PluginMethod
    public void saveDocument(PluginCall call) {
        String content = call.getString("content");
        String name = call.getString("name", "workspace-backup.json");
        String mime = call.getString("mime", "application/json");
        if (content == null || content.length() > 50 * 1024 * 1024 ||
            content.getBytes(StandardCharsets.UTF_8).length > 50 * 1024 * 1024 ||
            !name.matches("[A-Za-z0-9._-]{1,120}") ||
            !("application/json".equals(mime) || "application/x-ndjson".equals(mime) || "application/pdf".equals(mime) || "application/octet-stream".equals(mime) || "text/markdown".equals(mime) || "text/plain".equals(mime))) {
            call.reject("Archivo inválido o mayor a 50 MiB de texto."); return;
        }
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType(mime);
        intent.putExtra(Intent.EXTRA_TITLE, name);
        try { startActivityForResult(call, intent, "documentSelected"); }
        catch (Exception e) { call.reject("No se pudo abrir el selector de documentos."); }
    }

    @ActivityCallback
    private void documentSelected(PluginCall call, ActivityResult result) {
        if (call == null) return;
        JSObject response = new JSObject();
        if (result.getResultCode() != Activity.RESULT_OK) {
            response.put("cancelled", true); call.resolve(response); return;
        }
        if (result.getData() == null || result.getData().getData() == null) {
            call.reject("No se recibió un documento de destino."); return;
        }
        try (java.io.OutputStream out = getContext().getContentResolver()
                .openOutputStream(result.getData().getData(), "wt")) {
            if (out == null) throw new IllegalStateException();
            // KWComment Los PDF usan bytes originales; el texto y los paquetes armados conservan UTF-8.
            String encoding = call.getString("encoding", "utf8");
            byte[] bytes;
            if ("base64".equals(encoding)) bytes = Base64.decode(call.getString("content", ""), Base64.NO_WRAP);
            else if ("utf8".equals(encoding)) bytes = call.getString("content", "").getBytes(StandardCharsets.UTF_8);
            else throw new IllegalArgumentException("Codificación no admitida");
            if (bytes.length > 50 * 1024 * 1024) throw new IllegalArgumentException("Archivo excesivo");
            out.write(bytes);
            out.flush(); response.put("cancelled", false); call.resolve(response);
        } catch (Exception e) { call.reject("No se pudo guardar el documento elegido."); }
    }
}
