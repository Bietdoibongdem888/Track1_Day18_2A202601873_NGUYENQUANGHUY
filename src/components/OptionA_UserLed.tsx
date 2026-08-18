import React, { useState } from 'react';
import { TranscriptSection, NoteBullet, Flashcard } from '../types';
import { TRANSCRIPT_SECTIONS } from '../data/fixture';

interface OptionAProps {
  onInspectEvidence: (sectionId: string, quote?: string, level?: 'high'|'medium'|'low', score?: number) => void;
}

export const OptionA_UserLed: React.FC<OptionAProps> = ({ onInspectEvidence }) => {
  const [selectedSectionId, setSelectedSectionId] = useState<string>(TRANSCRIPT_SECTIONS[0].id);
  const [userNotes, setUserNotes] = useState<NoteBullet[]>([]);
  const [userFlashcards, setUserFlashcards] = useState<Flashcard[]>([]);
  const [customNoteInput, setCustomNoteInput] = useState<string>('');
  const [aiAssistState, setAiAssistState] = useState<{
    loading: boolean;
    suggestedNote: string | null;
    suggestedFlashcard: { front: string; back: string } | null;
    targetSection: TranscriptSection | null;
  }>({
    loading: false,
    suggestedNote: null,
    suggestedFlashcard: null,
    targetSection: null
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const activeSection = TRANSCRIPT_SECTIONS.find(s => s.id === selectedSectionId) || TRANSCRIPT_SECTIONS[0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // User manually creates a note
  const handleAddManualNote = () => {
    if (!customNoteInput.trim()) return;
    const newNote: NoteBullet = {
      id: `manual-note-${Date.now()}`,
      text: customNoteInput.trim(),
      sourceSectionId: activeSection.id,
      sourceSectionNumber: activeSection.sectionNumber,
      sourceQuote: activeSection.content.substring(0, 100) + '...',
      certaintyLevel: 'high',
      certaintyScore: 100,
      included: true,
      userEdited: true
    };
    setUserNotes([...userNotes, newNote]);
    setCustomNoteInput('');
    showToast('Đã thêm ghi chú do bạn tự soạn.');
  };

  // User explicitly asks AI to generate a proposal for this section
  const handleAskAiToAssist = (type: 'note' | 'flashcard') => {
    setAiAssistState({
      loading: true,
      suggestedNote: null,
      suggestedFlashcard: null,
      targetSection: activeSection
    });

    setTimeout(() => {
      if (type === 'note') {
        let suggestion = '';
        if (activeSection.id === 'sec-2.1') {
          suggestion = 'Raft đơn giản hóa đồng thuận bằng 3 cơ chế tách biệt: Bầu Leader, Sao chép Log, và An toàn hệ thống.';
        } else if (activeSection.id === 'sec-2.3') {
          suggestion = 'Timeout ngẫu nhiên 150-300ms giữa các node ngăn ngừa triệt để hiện tượng chia rẽ phiếu bầu (split-vote).';
        } else {
          suggestion = `Tóm lược trọng tâm ${activeSection.sectionNumber}: ${activeSection.title} - Cơ chế cốt lõi trong đảm bảo tính toàn vẹn trạng thái cụm.`;
        }
        setAiAssistState({
          loading: false,
          suggestedNote: suggestion,
          suggestedFlashcard: null,
          targetSection: activeSection
        });
      } else {
        const flashcardSuggestion = {
          front: `Trong Raft (${activeSection.sectionNumber}), vai trò chính của ${activeSection.keyTerms[0] || 'thuật toán'} là gì?`,
          back: `Nội dung cốt lõi: ${activeSection.content.substring(0, 140)}... (Đã kiểm chứng theo transcript)`
        };
        setAiAssistState({
          loading: false,
          suggestedNote: null,
          suggestedFlashcard: flashcardSuggestion,
          targetSection: activeSection
        });
      }
    }, 450);
  };

  // User accepts AI note
  const handleAcceptAiNote = () => {
    if (!aiAssistState.suggestedNote || !aiAssistState.targetSection) return;
    const newNote: NoteBullet = {
      id: `ai-note-${Date.now()}`,
      text: aiAssistState.suggestedNote,
      sourceSectionId: aiAssistState.targetSection.id,
      sourceSectionNumber: aiAssistState.targetSection.sectionNumber,
      sourceQuote: aiAssistState.targetSection.content.substring(0, 90) + '...',
      certaintyLevel: 'high',
      certaintyScore: 94,
      included: true
    };
    setUserNotes([...userNotes, newNote]);
    setAiAssistState({ loading: false, suggestedNote: null, suggestedFlashcard: null, targetSection: null });
    showToast('Đã chấp nhận gợi ý của AI vào bộ ghi chú.');
  };

  // User accepts AI flashcard
  const handleAcceptAiFlashcard = () => {
    if (!aiAssistState.suggestedFlashcard || !aiAssistState.targetSection) return;
    const newCard: Flashcard = {
      id: `card-${Date.now()}`,
      front: aiAssistState.suggestedFlashcard.front,
      back: aiAssistState.suggestedFlashcard.back,
      sourceSectionId: aiAssistState.targetSection.id,
      sourceSectionNumber: aiAssistState.targetSection.sectionNumber,
      sourceQuote: aiAssistState.targetSection.content.substring(0, 90) + '...',
      certaintyLevel: 'high',
      certaintyScore: 92
    };
    setUserFlashcards([...userFlashcards, newCard]);
    setAiAssistState({ loading: false, suggestedNote: null, suggestedFlashcard: null, targetSection: null });
    showToast('Đã thêm thẻ flashcard do AI gợi ý vào bộ ôn tập.');
  };

  const handleDiscardAiSuggestion = () => {
    setAiAssistState({ loading: false, suggestedNote: null, suggestedFlashcard: null, targetSection: null });
    showToast('Đã từ chối và hủy bỏ đề xuất của AI.');
  };

  const handleDeleteNote = (id: string) => {
    setUserNotes(userNotes.filter(n => n.id !== id));
  };

  const handleDeleteCard = (id: string) => {
    setUserFlashcards(userFlashcards.filter(c => c.id !== id));
  };

  return (
    <div className="option-container option-a-flow" id="option-a-root">
      {/* Option Banner & Model Indicator */}
      <div className="option-header-card">
        <div className="option-tag-row">
          <span className="badge badge-primary">Option A: User-Led Manual Assist</span>
          <span className="badge badge-outline">AI Mode: ASK / Don't Act Automatically</span>
          <span className="badge badge-subtle">Owner: Nguyễn Quang Huy (2A202601873)</span>
        </div>
        <h2 className="option-headline">Tự chọn lọc bài giảng & Chỉ gọi AI hỗ trợ khi cần (On-Demand)</h2>
        <p className="option-desc">
          Bạn giữ 100% quyền kiểm soát: Tự duyệt bài giảng, tự gõ ghi chú, và chỉ yêu cầu AI tóm tắt hoặc tạo flashcard cho đoạn cụ thể khi bạn bấm nút. AI không tự động chèn dữ liệu.
        </p>
      </div>

      {toastMessage && <div className="toast-notification" role="status">{toastMessage}</div>}

      <div className="two-column-layout">
        {/* Left Column: Interactive Transcript Reader */}
        <div className="workspace-column left-pane">
          <div className="pane-header">
            <h3 className="pane-title">1. Duyệt bài giảng theo phân đoạn ({TRANSCRIPT_SECTIONS.length} đoạn)</h3>
            <span className="helper-text">Chọn một đoạn bên dưới để đọc và xử lý</span>
          </div>

          <div className="section-selector-list" role="tablist">
            {TRANSCRIPT_SECTIONS.map((section) => {
              const isSelected = section.id === selectedSectionId;
              return (
                <button
                  key={section.id}
                  role="tab"
                  aria-selected={isSelected}
                  className={`section-tab-card ${isSelected ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedSectionId(section.id);
                    setAiAssistState({ loading: false, suggestedNote: null, suggestedFlashcard: null, targetSection: null });
                  }}
                >
                  <div className="section-tab-header">
                    <span className="badge badge-section">{section.sectionNumber}</span>
                    <span className="section-tab-title">{section.title}</span>
                  </div>
                  <p className="section-snippet">{section.content.substring(0, 95)}...</p>
                </button>
              );
            })}
          </div>

          {/* Active Section Detailed View & Manual Chunk Tools */}
          <div className="active-section-reader">
            <div className="reader-header">
              <h4>Chi tiết {activeSection.sectionNumber}: {activeSection.title}</h4>
              <button
                className="btn btn-sm btn-subtle"
                onClick={() => onInspectEvidence(activeSection.id, activeSection.content.substring(0, 100))}
              >
                🔍 Tra cứu toàn văn
              </button>
            </div>
            <p className="active-section-fulltext">{activeSection.content}</p>

            {/* On-Demand AI Assist Bar */}
            <div className="ai-trigger-box">
              <div className="ai-trigger-title">
                <span>Trợ lý AI (Chỉ hoạt động khi bạn yêu cầu):</span>
              </div>
              <div className="ai-trigger-actions">
                <button
                  className="btn btn-ai-action"
                  onClick={() => handleAskAiToAssist('note')}
                  disabled={aiAssistState.loading}
                  id="btn-ask-ai-note"
                >
                  ✨ Yêu cầu AI tóm tắt đoạn này
                </button>
                <button
                  className="btn btn-ai-action"
                  onClick={() => handleAskAiToAssist('flashcard')}
                  disabled={aiAssistState.loading}
                  id="btn-ask-ai-card"
                >
                  🗂️ Yêu cầu AI tạo Flashcard
                </button>
              </div>

              {/* AI Loading state */}
              {aiAssistState.loading && (
                <div className="ai-preview-card loading">
                  <div className="spinner"></div>
                  <span>AI đang phân tích đoạn {activeSection.sectionNumber}...</span>
                </div>
              )}

              {/* AI Suggestion Preview Box (User must explicitly Accept or Reject) */}
              {aiAssistState.suggestedNote && (
                <div className="ai-preview-card">
                  <div className="preview-badge-row">
                    <span className="badge badge-warning">Đề xuất tóm tắt từ AI</span>
                    <span className="badge badge-subtle">Nguồn: {aiAssistState.targetSection?.sectionNumber}</span>
                  </div>
                  <p className="preview-content">"{aiAssistState.suggestedNote}"</p>
                  <div className="preview-button-row">
                    <button className="btn btn-sm btn-primary" onClick={handleAcceptAiNote}>
                      ✓ Chấp nhận thêm vào ghi chú
                    </button>
                    <button className="btn btn-sm btn-secondary" onClick={handleDiscardAiSuggestion}>
                      ✕ Hủy bỏ đề xuất
                    </button>
                  </div>
                </div>
              )}

              {aiAssistState.suggestedFlashcard && (
                <div className="ai-preview-card">
                  <div className="preview-badge-row">
                    <span className="badge badge-warning">Đề xuất Flashcard từ AI</span>
                    <span className="badge badge-subtle">Nguồn: {aiAssistState.targetSection?.sectionNumber}</span>
                  </div>
                  <div className="flashcard-preview-inner">
                    <div className="card-q"><strong>Hỏi:</strong> {aiAssistState.suggestedFlashcard.front}</div>
                    <div className="card-a"><strong>Đáp:</strong> {aiAssistState.suggestedFlashcard.back}</div>
                  </div>
                  <div className="preview-button-row">
                    <button className="btn btn-sm btn-primary" onClick={handleAcceptAiFlashcard}>
                      ✓ Thêm thẻ ôn tập này
                    </button>
                    <button className="btn btn-sm btn-secondary" onClick={handleDiscardAiSuggestion}>
                      ✕ Hủy bỏ thẻ này
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: User Document Workbench */}
        <div className="workspace-column right-pane">
          <div className="pane-header">
            <h3 className="pane-title">2. Tài liệu ôn tập của bạn (Kết quả kiểm soát)</h3>
            <span className="helper-text">{userNotes.length} ghi chú, {userFlashcards.length} thẻ ôn tập</span>
          </div>

          {/* Manual input box */}
          <div className="manual-note-input-box">
            <label htmlFor="manual-note-textarea" className="input-label">
              Tự nhập ghi chú của bạn cho đoạn {activeSection.sectionNumber}:
            </label>
            <div className="input-group">
              <textarea
                id="manual-note-textarea"
                rows={2}
                placeholder="Nhập kiến thức bạn muốn đúc kết..."
                value={customNoteInput}
                onChange={(e) => setCustomNoteInput(e.target.value)}
                className="input-textarea"
              />
              <button 
                className="btn btn-primary btn-submit-note"
                onClick={handleAddManualNote}
                disabled={!customNoteInput.trim()}
              >
                + Lưu ghi chú
              </button>
            </div>
          </div>

          {/* User Notes List */}
          <div className="study-items-container">
            <h4 className="section-label">Danh sách tóm tắt đã lưu:</h4>
            {userNotes.length === 0 ? (
              <div className="empty-state-card">
                <p>Chưa có ghi chú nào. Hãy tự nhập hoặc yêu cầu AI hỗ trợ ở cột bên trái.</p>
              </div>
            ) : (
              <div className="note-card-list">
                {userNotes.map((note) => (
                  <div key={note.id} className="user-note-card">
                    <div className="note-card-header">
                      <span className="badge badge-section">{note.sourceSectionNumber}</span>
                      {note.userEdited ? (
                        <span className="badge badge-subtle">Do bạn tự gõ</span>
                      ) : (
                        <span className="badge badge-success">AI hỗ trợ (Đã duyệt)</span>
                      )}
                      <button
                        className="btn btn-icon-sm"
                        onClick={() => handleDeleteNote(note.id)}
                        aria-label="Xóa ghi chú này"
                      >
                        🗑️
                      </button>
                    </div>
                    <p className="note-text">{note.text}</p>
                    <button
                      className="btn btn-link"
                      onClick={() => onInspectEvidence(note.sourceSectionId, note.sourceQuote, note.certaintyLevel, note.certaintyScore)}
                    >
                      🔗 Đối chiếu nguồn bài giảng
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* User Flashcards List */}
            <h4 className="section-label" style={{ marginTop: '1.5rem' }}>Thẻ Flashcard đã hoàn tất:</h4>
            {userFlashcards.length === 0 ? (
              <div className="empty-state-card">
                <p>Chưa có thẻ Flashcard nào. Hãy bấm "Yêu cầu AI tạo Flashcard" để tạo thẻ đầu tiên.</p>
              </div>
            ) : (
              <div className="flashcard-grid">
                {userFlashcards.map((card) => (
                  <div key={card.id} className="study-card">
                    <div className="card-top">
                      <span className="badge badge-section">{card.sourceSectionNumber}</span>
                      <button
                        className="btn btn-icon-sm"
                        onClick={() => handleDeleteCard(card.id)}
                        aria-label="Xóa thẻ ôn tập"
                      >
                        🗑️
                      </button>
                    </div>
                    <div className="card-body-q">
                      <strong>Câu hỏi:</strong> {card.front}
                    </div>
                    <div className="card-body-a">
                      <strong>Đáp án:</strong> {card.back}
                    </div>
                    <div className="card-footer-action">
                      <button
                        className="btn btn-link"
                        onClick={() => onInspectEvidence(card.sourceSectionId, card.sourceQuote, card.certaintyLevel, card.certaintyScore)}
                      >
                        🔗 Xem bằng chứng gốc
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
