package com.kathware.workspace;

import android.os.Bundle;
import android.content.Intent;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(WorkspaceSecureStore.class);
        registerPlugin(WorkspaceCapture.class);
        WorkspaceCapture.receive(getIntent());
        super.onCreate(savedInstanceState);
    }
    // KWComment Recibe un envío nuevo cuando WorkSpace ya está abierto.
    @Override
    public void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        WorkspaceCapture.receive(intent);
    }
}
