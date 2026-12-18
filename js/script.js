// 애플리케이션 중앙 상태 관리 객체
const STATE = {
    menuOpen: false,
    theme: localStorage.getItem("theme") || null,
    repositories: [],
    selectedLanguage: "all"
};

// 햄버거 버튼 선택
const menuToggle = document.querySelector(".menu-toggle");

// 메뉴 목록 선택
const navMenu = document.querySelector(".nav-menu");

// 버튼 클릭 이벤트
menuToggle.addEventListener("click", () => {

    // 메뉴 열기 / 닫기
    STATE.menuOpen = navMenu.classList.toggle("active");

    const isOpen = STATE.menuOpen;

    // 메뉴 상태를 HTML에 알려주기
    menuToggle.setAttribute("aria-expanded", isOpen);

    // 버튼 설명 변경
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "메뉴 닫기" : "메뉴 열기"
    );

});

// 메뉴 링크 선택
const navLinks = document.querySelectorAll(".nav-menu a");

// 메뉴 링크 클릭 이벤트
navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        // 메뉴 닫기
        navMenu.classList.remove("active");
        STATE.menuOpen = false;

        // 접근성 상태 변경
        menuToggle.setAttribute("aria-expanded", "false");

        // 버튼 설명 변경
        menuToggle.setAttribute("aria-label", "메뉴 열기");

    });

});


// 다크 모드 버튼 선택
const themeToggle = document.querySelector(".theme-toggle");

// 저장된 테마 가져오기
const savedTheme = localStorage.getItem("theme");

// 저장된 테마 적용하기
if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);

    themeToggle.textContent =
        savedTheme === "dark" ? "☀️" : "🌙";
}

// 버튼 클릭 이벤트
themeToggle.addEventListener("click", () => {

    // 현재 테마 확인
    const currentTheme = STATE.theme ||
        document.documentElement.getAttribute("data-theme") ||
        "light";

    // 테마 전환
    STATE.theme = currentTheme === "dark" ? "light" : "dark";

    // 화면에 테마 적용
    document.documentElement.setAttribute("data-theme", STATE.theme);

    // 버튼 아이콘 변경
    themeToggle.textContent =
        STATE.theme === "dark" ? "☀️" : "🌙";

    // 로컬스토리지 저장
    localStorage.setItem("theme", STATE.theme);

});

// 스크롤 탑 버튼 선택
const scrollTopButton = document.querySelector(".scroll-top");

// 스크롤 이벤트
window.addEventListener("scroll", () => {

    // 현재 스크롤 위치가 300px 이상인지 확인
    if (window.scrollY > 300) {

        // 버튼 표시
        scrollTopButton.classList.add("active");

    } else {

        // 버튼 숨김
        scrollTopButton.classList.remove("active");

    }

});

// 버튼 클릭 이벤트
scrollTopButton.addEventListener("click", () => {

    // 페이지 맨 위로 부드럽게 이동
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 상단 네비게이션 선택
const header = document.querySelector("header");

// 스크롤 이벤트
window.addEventListener("scroll", () => {

    // 스크롤 위치가 60px을 초과하면
    if (window.scrollY > 60) {

        // scrolled 클래스 추가
        header.classList.add("scrolled");

    } else {

        // scrolled 클래스 제거
        header.classList.remove("scrolled");

    }

});

// 애니메이션을 적용할 섹션 선택
const sections = document.querySelectorAll("section");

// Intersection Observer 생성
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        // 섹션이 화면에 나타났는지 확인
        if (entry.isIntersecting) {

            // show 클래스 추가
            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

// 각 섹션 관찰 시작
sections.forEach((section) => {
    observer.observe(section);
});



// Contact 폼 선택
const contactForm = document.querySelector("#contact-form");

// 입력 요소 선택
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

// 이메일 형식 검사
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 개별 입력값 검사 함수
const validateField = (input) => {

    const value = input.value.trim();
    const errorElement = document.querySelector(`#${input.id}-error`);

    errorElement.textContent = "";

    if (value === "") {

        errorElement.textContent =
            input.id === "name" ? "이름을 입력해 주세요." :
                input.id === "email" ? "이메일을 입력해 주세요." :
                    "메시지를 입력해 주세요.";

        return false;
    }

    if (input.id === "email" && !emailPattern.test(value)) {

        errorElement.textContent =
            "올바른 이메일을 입력해 주세요.";

        return false;
    }

    return true;
};

// 실시간 입력 검사
[nameInput, emailInput, messageInput].forEach((input) => {

    input.addEventListener("input", () => {

        validateField(input);

        document.querySelector("#form-success").textContent = "";

    });

});

// 폼 제출 이벤트
contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    document.querySelector("#form-success").textContent = "";

    // 모든 입력값 검사
    const isNameValid = validateField(nameInput);
    const isEmailValid = validateField(emailInput);
    const isMessageValid = validateField(messageInput);

    if (!isNameValid || !isEmailValid || !isMessageValid) {
        return;
    }

    const successMessage = document.querySelector("#form-success");

    successMessage.textContent = "문의 내용을 전송하고 있습니다...";

    try {

        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                Accept: "application/json"
            }
        });

        if (response.ok) {

            successMessage.textContent =
                "문의가 정상적으로 전송되었습니다!";

            contactForm.reset();

        } else {

            throw new Error("이메일 전송 실패");

        }

    } catch (error) {

        successMessage.textContent =
            "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.";

        console.error(error);

    }

});


// GitHub 사용자 아이디
const githubUsername = "csusuy";

// 프로젝트 카드가 표시될 영역
const projectsContainer = document.querySelector("#projects-container");

