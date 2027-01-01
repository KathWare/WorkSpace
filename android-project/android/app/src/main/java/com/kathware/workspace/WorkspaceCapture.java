package com.kathware.workspace;

import android.content.Intent;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.ArrayDeque;
import java.util.UUID;

@CapacitorPlugin(name = "WorkspaceCapture")
public class WorkspaceCapture extends Plugin {
    // KWComment Cola temporal y acotada; no escribe archivos, no abre enlaces, no transmite texto.
    private static final ArrayDeque<JSObject> pending = new ArrayDeque<>();
    private static WorkspaceCapture instance;

    @Override
    public void load() {
        synchronized (pending) { instance = this; }
    }

    // KWComment Solo acepta texto compartido explícitamente. El contenido se revisa en el editor visual.
    static void receive(Intent intent) {
        if (intent == null || !Intent.ACTION_SEND.equals(intent.getAction())
                || !"text/plain".equals(intent.getType())) return;
        CharSequence text = intent.getCharSequenceExtra(Intent.EXTRA_TEXT);
        if (text == null || text.length() == 0 || text.length() > 524288) return;
        synchronized (pending) {
            if (pending.size() >= 8) return;
            JSObject item = new JSObject();
            item.put("id", UUID.randomUUID().toString());
            item.put("text", text.toString());
            String title = intent.getStringExtra(Intent.EXTRA_SUBJECT);
            item.put("title", title == null ? "" : title.substring(0, Math.min(100, title.length())));
            pending.add(item);
            if (instance != null) instance.notifyListeners("captureReady", new JSObject());
        }
        // KWComment Evita duplicar el mismo envío si Android recrea la actividad.
        intent.removeExtra(Intent.EXTRA_TEXT);
        intent.removeExtra(Intent.EXTRA_SUBJECT);
    }

    @PluginMethod
    public void peek(PluginCall call) {
        synchronized (pending) { call.resolve(pending.isEmpty() ? new JSObject() : pending.peek()); }
    }

    @PluginMethod
    public void consume(PluginCall call) {
        synchronized (pending) {
            String id = call.getString("id");
            if (!pending.isEmpty() && pending.peek().optString("id").equals(id)) pending.remove();
            call.resolve();
        }
    }
}
