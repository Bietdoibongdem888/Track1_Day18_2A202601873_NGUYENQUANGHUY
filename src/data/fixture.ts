import { TranscriptSection, Flashcard, NoteBullet, UserScenario } from '../types';

export const SCENARIO_DATA: UserScenario = {
  title: 'VLearn AI Study Assistant — Prototype Evaluation',
  course: 'CS402: Distributed Systems & Cloud Computing',
  topic: 'Consensus Algorithms: Raft vs. Paxos (Leader Election & Log Replication)',
  situation:
    'Bạn vừa hoàn thành buổi giảng trực tuyến kéo dài 90 phút. Kỳ thi giữa kỳ sắp diễn ra trong 2 ngày tới, và bạn cần tổng hợp nhanh các kiến thức cốt lõi từ bản ghi bài giảng (transcript) thành ghi chú tóm tắt và 3 thẻ ôn tập (flashcards).',
  task:
    'Trong tình huống này, hãy dùng từng phương án (Option A, B, C) để tạo bộ ghi chú tóm tắt và kiểm tra thẻ ôn tập, đảm bảo nội dung chính xác theo bài giảng.',
  desiredOutcome:
    'Một bộ tài liệu ôn thi gồm 3-4 ý chính về thuật toán Raft và tối thiểu 2 thẻ flashcards đã được kiểm chứng nguồn.',
  disclaimer:
    'Synthetic prototype fixture — not research evidence. Được xây dựng để kiểm thử tương tác Human–AI.'
};

export const TRANSCRIPT_SECTIONS: TranscriptSection[] = [
  {
    id: 'sec-1.1',
    sectionNumber: '§1.1',
    title: 'The Consensus Problem in Distributed Systems',
    content:
      'Trong hệ thống phân tán gồm nhiều node máy chủ, việc đạt được sự đồng thuận (Consensus) là điều kiện sống còn để đảm bảo tính nhất quán dữ liệu (State Machine Replication). Nếu một số node bị crash hoặc mạng bị trễ/phân mảnh (network partition), hệ thống vẫn phải hoạt động đúng đắn miễn là đa số (quorums: > N/2) các node vẫn còn sống.',
    keyTerms: ['Consensus', 'State Machine Replication', 'Quorum', 'Network Partition']
  },
  {
    id: 'sec-1.2',
    sectionNumber: '§1.2',
    title: 'Why Paxos is Difficult to Understand',
    content:
      'Paxos do Leslie Lamport đề xuất năm 1998 là thuật toán đồng thuận kinh điển. Tuy nhiên, Paxos nổi tiếng là cực kỳ trừu tượng và khó cài đặt trong thực tế. Khái niệm Synod (single-decree) khi mở rộng sang Multi-Paxos thiếu đi một cấu trúc trực quan về vai trò của Leader, khiến việc xử lý thay đổi cấu hình mạng và log compaction rất phức tạp.',
    keyTerms: ['Paxos', 'Leslie Lamport', 'Multi-Paxos', 'Understandability']
  },
  {
    id: 'sec-2.1',
    sectionNumber: '§2.1',
    title: 'Raft Design Philosophy: Understandability First',
    content:
      'Raft được Ongaro và Ousterhout (Stanford, 2014) thiết kế với mục tiêu cốt lõi: Tính dễ hiểu (Understandability). Raft phân rã bài toán đồng thuận thành 3 bài toán con độc lập: (1) Bầu chọn Leader (Leader Election), (2) Sao chép Log (Log Replication), và (3) Đảm bảo an toàn (Safety).',
    keyTerms: ['Raft', 'Ongaro & Ousterhout', 'Decomposition', 'Leader Election']
  },
  {
    id: 'sec-2.2',
    sectionNumber: '§2.2',
    title: 'Raft Node States and Term Progression',
    content:
      'Tại mọi thời điểm, mỗi node trong Raft chỉ ở 1 trong 3 trạng thái: Follower, Candidate, hoặc Leader. Thời gian được chia thành các Nhiệm kỳ (Terms) được đánh số tăng dần liên tục. Nhiệm kỳ đóng vai trò như đồng hồ logic, giúp các node phát hiện thông tin lỗi thời (obsolete information). Nếu một node nhận được thông điệp từ term cao hơn, nó lập tức hạ cấp về Follower.',
    keyTerms: ['Follower', 'Candidate', 'Leader', 'Term', 'Logical Clock']
  },
  {
    id: 'sec-2.3',
    sectionNumber: '§2.3',
    title: 'Leader Election & Randomized Election Timeouts',
    content:
      'Khi Follower không nhận được heartbeat (AppendEntries RPC) từ Leader trong một khoảng thời gian gọi là Election Timeout (thường từ 150ms đến 300ms được chọn ngẫu nhiên), nó sẽ chuyển sang trạng thái Candidate, tăng currentTerm lên 1, tự bầu cho mình và gửi RequestVote RPC đến tất cả các node khác. Cơ chế timeout ngẫu nhiên giúp hạn chế hiện tượng chia phiếu (split vote).',
    keyTerms: ['Election Timeout', 'Randomized Timeout', 'Split Vote', 'RequestVote RPC']
  },
  {
    id: 'sec-3.1',
    sectionNumber: '§3.1',
    title: 'Log Replication & Commitment Rule',
    content:
      'Leader nhận lệnh từ client, ghi vào log của mình dưới dạng entry mới, sau đó gửi AppendEntries RPC đến các Followers. Khi một entry được sao chép thành công trên đa số (majority) các node, Leader coi entry đó là đã Commit và áp dụng vào State Machine của mình trước khi trả kết quả cho client.',
    keyTerms: ['AppendEntries', 'Majority Replication', 'Commitment Rule', 'State Machine']
  },
  {
    id: 'sec-3.2',
    sectionNumber: '§3.2',
    title: 'Raft Safety Invariant (Leader Completeness)',
    content:
      'Raft đảm bảo tính an toàn nghiêm ngặt: Nếu một log entry đã được commit ở một nhiệm kỳ bất kỳ, thì entry đó chắc chắn sẽ có mặt trong log của các Leader ở tất cả các nhiệm kỳ cao hơn tiếp theo. Điều này được thực thi thông qua điều kiện bầu cử: Follower sẽ từ chối vote cho Candidate nếu log của Candidate đó kém cập nhật hơn log của chính Follower.',
    keyTerms: ['Safety Invariant', 'Leader Completeness', 'Voting Restriction']
  }
];

