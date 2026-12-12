import { useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronRight,
  GraduationCap, Headphones, Heart, Home, Lightbulb, LockKeyhole,
  Pencil, Plus, RotateCcw, Save, ShieldCheck, Sparkles, Star,
  Trash2, Users, Volume2, X
} from "lucide-react";
import { initialTopics, schoolQuiz, schoolWords, type Topic } from "./data";

type View = "learn" | "parents" | "admin";
type Section = "Từ vựng" | "Nghe và nói" | "Bài hát" | "Trò chơi" | "Bài tập" | "Góc phụ huynh";

const sections: { name: Section; icon: string; description: string }[] = [
  { name: "Từ vựng", icon: "📚", description: "Học từ mới qua hình ảnh" },
  { name: "Nghe và nói", icon: "🎧", description: "Nghe và nhắc lại" },
  { name: "Bài hát", icon: "🎵", description: "Học qua âm nhạc" },
  { name: "Trò chơi", icon: "🎮", description: "Chơi và khám phá" },
  { name: "Bài tập", icon: "✏️", description: "Luyện tập nhẹ nhàng" },
  { name: "Góc phụ huynh", icon: "👨‍👩‍👧", description: "Bố mẹ cùng học với bé" }
];

const storageKey = "english-team-co-thuy-topics-v1";

function loadTopics(): Topic[] {
  try {
    const saved = window.localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) as Topic[] : initialTopics;
  } catch {
    return initialTopics;
  }
}

function speakEnglish(text: string): void {
  const speech = window.speechSynthesis;
  if (typeof speech === "undefined") {
    window.alert("Trình duyệt này chưa hỗ trợ đọc tiếng Anh. Bố mẹ có thể đọc mẫu cho bé nghe nhé!");
    return;
  }
  speech.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.82;
  speech.speak(utterance);
}

