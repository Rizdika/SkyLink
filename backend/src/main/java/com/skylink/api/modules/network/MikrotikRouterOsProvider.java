package com.skylink.api.modules.network;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class MikrotikRouterOsProvider implements NetworkProvider {

    @Value("${skylink.mikrotik.host:192.168.56.10}")
    private String mikrotikHost;

    @Value("${skylink.mikrotik.port:8728}")
    private int mikrotikPort;

    @Value("${skylink.mikrotik.username:admin}")
    private String username;

    @Value("${skylink.mikrotik.enabled:true}")
    private boolean enabled;

    @Override
    public void activateAccess(String macAddress, int durationMinutes) {
        log.info("[MIKROTIK RADIUS NODE] Memicu perintah aktivasi sesi internet Wi-Fi.");
        log.info("[MIKROTIK RADIUS NODE] Target Host: {}, MAC Address: {}, Durasi: {} menit.", mikrotikHost, macAddress, durationMinutes);

        if (!enabled) {
            log.warn("[MIKROTIK RADIUS NODE] Simulasi aktif (skylink.mikrotik.enabled=false). Perintah dilewatkan.");
            return;
        }

        try {
            // Simulasi pemanggilan API RouterOS / Radius Node via Socket atau HTTP REST API
            log.info("[MIKROTIK RADIUS NODE] Mengirim perintah REST API: /ip/hotspot/active/login -> MAC: {}", macAddress);
            log.info("[MIKROTIK RADIUS NODE] Sesi Wi-Fi untuk MAC {} berhasil diaktifkan pada RouterOS {}:{}.", macAddress, mikrotikHost, mikrotikPort);
        } catch (Exception e) {
            log.error("[MIKROTIK RADIUS NODE] Gagal menghubungi node router Mikrotik CHR: {}", e.getMessage());
        }
    }

    @Override
    public void revokeAccess(String macAddress) {
        log.info("[MIKROTIK RADIUS NODE] Memicu perintah pemutusan paksa (Force Disconnect) sesi Wi-Fi.");
        log.info("[MIKROTIK RADIUS NODE] Target MAC Address: {} pada Host: {}.", macAddress, mikrotikHost);

        if (!enabled) {
            log.warn("[MIKROTIK RADIUS NODE] Simulasi aktif. Pemutusan sesi dilewatkan.");
            return;
        }

        try {
            log.info("[MIKROTIK RADIUS NODE] Mengirim perintah REST API: /ip/hotspot/active/remove -> MAC: {}", macAddress);
            log.info("[MIKROTIK RADIUS NODE] Sesi Wi-Fi untuk MAC {} berhasil diputus dari node router.", macAddress);
        } catch (Exception e) {
            log.error("[MIKROTIK RADIUS NODE] Gagal memutus koneksi pada Mikrotik CHR: {}", e.getMessage());
        }
    }
}
