package com.skylink.api.modules.transaction;

import com.skylink.api.exception.ResourceNotFoundException;
import com.skylink.api.modules.packages.InternetPackage;
import com.skylink.api.modules.packages.PackageRepository;
import com.skylink.api.modules.transaction.event.VoucherActivatedEvent;
import com.skylink.api.modules.voucher.Voucher;
import com.skylink.api.modules.voucher.VoucherService;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final VoucherService voucherService;
    private final PackageRepository packageRepository;
    private final ApplicationEventPublisher eventPublisher;

    @Transactional
    public Transaction processPurchase(UUID userId, UUID packageId, String paymentMethod, String macAddress) {
        InternetPackage pkg = packageRepository.findById(packageId)
                .orElseThrow(() -> new ResourceNotFoundException("Package not found with ID: " + packageId));

        Voucher voucher = voucherService.generateVoucher(packageId, userId);

        Transaction transaction = Transaction.builder()
                .userId(userId)
                .voucherId(voucher.getId())
                .amount(pkg.getPrice())
                .paymentMethod(paymentMethod)
                .build();

        transaction = transactionRepository.save(transaction);

        eventPublisher.publishEvent(new VoucherActivatedEvent(this, voucher.getId(), macAddress));

        return transaction;
    }
}
