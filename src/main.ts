import {
  PORTAL_EDITIONS,
  PORTAL_FAQS,
  PORTAL_META,
  PORTAL_PREVIEWS,
  PORTAL_RELEASES,
  PORTAL_SYSTEMS,
} from './data/portalData';
import { mountFeedbackBoard } from './feedbackBoard';
import { ICONS } from './icons';
import { classifyDownloadEvent, initHumanPresenceTracker, trackHumanEvent } from './telemetry';
import {
  initOwnerStatsFlag,
  isOwnerStatsEnabled,
  renderOwnerStatsPanel,
  setOwnerStatsFlag,
} from './ownerStats';

type ThemeMode = 'dark' | 'light';
type PlatformFilter = 'all' | 'windows' | 'macos' | 'web';

const THEME_KEY = 'pts-portal-theme';

function loadInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

function editionIcon(key: string): string {
  if (key === 'web') return ICONS.globe(15);
  if (key === 'windows' || key === 'macos') return ICONS.monitor(15);
  return ICONS.cube(15);
}

function detectPrimaryDownload(): { label: string; href: string; filename: string } {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  if (/Windows|Win64|WOW64/i.test(ua)) {
    return {
      label: 'Windows EXE 받기',
      href: PORTAL_META.winExeUrl,
      filename: PORTAL_META.winExeFilename,
    };
  }
  return {
    label: 'macOS DMG 받기',
    href: PORTAL_META.dmgDirectUrl,
    filename: PORTAL_META.dmgFilename,
  };
}

function renderChipLink(
  label: string,
  href: string,
  opts: { downloadFilename?: string; external?: boolean; secondary?: boolean } = {},
): string {
  const cls = opts.secondary ? 'btn-chip btn-chip-secondary' : 'btn-chip';
  if (opts.downloadFilename) {
    return `<a class="${cls}" href="${href}" download="${opts.downloadFilename}">${ICONS.download(13)}<span>${label}</span></a>`;
  }
  const attrs = opts.external ? 'target="_blank" rel="noopener noreferrer"' : '';
  return `<a class="${cls}" href="${href}" ${attrs}><span>${label}</span>${ICONS.external(13)}</a>`;
}

