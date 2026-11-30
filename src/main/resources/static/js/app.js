document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('project-container');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // GitHub Pages에서도 바로 동작하도록 프로젝트 데이터를 직접 정의
    const allProjects = [
        {
            id: 1,
            status: "DONE",
            category: "Spring / Full-Stack",
            period: "2026.11.05 - 2026.12.06 | 팀 프로젝트",
            title: "통합 예약 및 관리자 운영 웹 플랫폼 DADA",
            summary: "사용자 예약부터 관리자 운영까지 통합 관리할 수 있도록 MVC 아키텍처와 RDBMS를 기반으로 구축한 웹 서비스입니다.",
            tags: ["Java", "Spring", "MyBatis", "MySQL", "JSP", "AJAX"],
            github: "https://github.com/mcson3",
            role: "관리자 대시보드 모듈 전담 (예약 및 환불 상태 제어, 리뷰 관리, 권한별 세션 분기 처리)",
            trouble: "권한 변경이나 세션 만료 시 잘못된 페이지에 머무는 문제를 인터셉터 및 자동 리다이렉트 로직으로 해결"
        },
        {
            id: 2,
            status: "COMING_SOON",
            category: "Next Project",
            period: "2026.12 - 진행 예정",
            title: "새로운 프로젝트 업데이트 예정",
            summary: "현재 새로운 팀/개인 프로젝트를 기획 및 개발 준비 중입니다. 완성되는 대로 코드와 트러블슈팅 기록이 업데이트됩니다.",
            tags: ["Spring Boot", "REST API", "Coming Soon"]
        }
    ];

    // 프로젝트 카드 렌더링 함수
    function renderProjects(projects) {
        container.innerHTML = projects.map(p => {
            if (p.status === 'COMING_SOON') {
                return `
                    <article class="project-card coming-soon-card">
                        <div>
                            <div class="project-meta">
                                <span>${p.period}</span>
                            </div>
                            <h3>🚧 ${p.title}</h3>
                            <p class="project-summary">${p.summary}</p>
                        </div>
                        <div>
                            <div class="chip-group">
                                ${p.tags.map(tag => `<span class="chip">${tag}</span>`).join('')}
                            </div>
                            <div class="project-footer">
                                <span style="font-size:0.8rem; color:#71717a;">${p.category}</span>
                                <span style="font-size:0.85rem; color:#71717a;">업데이트 준비 중</span>
                            </div>
                        </div>
                    </article>
                `;
            }

            return `
                <article class="project-card">
                    <div>
                        <div class="project-meta">
                            <span>${p.period}</span>
                        </div>
                        <h3>${p.title}</h3>
                        <p class="project-summary">${p.summary}</p>
                        <div class="project-detail-box">
                            <p><strong>담당 역할:</strong> ${p.role}</p>
                            <p><strong>트러블슈팅:</strong> ${p.trouble}</p>
                        </div>
                    </div>
                    <div>
                        <div class="chip-group">
                            ${p.tags.map(tag => `<span class="chip">${tag}</span>`).join('')}
                        </div>
                        <div class="project-footer">
                            <span style="font-size:0.8rem; color:#71717a;">${p.category}</span>
                            <a href="${p.github}" target="_blank" class="project-link">GitHub 저장소 ↗</a>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    }

    // 3. 기술 스택 필터 탭 이벤트
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            if (filter === 'ALL') {
                renderProjects(allProjects);
            } else {
                const filtered = allProjects.filter(p =>
                    p.tags.some(tag => tag.toLowerCase().includes(filter.toLowerCase()))
                );
                renderProjects(filtered);
            }
        });
    });

    // 4. 이메일 클립보드 복사 기능
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            const email = copyEmailBtn.dataset.email;
            navigator.clipboard.writeText(email).then(() => {
                const originalText = copyEmailBtn.textContent;
                copyEmailBtn.textContent = '복사 완료! ✓';
                setTimeout(() => {
                    copyEmailBtn.textContent = originalText;
                }, 2000);
            });
        });
    }
});