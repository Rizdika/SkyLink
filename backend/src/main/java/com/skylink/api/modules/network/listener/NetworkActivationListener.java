package com.skylink.api.modules.network.listener;

import com.skylink.api.exception.ResourceNotFoundException;
import com.skylink.api.modules.network.NetworkProvider;
import com.skylink.api.modules.packages.InternetPackage;
import com.skylink.api.modules.packages.PackageRepository;
import com.skylink.api.modules.transaction.event.VoucherActivatedEvent;
import com.skylink.api.modules.voucher.Voucher;
import com.skylink.api.modules.voucher.VoucherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class NetworkActivationListener {

    private final NetworkProvider networkProvider;
    private final VoucherRepository voucherRepository;
    private final PackageRepository packageRepository;

    @Async
    @EventListener
    public void handleVoucherActivatedEvent(VoucherActivatedEvent event) {
        Voucher voucher = voucherRepository.findById(event.getVoucherId())
                .orElseThrow(() -> new ResourceNotFoundException("Voucher not found: " + event.getVoucherId()));
        
        InternetPackage pkg = packageRepository.findById(voucher.getPackageId())
                .orElseThrow(() -> new ResourceNotFoundException("Package not found: " + voucher.getPackageId()));

        networkProvider.activateAccess(event.getMacAddress(), pkg.getDurationMinutes());
    }
}