export const INITIAL_CANNED_NOTES: NoteBullet[] = [
  {
    id: 'note-1',
    text: 'Raft phân rã bài toán đồng thuận thành 3 phần độc lập: Bầu chọn Leader, Sao chép Log và An toàn dữ liệu để tăng tính trực quan.',
    sourceSectionId: 'sec-2.1',
    sourceSectionNumber: '§2.1',
    sourceQuote: 'Raft phân rã bài toán đồng thuận thành 3 bài toán con độc lập: (1) Bầu chọn Leader (Leader Election), (2) Sao chép Log (Log Replication), và (3) Đảm bảo an toàn (Safety).',
    certaintyLevel: 'high',
    certaintyScore: 95,
    included: true,
    compactDiffAdded: 'Raft phân rã bài toán thành 3 phần độc lập: Bầu chọn Leader, Sao chép Log, An toàn dữ liệu.',
    compactDiffRemoved: 'Raft phân rã bài toán đồng thuận thành 3 bài toán con độc lập: (1) Bầu chọn Leader (Leader Election), (2) Sao chép Log (Log Replication), và (3) Đảm bảo an toàn (Safety).'
  },
  {
    id: 'note-2',
    text: 'Các node chuyển đổi giữa 3 trạng thái: Follower, Candidate, Leader dựa trên đồng hồ logic Term được đánh số tăng dần.',
    sourceSectionId: 'sec-2.2',
    sourceSectionNumber: '§2.2',
    sourceQuote: 'Tại mọi thời điểm, mỗi node trong Raft chỉ ở 1 trong 3 trạng thái: Follower, Candidate, hoặc Leader. Thời gian được chia thành các Nhiệm kỳ (Terms)...',
    certaintyLevel: 'high',
    certaintyScore: 92,
    included: true,
    compactDiffAdded: 'chuyển đổi giữa 3 trạng thái (Follower, Candidate, Leader) qua đồng hồ logic Term tăng dần.',
    compactDiffRemoved: 'Tại mọi thời điểm, mỗi node trong Raft chỉ ở 1 trong 3 trạng thái: Follower, Candidate, hoặc Leader. Thời gian được chia thành các Nhiệm kỳ (Terms)...'
  },
  {
    id: 'note-3',
    text: 'Cơ chế Randomized Election Timeout (150ms-300ms) giải quyết triệt để xung đột chia phiếu (split vote) khi bầu Leader.',
    sourceSectionId: 'sec-2.3',
    sourceSectionNumber: '§2.3',
    sourceQuote: 'Cơ chế timeout ngẫu nhiên giúp hạn chế hiện tượng chia phiếu (split vote).',
    certaintyLevel: 'medium',
    certaintyScore: 82,
    included: true,
    compactDiffAdded: 'giải quyết triệt để xung đột chia phiếu (split vote) khi bầu Leader.',
    compactDiffRemoved: 'giúp hạn chế hiện tượng chia phiếu (split vote).'
  },
  {
    id: 'note-4',
    text: 'Paxos hoàn toàn không thể cài đặt được trên thực tế vì không có cơ chế Leader Election.',
    sourceSectionId: 'sec-1.2',
    sourceSectionNumber: '§1.2',
    sourceQuote: 'Multi-Paxos thiếu đi một cấu trúc trực quan về vai trò của Leader, khiến việc xử lý thay đổi cấu hình mạng và log compaction rất phức tạp.',
    certaintyLevel: 'low',
    certaintyScore: 58,
    included: false,
    compactDiffAdded: 'Paxos hoàn toàn không thể cài đặt được trên thực tế vì không có cơ chế Leader Election. [CẢNH BÁO: AI SUY DIỄN QUÁ ĐÀ]',
    compactDiffRemoved: 'Multi-Paxos thiếu đi một cấu trúc trực quan về vai trò của Leader, khiến việc xử lý thay đổi cấu hình mạng và log compaction rất phức tạp.'
  }
];

