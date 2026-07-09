package com.skylink.api.modules.transaction.event;

import lombok.Getter;
import org.springframework.context.ApplicationEvent;

import java.util.UUID;

@Getter
public class VoucherActivatedEvent extends ApplicationEvent {
    private final UUID voucherId;
    private final String macAddress;

    public VoucherActivatedEvent(Object source, UUID voucherId, String macAddress) {
        super(source);
        this.voucherId = voucherId;
        this.macAddress = macAddress;
    }
}
