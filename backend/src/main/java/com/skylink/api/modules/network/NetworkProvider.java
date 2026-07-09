package com.skylink.api.modules.network;

public interface NetworkProvider {
    void activateAccess(String macAddress, int durationMinutes);
    void revokeAccess(String macAddress);
}