export const INITIAL_CANNED_FLASHCARDS: Flashcard[] = [
  {
    id: 'card-1',
    front: 'Ba trạng thái hoạt động của một node trong thuật toán Raft là gì?',
    back: 'Follower (người theo sau), Candidate (ứng viên tranh cử), và Leader (thủ lĩnh điều phối).',
    sourceSectionId: 'sec-2.2',
    sourceSectionNumber: '§2.2',
    sourceQuote: 'Tại mọi thời điểm, mỗi node trong Raft chỉ ở 1 trong 3 trạng thái: Follower, Candidate, hoặc Leader.',
    certaintyLevel: 'high',
    certaintyScore: 96
  },
  {
    id: 'card-2',
    front: 'Tại sao Raft sử dụng Randomized Election Timeout (thời gian chờ ngẫu nhiên 150ms-300ms)?',
    back: 'Để ngăn chặn tình trạng nhiều Follower cùng lúc trở thành Candidate dẫn đến chia đều số phiếu (split vote) và không thể chọn ra Leader.',
    sourceSectionId: 'sec-2.3',
    sourceSectionNumber: '§2.3',
    sourceQuote: 'Cơ chế timeout ngẫu nhiên giúp hạn chế hiện tượng chia phiếu (split vote).',
    certaintyLevel: 'high',
    certaintyScore: 91
  },
  {
    id: 'card-3',
    front: 'Điều kiện để một log entry trong Raft được coi là đã Commit?',
    back: 'Khi entry đó đã được sao chép thành công và xác nhận bởi đa số (majority/quorum > N/2) các node trong cụm.',
    sourceSectionId: 'sec-3.1',
    sourceSectionNumber: '§3.1',
    sourceQuote: 'Khi một entry được sao chép thành công trên đa số (majority) các node, Leader coi entry đó là đã Commit...',
    certaintyLevel: 'medium',
    certaintyScore: 84
  },
  {
    id: 'card-4',
    front: 'Raft và Paxos giải quyết bài toán Byzantine Fault Tolerance (node cố tình gian lận gửi dữ liệu sai)?',
    back: 'CẢNH BÁO AI: Không chính xác. Cả Raft và Paxos cổ điển chỉ xử lý Crash Fault-Tolerant (CFT), không xử lý Byzantine Fault Tolerance (BFT).',
    sourceSectionId: 'sec-1.1',
    sourceSectionNumber: '§1.1',
    sourceQuote: 'Nếu một số node bị crash hoặc mạng bị trễ/phân mảnh... (CFT model)',
    certaintyLevel: 'low',
    certaintyScore: 52
  }
];
