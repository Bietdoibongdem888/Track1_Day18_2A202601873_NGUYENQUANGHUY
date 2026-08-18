import React from 'react';
import { TranscriptSection } from '../types';

interface EvidenceModalProps {
  section: TranscriptSection | null;
  quote?: string;
  certaintyLevel?: 'high' | 'medium' | 'low';
  certaintyScore?: number;
  onClose: () => void;
}

export const EvidenceModal: React.FC<EvidenceModalProps> = ({
  section,
  quote,
  certaintyLevel,
  certaintyScore,
  onClose
}) => {
  if (!section) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="evidence-title">
      <div className="modal-container">
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="badge badge-section">{section.sectionNumber}</span>
            <h3 id="evidence-title" className="modal-title">{section.title}</h3>
          </div>
          <button 
            className="btn btn-icon" 
            onClick={onClose} 
            aria-label="Đóng cửa sổ tra cứu nguồn"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          {certaintyLevel && (
            <div className={`certainty-banner certainty-${certaintyLevel}`}>
              <div className="certainty-header">
                <strong>Độ tin cậy trích xuất: {certaintyScore}%</strong>
                <span className={`status-pill status-${certaintyLevel}`}>
                  {certaintyLevel === 'high' ? 'Cao — Khớp trực tiếp' : certaintyLevel === 'medium' ? 'Trung bình — Khái quát hóa' : 'Cảnh báo — Chưa rõ ràng / Cần kiểm tra'}
                </span>
              </div>
              <p className="certainty-note">
                {certaintyLevel === 'high' 
                  ? 'Mệnh đề này có trích dẫn từ ngữ trùng khớp với nội dung bài giảng.'
                  : certaintyLevel === 'medium'
                  ? 'AI đã tổng hợp từ nhiều câu trong bài giảng; khuyến nghị đọc lại trích dẫn gốc.'
                  : 'AI phát hiện khả năng suy diễn ngoài văn bản bài giảng. Vui lòng đối chiếu kỹ trước khi đưa vào bài thi.'}
              </p>
            </div>
          )}

          {quote && (
            <div className="highlighted-quote-box">
              <span className="quote-label">Đoạn trích đối chiếu từ AI:</span>
              <blockquote className="quote-text">"{quote}"</blockquote>
            </div>
          )}

          <div className="transcript-full-context">
            <h4 className="context-subtitle">Toàn bộ nội dung đoạn bài giảng ({section.sectionNumber}):</h4>
            <p className="transcript-text">{section.content}</p>
            
            <div className="key-terms-taglist">
              <span className="tag-label">Từ khóa trọng tâm:</span>
              {section.keyTerms.map((term, idx) => (
                <span key={idx} className="tag-pill">{term}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Đóng đối chiếu</button>
        </div>
      </div>
    </div>
  );
};
