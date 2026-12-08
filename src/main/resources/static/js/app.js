document.addEventListener('DOMContentLoaded', () => {
    // 0. 프로필 데이터 통합 관리 및 만 나이 자동 계산
    const profileData = {
        name: "손명찬",
        role: "Web Full-Stack Developer",
        birthYear: 1950,   // 본인 출생연도(예: 2004)로 변경
        birthMonth: 6,     // 출생월 (1~12)
        birthDay: 25,      // 출생일 (1~31)
        location: "서울특별시", // 메인 카드와 HUD 모달에 공통 반영
        education: "풀스택 웹 개발 과정 수료",
        email: "myeongchanson@naver.com",
        github: "github.com/mcson3"
    };

    const calculateKoreanAge = (year, month, day) => {
        const today = new Date();
        let age = today.getFullYear() - year;
        const monthDiff = (today.getMonth() + 1) - month;
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < day)) {
            age--;
        }
        return age;
    };

    const padZero = (num) => String(num).padStart(2, '0');
    const formattedBirth = `${profileData.birthYear}. ${padZero(profileData.birthMonth)}. ${padZero(profileData.birthDay)}`;
    const currentAge = calculateKoreanAge(profileData.birthYear, profileData.birthMonth, profileData.birthDay);

    // 메인 프로필 카드 반영
    document.getElementById('card-name').textContent = profileData.name;
    document.getElementById('card-age').textContent = `만 ${currentAge}세`;
    document.getElementById('card-role').textContent = profileData.role;
    document.getElementById('card-birth').textContent = formattedBirth;
    document.getElementById('card-location').textContent = profileData.location;
    document.getElementById('card-education').textContent = profileData.education;
    document.getElementById('card-email').textContent = profileData.email;

    // HUD 모달 오버레이 동기화
    document.getElementById('modal-title').textContent = profileData.name;
    document.getElementById('hud-role').textContent = profileData.role;
    document.getElementById('hud-birth').textContent = `${formattedBirth} (만 ${currentAge}세)`;
    document.getElementById('hud-location').textContent = profileData.location;
    document.getElementById('hud-email').textContent = profileData.email;
    document.getElementById('hud-github').textContent = profileData.github;

    const container = document.getElementById('project-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const copyEmailBtn = document.getElementById('copy-email-btn');

    // Contact 섹션 이메일 버튼도 자동 연동
    if (copyEmailBtn) {
        copyEmailBtn.dataset.email = profileData.email;
    }
    const mailtoLink = document.querySelector('.contact-links a[href^="mailto:"]');
    if (mailtoLink) {
        mailtoLink.href = `mailto:${profileData.email}`;
    }

    const allProjects = [
        {
            id: 1,
            status: "DONE",
            category: "Spring / Full-Stack",
            period: "2026.11.05 - 2026.12.06 | 팀 프로젝트 (5인)",
            title: "취미 클래스 · 소모임 올인원 웹 플랫폼 DADA",
            summary: "원데이 클래스 및 소모임 예약부터 무통장 입금 확인, 강사 승인, 정산 및 환불까지 통합 관리할 수 있도록 MVC 아키텍처와 관계형 DB 기반으로 구축한 웹 플랫폼입니다.",
            tags: ["Java", "Spring", "MyBatis", "MySQL", "JSP", "AJAX"],
            github: "https://github.com/ensh12621/dada",
            role: "관리자 대시보드 모듈 전담 (예약·환불 상태 제어, 강사 승인, 입금 검증 및 정산 관리, 세션 보안 처리)",
            trouble: "권한 변경이나 세션 만료 시 잘못된 페이지에 머무는 문제를 인터셉터 및 자동 리다이렉트 로직으로 해결",
            features: [
                "<strong>관리자 통합 대시보드:</strong> 회원·강사·클래스 현황 및 예약/결제/환불 상태를 단일 화면에서 실시간 조회 및 상태 변경",
                "<strong>무통장 입금 검증 및 정산 워크플로우:</strong> 플랫폼 계좌 입금 내역 대조 후 예약 확정 처리 및 강사별 정산 대상 금액 자동 산출",
                "<strong>강사 등록 심사 및 약관 관리:</strong> 강사 신청 승인·반려 처리와 이용약관·개인정보처리방침·환불 규정 버전 관리 기능 구현",
                "<strong>세션 만료 및 권한 분기 방어:</strong> 관리자 세션 타임아웃 감지 시 AJAX 요청과 일반 페이지 요청을 구분해 로그인 화면으로 안전하게 리다이렉트"
            ],
            dbTables: [
                { name: "TBL_PAYMENT_GROUP / ITEM", desc: "주문 묶음 및 개별 결제 항목 분리 관리, 입금 상태 동기화" },
                { name: "TBL_BOOKING & PLATFORM_ACCOUNT", desc: "예약 상태(대기·확정·환불) 및 플랫폼 수납 계좌 매핑" },
                { name: "TBL_TEACHER2", desc: "강사 프로필, 승인 상태 및 정산 계좌 정보 관리" },
                { name: "TBL_ADMIN & POLICY (TOU / REFUND)", desc: "관리자 권한 및 약관·환불 규정 정책 테이블 설계" }
            ],
            troubleDetail: {
                problem: "관리자 대시보드 작업 중 세션이 만료된 상태에서 AJAX 비동기 버튼을 클릭하면, 리다이렉트 응답 HTML이 데이터 영역에 그대로 깨져 출력되거나 권한 없는 페이지에 머무는 현상 발생",
                solution: "서버 인터셉터에서 비동기 요청 헤더(X-Requested-With)를 판별해 세션 만료 시 401 상태 코드를 반환하고, 프론트엔드 공통 핸들러에서 이를 감지해 즉시 로그인 페이지로 이동하도록 분기 처리",
                result: "세션 만료·권한 회수 상황에서도 화면 깨짐이나 비정상 API 호출 없이 일관된 보안 흐름 확보"
            }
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

    // 브랜드 컬러 클래스 반환
    const getChipClass = (tag) => {
        const key = tag.toLowerCase();
        if (key.includes('java') && !key.includes('script')) return 'chip-java';
        if (key.includes('spring')) return 'chip-spring';
        if (key.includes('mybatis')) return 'chip-mybatis';
        if (key.includes('mysql')) return 'chip-mysql';
        if (key.includes('oracle')) return 'chip-oracle';
        if (key.includes('jsp')) return 'chip-jsp';
        if (key.includes('ajax')) return 'chip-ajax';
        if (key.includes('node')) return 'chip-node';
        if (key.includes('html')) return 'chip-html';
        if (key.includes('css')) return 'chip-css';
        if (key.includes('javascript') || key === 'js') return 'chip-js';
        if (key.includes('api')) return 'chip-api';
        return '';
    };

    // 프로젝트 상세 모달 요소
    const projectModal = document.getElementById('project-modal');
    const closeProjectModalBtn = document.getElementById('close-project-modal-btn');

    const openProjectModal = (project) => {
        if (!projectModal) return;
        document.getElementById('pm-category').textContent = project.category;
        document.getElementById('pm-period').textContent = project.period;
        document.getElementById('pm-title').textContent = project.title;
        document.getElementById('pm-summary').textContent = project.summary;

        document.getElementById('pm-tags').innerHTML = project.tags
            .map(tag => `<span class="chip ${getChipClass(tag)}">${tag}</span>`)
            .join('');

        document.getElementById('pm-features').innerHTML = (project.features || [])
            .map(item => `<li>${item}</li>`)
            .join('');

        document.getElementById('pm-db').innerHTML = (project.dbTables || [])
            .map(db => `
                <div class="pm-db-item">
                    <code>${db.name}</code>
                    <span>${db.desc}</span>
                </div>
            `).join('');

        if (project.troubleDetail) {
            document.getElementById('pm-trouble-box').innerHTML = `
                <p><strong>• 문제 상황:</strong> ${project.troubleDetail.problem}</p>
                <p><strong>• 해결 방법:</strong> ${project.troubleDetail.solution}</p>
                <p><strong>• 결과:</strong> ${project.troubleDetail.result}</p>
            `;
        }

        const githubLink = document.getElementById('pm-github-link');
        if (project.github) {
            githubLink.href = project.github;
            githubLink.style.display = 'inline-block';
        } else {
            githubLink.style.display = 'none';
        }

        projectModal.classList.add('open');
        projectModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeProjectModal = () => {
        if (!projectModal) return;
        projectModal.classList.remove('open');
        projectModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    if (closeProjectModalBtn && projectModal) {
        closeProjectModalBtn.addEventListener('click', closeProjectModal);
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) closeProjectModal();
        });
    }

    // 1. 프로젝트 카드 렌더링
    function renderProjects(projects) {
        container.innerHTML = projects.map(p => {
            if (p.status === 'COMING_SOON') {
                return `
                    <article class="project-card coming-soon-card">
                        <div>
                            <div class="project-meta">
                                <span>${p.period}</span>
                            </div>
                            <h3>${p.title}</h3>
                            <p class="project-summary">${p.summary}</p>
                        </div>
                        <div>
                            <div class="chip-group">
                                ${p.tags.map(tag => `<span class="chip ${getChipClass(tag)}">${tag}</span>`).join('')}
                            </div>
                            <div class="project-footer">
                                <span class="project-category">${p.category}</span>
                                <span class="project-category">업데이트 준비 중</span>
                            </div>
                        </div>
                    </article>
                `;
            }

            return `
                <article class="project-card" data-project-id="${p.id}" data-clickable="true" tabindex="0" role="button">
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
                            ${p.tags.map(tag => `<span class="chip ${getChipClass(tag)}">${tag}</span>`).join('')}
                        </div>
                        <div class="project-footer">
                            <span class="project-category">${p.category}</span>
                            <a href="${p.github}" target="_blank" class="project-link" onclick="event.stopPropagation()">GitHub 저장소 ↗</a>
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        // 카드 클릭 시 상세 모달 오픈 이벤트 바인딩
        container.querySelectorAll('.project-card[data-clickable="true"]').forEach(card => {
            const projectId = Number(card.dataset.projectId);
            const targetProject = allProjects.find(item => item.id === projectId);
            if (!targetProject) return;

            card.addEventListener('click', () => openProjectModal(targetProject));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProjectModal(targetProject);
                }
            });
        });
    }

    // 초기 전체 프로젝트 렌더링
    renderProjects(allProjects);

    // 2. 기술 스택 필터 탭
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
            // 새로 그려진 카드들에도 "스르륵 나타나는" 애니메이션 붙이기
            initScrollReveal();
        });
    });

    // 3. 이메일 클립보드 복사
    if (copyEmailBtn) {
        // async: 이 함수 안에서 "기다리기(await)"를 쓸 수 있게 해주는 표시예요.
        copyEmailBtn.addEventListener('click', async () => {
            const email = copyEmailBtn.dataset.email; // 버튼에 적어둔 이메일 주소를 꺼내요

            try {
                // 복사를 시도하고, 끝날 때까지 기다려요(await).
                await navigator.clipboard.writeText(email);
            } catch (error) {
                // 복사가 안 되는 환경이면 여기로 와요.
                // 대신 작은 창에 주소를 보여줘서 직접 복사할 수 있게 해요.
                window.prompt('아래 주소를 복사하세요', email);
                return; // 여기서 끝내요 (아래의 '복사 완료' 글자는 바꾸지 않아요)
            }

            // 복사가 성공했을 때만 버튼 글자를 잠깐 바꿔요.
            const originalText = copyEmailBtn.textContent;
            copyEmailBtn.textContent = '복사 완료 ✓';
            setTimeout(() => {
                copyEmailBtn.textContent = originalText; // 2초 뒤에 원래 글자로 되돌려요
            }, 2000);
        });
    }

    // 4. 프로필 상세 모달 열기 / 닫기
    const profileTrigger = document.getElementById('profile-card-trigger');
    const profileModal = document.getElementById('profile-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');

    if (profileTrigger && profileModal && closeModalBtn) {
        const openModal = () => {
            profileModal.classList.add('open');
            profileModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        };

        const closeModal = () => {
            profileModal.classList.remove('open');
            profileModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        profileTrigger.addEventListener('click', openModal);
        profileTrigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal();
            }
        });

        closeModalBtn.addEventListener('click', closeModal);

        profileModal.addEventListener('click', (e) => {
            if (e.target === profileModal) closeModal();
        });
    }

    // ESC 키로 열려있는 모든 모달 닫기
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (profileModal && profileModal.classList.contains('open')) {
                profileModal.classList.remove('open');
                profileModal.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            }
            if (projectModal && projectModal.classList.contains('open')) {
                closeProjectModal();
            }
        }
    });

    // 5. Scroll Reveal 애니메이션 (IntersectionObserver + 시차 적용)
    const initScrollReveal = () => {
        const targets = document.querySelectorAll(
            '.bento-card, .section-header, .project-card'
        );

        const observer = new IntersectionObserver((entries, obs) => {
            let visibleBatchIndex = 0;

            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    el.style.transitionDelay = `${visibleBatchIndex * 0.08}s`;
                    el.classList.add('is-visible');
                    visibleBatchIndex++;

                    setTimeout(() => {
                        el.style.transitionDelay = '0s';
                    }, 850);

                    obs.unobserve(el);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        targets.forEach(el => {
            if (!el.classList.contains('is-visible')) {
                el.classList.add('reveal-item');
                observer.observe(el);
            }
        });
    };
    initScrollReveal();
    
});