export default function App() {
  const [topics, setTopics] = useState<Topic[]>(loadTopics);
  const [view, setView] = useState<View>("learn");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [section, setSection] = useState<Section>("Từ vựng");
  const [newTitle, setNewTitle] = useState("");
  const [newEnglish, setNewEnglish] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [notice, setNotice] = useState("");
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const [finished, setFinished] = useState(false);

  const selectedTopic = useMemo(
    () => topics.find((topic) => topic.id === selectedId) ?? null,
    [topics, selectedId]
  );

  const score = schoolQuiz.reduce(
    (total, question, index) => total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  function saveTopics(next: Topic[]) {
    setTopics(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      setNotice("Đã lưu thay đổi trên trình duyệt này.");
    } catch {
      setNotice("Không thể lưu trên trình duyệt. Hãy thử lại.");
    }
  }

  function openTopic(topic: Topic) {
    setSelectedId(topic.id);
    setSection("Từ vựng");
    resetQuiz();
  }

  function resetQuiz() {
    setAnswers({});
    setChecked(false);
    setFinished(false);
  }

  function addTopic(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newTitle.trim()) {
      setNotice("Bạn hãy nhập tên chủ đề trước nhé.");
      return;
    }
    const nextId = Math.max(0, ...topics.map((topic) => topic.id)) + 1;
    const next = [...topics, {
      id: nextId,
      title: newTitle.trim(),
      english: newEnglish.trim() || "New Topic",
      emoji: "📘",
      description: "Chủ đề mới – giáo viên bổ sung nội dung bài học."
    }];
    saveTopics(next);
    setNewTitle("");
    setNewEnglish("");
  }

  function saveTopicName(id: number) {
    if (!editingTitle.trim()) return;
    saveTopics(topics.map((topic) => topic.id === id ? { ...topic, title: editingTitle.trim() } : topic));
    setEditingId(null);
    setEditingTitle("");
  }

  function deleteTopic(id: number) {
    const topic = topics.find((item) => item.id === id);
    if (!topic) return;
    if (!window.confirm("Bạn có chắc muốn xóa chủ đề " + topic.title + " khỏi danh sách trên trình duyệt này?")) return;
    saveTopics(topics.filter((item) => item.id !== id));
    if (selectedId === id) setSelectedId(null);
  }

  function chooseAnswer(index: number, answer: string) {
    if (checked) return;
    setAnswers((current) => ({ ...current, [index]: answer }));
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); setView("learn"); setSelectedId(null); }}>
          <span className="brand-mark">EN</span>
          <span className="brand-copy">
            <strong>LÀM QUEN TIẾNG ANH</strong>
            <small>CÙNG CÔ VÀ TRÒ · TEAM CÔ THÚY</small>
          </span>
        </a>
        <span className="school-chip"><GraduationCap size={16} /> MN NAM THANH MIỆN 1</span>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={15} /> HỌC VUI MỖI NGÀY</span>
            <h1>Hello, little friends!</h1>
            <p>Cùng cô và bố mẹ khám phá thế giới tiếng Anh qua hình ảnh, âm thanh và trò chơi nhé!</p>
            <div className="hero-tags">
              <span>🌈 Lớp 4 tuổi B2</span>
              <span>💙 Sky Blue</span>
              <span>⭐ Học mà chơi</span>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="sun">☀️</div>
            <div className="rainbow">🌈</div>
            <div className="school-emoji">🏫</div>
            <div className="cloud cloud-one">☁️</div>
            <div className="cloud cloud-two">☁️</div>
            <div className="hero-star">⭐</div>
          </div>
        </section>

        <nav className="main-nav" aria-label="Điều hướng chính">
          <button className={view === "learn" ? "nav-button active" : "nav-button"} onClick={() => { setView("learn"); setNotice(""); }}>
            <BookOpen size={18} /> Bé học
          </button>
          <button className={view === "parents" ? "nav-button active" : "nav-button"} onClick={() => { setView("parents"); setNotice(""); }}>
            <Heart size={18} /> Phụ huynh
          </button>
          <button className={view === "admin" ? "nav-button active" : "nav-button"} onClick={() => { setView("admin"); setNotice(""); }}>
            <ShieldCheck size={18} /> Quản trị mẫu
          </button>
        </nav>

        {view === "learn" && (
          <section className="content-section">
            {!selectedTopic ? (
              <>
                <div className="section-heading">
                  <div>
                    <span className="eyebrow blue"><Star size={14} /> CÙNG BÉ KHÁM PHÁ</span>
                    <h2>11 chủ đề học tập</h2>
                    <p>Chọn một chủ đề để bắt đầu hành trình tiếng Anh.</p>
                  </div>
                  <span className="count-pill">{topics.length} chủ đề</span>
                </div>
                <div className="topic-grid">
                  {topics.map((topic, index) => (
                    <button className="topic-card" key={topic.id} onClick={() => openTopic(topic)}>
                      <span className="topic-card-top">
                        <span className="topic-number">CHỦ ĐỀ {String(index + 1).padStart(2, "0")}</span>
                        <span className="topic-emoji">{topic.emoji}</span>
                      </span>
                      <strong>{topic.title}</strong>
                      <span className="topic-english">{topic.english}</span>
                      <span className="topic-description">{topic.description}</span>
                      <span className="topic-link">Khám phá <ArrowRight size={15} /></span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="topic-detail">
                <button className="back-link" onClick={() => setSelectedId(null)}><ArrowLeft size={17} /> Tất cả chủ đề</button>
                <div className="detail-heading">
                  <div className="detail-emoji">{selectedTopic.emoji}</div>
                  <div>
                    <span className="eyebrow blue">CHỦ ĐỀ HỌC TẬP</span>
                    <h2>{selectedTopic.title}</h2>
                    <p>{selectedTopic.english} · {selectedTopic.description}</p>
                  </div>
                </div>
                <div className="activity-tabs">
                  {sections.map((item) => (
                    <button key={item.name} className={section === item.name ? "activity-tab selected" : "activity-tab"} onClick={() => { setSection(item.name); resetQuiz(); }}>
                      <span>{item.icon}</span>{item.name}
                    </button>
                  ))}
                </div>
                <div className="activity-panel">
                  {selectedTopic.id === 1 && section === "Từ vựng" && (
                    <>
                      <div className="panel-heading"><div><h3>Let's learn!</h3><p>Bé nghe từ tiếng Anh và quan sát hình minh họa.</p></div><span className="panel-bubble">📚</span></div>
                      <div className="word-grid">
                        {schoolWords.map((word) => (
                          <article className="word-card" key={word.english}>
                            <span className="word-emoji">{word.emoji}</span>
                            <strong>{word.english}</strong>
                            <span>{word.vietnamese}</span>
                            <small>{word.pronunciation}</small>
                            <button className="sound-button" onClick={() => speakEnglish(word.english)}><Volume2 size={16} /> Nghe phát âm</button>
                          </article>
                        ))}
                      </div>
                    </>
                  )}

                  {selectedTopic.id === 1 && section === "Nghe và nói" && (
                    <div className="learning-card">
                      <span className="large-emoji">🗣️</span>
                      <h3>Listen and repeat!</h3>
                      <p className="english-phrase">Hello, teacher!</p>
                      <p>Xin chào cô giáo!</p>
                      <button className="primary-button" onClick={() => speakEnglish("Hello, teacher!") }><Volume2 size={18} /> Nghe câu mẫu</button>
                      <p className="parent-tip">Bố mẹ đọc mẫu chậm, khuyến khích bé nhắc lại; không yêu cầu bé phát âm hoàn hảo ngay lần đầu.</p>
                    </div>
                  )}

                  {selectedTopic.id === 1 && section === "Bài hát" && (
                    <div className="learning-card">
                      <span className="large-emoji">🎵</span>
                      <h3>Let's sing!</h3>
                      <p>Bố mẹ và cô có thể chọn bài hát chào hỏi tiếng Anh phù hợp độ tuổi, có bản quyền hoặc được phép sử dụng.</p>
                      <p className="parent-tip">Phiên bản đầu chưa tích hợp kho nhạc. Giáo viên có thể bổ sung đường dẫn hoặc tệp âm thanh được phép sử dụng ở giai đoạn quản trị học liệu.</p>
                    </div>
                  )}

                  {selectedTopic.id === 1 && (section === "Trò chơi" || section === "Bài tập") && (
                    <div className="quiz-card">
                      <div className="panel-heading"><div><h3>{section === "Trò chơi" ? "🎮 Bé chọn hình đúng" : "✏️ Bé luyện tập"}</h3><p>Chọn đáp án tiếng Anh đúng với hình minh họa.</p></div><span className="count-pill">3 câu</span></div>
                      {!finished ? (
                        <>
                          {schoolQuiz.map((question, index) => (
                            <div className="quiz-question" key={index}>
                              <div className="question-title"><span className="question-emoji">{question.emoji}</span><div><strong>Câu {index + 1}. {question.question}</strong><small>{question.vietnamese}</small></div></div>
                              <div className="answer-options">
                                {question.options.map((option) => (
                                  <button key={option} disabled={checked} className={answers[index] === option ? "answer-option chosen" : "answer-option"} onClick={() => chooseAnswer(index, option)}>{option}</button>
                                ))}
                              </div>
                              {checked && <p className={answers[index] === question.answer ? "answer-feedback correct" : "answer-feedback"}>{answers[index] === question.answer ? "🎉 Chính xác! " : "💛 Mình cùng thử lại nhé! "}{question.explanation}</p>}
                            </div>
                          ))}
                          {!checked ? (
                            <button className="primary-button full-button" disabled={Object.keys(answers).length !== schoolQuiz.length} onClick={() => setChecked(true)}>Kiểm tra kết quả</button>
                          ) : (
                            <button className="primary-button full-button" onClick={() => setFinished(true)}>Xem kết quả</button>
                          )}
                        </>
                      ) : (
                        <div className="quiz-result">
                          <span className="large-emoji">🏆</span>
                          <h3>Bé hoàn thành rồi!</h3>
                          <strong>{score}/{schoolQuiz.length} câu đúng</strong>
                          <p>Cô khen bé đã cố gắng học tập!</p>
                          <button className="secondary-button" onClick={resetQuiz}><RotateCcw size={16} /> Chơi lại</button>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedTopic.id === 1 && section === "Góc phụ huynh" && (
                    <div className="learning-card parent-guide">
                      <span className="large-emoji">👨‍👩‍👧</span>
                      <h3>Bố mẹ cùng bé học 5–7 phút</h3>
                      <ol>
                        <li>Chỉ vào hình trường học và đọc từ “School”.</li>
                        <li>Nhấn nút nghe phát âm để bé nghe mẫu.</li>
                        <li>Khuyến khích bé nhắc lại theo khả năng.</li>
                        <li>Tìm một quyển sách hoặc chiếc cặp thật trong nhà.</li>
                        <li>Khen ngợi nỗ lực của bé, không gây áp lực.</li>
                      </ol>
                      <div className="parent-tip"><strong>Lời thoại gợi ý:</strong> “Look! This is a book. Can you say book?” – Nhìn này, đây là quyển sách. Con nói book nhé!</div>
                    </div>
                  )}

                  {selectedTopic.id !== 1 && (
                    <div className="empty-learning">
                      <span className="large-emoji">{sections.find((item) => item.name === section)?.icon ?? "📘"}</span>
                      <h3>Nội dung đang được biên soạn</h3>
                      <p>Giáo viên sẽ bổ sung từ vựng, âm thanh, trò chơi và bài tập phù hợp với chủ đề này.</p>
                      <span className="status-note">Chủ đề đã có trong danh sách chương trình.</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>
        )}

        {view === "parents" && (
          <section className="content-section parent-page">
            <span className="eyebrow blue"><Heart size={14} /> GIA ĐÌNH CÙNG HỌC</span>
            <h2>Góc phụ huynh</h2>
            <p className="section-intro">Bố mẹ không cần giỏi tiếng Anh. Chỉ cần dành một chút thời gian vui vẻ cùng con mỗi ngày.</p>
            <div className="parent-grid">
              <article className="info-card"><span>⏰</span><h3>5–10 phút mỗi ngày</h3><p>Chia thành hoạt động ngắn, dừng lại khi bé mệt hoặc mất hứng thú.</p></article>
              <article className="info-card"><span>👂</span><h3>Nghe trước, nói sau</h3><p>Cho bé nghe từ và câu mẫu nhiều lần, khuyến khích bé nhắc lại tự nhiên.</p></article>
              <article className="info-card"><span>🎲</span><h3>Học qua đồ vật thật</h3><p>Dùng đồ vật quen thuộc trong nhà để bé nhận biết và gọi tên.</p></article>
              <article className="info-card"><span>💛</span><h3>Động viên nhẹ nhàng</h3><p>Khen sự cố gắng, không so sánh bé với bạn khác và không ép học thuộc.</p></article>
            </div>
            <div className="learning-card">
              <h3>Mẫu hội thoại cùng bé</h3>
              <p><strong>Parent:</strong> What is this? – Đây là gì?</p>
              <p><strong>Child:</strong> A book! – Quyển sách ạ!</p>
              <p><strong>Parent:</strong> Very good! – Giỏi quá!</p>
              <button className="primary-button" onClick={() => speakEnglish("What is this? A book! Very good!") }><Volume2 size={17} /> Nghe câu mẫu</button>
            </div>
          </section>
        )}

        {view === "admin" && (
          <section className="content-section admin-page">
            <span className="eyebrow blue"><ShieldCheck size={14} /> KHU VỰC GIÁO VIÊN</span>
            <h2>Quản trị nội dung mẫu</h2>
            <div className="notice-box"><LockKeyhole size={19} /><p><strong>Chưa phải trang quản trị bảo mật.</strong> Đây là bản thử nghiệm frontend. Thay đổi chỉ lưu trên trình duyệt hiện tại, chưa đồng bộ cho phụ huynh hoặc thiết bị khác. Không nhập thông tin cá nhân của trẻ.</p></div>
            <form className="admin-form" onSubmit={addTopic}>
              <h3><Plus size={18} /> Thêm chủ đề</h3>
              <label>Tên chủ đề tiếng Việt<input value={newTitle} onChange={(event) => setNewTitle(event.target.value)} placeholder="Ví dụ: Đồ chơi của bé" /></label>
              <label>Tên chủ đề tiếng Anh<input value={newEnglish} onChange={(event) => setNewEnglish(event.target.value)} placeholder="Ví dụ: My Toys" /></label>
              <button className="primary-button" type="submit"><Save size={17} /> Lưu bản nháp trên thiết bị</button>
            </form>
            <div className="admin-list">
              <h3>Danh sách chủ đề ({topics.length})</h3>
              {topics.map((topic) => (
                <div className="admin-row" key={topic.id}>
                  <span className="admin-topic-emoji">{topic.emoji}</span>
                  {editingId === topic.id ? (
                    <input className="edit-input" value={editingTitle} onChange={(event) => setEditingTitle(event.target.value)} aria-label="Tên chủ đề mới" />
                  ) : (
                    <span className="admin-topic-name">{topic.title}</span>
                  )}
                  {editingId === topic.id ? (
                    <button className="icon-button" aria-label="Lưu tên chủ đề" onClick={() => saveTopicName(topic.id)}><Save size={17}/></button>
                  ) : (
                    <button className="icon-button" aria-label="Sửa tên chủ đề" onClick={() => { setEditingId(topic.id); setEditingTitle(topic.title); }}><Pencil size={17}/></button>
                  )}
                  <button className="icon-button danger" aria-label="Xóa chủ đề" onClick={() => deleteTopic(topic.id)}><Trash2 size={17}/></button>
                </div>
              ))}
            </div>
            {notice && <p className="inline-notice"><CheckCircle2 size={16}/>{notice}</p>}
            <button className="secondary-button" onClick={() => { saveTopics(initialTopics); setEditingId(null); setNotice("Đã khôi phục danh sách 11 chủ đề mẫu trên thiết bị."); }}><RotateCcw size={16}/> Khôi phục 11 chủ đề ban đầu</button>
          </section>
        )}
      </main>

      <footer className="footer">
        <div className="footer-mark">💙</div>
        <strong>LÀM QUEN TIẾNG ANH CÙNG CÔ VÀ TRÒ</strong>
        <span>Lớp 4 tuổi B2 · MN Nam Thanh Miện 1 · Team cô Thúy</span>
        <small>Học vui mỗi ngày – Bé tự tin khám phá thế giới!</small>
      </footer>
    </div>
  );
}
