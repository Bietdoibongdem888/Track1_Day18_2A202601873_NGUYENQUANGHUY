import React, { useState } from 'react';
import { DiffActionLog } from '../types';
import { TRANSCRIPT_SECTIONS } from '../data/fixture';

interface OptionCProps {
  onInspectEvidence: (sectionId: string, quote?: string, level?: 'high'|'medium'|'low', score?: number) => void;
}

export const OptionC_AiFirst: React.FC<OptionCProps> = ({ onInspectEvidence }) => {
  const [executiveSummary, setExecutiveSummary] = useState<string>(
    'Raft là thuật toán đồng thuận trong hệ thống phân tán được thiết kế ưu tiên tính dễ hiểu (understandability) thay thế cho Paxos. Raft phân rã quy trình thành 3 bài toán con: Bầu chọn Leader, Sao chép Log và Bảo toàn An toàn. Node chuyển đổi giữa Follower, Candidate, Leader dựa trên đồng hồ logic Term. Cơ chế Randomized Election Timeout (150-300ms) ngăn chặn hiện tượng chia phiếu (split vote).'
  );
  
  const [studyCards, setStudyCards] = useState([
    {
      id: 'c-card-1',
      front: 'Raft giải quyết bài toán gì và khác gì so với Paxos?',
      back: 'Raft giải quyết bài toán Đồng thuận (Consensus) cho State Machine Replication với ưu tiên hàng đầu là tính dễ hiểu và dễ cài đặt thực tế.',
      sourceId: 'sec-2.1',
      sectionNumber: '§2.1',
      flagged: false
    },
    {
      id: 'c-card-2',
      front: 'Vai trò của Randomized Election Timeout (150-300ms) là gì?',
      back: 'Ngăn ngừa hiện tượng chia đều số phiếu (split vote) khi nhiều Follower cùng chuyển thành Candidate và bầu cho chính mình.',
      sourceId: 'sec-2.3',
      sectionNumber: '§2.3',
      flagged: false
    },
    {
      id: 'c-card-3',
      front: 'Điều kiện bất biến an toàn Leader Completeness trong Raft là gì?',
      back: 'Bất kỳ log entry nào đã được commit ở một nhiệm kỳ sẽ luôn có mặt trong log của Leader ở tất cả các nhiệm kỳ cao hơn.',
      sourceId: 'sec-3.2',
      sectionNumber: '§3.2',
      flagged: false
    }
  ]);

  const [auditLogs, setAuditLogs] = useState<DiffActionLog[]>([
    {
      id: 'log-1',
      timestamp: '11:30:02',
      actionType: 'GENERATE',
      description: 'AI tự động quét toàn bộ 7 đoạn transcript và tạo Executive Summary 4 câu.'
    },
    {
      id: 'log-2',
      timestamp: '11:30:03',
      actionType: 'GENERATE',
      description: 'AI tự động trích xuất 3 thẻ Flashcard cốt lõi từ §2.1, §2.3 và §3.2.'
    }
  ]);

  const [isRawView, setIsRawView] = useState<boolean>(false);
  const [isEditingSummary, setIsEditingSummary] = useState<boolean>(false);
  const [editedSummaryDraft, setEditedSummaryDraft] = useState<string>(executiveSummary);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSaveSummaryEdit = () => {
    const prev = executiveSummary;
    setExecutiveSummary(editedSummaryDraft);
    setIsEditingSummary(false);
    const newLog: DiffActionLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      actionType: 'EDIT',
      description: 'Người học đã chỉnh sửa trực tiếp đoạn Executive Summary do AI tạo.',
      previousValue: prev,
      newValue: editedSummaryDraft
    };
    setAuditLogs([newLog, ...auditLogs]);
    showToast('Đã lưu chỉnh sửa của bạn và cập nhật nhật ký Audit.');
  };

  const handleFlagError = (cardId: string) => {
    setStudyCards(studyCards.map(c => c.id === cardId ? { ...c, flagged: !c.flagged } : c));
    const targetCard = studyCards.find(c => c.id === cardId);
    const newLog: DiffActionLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      actionType: 'FLAG_ERROR',
      description: `Người học đã gắn cờ báo lỗi nghi ngờ suy diễn sai trên thẻ Flashcard [${targetCard?.front.substring(0, 30)}...]`
    };
    setAuditLogs([newLog, ...auditLogs]);
    showToast('Đã gắn cờ đánh dấu lỗi suy diễn!');
  };

  const handleRollbackAll = () => {
    setIsRawView(true);
    const newLog: DiffActionLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      actionType: 'RESTORE',
      description: 'Người học đã thực hiện 1-Click Rollback về bản ghi nguyên gốc bài giảng.'
    };
    setAuditLogs([newLog, ...auditLogs]);
    showToast('Đã chuyển về bản gốc bài giảng (Khôi phục nguyên trạng).');
  };

  return (
    <div className="option-container option-c-flow" id="option-c-root">
      {/* Option Header */}
      <div className="option-header-card">
        <div className="option-tag-row">
          <span className="badge badge-primary">Option C: Autonomous AI Study Kit Generator</span>
          <span className="badge badge-outline">AI Mode: ACT Automatically / User Audits & Controls</span>
          <span className="badge badge-subtle">Joint Ownership: Nguyễn Quang Huy & Lăng Thị Phương Huế</span>
        </div>
        <h2 className="option-headline">Tự động tạo trọn gói Bộ ôn thi kèm Bảng điều khiển Kiểm toán & Khôi phục 1-Click</h2>
        <p className="option-desc">
          AI chủ động phân tích toàn bộ văn bản ngay khi bạn mở bài học, tạo tóm tắt hoàn chỉnh và thẻ ôn tập. Để chống thiên kiến tự động hóa (Automation Bias), hệ thống cung cấp Bảng kiểm toán thay đổi (Diff & Audit Console) và nút 1-Click khôi phục bản gốc bất kỳ lúc nào.
        </p>
      </div>

      {toastMessage && <div className="toast-notification" role="status">{toastMessage}</div>}

      {/* Safety & Rollback Bar */}
      <div className="safety-rollback-bar">
        <div className="safety-info">
          <span className="badge badge-warning">🛡️ Quyền can thiệp & Phục hồi</span>
          <span>Bạn luôn có thể xem lại bản gốc, hoàn tác mọi câu từ AI tạo ra hoặc gắn cờ báo lỗi.</span>
        </div>
        <div className="safety-actions">
          <button 
            className={`btn ${isRawView ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setIsRawView(!isRawView)}
          >
            {isRawView ? '🔄 Quay lại Bộ tài liệu do AI tạo' : '⏪ Khôi phục xem Bài giảng gốc'}
          </button>
        </div>
      </div>

      {/* View Toggle: Raw transcript vs AI-generated Study Kit */}
      {isRawView ? (
        <div className="raw-transcript-view">
          <div className="raw-header">
            <h3>Toàn văn bản ghi gốc bài giảng ({TRANSCRIPT_SECTIONS.length} phần)</h3>
            <p>Trạng thái nguyên bản 100%, không qua bất kỳ chỉnh sửa nào của AI.</p>
          </div>
          <div className="raw-sections-list">
            {TRANSCRIPT_SECTIONS.map(s => (
              <div key={s.id} className="raw-section-card">
                <h4>{s.sectionNumber}: {s.title}</h4>
                <p>{s.content}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="two-column-layout">
          {/* Main Content Area: AI-Generated Study Kit */}
          <div className="workspace-column left-pane" style={{ flex: 1.4 }}>
            <div className="study-kit-section">
              <div className="pane-header">
                <h3 className="pane-title">1. Tóm lược tổng quan (AI Executive Summary)</h3>
                {!isEditingSummary && (
                  <button 
                    className="btn btn-sm btn-subtle"
                    onClick={() => {
                      setEditedSummaryDraft(executiveSummary);
                      setIsEditingSummary(true);
                    }}
                  >
                    ✏️ Sửa tóm tắt
                  </button>
                )}
              </div>

              {isEditingSummary ? (
                <div className="inline-edit-box">
                  <textarea
                    className="input-textarea"
                    rows={4}
                    value={editedSummaryDraft}
                    onChange={(e) => setEditedSummaryDraft(e.target.value)}
                  />
                  <div className="inline-edit-actions">
                    <button className="btn btn-sm btn-primary" onClick={handleSaveSummaryEdit}>Lưu chỉnh sửa</button>
                    <button className="btn btn-sm btn-secondary" onClick={() => setIsEditingSummary(false)}>Hủy</button>
                  </div>
                </div>
              ) : (
                <div className="summary-display-box">
                  <p className="summary-text">{executiveSummary}</p>
                </div>
              )}
            </div>

            {/* Generated Flashcards */}
            <div className="study-kit-section" style={{ marginTop: '1.5rem' }}>
              <div className="pane-header">
                <h3 className="pane-title">2. Thẻ ôn tập do AI khởi tạo ({studyCards.length} thẻ)</h3>
                <span className="helper-text">Nhấp vào nguồn để kiểm chứng, hoặc gắn cờ báo lỗi</span>
              </div>

              <div className="flashcard-grid">
                {studyCards.map(card => (
                  <div key={card.id} className={`study-card ${card.flagged ? 'flagged-card' : ''}`}>
                    <div className="card-top">
                      <button
                        className="badge badge-clickable badge-section"
                        onClick={() => onInspectEvidence(card.sourceId, card.back)}
                      >
                        📍 Nguồn: {card.sectionNumber}
                      </button>
                      
                      <button
                        className={`btn btn-sm ${card.flagged ? 'btn-danger' : 'btn-subtle'}`}
                        onClick={() => handleFlagError(card.id)}
                        title="Đánh dấu nếu phát hiện AI suy diễn sai so với bài giảng"
                      >
                        {card.flagged ? '🚩 Đã báo lỗi' : '⚑ Báo lỗi AI'}
                      </button>
                    </div>

                    <div className="card-body-q">
                      <strong>Hỏi:</strong> {card.front}
                    </div>
                    <div className="card-body-a">
                      <strong>Đáp:</strong> {card.back}
                    </div>

                    <div className="card-footer-action">
                      <button
                        className="btn btn-link"
                        onClick={() => onInspectEvidence(card.sourceId, card.back)}
                      >
                        🔍 Đối chiếu bài giảng gốc
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: AI Audit & Diff Log Console */}
          <div className="workspace-column right-pane" style={{ flex: 1 }}>
            <div className="pane-header">
              <h3 className="pane-title">3. Bảng kiểm toán thay đổi (Audit Console)</h3>
              <span className="helper-text">{auditLogs.length} sự kiện</span>
            </div>

            <div className="audit-console-box">
              <div className="audit-console-header">
                <span className="audit-status-dot"></span>
                <span>Nhật ký can thiệp Human–AI</span>
              </div>
              <div className="audit-logs-list">
                {auditLogs.map(log => (
                  <div key={log.id} className="audit-log-entry">
                    <div className="log-top">
                      <span className={`log-badge log-type-${log.actionType.toLowerCase()}`}>
                        {log.actionType}
                      </span>
                      <span className="log-time">{log.timestamp}</span>
                    </div>
                    <p className="log-desc">{log.description}</p>
                    {log.previousValue && (
                      <div className="diff-view">
                        <div className="diff-removed">- Bản cũ: "{log.previousValue.substring(0, 60)}..."</div>
                        <div className="diff-added">+ Bản mới: "{log.newValue?.substring(0, 60)}..."</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="audit-actions-bottom">
                <button className="btn btn-secondary btn-full" onClick={handleRollbackAll}>
                  ⏪ Hoàn tác toàn bộ & Xem nguyên bản
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
