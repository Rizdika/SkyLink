package com.skylink.api.modules.report;

import com.skylink.api.exception.ResourceNotFoundException;
import com.skylink.api.modules.user.User;
import com.skylink.api.modules.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final ReportRepository reportRepository;
    private final UserRepository userRepository;

    @Transactional
    public ReportDto.Response buatLaporan(UUID userId, ReportDto.CreateRequest dto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User tidak ditemukan"));

        Report report = Report.builder()
                .user(user)
                .category(dto.getCategory())
                .description(dto.getDescription())
                .status(ReportStatus.OPEN)
                .build();

        Report saved = reportRepository.save(report);
        return mapToDto(saved);
    }

    @Transactional
    public ReportDto.Response selesaikanLaporan(UUID reportId) {
        Report report = reportRepository.findById(reportId)
                .orElseThrow(() -> new ResourceNotFoundException("Laporan tidak ditemukan"));

        report.setStatus(ReportStatus.RESOLVED);
        Report updated = reportRepository.save(report);
        return mapToDto(updated);
    }

    @Transactional(readOnly = true)
    public List<ReportDto.Response> getAllReports() {
        return reportRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<ReportDto.Response> getUserReports(UUID userId) {
        return reportRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    private ReportDto.Response mapToDto(Report report) {
        return ReportDto.Response.builder()
                .id(report.getId())
                .userId(report.getUser().getId())
                .username(report.getUser().getUsername())
                .category(report.getCategory())
                .description(report.getDescription())
                .status(report.getStatus().name())
                .createdAt(report.getCreatedAt())
                .build();
    }
}
