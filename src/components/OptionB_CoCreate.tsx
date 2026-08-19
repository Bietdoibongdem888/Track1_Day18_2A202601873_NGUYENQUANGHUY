import React, { useState } from 'react';
import { NoteBullet, Flashcard } from '../types';
import { INITIAL_CANNED_NOTES, INITIAL_CANNED_FLASHCARDS } from '../data/fixture';

interface OptionBProps {
  onInspectEvidence: (sectionId: string, quote?: string, level?: 'high'|'medium'|'low', score?: number) => void;
}

export const OptionB_CoCreate: React.FC<OptionBProps> = ({ onInspectEvidence }) => {
  const [notes, setNotes] = useState<NoteBullet[]>(INITIAL_CANNED_NOTES);
  const [flashcards, setFlashcards] = useState<Flashcard[]>(INITIAL_CANNED_FLASHCARDS);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'notes' | 'flashcards'>('notes');
  const [filterUncertainOnly, setFilterUncertainOnly] = useState<boolean>(false);
  const [coCreatePrompt, setCoCreatePrompt] = useState<string>('');
  const [expandedDiffNoteIds, setExpandedDiffNoteIds] = useState<Record<string, boolean>>({
    'note-1': true,
    'note-3': true
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleToggleNoteInclude = (id: string) => {
    setNotes(notes.map(n => n.id === id ? { ...n, included: !n.included } : n));
    showToast('Đã cập nhật trạng thái chọn lọc ghi chú.');
  };

  const handleStartEditNote = (note: NoteBullet) => {
    setEditingNoteId(note.id);
    setEditingText(note.text);
  };

  const handleSaveEditNote = (id: string) => {
    setNotes(notes.map(n => n.id === id ? { ...n, text: editingText, userEdited: true } : n));
    setEditingNoteId(null);
    showToast('Đã lưu chỉnh sửa của bạn cho ý này.');
  };

  const handleRejectNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
    showToast('Đã loại bỏ ý này khỏi bản nháp.');
  };

  const handleDeleteFlashcard = (id: string) => {
    setFlashcards(flashcards.filter(c => c.id !== id));
    showToast('Đã xóa thẻ flashcard này.');
  };

  const handleToggleCompactDiff = (id: string) => {
    setExpandedDiffNoteIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Human prompts AI to adjust draft focus
  const handleApplyAiCoCreateDirection = () => {
    if (!coCreatePrompt.trim()) return;
    showToast(`AI đang điều chỉnh bản thảo theo yêu cầu: "${coCreatePrompt}"`);
    // Simulate co-creation adjustment
    setTimeout(() => {
      const addedNote: NoteBullet = {
        id: `cocreate-note-${Date.now()}`,
        text: `Ý bổ sung theo yêu cầu "${coCreatePrompt}": Raft đảm bảo Leader Completeness Invariant bằng cách yêu cầu Follower so sánh term & index log trước khi bỏ phiếu bầu.`,
        sourceSectionId: 'sec-3.2',
        sourceSectionNumber: '§3.2',
        sourceQuote: 'Follower sẽ từ chối vote cho Candidate nếu log của Candidate đó kém cập nhật hơn...',
        certaintyLevel: 'high',
        certaintyScore: 90,
        included: true,
        compactDiffAdded: `Bổ sung điều kiện so sánh term & index log trước khi bỏ phiếu bầu theo yêu cầu "${coCreatePrompt}".`,
        compactDiffRemoved: 'Follower sẽ từ chối vote cho Candidate nếu log của Candidate đó kém cập nhật hơn...'
      };
      setNotes(prev => [addedNote, ...prev]);
      setCoCreatePrompt('');
      showToast('AI đã tạo bổ sung 1 ý trọng tâm mới vào bản nháp!');
    }, 600);
  };

  const displayedNotes = filterUncertainOnly 
    ? notes.filter(n => n.certaintyLevel === 'low' || n.certaintyLevel === 'medium')
    : notes;

  const displayedCards = filterUncertainOnly
    ? flashcards.filter(c => c.certaintyLevel === 'low' || c.certaintyLevel === 'medium')
    : flashcards;

  const totalIncludedNotes = notes.filter(n => n.included).length;

  return (
    <div className="option-container option-b-flow" id="option-b-root">
      {/* Option Banner */}
      <div className="option-header-card">
        <div className="option-tag-row">
          <span className="badge badge-primary">Option B: Human + AI Co-Creation Workbench</span>
          <span className="badge badge-outline">AI Mode: ACT to suggest / ASK before committing</span>
          <span className="badge badge-subtle">Owner: Lăng Thị Phương Huế (2A202601915)</span>
          <span className="badge badge-success">✨ Next Change: Compact Diff Preview</span>
        </div>
        <h2 className="option-headline">Bản thảo đồng sáng tạo với Thẻ chứng cứ & Bản xem trước khác biệt thu nhỏ (Compact Diff)</h2>
        <p className="option-desc">
          AI tự động chuẩn bị sẵn bộ khung ghi chú từ bài giảng, gắn thẻ trích dẫn nguồn (§1.1, §2.3...) kèm điểm độ tin cậy. Dưới mỗi gợi ý có tích hợp <strong>Bản xem trước Khác biệt thu nhỏ (Compact Diff Preview)</strong> cho biết chính xác phần văn bản AI thêm hoặc cô đọng so với bài giảng gốc trước khi bạn duyệt (Accept) hoặc chỉnh sửa (Edit).
        </p>
      </div>

      {toastMessage && <div className="toast-notification" role="status">{toastMessage}</div>}

      {/* Co-Creation Control & Refinement Bar */}
      <div className="cocreate-refinement-panel">
        <div className="refinement-header">
          <h4>💡 Chỉ dẫn điều chỉnh cho AI (Co-create Prompt):</h4>
          <div className="filter-toggle-box">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={filterUncertainOnly}
                onChange={(e) => setFilterUncertainOnly(e.target.checked)}
              />
              <span>Chỉ hiển thị các ý cần kiểm tra (Độ tin cậy &lt; 90%)</span>
            </label>
          </div>
        </div>
        <div className="refinement-input-row">
          <input
            type="text"
            className="input-text-field"
            placeholder="Ví dụ: Tập trung vào điều kiện an toàn Safety Invariant (§3.2)..."
            value={coCreatePrompt}
            onChange={(e) => setCoCreatePrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleApplyAiCoCreateDirection()}
          />
          <button
            className="btn btn-primary"
            onClick={handleApplyAiCoCreateDirection}
            disabled={!coCreatePrompt.trim()}
          >
            ⚡ Cùng AI bổ sung nội dung
          </button>
        </div>
      </div>

      {/* Tabs Switcher for Notes vs Flashcards */}
      <div className="tabs-navigation" role="tablist">
        <button
          role="tab"
          aria-selected={activeTab === 'notes'}
          className={`tab-btn ${activeTab === 'notes' ? 'active' : ''}`}
          onClick={() => setActiveTab('notes')}
        >
          📝 Ghi chú tóm tắt bài giảng ({totalIncludedNotes}/{notes.length} đã chọn)
        </button>
        <button
          role="tab"
          aria-selected={activeTab === 'flashcards'}
          className={`tab-btn ${activeTab === 'flashcards' ? 'active' : ''}`}
          onClick={() => setActiveTab('flashcards')}
        >
          🗂️ Bộ thẻ ôn tập Flashcards ({flashcards.length} thẻ)
        </button>
      </div>

      {/* Tab Content: Notes Workbench */}
      {activeTab === 'notes' && (
        <div className="cocreate-content-list">
          {displayedNotes.map((note) => {
            const isEditing = editingNoteId === note.id;
            const isDiffExpanded = !!expandedDiffNoteIds[note.id];
            return (
              <div 
                key={note.id} 
                className={`cocreate-card ${note.included ? 'included' : 'excluded'} certainty-border-${note.certaintyLevel}`}
              >
                <div className="cocreate-card-header">
                  <div className="card-header-left">
                    <label className="checkbox-pill">
                      <input
                        type="checkbox"
                        checked={note.included}
                        onChange={() => handleToggleNoteInclude(note.id)}
                        aria-label="Chọn ý này vào bản tóm tắt cuối cùng"
                      />
                      <span className="pill-text">{note.included ? '✓ Đã chấp nhận' : '○ Chưa chấp nhận'}</span>
                    </label>

                    <button
                      className="badge badge-clickable badge-section"
                      onClick={() => onInspectEvidence(note.sourceSectionId, note.sourceQuote, note.certaintyLevel, note.certaintyScore)}
                      title="Nhấp để xem đoạn trích gốc từ bài giảng"
                    >
                      📍 Nguồn: {note.sourceSectionNumber}
                    </button>

                    <span className={`status-pill status-${note.certaintyLevel}`}>
                      {note.certaintyLevel === 'high' ? `Độ tin cậy: ${note.certaintyScore}% (Cao)` : note.certaintyLevel === 'medium' ? `Độ tin cậy: ${note.certaintyScore}% (Khái quát)` : `⚠️ Độ tin cậy: ${note.certaintyScore}% (Cần kiểm tra)`}
                    </span>

                    {note.userEdited && (
                      <span className="badge badge-subtle">✏️ Đã có chỉnh sửa từ bạn</span>
                    )}
                  </div>

                  <div className="card-actions-right">
                    <button
                      className={`btn btn-xs ${isDiffExpanded ? 'btn-secondary' : 'btn-outline'}`}
                      onClick={() => handleToggleCompactDiff(note.id)}
                      aria-expanded={isDiffExpanded}
                      aria-label="Xem so sánh khác biệt thu nhỏ cho ý này"
                    >
                      {isDiffExpanded ? '🔽 Ẩn Diff' : '🔍 Xem Compact Diff'}
                    </button>

                    {!isEditing && (
                      <button 
                        className="btn btn-xs btn-subtle"
                        onClick={() => handleStartEditNote(note)}
                        aria-label="Sửa lại câu từ của ý này"
                      >
                        ✏️ Sửa câu
                      </button>
                    )}
                    <button 
                      className="btn btn-xs btn-danger-subtle"
                      onClick={() => handleRejectNote(note.id)}
                      aria-label="Xóa ý này hoàn toàn"
                    >
                      ✕ Loại bỏ
                    </button>
                  </div>
                </div>

                <div className="cocreate-card-body">
                  {isEditing ? (
                    <div className="inline-edit-box">
                      <textarea
                        className="input-textarea"
                        rows={2}
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                      />
                      <div className="inline-edit-actions">
                        <button className="btn btn-sm btn-primary" onClick={() => handleSaveEditNote(note.id)}>Lưu</button>
                        <button className="btn btn-sm btn-secondary" onClick={() => setEditingNoteId(null)}>Hủy</button>
                      </div>
                    </div>
                  ) : (
                    <p className="cocreate-text">{note.text}</p>
                  )}

                  {/* ONE NEXT CHANGE: Compact Diff Preview Inside Option B */}
                  {isDiffExpanded && (note.compactDiffAdded || note.compactDiffRemoved) && (
                    <div className="compact-diff-preview-box" role="region" aria-label="Bản so sánh khác biệt thu nhỏ của gợi ý này">
                      <div className="compact-diff-header">
                        <span className="compact-diff-title">🔍 So sánh với đoạn gốc {note.sourceSectionNumber}:</span>
                      </div>
                      {note.compactDiffAdded && (
                        <div className="compact-diff-line diff-line-added">
                          <span className="diff-indicator diff-indicator-add" aria-label="Nội dung AI đã thêm hoặc diễn giải mới">[+] Thêm/Diễn giải:</span>
                          <span className="diff-text-add">{note.compactDiffAdded}</span>
                        </div>
                      )}
                      {note.compactDiffRemoved && (
                        <div className="compact-diff-line diff-line-removed">
                          <span className="diff-indicator diff-indicator-remove" aria-label="Nội dung gốc bài giảng đã được lược bỏ hoặc cô đọng">[-] Gốc đã lược:</span>
                          <span className="diff-text-remove">{note.compactDiffRemoved}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="cocreate-card-footer">
                  <span className="citation-quote-preview">
                    Trích dẫn gốc: <em>"{note.sourceQuote.substring(0, 90)}..."</em>
                  </span>
                  <button 
                    className="btn btn-link btn-xs"
                    onClick={() => onInspectEvidence(note.sourceSectionId, note.sourceQuote, note.certaintyLevel, note.certaintyScore)}
                  >
                    🔍 Đối chiếu toàn văn
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab Content: Flashcards Workbench */}
      {activeTab === 'flashcards' && (
        <div className="flashcards-workbench-grid">
          {displayedCards.map((card) => (
            <div key={card.id} className={`study-card cocreate-card certainty-border-${card.certaintyLevel}`}>
              <div className="card-top">
                <button
                  className="badge badge-clickable badge-section"
                  onClick={() => onInspectEvidence(card.sourceSectionId, card.sourceQuote, card.certaintyLevel, card.certaintyScore)}
                >
                  📍 {card.sourceSectionNumber}
                </button>

                <span className={`status-pill status-${card.certaintyLevel}`}>
                  Tin cậy: {card.certaintyScore}%
                </span>

                <button 
                  className="btn btn-icon-sm"
                  onClick={() => handleDeleteFlashcard(card.id)}
                  aria-label="Xóa thẻ ôn tập"
                >
                  🗑️
                </button>
              </div>

              <div className="card-body-q">
                <strong>Hỏi:</strong> {card.front}
              </div>

              <div className="card-body-a">
                <strong>Đáp:</strong> {card.back}
              </div>

              {card.certaintyLevel === 'low' && (
                <div className="alert-uncertain-card">
                  ⚠️ AI lưu ý: Thẻ này chứa định nghĩa phủ định; hãy đối chiếu kỹ đoạn {card.sourceSectionNumber} trước khi học thuộc.
                </div>
              )}

              <div className="card-footer-action">
                <button 
                  className="btn btn-link"
                  onClick={() => onInspectEvidence(card.sourceSectionId, card.sourceQuote, card.certaintyLevel, card.certaintyScore)}
                >
                  🔗 Đối chiếu nguồn bài giảng
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary Decision Status Bar */}
      <div className="decision-status-summary">
        <div className="summary-info">
          <h4>Trạng thái chuẩn bị ôn thi (Human Review Summary):</h4>
          <p>
            Đã duyệt <strong>{totalIncludedNotes}</strong> ý ghi chú & <strong>{flashcards.length}</strong> thẻ ôn tập. Mọi dữ liệu đã được đính kèm nguồn trích dẫn & kiểm toán Compact Diff.
          </p>
        </div>
        <button 
          className="btn btn-success" 
          onClick={() => showToast('Đã xác nhận chốt bộ tài liệu ôn thi thành công!')}
        >
          ✓ Xác nhận hoàn tất bộ tài liệu ôn tập
        </button>
      </div>
    </div>
  );
};
