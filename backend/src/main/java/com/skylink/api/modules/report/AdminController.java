package com.skylink.api.modules.report;

import com.skylink.api.common.dto.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admin/reports")
@RequiredArgsConstructor
public class AdminController {

    private final ReportService reportService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<ReportDto.Response>>> getAllReports() {
        List<ReportDto.Response> reports = reportService.getAllReports();
        return ResponseEntity.ok(ApiResponse.success(reports, "Daftar laporan berhasil diambil"));
    }

    @PatchMapping("/{id}/resolve")
    public ResponseEntity<ApiResponse<ReportDto.Response>> resolveReport(@PathVariable UUID id) {
        ReportDto.Response resolved = reportService.selesaikanLaporan(id);
        return ResponseEntity.ok(ApiResponse.success(resolved, "Laporan berhasil diselesaikan"));
    }
}