function mount(): void {
  const root = document.getElementById('app');
  if (!root) return;

  let currentTheme: ThemeMode = loadInitialTheme();
  let activeFilter: PlatformFilter = 'all';
  let activeLightboxIdx: number | null = null;
  let drawerOpen = false;
  let copiedCmd = false;
  const primaryDl = detectPrimaryDownload();

  document.documentElement.setAttribute('data-theme', currentTheme);

  root.innerHTML = `
    <header class="mobile-bar">
      <a class="mobile-brand" href="#discover">
        <img src="./media/icon.png" alt="포켓몬 트레이너 시뮬레이터 아이콘" />
        <span>${PORTAL_META.shortTitle}</span>
      </a>
      <div class="mobile-actions">
        <a class="mobile-hub-btn" href="https://darkrabbitkr-oss.github.io/" aria-label="Darkrabbit 메인 허브로 이동">
          ${ICONS.home(15)}
          <span>메인</span>
        </a>
        <button class="icon-btn" id="mobile-theme-btn" type="button" aria-label="테마 전환">
          ${currentTheme === 'dark' ? ICONS.sun(17) : ICONS.moon(17)}
        </button>
        <button class="icon-btn" id="mobile-menu-btn" type="button" aria-label="메뉴 열기">
          ${ICONS.menu(19)}
        </button>
      </div>
    </header>

    <div class="portal-shell">
      <aside class="sidebar" id="portal-sidebar" aria-label="주요 탐색">
        <a class="hub-back-link" href="https://darkrabbitkr-oss.github.io/">
          ${ICONS.arrowLeft(14)}
          <span>Darkrabbit 메인 허브</span>
        </a>

        <a class="brand-lockup" href="#discover">
          <img class="brand-icon" src="./media/icon.png" alt="포켓몬 트레이너 시뮬레이터 앱 아이콘" />
          <div class="brand-copy">
            <span class="brand-name">${PORTAL_META.shortTitle}</span>
            <span class="brand-tag">관동·성도 HD-2.5D · 트레이너 육성</span>
          </div>
        </a>

        <nav class="nav-group" id="sidebar-nav">
          <a class="nav-link is-active" href="#discover" data-nav="discover">${ICONS.home(17)}<span>홈 · 소개</span></a>
          <a class="nav-link" href="#systems" data-nav="systems">${ICONS.cube(17)}<span>핵심 시스템</span></a>
          <a class="nav-link" href="#controls" data-nav="controls">${ICONS.gamepad(17)}<span>조작 가이드</span></a>
          <a class="nav-link" href="#editions" data-nav="editions">${ICONS.monitor(17)}<span>플랫폼</span></a>
          <a class="nav-link" href="#preview" data-nav="preview">${ICONS.grid(17)}<span>미리보기</span></a>
          <a class="nav-link" href="#downloads" data-nav="downloads">${ICONS.download(17)}<span>다운로드</span></a>
          <a class="nav-link" href="#board" data-nav="board">${ICONS.messageSquare(17)}<span>제보 · 게시판</span></a>
        </nav>

        <div class="sidebar-spacer"></div>

        <div class="sidebar-actions">
          <a class="repo-link" href="https://darkrabbitkr-oss.github.io/">
            <span class="theme-btn-left">${ICONS.globe(15)}<span>Darkrabbit 게임 목록</span></span>
            ${ICONS.arrowRight(14)}
          </a>
          <button class="theme-btn" id="theme-toggle-btn" type="button">
            <span class="theme-btn-left">
              <span id="theme-icon-slot">${currentTheme === 'dark' ? ICONS.moon(16) : ICONS.sun(16)}</span>
              <span id="theme-label-slot">${currentTheme === 'dark' ? '다크 스타디움' : '라이트 도감'}</span>
            </span>
            <span class="pill tabular">${PORTAL_META.latestVersion}</span>
          </button>
        </div>
      </aside>

      <main class="main-content" id="main-content">
        <nav class="portal-hub-bar" aria-label="Darkrabbit 스튜디오 탐색">
          <div class="hub-bar-left">
            <a class="hub-home-link" href="https://darkrabbitkr-oss.github.io/">
              ${ICONS.arrowLeft(14)}
              <span>Darkrabbit 메인 허브</span>
            </a>
            <span class="hub-bar-sep" aria-hidden="true">/</span>
            <span class="hub-bar-current">${PORTAL_META.gameTitle}</span>
          </div>
          <div class="hub-bar-games">
            <a class="hub-game-tab" href="https://darkrabbitkr-oss.github.io/eyeshield21/">아이실드 21</a>
            <a class="hub-game-tab" href="https://darkrabbitkr-oss.github.io/onepiece/">원피스 : 위대한 항해</a>
            <span class="hub-game-tab is-active" aria-current="page">포켓몬 트레이너</span>
          </div>
        </nav>

        <section id="discover" class="page-section">
          <div class="hero-card">
            <img class="hero-bg-pixel" src="./media/bg_pokemon_hero.jpg" alt="포켓몬 트레이너 시뮬레이터 황혼 스타디움 키아트" />
            <div class="hero-scrim"></div>
            <div class="hero-inner">
              <div class="hero-badge-row" style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
                <span class="pill pill-crimson tabular">NEW · ${PORTAL_META.latestVersion}</span>
                <span class="pill pill-gold">관동 40 · 성도 38 · 특수 실내 8</span>
              </div>
              <h1 class="hero-title">${PORTAL_META.heroHeadline}</h1>
              <p class="hero-copy">${PORTAL_META.heroDescription}</p>
              <div class="hero-cta-row">
                <a class="btn-primary" href="${PORTAL_META.webPlayUrl}">
                  ${ICONS.playSolid(14)}
                  <span>웹에서 바로 플레이</span>
                </a>
                <a class="btn-secondary" href="#preview">
                  ${ICONS.grid(15)}
                  <span>인게임 스샷 10장 보기</span>
                </a>
                <a class="btn-secondary" href="#controls">
                  ${ICONS.gamepad(16)}
                  <span>탐험 · 전술 조작 가이드</span>
                </a>
              </div>
            </div>
          </div>

          <div class="app-strip">
            <div class="app-strip-top">
              <div class="app-identity">
                <img class="app-icon-lg" src="./media/icon.png" alt="포켓몬 트레이너 시뮬레이터 아이콘" />
                <div class="app-title-stack">
                  <h2>${PORTAL_META.gameTitle}</h2>
                  <div class="app-meta-line">
                    <span class="pill pill-crimson tabular">${PORTAL_META.latestVersion}</span>
                    <span class="pill pill-gold tabular" id="owner-total-pill" hidden></span>
                    <span>HD-2.5D 관동·성도 86씬 탐험 · 22도시 NPC · 전술/개별 육성실 · 251종 도감 · 전설 11종 이벤트</span>
                  </div>
                </div>
              </div>
              <a class="btn-primary" href="${primaryDl.href}" download="${primaryDl.filename}">
                ${ICONS.download(16)}
                <span>${primaryDl.label}</span>
              </a>
            </div>

            <div class="specs-bar">
              <div class="spec-cell">
                <span class="spec-label">3D HD-2.5D 월드</span>
                <span class="spec-value tabular">관동 40 · 성도 38 · 특수실내 8</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">포켓몬 · 뱃지 · 도감</span>
                <span class="spec-value tabular">251종 전국 도감 · 16종 체육관 뱃지</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">사운드 완전 내장</span>
                <span class="spec-value tabular">사운드트랙 65곡 · 251 울음소리</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">지원 환경 · 세이브</span>
                <span class="spec-value">Web · Win(.exe) · Mac(.dmg)</span>
              </div>
            </div>
          </div>
        </section>

        <section id="systems" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">핵심 시스템 · ${PORTAL_META.latestVersion} 주요 특징</h2>
              <p class="section-desc">관동·성도 86개 3D 월드와 22도시 NPC 탐험, 전략 전술·개별 육성실·251종 도감·전설 11종 이벤트를 하나로 결합했습니다.</p>
            </div>
            <a class="btn-chip" href="#downloads">
              <span>${PORTAL_META.latestVersion} 패치 내역</span>${ICONS.arrowRight(13)}
            </a>
          </div>

          <div class="ctrl-pillar-grid">
            ${PORTAL_SYSTEMS.map((sys) => {
              const pillCls =
                sys.pillTone === 'crimson'
                  ? 'pill pill-crimson'
                  : sys.pillTone === 'gold'
                    ? 'pill pill-gold'
                    : 'pill';
              return `
                <article class="ctrl-pillar-card">
                  <div class="ctrl-pillar-head">
                    <span class="${pillCls}">${sys.pillLabel}</span>
                    <h3>${sys.title}</h3>
                  </div>
                  <p>${sys.description}</p>
                </article>
              `;
            }).join('')}
          </div>
        </section>

        <section id="controls" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">감독 지휘 · 전술 · 배속 가이드</h2>
              <p class="section-desc">직접 걷거나 기술을 일일이 누를 필요 없이, 감독으로서 목표·선발·4기술·터치라인 전술만 지휘하면 AI가 3D 월드와 16개 체육관 경기장에서 모든 이동·낚시·포획·배틀을 수행합니다.</p>
            </div>
            <a class="btn-chip" href="${PORTAL_META.webPlayUrl}">
              <span>웹에서 바로 체험</span>${ICONS.arrowRight(13)}
            </a>
          </div>

          <div class="ctrl-guide-deck">
            <div class="ctrl-keycap-board" aria-label="핵심 감독 지휘 및 포털 단축키">
              <div class="ctrl-hand-col">
                <span class="ctrl-hand-label">자율 시뮬레이션 · 배속 · 저장</span>
                <div class="keycap-rows">
                  <div class="keycap-row">
                    <div class="keycap-unit is-gold">
                      <kbd>Space</kbd>
                      <span>일시정지 / 재개</span>
                    </div>
                    <div class="keycap-unit is-crimson">
                      <kbd>1 · 2 · 3</kbd>
                      <span>1× / 2× / 4× 배속</span>
                    </div>
                    <div class="keycap-unit is-cobalt">
                      <kbd>하단 도크</kbd>
                      <span>감독 목표 지시</span>
                    </div>
                  </div>
                  <div class="keycap-row keycap-row-shift">
                    <div class="keycap-unit is-orange">
                      <kbd>터치라인</kbd>
                      <span>배틀 전술 외침</span>
                    </div>
                    <div class="keycap-unit is-emerald">
                      <kbd>F5 / F9</kbd>
                      <span>빠른 저장/로드</span>
                    </div>
                    <div class="keycap-unit is-muted">
                      <kbd>Esc</kbd>
                      <span>일시정지 메뉴</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="ctrl-hand-col">
                <span class="ctrl-hand-label">전술 · 4기술 · 도감 · 설정 단축키</span>
                <div class="arrow-cluster">
                  <div class="arrow-top">
                    <div class="keycap-unit is-arrow"><kbd>M</kbd><span>타운맵</span></div>
                    <div class="keycap-unit is-arrow"><kbd>P</kbd><span>전술·4기술배치</span></div>
                    <div class="keycap-unit is-arrow"><kbd>X</kbd><span>251 전국 도감</span></div>
                  </div>
                  <div class="arrow-bottom">
                    <div class="keycap-unit is-arrow"><kbd>B</kbd><span>파티·가방·배지</span></div>
                    <div class="keycap-unit is-arrow"><kbd>H</kbd><span>경기 일지·전당</span></div>
                    <div class="keycap-unit is-arrow"><kbd>O</kbd><span>설정·업데이트</span></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="ctrl-side-compare">
              <div class="ctrl-side-box is-offense">
                <div class="ctrl-side-title">
                  <span class="pill pill-gold">★ 100% 자율 감독 시뮬레이션</span>
                  <strong>AI 실시간 4프레임 보행 · 낚시/풀숲 · 자동 배틀</strong>
                </div>
                <ul class="ctrl-kv-list">
                  <li><span>감독 목표 지시</span><span>자동 리그 · 레벨업 훈련 · 낚시(파도타기) · 풀숲(공중날기) · 도감 포획 · 체육관 지정</span></li>
                  <li><span>비전머신 요건</span><span>파티에 해당 기술 가능 포켓몬 필수 — 없으면 AI가 박스 승격 또는 낚시·풀숲 포획</span></li>
                  <li><span>터치라인 외침</span><span>배틀 중 균형 · 화력집중 · 안전교체 · 포획우선 실시간 전술 전환 (야생 후퇴지시)</span></li>
                  <li><span>건물 입구 진입</span><span>102개 전 맵 290개 문 정밀 정렬 — AI가 실제 건물 입구 문까지 걸어가 입장</span></li>
                </ul>
              </div>

              <div class="ctrl-side-box is-defense">
                <div class="ctrl-side-title">
                  <span class="pill pill-crimson">◆ 16개 전용 경기장 · 스쿼드 전략</span>
                  <strong>동적 배지 스케일링 · 4기술 배치 · MVP 평점 리포트</strong>
                </div>
                <ul class="ctrl-kv-list">
                  <li><span>16개 광폭 경기장</span><span>관동 8 · 성도 8 체육관마다 원작 고증 전용 3D 경기장에서 와이드 중계 관전</span></li>
                  <li><span>배지 동적 스케일</span><span>보유 배지 수(0~7+)에 맞춰 관장 포켓몬 2~6마리·레벨·진화 단계 자동 조정</span></li>
                  <li><span>4기술 &amp; 최적 선발</span><span>[P] 레벨 이하 기술 무료 즉시 교체 + 1클릭 다음 체육관 맞춤 선발 자동편성</span></li>
                  <li><span>평점 &amp; 자동 업데이트</span><span>경기 종료 후 S/A/B 등급·MVP(5.0~10.0) 결산 &amp; [O] 자동 업데이트 확인 지원</span></li>
                </ul>
              </div>
            </div>

            <div class="ctrl-pad-footnote">
              <span><strong>팁:</strong> <code>[P]</code> 전술·스쿼드실의 <code>기술 4칸</code> 탭에서 레벨에 맞는 기술을 무료로 배치하고, <code>★ 다음 체육관 맞춤 선발 편성</code>을 누르면 AI가 다음 체육관 경기장에서 즉시 해당 전략으로 전투합니다.</span>
            </div>
          </div>
        </section>

        <section id="editions" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">실행 환경별 배포</h2>
              <p class="section-desc">설치 없이 웹 브라우저에서 바로 실행하거나, Windows(.exe) · macOS(.dmg) 네이티브 설치파일을 내려받으세요.</p>
            </div>
            <div class="filter-pills" id="edition-filters" role="group" aria-label="플랫폼 필터">
              <button class="filter-btn is-active" data-filter="all" type="button">전체 <span class="tabular">3</span></button>
              <button class="filter-btn" data-filter="web" type="button">Web</button>
              <button class="filter-btn" data-filter="windows" type="button">Windows</button>
              <button class="filter-btn" data-filter="macos" type="button">macOS</button>
            </div>
          </div>

          <div class="editions-grid" id="editions-grid"></div>
        </section>

        <section id="preview" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">인게임 스크린샷 미리보기 (10종)</h2>
              <p class="section-desc">실제 1600×900 인게임 렌더링 캡처입니다. 클릭하면 큰 화면으로 자세히 볼 수 있습니다.</p>
            </div>
          </div>

          <div class="gallery-grid" id="preview-grid"></div>
        </section>

        <section id="downloads" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">다운로드 및 버전 내역</h2>
              <p class="section-desc">원하는 플랫폼 버튼을 누르면 즉시 다운로드되며, macOS 보안 해제 가이드를 함께 제공합니다.</p>
            </div>
          </div>

          <div class="owner-stats-panel" id="owner-stats-panel" hidden></div>

          <div class="releases-list" id="releases-list"></div>

          <div class="gatekeeper-box">
            <div>
              <div class="spec-label">macOS 최초 실행 시 보안 경고 해제 명령어</div>
              <div class="gatekeeper-code">${PORTAL_META.gatekeeperCmd}</div>
            </div>
            <button class="btn-copy" id="copy-gatekeeper-btn" type="button">
              <span id="copy-icon-slot">${ICONS.copy(15)}</span>
              <span id="copy-label-slot">명령어 복사</span>
            </button>
          </div>

          <div class="faq-list" id="faq-list"></div>
        </section>

        <section id="board" class="page-section">
          <div id="feedback-board-root"></div>
        </section>

        <footer class="portal-footer">
          <div class="footer-legal-box" role="note" aria-label="비영리 팬게임 및 저작권 고지">
            <strong class="footer-legal-title">비영리 팬게임 · 원저작권자 권리 귀속 고지</strong>
            <p class="footer-legal-body">
              본 프로젝트는 수익을 창출하지 않는 비영리·비상업 개인 팬게임이며, 『포켓몬스터(Pokémon)』의 캐릭터·지명·스프라이트·음원 등 모든 저작권 및 지식재산권은 Nintendo, Creatures Inc., GAME FREAK inc. 및 The Pokémon Company에 귀속됩니다. 원저작권자의 요청 시 즉시 배포를 중단·삭제합니다.
            </p>
            <p class="footer-legal-copy">${PORTAL_META.legalNotice}</p>
          </div>
          <div class="footer-bottom-row">
            <span>Darkrabbit Fan Game Archive · Non-Commercial Fan Project</span>
            <div class="footer-links-inline">
              <a href="https://darkrabbitkr-oss.github.io/">Darkrabbit 메인 허브</a>
              <a href="https://darkrabbitkr-oss.github.io/eyeshield21/">아이실드 21</a>
              <a href="https://darkrabbitkr-oss.github.io/onepiece/">원피스 : 위대한 항해</a>
              <a href="#downloads">최신 빌드 ${PORTAL_META.latestVersion}</a>
            </div>
          </div>
        </footer>
      </main>
    </div>

    <div class="modal-backdrop" id="lightbox-modal" hidden role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
      <div class="modal-panel">
        <div class="modal-bar">
          <span class="modal-bar-title" id="lightbox-title">미리보기</span>
          <button class="modal-close" id="close-lightbox-modal" type="button" aria-label="미리보기 닫기">${ICONS.close(18)}</button>
        </div>
        <div class="lightbox-stage">
          <img id="lightbox-img" src="./media/shot_00_title.jpg" alt="포켓몬 트레이너 시뮬레이터 미리보기" />
          <div class="lightbox-foot">
            <div>
              <div class="theater-caption-title" id="lightbox-cap-title"></div>
              <div class="theater-caption-sub" id="lightbox-cap-desc"></div>
            </div>
            <div class="lightbox-nav">
              <button class="lightbox-btn" id="lightbox-prev" type="button" aria-label="이전 이미지">${ICONS.arrowLeft(17)}</button>
              <button class="lightbox-btn" id="lightbox-next" type="button" aria-label="다음 이미지">${ICONS.arrowRight(17)}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  function renderEditions(): void {
    const grid = document.getElementById('editions-grid');
    if (!grid) return;
    const rows =
      activeFilter === 'all'
        ? PORTAL_EDITIONS
        : PORTAL_EDITIONS.filter((e) => e.platformKey === activeFilter);

    grid.innerHTML = rows
      .map(
        (ed) => `
      <article class="edition-card">
        <div class="edition-media">
          <img src="${ed.image}" alt="${ed.title}" />
          <div class="edition-media-scrim"></div>
          <span class="edition-media-tag">${editionIcon(ed.platformKey)}<span>${ed.platformLabel} · ${ed.version}</span></span>
        </div>
        <div class="edition-body">
          <h3>${ed.title}</h3>
          <p>${ed.summary}</p>
          <div class="edition-foot">
            <span class="edition-req">${ed.requirement} · ${ed.sizeText}</span>
            <div class="edition-actions">
              ${renderChipLink(ed.actionLabel, ed.actionHref, {
                downloadFilename: ed.downloadFilename,
                external: ed.external,
              })}
              ${
                ed.secondaryAction
                  ? renderChipLink(ed.secondaryAction.label, ed.secondaryAction.href, {
                      downloadFilename: ed.secondaryAction.downloadFilename,
                      external: ed.secondaryAction.external,
                      secondary: true,
                    })
                  : ''
              }
            </div>
          </div>
        </div>
      </article>
    `,
      )
      .join('');
  }

  function renderGallery(): void {
    const grid = document.getElementById('preview-grid');
    if (!grid) return;
    grid.innerHTML = PORTAL_PREVIEWS.map(
      (shot, idx) => `
      <button class="shot-card" type="button" data-shot-idx="${idx}">
        <div class="shot-thumb">
          <img src="${shot.image}" alt="${shot.title}" loading="lazy" />
        </div>
        <div class="shot-meta">
          <h3>${shot.title}</h3>
          <p>${shot.caption}</p>
        </div>
      </button>
    `,
    ).join('');

    grid.querySelectorAll<HTMLButtonElement>('[data-shot-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.shotIdx ?? '0');
        openLightbox(i);
      });
    });
  }

  function renderReleasesAndFaq(): void {
    const relEl = document.getElementById('releases-list');
    const faqEl = document.getElementById('faq-list');
    if (relEl && PORTAL_RELEASES.length > 0) {
      const latest = PORTAL_RELEASES[0];
      const past = PORTAL_RELEASES.slice(1);
      relEl.innerHTML = `
        <article class="release-row release-latest">
          <div class="release-head">
            <div class="release-title-group">
              <span class="release-ver tabular">${latest.version}</span>
              <span class="pill pill-crimson">최신 · 권장 다운로드</span>
              <span class="release-sub tabular">${latest.platform} · ${latest.sizeText} · ${latest.date}</span>
            </div>
            <div class="release-downloads">
              ${latest.downloads
                .map((dl) =>
                  renderChipLink(dl.label, dl.href, {
                    downloadFilename: dl.filename,
                    secondary: !dl.primary,
                  }),
                )
                .join('')}
            </div>
          </div>
          <ul class="release-notes">
            ${latest.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        </article>
        ${
          past.length > 0
            ? `
          <details class="past-releases-details">
            <summary>
              <span>이전 업데이트 변경 이력 보기 (${past.length}개 버전)</span>
              ${ICONS.chevronDown(15)}
            </summary>
            <div class="past-releases-list">
              ${past
                .map(
                  (rel) => `
                <article class="past-release-row">
                  <div class="release-title-group">
                    <span class="release-ver tabular">${rel.version}</span>
                    <span class="release-sub tabular">${rel.date}</span>
                  </div>
                  <ul class="release-notes">
                    ${rel.highlights.map((h) => `<li>${h}</li>`).join('')}
                  </ul>
                </article>
              `,
                )
                .join('')}
            </div>
          </details>
        `
            : ''
        }
      `;
    }
    if (faqEl) {
      faqEl.innerHTML = PORTAL_FAQS.map(
        (fq, i) => `
        <details class="faq-item" ${i === 0 ? 'open' : ''}>
          <summary>
            <span>${fq.question}</span>
            ${ICONS.chevronDown(16)}
          </summary>
          <div class="faq-body">${fq.answer}</div>
        </details>
      `,
      ).join('');
    }
  }

  function applyTheme(next: ThemeMode): void {
    currentTheme = next;
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // ignore
    }
    const iconSlot = document.getElementById('theme-icon-slot');
    const labelSlot = document.getElementById('theme-label-slot');
    const mobTheme = document.getElementById('mobile-theme-btn');
    if (iconSlot) iconSlot.innerHTML = next === 'dark' ? ICONS.moon(16) : ICONS.sun(16);
    if (labelSlot) labelSlot.textContent = next === 'dark' ? '다크 스타디움' : '라이트 도감';
    if (mobTheme) mobTheme.innerHTML = next === 'dark' ? ICONS.sun(17) : ICONS.moon(17);
  }

  function openLightbox(idx: number): void {
    const modal = document.getElementById('lightbox-modal');
    const imgEl = document.getElementById('lightbox-img') as HTMLImageElement | null;
    const capTitle = document.getElementById('lightbox-cap-title');
    const capDesc = document.getElementById('lightbox-cap-desc');
    const barTitle = document.getElementById('lightbox-title');
    if (!modal || !imgEl || !capTitle || !capDesc || !barTitle) return;

    const total = PORTAL_PREVIEWS.length;
    const safeIdx = ((idx % total) + total) % total;
    activeLightboxIdx = safeIdx;
    const shot = PORTAL_PREVIEWS[safeIdx];
    imgEl.src = shot.image;
    imgEl.alt = shot.title;
    barTitle.textContent = `${safeIdx + 1} / ${total} · ${shot.title}`;
    capTitle.textContent = shot.title;
    capDesc.textContent = shot.caption;
    modal.hidden = false;
  }

  function closeLightbox(): void {
    const modal = document.getElementById('lightbox-modal');
    if (modal) modal.hidden = true;
    activeLightboxIdx = null;
  }

  document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });
  document.getElementById('mobile-theme-btn')?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  const sidebar = document.getElementById('portal-sidebar');
  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    drawerOpen = !drawerOpen;
    sidebar?.classList.toggle('is-open', drawerOpen);
  });
  document.querySelectorAll('#sidebar-nav .nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      drawerOpen = false;
      sidebar?.classList.remove('is-open');
    });
  });

  document.getElementById('close-lightbox-modal')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-modal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeLightbox();
  });
  document.getElementById('lightbox-prev')?.addEventListener('click', () => {
    if (activeLightboxIdx !== null) openLightbox(activeLightboxIdx - 1);
  });
  document.getElementById('lightbox-next')?.addEventListener('click', () => {
    if (activeLightboxIdx !== null) openLightbox(activeLightboxIdx + 1);
  });

  document.addEventListener('keydown', (e) => {
    if (e.altKey && e.shiftKey && (e.key === 'D' || e.key === 'd')) {
      e.preventDefault();
      toggleOwnerStats();
      return;
    }
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (activeLightboxIdx !== null && e.key === 'ArrowLeft') {
      openLightbox(activeLightboxIdx - 1);
    } else if (activeLightboxIdx !== null && e.key === 'ArrowRight') {
      openLightbox(activeLightboxIdx + 1);
    }
  });

  document.querySelectorAll<HTMLButtonElement>('#edition-filters .filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = (btn.dataset.filter ?? 'all') as PlatformFilter;
      activeFilter = f;
      document.querySelectorAll('#edition-filters .filter-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderEditions();
    });
  });

  document.getElementById('copy-gatekeeper-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PORTAL_META.gatekeeperCmd);
      copiedCmd = true;
      const ic = document.getElementById('copy-icon-slot');
      const lbl = document.getElementById('copy-label-slot');
      if (ic) ic.innerHTML = ICONS.check(15);
      if (lbl) lbl.textContent = '복사 완료';
      setTimeout(() => {
        if (!copiedCmd) return;
        copiedCmd = false;
        if (ic) ic.innerHTML = ICONS.copy(15);
        if (lbl) lbl.textContent = '명령어 복사';
      }, 2000);
    } catch {
      // ignore clipboard block
    }
  });

  const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('#sidebar-nav .nav-link')];
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === id));
        }
      }
    },
    { rootMargin: '-22% 0px -65% 0px', threshold: 0.05 },
  );
  ['discover', 'systems', 'controls', 'editions', 'preview', 'downloads', 'board'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  const ownerPanelEl = document.getElementById('owner-stats-panel');
  const ownerPillEl = document.getElementById('owner-total-pill');

  function hideOwnerStats(): void {
    setOwnerStatsFlag(false);
    if (ownerPanelEl) {
      ownerPanelEl.hidden = true;
      ownerPanelEl.innerHTML = '';
    }
    if (ownerPillEl) {
      ownerPillEl.hidden = true;
      ownerPillEl.textContent = '';
    }
  }

  function showOwnerStats(force = false): void {
    if (!ownerPanelEl) return;
    setOwnerStatsFlag(true);
    void renderOwnerStatsPanel(ownerPanelEl, ownerPillEl, hideOwnerStats, force);
  }

  function toggleOwnerStats(): void {
    if (isOwnerStatsEnabled()) {
      hideOwnerStats();
    } else {
      showOwnerStats(true);
    }
  }

  renderEditions();
  renderGallery();
  renderReleasesAndFaq();

  const boardRoot = document.getElementById('feedback-board-root');
  if (boardRoot) {
    mountFeedbackBoard(boardRoot, PORTAL_META.latestVersion);
  }

  if (initOwnerStatsFlag()) {
    showOwnerStats(false);
  }

  initHumanPresenceTracker();
  document.addEventListener('click', (ev) => {
    if (!ev.isTrusted) return;
    const target = ev.target instanceof Element ? ev.target.closest('a[href]') : null;
    if (!target) return;
    const href = target.getAttribute('href') || '';
    const dlEv = classifyDownloadEvent(href);
    if (dlEv) {
      trackHumanEvent(dlEv, PORTAL_META.latestVersion, 'portal', ev);
    }
  });
}

mount();
