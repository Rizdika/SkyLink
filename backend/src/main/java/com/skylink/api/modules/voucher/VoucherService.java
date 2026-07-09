package com.skylink.api.modules.voucher;

import com.skylink.api.exception.ResourceNotFoundException;
import com.skylink.api.modules.packages.InternetPackage;
import com.skylink.api.modules.packages.PackageRepository;
import com.skylink.api.modules.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class VoucherService {

    private final VoucherRepository voucherRepository;
    private final PackageRepository packageRepository;
    private final UserRepository userRepository;

    private static final String ALPHANUMERIC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    private static final SecureRandom RANDOM = new SecureRandom();

    @Transactional(propagation = Propagation.MANDATORY)
    public Voucher generateVoucher(UUID packageId, UUID userId) {
        InternetPackage pkg = packageRepository.findById(packageId)
                .orElseThrow(() -> new ResourceNotFoundException("Package not found with ID: " + packageId));

        userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));

        Voucher voucher = Voucher.builder()
                .packageId(pkg.getId())
                .userId(userId)
                .token(generateUniqueToken())
                .status(VoucherStatus.ISSUED)
                .build();

        return voucherRepository.save(voucher);
    }

    private String generateUniqueToken() {
        StringBuilder token = new StringBuilder(12);
        for (int i = 0; i < 12; i++) {
            token.append(ALPHANUMERIC.charAt(RANDOM.nextInt(ALPHANUMERIC.length())));
        }
        return token.toString();
    }
}
