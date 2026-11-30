package com.portfolio.mcson.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class PortfolioApiController {

    @GetMapping("/projects")
    public List<Map<String, Object>> getProjects() {
        return List.of(
            Map.of(
                "id", 1,
                "status", "DONE",
                "category", "Spring / Full-Stack",
                "period", "2026.11.05 - 2026.12.06 | 팀 프로젝트",
                "title", "통합 예약 및 관리자 운영 웹 플랫폼 DADA",
                "summary", "사용자 예약부터 관리자 운영까지 통합 관리할 수 있도록 MVC 아키텍처와 RDBMS를 기반으로 구축한 웹 서비스입니다.",
                "tags", List.of("Java", "Spring", "MyBatis", "MySQL", "JSP", "AJAX"),
                "github", "https://github.com/mcson3",
                "role", "관리자 대시보드 모듈 전담 (예약 및 환불 상태 제어, 리뷰 관리, 권한별 세션 분기 처리)",
                "trouble", "권한 변경이나 세션 만료 시 잘못된 페이지에 머무는 문제를 인터셉터 및 자동 리다이렉트 로직으로 해결"
            ),
            Map.of(
                "id", 2,
                "status", "COMING_SOON",
                "category", "Next Project",
                "period", "2026.12 - 진행 예정",
                "title", "새로운 프로젝트 업데이트 예정",
                "summary", "현재 새로운 팀/개인 프로젝트를 기획 및 개발 준비 중입니다. 완성되는 대로 코드와 트러블슈팅 기록이 업데이트됩니다.",
                "tags", List.of("Spring Boot", "REST API", "Coming Soon")
            )
        );
    }
}