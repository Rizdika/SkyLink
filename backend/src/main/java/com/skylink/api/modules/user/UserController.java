package com.skylink.api.modules.user;

import com.skylink.api.common.dto.ApiResponse;
import com.skylink.api.exception.ResourceNotFoundException;
import com.skylink.api.modules.report.ReportDto;
import com.skylink.api.modules.report.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/user")
@RequiredArgsConstructor
public class UserController {

    private final ReportService reportService;
    private final UserRepository userRepository;

    @PostMapping("/reports")
    public ResponseEntity<ApiResponse<ReportDto.Response>> buatLaporan(
            Authentication authentication,
            @RequestBody ReportDto.CreateRequest request) {
        User user = getUserFromAuth(authentication);
        ReportDto.Response response = reportService.buatLaporan(user.getId(), request);
        return ResponseEntity.ok(ApiResponse.success(response, "Laporan berhasil dikirim"));
    }

    @GetMapping("/reports")
    public ResponseEntity<ApiResponse<List<ReportDto.Response>>> getLaporanSaya(Authentication authentication) {
        User user = getUserFromAuth(authentication);
        List<ReportDto.Response> response = reportService.getUserReports(user.getId());
        return ResponseEntity.ok(ApiResponse.success(response, "Data laporan berhasil diambil"));
    }

    private User getUserFromAuth(Authentication authentication) {
        return userRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new ResourceNotFoundException("User tidak ditemukan"));
    }
}
