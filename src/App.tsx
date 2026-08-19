import React, { useState } from 'react';
import { OptionType, TranscriptSection } from './types';
import { SCENARIO_DATA, TRANSCRIPT_SECTIONS } from './data/fixture';
import { OptionA_UserLed } from './components/OptionA_UserLed';
import { OptionB_CoCreate } from './components/OptionB_CoCreate';
import { OptionC_AiFirst } from './components/OptionC_AiFirst';
import { EvidenceModal } from './components/EvidenceModal';

export const App: React.FC = () => {
  const [currentOption, setCurrentOption] = useState<OptionType>(() => {
    const params = new URLSearchParams(window.location.search);
    const opt = params.get('option')?.toUpperCase();
    if (opt === 'A' || opt === 'B' || opt === 'C') {
      return opt as OptionType;
    }
    return 'A';
  });
  const [resetKey, setResetKey] = useState<number>(0);
  const [inspectModalData, setInspectModalData] = useState<{
    isOpen: boolean;
    section: TranscriptSection | null;
    quote?: string;
    certaintyLevel?: 'high' | 'medium' | 'low';
    certaintyScore?: number;
  }>({
    isOpen: false,
    section: null
  });
  const [isContextDrawerOpen, setIsContextDrawerOpen] = useState<boolean>(false);

  const handleResetScenario = () => {
    // Increment reset key to trigger unmount and re-mount of child option components
    setResetKey(prev => prev + 1);
  };

  const handleOpenEvidence = (
    sectionId: string,
    quote?: string,
    certaintyLevel?: 'high' | 'medium' | 'low',
    certaintyScore?: number
  ) => {
    const sec = TRANSCRIPT_SECTIONS.find(s => s.id === sectionId) || TRANSCRIPT_SECTIONS[0];
    setInspectModalData({
      isOpen: true,
      section: sec,
      quote,
      certaintyLevel,
      certaintyScore
    });
  };

  const handleCloseEvidence = () => {
    setInspectModalData({ isOpen: false, section: null });
  };

  return (
    <div className="app-layout" id="app-root">
      {/* Top Application Header */}
      <header className="app-header">
        <div className="header-brand">
          <div className="brand-logo-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div>
            <h1 className="header-title">VLearn AI Study Assistant — Human–AI Design Lab</h1>
            <span className="header-subtitle">Track 1 Day 18 — Multiple Prototypes Evaluation</span>
          </div>
        </div>

        {/* Team Members Badges */}
        <div className="header-team-badges">
          <div className="member-badge">
            <span className="member-role">Thành viên 1:</span>
            <strong>Nguyễn Quang Huy</strong>
            <span className="member-id">2A202601873</span>
          </div>
          <div className="member-badge">
            <span className="member-role">Thành viên 2:</span>
            <strong>Lăng Thị Phương Huế</strong>
            <span className="member-id">2A202601915</span>
          </div>
        </div>

        {/* Global Reset Action */}
        <div className="header-actions">
          <button
            className="btn btn-warning btn-reset"
            onClick={handleResetScenario}
            id="btn-global-reset"
            aria-label="Khôi phục trạng thái ban đầu của kịch bản kiểm thử"
          >
            🔄 Reset Scenario
          </button>
        </div>
      </header>

      {/* Shared Common Context & Task Banner (70% Shared Shell) */}
      <section className="shared-scenario-banner" aria-labelledby="scenario-heading">
        <div className="scenario-top-row">
          <div className="scenario-main-info">
            <span className="badge badge-course">{SCENARIO_DATA.course}</span>
            <h2 id="scenario-heading" className="scenario-topic-title">{SCENARIO_DATA.topic}</h2>
          </div>
          <button
            className="btn btn-subtle btn-toggle-context"
            onClick={() => setIsContextDrawerOpen(!isContextDrawerOpen)}
            aria-expanded={isContextDrawerOpen}
          >
            {isContextDrawerOpen ? '▲ Thu gọn bối cảnh' : '▼ Xem chi tiết bối cảnh & Bài giảng'}
          </button>
        </div>

        <div className="scenario-brief-grid">
          <div className="brief-card">
            <strong>Bối cảnh (Situation):</strong>
            <p>{SCENARIO_DATA.situation}</p>
          </div>
          <div className="brief-card">
            <strong>Nhiệm vụ kiểm thử (Task):</strong>
            <p className="task-highlight">{SCENARIO_DATA.task}</p>
          </div>
          <div className="brief-card">
            <strong>Kết quả mong đợi (Desired Outcome):</strong>
            <p>{SCENARIO_DATA.desiredOutcome}</p>
          </div>
        </div>

        {/* Collapsible raw transcript reference */}
        {isContextDrawerOpen && (
          <div className="collapsible-context-panel">
            <div className="context-panel-header">
              <h3>Dữ liệu bài giảng mẫu ({TRANSCRIPT_SECTIONS.length} phân đoạn):</h3>
              <span className="disclaimer-badge">Synthetic prototype fixture — not research evidence</span>
            </div>
            <div className="context-sections-grid">
              {TRANSCRIPT_SECTIONS.map(sec => (
                <div key={sec.id} className="context-sec-snippet">
                  <strong>{sec.sectionNumber}: {sec.title}</strong>
                  <p>{sec.content.substring(0, 130)}...</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Neutral Option Switcher Navigation */}
      <nav className="option-switcher-nav" aria-label="Lựa chọn phương án thiết kế">
        <div className="switcher-tabs">
          <button
            id="tab-option-a"
            role="tab"
            aria-selected={currentOption === 'A'}
            className={`option-switch-btn ${currentOption === 'A' ? 'active' : ''}`}
            onClick={() => setCurrentOption('A')}
          >
            <span className="tab-letter">A</span>
            <div className="tab-info">
              <span className="tab-title">Option A: User-Led Manual Assist</span>
              <span className="tab-sub">Tự làm chủ + AI hỗ trợ theo yêu cầu (On-Demand)</span>
            </div>
          </button>

          <button
            id="tab-option-b"
            role="tab"
            aria-selected={currentOption === 'B'}
            className={`option-switch-btn ${currentOption === 'B' ? 'active' : ''}`}
            onClick={() => setCurrentOption('B')}
          >
            <span className="tab-letter">B</span>
            <div className="tab-info">
              <span className="tab-title">Option B: Interactive Co-Creation Workbench</span>
              <span className="tab-sub">Bản thảo đồng sáng tạo + Thẻ trích dẫn & Độ tin cậy</span>
            </div>
          </button>

          <button
            id="tab-option-c"
            role="tab"
            aria-selected={currentOption === 'C'}
            className={`option-switch-btn ${currentOption === 'C' ? 'active' : ''}`}
            onClick={() => setCurrentOption('C')}
          >
            <span className="tab-letter">C</span>
            <div className="tab-info">
              <span className="tab-title">Option C: Autonomous AI Study Kit Generator</span>
              <span className="tab-sub">Tự động tạo trọn gói + Bảng kiểm toán Diff & 1-Click Rollback</span>
            </div>
          </button>
        </div>
      </nav>

      {/* Main Interactive Prototype Content Area */}
      <main className="prototype-main-viewport" role="region" aria-live="polite">
        <div key={resetKey} className="prototype-render-wrapper">
          {currentOption === 'A' && (
            <OptionA_UserLed onInspectEvidence={handleOpenEvidence} />
          )}
          {currentOption === 'B' && (
            <OptionB_CoCreate onInspectEvidence={handleOpenEvidence} />
          )}
          {currentOption === 'C' && (
            <OptionC_AiFirst onInspectEvidence={handleOpenEvidence} />
          )}
        </div>
      </main>

      {/* Global Evidence Modal */}
      {inspectModalData.isOpen && (
        <EvidenceModal
          section={inspectModalData.section}
          quote={inspectModalData.quote}
          certaintyLevel={inspectModalData.certaintyLevel}
          certaintyScore={inspectModalData.certaintyScore}
          onClose={handleCloseEvidence}
        />
      )}

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <span>VLearn Track 1 — Day 18 Lab Evaluation</span>
          <span>Học viên: Nguyễn Quang Huy (2A202601873) & Lăng Thị Phương Huế (2A202601915)</span>
          <span className="footer-disclaimer">Không lưu trữ dữ liệu cá nhân ngoài phiên kiểm thử</span>
        </div>
      </footer>
    </div>
  );
};
