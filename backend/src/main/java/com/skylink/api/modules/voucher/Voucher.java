package com.skylink.api.modules.voucher;

import jakarta.persistence.*;
import lombok.*;

import java.time.ZonedDateTime;
import java.util.UUID;

@Entity
@Table(name = "vouchers")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Voucher {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private UUID packageId;

    @Column
    private UUID userId;

    @Column(nullable = false, unique = true, length = 12)
    private String token;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private VoucherStatus status = VoucherStatus.ISSUED;

    @Column
    private ZonedDateTime activatedAt;

    @Column
    private ZonedDateTime expiresAt;
}