// GitHub 저장소 가져오기
const fetchGitHubProjects = async () => {

    // 로딩 상태 표시
    projectsContainer.innerHTML = `
        <p class="projects-status projects-loading">
            GitHub 프로젝트를 불러오는 중...
        </p>
    `;

    try {

        // GitHub API 요청
        const response = await fetch(
            `https://api.github.com/users/${githubUsername}/repos`
        );

        // 요청 실패 확인
        if (!response.ok) {
            throw new Error("GitHub API 요청 실패");
        }

        // JSON 데이터 변환
        const repositories = await response.json();
        // 저장소 데이터를 전역에서 사용할 수 있도록 저장
        STATE.repositories = repositories;

        // 저장소가 없는 경우
        if (repositories.length === 0) {
            projectsContainer.innerHTML = `
                <p class="projects-status projects-empty">
                    표시할 프로젝트가 없습니다.
                </p>
            `;
            return;
        }

        // 프로젝트 카드 생성
        const projectCards = repositories.map((repo) => {

            return `
                <article class="project-card">
                    <h3>${repo.name}</h3>

                    <p>
                        ${repo.description || "프로젝트 설명이 없습니다."}
                    </p>

                    <p>
                        언어: ${repo.language || "미지정"}
                    </p>

                    <p>
                        ⭐ Stars: ${repo.stargazers_count}
                    </p>

                    <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
                        GitHub에서 보기
                    </a>
                </article>
            `;
        });

        // 화면에 프로젝트 카드 표시
        projectsContainer.innerHTML = projectCards.join("");

    } catch (error) {

        // 에러 상태 표시
        projectsContainer.innerHTML = `
            <div class="projects-status projects-error">
                <p>프로젝트를 불러올 수 없습니다.</p>
                <button class="retry-button" id="retry-button">
                    다시 시도
                </button>
            </div>
        `;

        // 다시 시도 버튼 이벤트
        document.querySelector("#retry-button").addEventListener("click", fetchGitHubProjects);

        console.error("GitHub API 오류:", error);
    }
};

// 페이지가 열리면 프로젝트 가져오기
fetchGitHubProjects();

// 프로젝트 필터 버튼 선택
const filterButtons = document.querySelectorAll(".filter-button");

// 프로젝트 필터 함수
const filterProjects = (language) => {

    // 전체 프로젝트 데이터 가져오기
    const repositories = STATE.repositories;

    // 선택한 언어에 맞는 프로젝트만 추출
    const filteredRepositories = language === "all"
        ? repositories
        : repositories.filter((repo) => repo.language === language);

    // 필터링된 프로젝트 카드 생성
    const projectCards = filteredRepositories.map((repo) => {

        return `
            <article class="project-card">
                <h3>${repo.name}</h3>

                <p>
                    ${repo.description || "프로젝트 설명이 없습니다."}
                </p>

                <p>
                    언어: ${repo.language || "미지정"}
                </p>

                <p>
                    ⭐ Stars: ${repo.stargazers_count}
                </p>

                <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
                    GitHub에서 보기
                </a>
            </article>
        `;
    });

    // 화면 업데이트
    projectsContainer.innerHTML = projectCards.length > 0
        ? projectCards.join("")
        : `<p class="projects-status">해당 언어의 프로젝트가 없습니다.</p>`;

};

// 버튼 클릭 이벤트 연결
// 프로젝트 필터 컨테이너에 이벤트 위임 적용
const projectFilters = document.querySelector(".project-filters");

projectFilters.addEventListener("click", (event) => {

    // 클릭한 요소가 필터 버튼인지 확인
    const button = event.target.closest(".filter-button");

    // 필터 버튼이 아니면 종료
    if (!button || !projectFilters.contains(button)) return;

    // 클릭한 버튼의 언어 가져오기
    STATE.selectedLanguage = button.dataset.language;

    const language = STATE.selectedLanguage;

    // 모든 버튼의 active 제거
    filterButtons.forEach((item) => {
        item.classList.remove("active");
    });

    // 클릭한 버튼에 active 추가
    button.classList.add("active");

    // 프로젝트 필터링 실행
    filterProjects(language);

});

// 타이핑 효과를 적용할 요소 선택
const typingText = document.querySelector("#typing-text");

// 타이핑할 문장
const typingMessage = "저는 성장하는 개발자입니다.";

// 현재 입력할 글자 위치
let typingIndex = 0;

// 타이핑 효과 함수
const typeWriter = () => {

    // 모든 글자를 입력했는지 확인
    if (typingIndex < typingMessage.length) {

        // 글자를 하나씩 화면에 추가
        typingText.textContent += typingMessage[typingIndex];

        // 다음 글자로 이동
        typingIndex++;

        // 100ms 후 다시 실행
        setTimeout(typeWriter, 100);

    }

};

// 기존 문장 지우기
typingText.textContent = "";

// 타이핑 시작
typeWriter();
// 시스템 다크 모드 감지
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

// 시스템 테마 적용 함수
const applySystemTheme = () => {

    // 사용자가 직접 선택한 테마 확인
    const savedTheme = localStorage.getItem("theme");

    // 사용자가 테마를 선택한 적이 없다면
    if (!savedTheme) {

        // 시스템 설정에 따라 테마 적용
        const theme = systemTheme.matches ? "dark" : "light";

        document.documentElement.setAttribute("data-theme", theme);

        themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";

    }

};

// 시스템 테마 최초 적용
applySystemTheme();

// 시스템 테마 변경 감지
systemTheme.addEventListener("change", applySystemTheme);