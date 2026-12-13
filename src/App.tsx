import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ExternalLink, GraduationCap,
  Heart, Headphones, LockKeyhole, Pencil, Plus, RotateCcw, Save,
  ShieldCheck, Sparkles, Star, Trash2, Volume2, Users, Music,
  Target, Gamepad2, Lightbulb, Home
} from "lucide-react";
import { initialTopics, topicContent, type Topic, type QuizQuestion, type SongResource } from "./data";

type View = "learn" | "parents" | "admin";
type Section = "Từ vựng" | "Nghe và nói" | "Bài hát" | "Trò chơi" | "Bài tập" | "Góc phụ huynh";

const sections: { name: Section; icon: string; description: string }[] = [
  { name: "Từ vựng", icon: "📚", description: "Học từ mới qua hình ảnh" },
  { name: "Nghe và nói", icon: "🎧", description: "Nghe câu mẫu và luyện nói" },
  { name: "Bài hát", icon: "🎵", description: "Nghe nhạc, hát theo và vận động" },
  { name: "Trò chơi", icon: "🎮", description: "Chơi và khám phá" },
  { name: "Bài tập", icon: "✏️", description: "Luyện tập nhẹ nhàng" },
  { name: "Góc phụ huynh", icon: "👨‍👩‍👧", description: "Bố mẹ cùng học với bé" }
];

const storageKey = "english-team-co-thuy-topics-v1";
const illustrationSprite = "./assets/illustrations.svg";

function slugify(value: string): string {
  return value.toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function Illustration({ symbol, className, label }: { symbol: string; className: string; label: string }) {
  return (
    <svg className={className} viewBox="0 0 240 180" role="img" aria-label={label}>
      <use href={`${illustrationSprite}#${symbol}`} />
    </svg>
  );
}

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
  utterance.rate = 0.78;
  speech.speak(utterance);
}

function audioPathFor(topicId: number, kind: "words" | "phrases", text: string): string {
  return `./assets/audio/topic-${topicId}/${kind}/${slugify(text)}.mp3`;
}

function vocabularyImagePath(topicId: number, text: string): string {
  return `./assets/vocabulary/topic-${topicId}/${slugify(text)}.webp`;
}

function playLearningAudio(text: string, path: string): void {
  // Use a recorded MP3 when the team uploads one; otherwise use the free browser voice.
  void fetch(path, { method: "HEAD" })
    .then((response) => {
      if (!response.ok) {
        speakEnglish(text);
        return;
      }
      const player = new Audio(path);
      void player.play().catch(() => speakEnglish(text));
    })
    .catch(() => speakEnglish(text));
}

function SongCard({ song }: { song: SongResource }) {
  const [audioAvailable, setAudioAvailable] = useState<boolean | null>(null);
  const [videoAvailable, setVideoAvailable] = useState<boolean | null>(null);
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(song.audioPath, { method: "HEAD" }).then((response) => response.ok).catch(() => false),
      fetch(song.videoPath, { method: "HEAD" }).then((response) => response.ok).catch(() => false)
    ]).then(([hasAudio, hasVideo]) => {
      if (active) {
        setAudioAvailable(hasAudio);
        setVideoAvailable(hasVideo);
      }
    });
    return () => { active = false; };
  }, [song.audioPath, song.videoPath]);

  const currentLine = song.lyrics[lineIndex];

  return (
    <article className="original-song-card">
      <div className="original-song-heading">
        <span className="song-cover-art">🎵</span>
        <div className="original-song-title">
          <span className="eyebrow blue">KHO BÀI HÁT · TEAM CÔ THÚY</span>
          <h3>{song.title}</h3>
          <p>{song.note}</p>
          <small>{song.duration} · {song.language}</small>
        </div>
      </div>

      {videoAvailable ? (
        <div className="local-song-player song-video-player">
          <div><strong>🎵 Xem và nghe bài hát của lớp</strong><small>Video minh họa và âm thanh được phát trực tiếp trong ứng dụng.</small></div>
          <video controls playsInline preload="metadata" poster={song.posterPath}>
            <source src={song.videoPath} type="video/mp4"/>
            Trình duyệt chưa hỗ trợ phát video.
          </video>
        </div>
      ) : audioAvailable ? (
        <div className="local-song-player">
          <div><strong>🎵 Nghe bài hát của lớp</strong><small>Phát trực tiếp file MP3 đã được đưa lên website.</small></div>
          <audio controls preload="none" src={song.audioPath}>
            Trình duyệt chưa hỗ trợ phát âm thanh.
          </audio>
          <span className="song-status-pill">Video minh họa đang cập nhật</span>
        </div>
      ) : song.youtubeVideoId ? (
        <div className="local-song-player youtube-song-player">
          <div>
            <strong>▶ Video bài hát tham khảo</strong>
            <small>{song.youtubeTitle} · {song.youtubeChannel}</small>
            {song.youtubeNote && <small>{song.youtubeNote}</small>}
          </div>
          <div className="youtube-song-embed">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${song.youtubeVideoId}`}
              title={song.youtubeTitle || song.title}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <a className="youtube-fallback-link" href={song.youtubeUrl} target="_blank" rel="noreferrer">
            Nếu video không phát, mở trên YouTube <ExternalLink size={14}/>
          </a>
        </div>
      ) : song.sunoEmbedUrl ? (
        <div className="local-song-player suno-song-player">
          <div>
            <strong>🎵 Bài hát do Team cô Thúy tạo</strong>
            <small>Trình phát Suno nhúng trực tiếp · không cần tải MP3 hoặc công khai trên hồ sơ.</small>
          </div>
          <div className="suno-song-embed">
            <iframe
              src={song.sunoEmbedUrl}
              title={song.title}
              loading="lazy"
              allow="autoplay; encrypted-media"
            />
          </div>
          <a className="youtube-fallback-link" href={song.sunoUrl} target="_blank" rel="noreferrer">
            Nếu trình phát không mở, nghe trên Suno <ExternalLink size={14}/>
          </a>
        </div>
      ) : song.sunoUrl ? (
        <div className="song-production-status">
          <Headphones size={20}/>
          <div>
            <strong>Bài hát gốc của Team cô Thúy đã được tạo</strong>
            <p>Trình phát đang được cập nhật. Cô có thể mở bản nhạc trong tài khoản Suno.</p>
            <a href={song.sunoUrl} target="_blank" rel="noreferrer">Mở bài hát trên Suno <ExternalLink size={13}/></a>
          </div>
          <span className="song-status-pill">Đang cập nhật</span>
        </div>
      ) : (
        <div className="song-production-status">
          <Headphones size={20}/>
          <div>
            <strong>Học liệu âm thanh đang được cập nhật</strong>
            <p>Bài hát sẽ xuất hiện tại đây sau khi có file MP3.</p>
          </div>
          <span className="song-status-pill">Đang cập nhật</span>
        </div>
      )}

      <div className="song-lyrics-heading">
        <div><strong>Sing along – Hát theo lời</strong><small>Tiếng Anh kèm nghĩa tiếng Việt</small></div>
        <button className="sound-button" onClick={() => speakEnglish(song.lyrics.map(line => line.english).join(" "))}>
          <Volume2 size={15}/> Nghe lời mẫu
        </button>
      </div>
      <div className="song-lyrics-list">
        {song.lyrics.map((line, index) => (
          <button
            className={index === lineIndex ? "song-lyric-line active" : "song-lyric-line"}
            key={index}
            onClick={() => { setLineIndex(index); speakEnglish(line.english); }}
          >
            <span className="song-line-number">{index + 1}</span>
            <span><strong>{line.english}</strong><small>{line.vietnamese}</small></span>
            <Volume2 size={15}/>
          </button>
        ))}
      </div>
      <div className="song-follow-line">
        <div>
          <small>CÂU LUYỆN HÁT</small>
          <strong>{currentLine?.english}</strong>
          <span>{currentLine?.vietnamese}</span>
        </div>
        <button className="primary-button" onClick={() => {
          const next = (lineIndex + 1) % song.lyrics.length;
          setLineIndex(next);
          speakEnglish(song.lyrics[next].english);
        }}>Câu tiếp theo <ArrowRight size={15}/></button>
      </div>
      <div className="song-movements">
        <strong>💃 Vận động minh họa</strong>
        <ol>{song.movements.map((movement, index) => <li key={index}>{movement}</li>)}</ol>
      </div>
    </article>
  );
}

function QuizActivity({
  title,
  intro,
  questions,
  onSpeak
}: {
  title: string;
  intro: string;
  questions: QuizQuestion[];
  onSpeak: (text: string) => void;
}) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const [finished, setFinished] = useState(false);
  const score = questions.reduce(
    (total, question, index) => total + (answers[index] === question.answer ? 1 : 0),
    0
  );

  function reset() {
    setAnswers({});
    setChecked(false);
    setFinished(false);
  }

  return (
    <div className="quiz-card">
      <div className="panel-heading">
        <div><h3>{title}</h3><p>{intro}</p></div>
        <span className="count-pill">{questions.length} câu</span>
      </div>
      {!finished ? (
        <>
          {questions.map((question, index) => (
            <div className="quiz-question" key={index}>
              <div className="question-title">
                <span className="question-emoji">{question.emoji}</span>
                <div>
                  <strong>Câu {index + 1}. {question.question}</strong>
                  <small>{question.vietnamese}</small>
                </div>
                <button className="icon-button question-sound" aria-label="Nghe câu hỏi" onClick={() => onSpeak(question.question)}>
                  <Volume2 size={16}/>
                </button>
              </div>
              <div className="answer-options">
                {question.options.map((option) => (
                  <button
                    key={option}
                    disabled={checked}
                    className={answers[index] === option ? "answer-option chosen" : "answer-option"}
                    onClick={() => setAnswers((current) => ({ ...current, [index]: option }))}
                  >
                    {option}
                  </button>
                ))}
              </div>
              {checked && (
                <p className={answers[index] === question.answer ? "answer-feedback correct" : "answer-feedback"}>
                  {answers[index] === question.answer ? "🎉 Chính xác! " : "💛 Mình cùng nhớ lại nhé! "}
                  {question.explanation}
                </p>
              )}
            </div>
          ))}
          {!checked ? (
            <button className="primary-button full-button" disabled={Object.keys(answers).length !== questions.length} onClick={() => setChecked(true)}>
              <CheckCircle2 size={17}/> Kiểm tra đáp án
            </button>
          ) : (
            <button className="primary-button full-button" onClick={() => setFinished(true)}>Xem kết quả</button>
          )}
        </>
      ) : (
        <div className="quiz-result">
          <span className="large-emoji">🏆</span>
          <h3>Bé hoàn thành rồi!</h3>
          <strong>{score}/{questions.length} câu đúng</strong>
          <p>{score === questions.length ? "Tuyệt vời! Bé đã trả lời đúng tất cả." : "Cô khen bé đã cố gắng. Mình có thể chơi lại nhé!"}</p>
          <button className="secondary-button" onClick={reset}><RotateCcw size={16}/> Chơi lại</button>
        </div>
      )}
    </div>
  );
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

  const selectedTopic = useMemo(
    () => topics.find((topic) => topic.id === selectedId) ?? null,
    [topics, selectedId]
  );
  const learning = selectedTopic ? topicContent[selectedTopic.id] : undefined;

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
  }

  function addTopic(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newTitle.trim()) {
      setNotice("Bạn hãy nhập tên chủ đề trước nhé.");
      return;
    }
    const nextId = Math.max(0, ...topics.map((topic) => topic.id)) + 1;
    saveTopics([...topics, {
      id: nextId,
      title: newTitle.trim(),
      english: newEnglish.trim() || "New Topic",
      emoji: "📘",
      description: "Chủ đề mới – giáo viên bổ sung nội dung bài học."
    }]);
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
        <span className="school-chip"><GraduationCap size={16}/> MN NAM THANH MIỆN 1</span>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={15}/> HỌC VUI MỖI NGÀY</span>
            <h1>Hello, little friends!</h1>
            <p>Cùng cô và bố mẹ khám phá thế giới tiếng Anh qua hình ảnh, âm thanh và trò chơi nhé!</p>
            <div className="hero-tags">
              <span>🌈 Lớp 4 tuổi B2</span>
              <span>💙 Sky Blue</span>
              <span>⭐ Học mà chơi</span>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="sun">☀️</div><div className="rainbow">🌈</div>
            <div className="school-emoji">🏫</div>
            <div className="cloud cloud-one">☁️</div><div className="cloud cloud-two">☁️</div>
            <div className="hero-star">⭐</div>
          </div>
        </section>

        <nav className="main-nav" aria-label="Điều hướng chính">
          <button className={view === "learn" ? "nav-button active" : "nav-button"} onClick={() => { setView("learn"); setNotice(""); }}>
            <BookOpen size={18}/> Bé học
          </button>
          <button className={view === "parents" ? "nav-button active" : "nav-button"} onClick={() => { setView("parents"); setNotice(""); }}>
            <Heart size={18}/> Phụ huynh
          </button>
          <button className={view === "admin" ? "nav-button active" : "nav-button"} onClick={() => { setView("admin"); setNotice(""); }}>
            <ShieldCheck size={18}/> Quản trị mẫu
          </button>
        </nav>

        {view === "learn" && (
          <section className="content-section">
            {!selectedTopic ? (
              <>
                <div className="section-heading">
                  <div>
                    <span className="eyebrow blue"><Star size={14}/> CÙNG BÉ KHÁM PHÁ</span>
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
                        <Illustration symbol={`topic-${topic.id}`} className="topic-illustration" label={topic.title} />
                      </span>
                      <strong>{topic.title}</strong>
                      <span className="topic-english">{topic.english}</span>
                      <span className="topic-description">{topic.description}</span>
                      <span className="topic-link">Khám phá <ArrowRight size={15}/></span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="topic-detail">
                <button className="back-link" onClick={() => setSelectedId(null)}><ArrowLeft size={17}/> Tất cả chủ đề</button>
                <div className="detail-heading">
                  <Illustration symbol={`topic-${selectedTopic.id}`} className="detail-illustration" label={selectedTopic.title} />
                  <div>
                    <span className="eyebrow blue">CHỦ ĐỀ HỌC TẬP</span>
                    <h2>{selectedTopic.title}</h2>
                    <p>{selectedTopic.english} · {selectedTopic.description}</p>
                  </div>
                </div>

                {learning && (
                  <div className="goal-strip">
                    <Target size={19}/>
                    <div><strong>Mục tiêu bé cần đạt</strong><p>{learning.goal}</p></div>
                  </div>
                )}

                <div className="activity-tabs">
                  {sections.map((item) => (
                    <button key={item.name} className={section === item.name ? "activity-tab selected" : "activity-tab"} onClick={() => setSection(item.name)}>
                      <span>{item.icon}</span>{item.name}
                    </button>
                  ))}
                </div>

                <div className="activity-panel">
                  {!learning ? (
                    <div className="empty-learning">
                      <span className="large-emoji">📘</span>
                      <h3>Chủ đề mới đang chờ biên soạn</h3>
                      <p>Giáo viên có thể bổ sung học liệu cho chủ đề mới trong phiên bản quản trị tiếp theo.</p>
                    </div>
                  ) : (
                    <>
                      {section === "Từ vựng" && (
                        <>
                          <div className="panel-heading">
                            <div><h3>Let's learn!</h3><p>Bé quan sát hình, nghe từ và nhắc lại theo khả năng.</p></div>
                            <span className="panel-bubble">📚</span>
                          </div>
                          <div className="word-grid">
                            {learning.words.map((word) => (
                              <article className="word-card" key={word.english}>
                                <div className="word-image-wrap">
                                  <span className="word-image-fallback" aria-hidden="true">{word.emoji}</span>
                                  <img
                                    className="word-image"
                                    src={vocabularyImagePath(selectedTopic.id, word.english)}
                                    alt={word.vietnamese}
                                    loading="lazy"
                                    onError={(event) => { event.currentTarget.style.display = "none"; }}
                                  />
                                </div>
                                <strong>{word.english}</strong>
                                <span>{word.vietnamese}</span>
                                <small>{word.pronunciation}</small>
                                <button className="sound-button" onClick={() => playLearningAudio(word.english, audioPathFor(selectedTopic.id, "words", word.english))}><Volume2 size={16}/> Nghe phát âm</button>
                              </article>
                            ))}
                          </div>
                        </>
                      )}

                      {section === "Nghe và nói" && (
                        <>
                          <div className="panel-heading">
                            <div><h3>Listen & speak!</h3><p>Nghe câu mẫu ngắn, hiểu nghĩa rồi cùng bé luyện nói.</p></div>
                            <span className="panel-bubble">🎧</span>
                          </div>
                          <div className="phrase-grid">
                            {learning.phrases.map((phrase, index) => (
                              <article className="phrase-card" key={phrase.english}>
                                <span className="phrase-number">CÂU {index + 1}</span>
                                <strong>{phrase.english}</strong>
                                <span>{phrase.vietnamese}</span>
                                <button className="sound-button" onClick={() => playLearningAudio(phrase.english, audioPathFor(selectedTopic.id, "phrases", phrase.english))}><Volume2 size={16}/> Nghe câu mẫu</button>
                              </article>
                            ))}
                          </div>
                          <div className="parent-tip"><strong>Mẹo luyện nói:</strong> Người lớn đọc mẫu chậm, rõ; mời bé nhắc lại khi bé sẵn sàng. Không yêu cầu bé phát âm hoàn hảo.</div>
                        </>
                      )}

                      {section === "Bài hát" && (
                        <div className="songs-section">
                          <div className="song-library-intro">
                            <span className="large-emoji">🎶</span>
                            <div>
                              <span className="eyebrow blue">ÂM NHẠC NGUYÊN BẢN CỦA LỚP</span>
                              <h3>Let's sing together!</h3>
                              <p>Mỗi chủ đề có một bài hát riêng, lời tiếng Anh, nghĩa tiếng Việt và động tác để bé hát cùng cô, cùng bố mẹ.</p>
                            </div>
                          </div>
                          {learning.songs.map((song) => <SongCard song={song} key={song.title}/>)}
                          <details className="chant-details">
                            <summary>Hoạt động vè bổ trợ – cô đọc mẫu</summary>
                            <div className="chant-card">
                              <span className="large-emoji">👏</span>
                              <span className="eyebrow blue">HOẠT ĐỘNG BỔ TRỢ</span>
                              <h3>Let's chant and move!</h3>
                              <p className="chant-note">Vè là hoạt động phụ sau bài hát; cô có thể đọc theo nhịp để bé vỗ tay và vận động.</p>
                              <div className="chant-lines">
                                {learning.chant.map((line, index) => <p key={index}>{line}</p>)}
                              </div>
                              <button className="primary-button" onClick={() => speakEnglish(learning.chant.join(" "))}><Volume2 size={17}/> Nghe cô đọc vè</button>
                            </div>
                          </details>
                        </div>
                      )}

                      {section === "Trò chơi" && (
                        <QuizActivity
                          title="🎮 Bé chọn đáp án thật nhanh"
                          intro="Quan sát hình, nghe câu hỏi và chọn từ tiếng Anh phù hợp."
                          questions={learning.game}
                          onSpeak={speakEnglish}
                        />
                      )}

                      {section === "Bài tập" && (
                        <QuizActivity
                          title="✏️ Bé cùng ôn tập"
                          intro="Bé chọn đáp án phù hợp. Bố mẹ có thể đọc câu hỏi tiếng Anh và giải thích bằng tiếng Việt."
                          questions={learning.practice}
                          onSpeak={speakEnglish}
                        />
                      )}

                      {section === "Góc phụ huynh" && (
                        <div className="learning-card parent-guide">
                          <span className="large-emoji">👨‍👩‍👧</span>
                          <h3>Bố mẹ cùng bé học 5–7 phút</h3>
                          <p>Không cần giỏi tiếng Anh. Bố mẹ chỉ cần nghe mẫu cùng bé, chỉ vào hình và khuyến khích bé trả lời.</p>
                          <ol>
                            {learning.parentSteps.map((step, index) => <li key={index}>{step}</li>)}
                          </ol>
                          <div className="parent-tip">
                            <strong>Lời thoại gợi ý:</strong><br/>
                            {learning.parentPrompt.english}<br/>
                            <span>{learning.parentPrompt.vietnamese}</span>
                          </div>
                          <button className="primary-button" onClick={() => speakEnglish(learning.parentPrompt.english)}><Volume2 size={17}/> Nghe lời thoại mẫu</button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}
          </section>
        )}

        {view === "parents" && (
          <section className="content-section parent-page">
            <span className="eyebrow blue"><Heart size={14}/> GIA ĐÌNH CÙNG HỌC</span>
            <h2>Góc phụ huynh</h2>
            <p className="section-intro">Bố mẹ không cần giỏi tiếng Anh. Chỉ cần dành một chút thời gian vui vẻ cùng con mỗi ngày.</p>
            <div className="parent-grid">
              <article className="info-card"><span>⏰</span><h3>5–10 phút mỗi ngày</h3><p>Chia thành hoạt động ngắn, dừng lại khi bé mệt hoặc mất hứng thú.</p></article>
              <article className="info-card"><span>👂</span><h3>Nghe trước, nói sau</h3><p>Cho bé nghe từ và câu mẫu nhiều lần, khuyến khích bé nhắc lại tự nhiên.</p></article>
              <article className="info-card"><span>🎲</span><h3>Học qua đồ vật thật</h3><p>Dùng đồ vật quen thuộc trong nhà để bé nhận biết và gọi tên.</p></article>
              <article className="info-card"><span>💛</span><h3>Động viên nhẹ nhàng</h3><p>Khen sự cố gắng, không so sánh bé với bạn khác và không ép học thuộc.</p></article>
            </div>
            <div className="parent-topic-list">
              <h3>Gợi ý đồng hành theo 11 chủ đề</h3>
              {initialTopics.map((topic) => {
                const content = topicContent[topic.id];
                return (
                  <article className="parent-topic-card" key={topic.id}>
                    <span className="topic-emoji">{topic.emoji}</span>
                    <div><strong>{topic.title}</strong><p>{content.parentSteps[0]}</p></div>
                    <button className="icon-button" aria-label="Nghe câu mẫu" onClick={() => speakEnglish(content.parentPrompt.english)}><Volume2 size={16}/></button>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {view === "admin" && (
          <section className="content-section admin-page">
            <span className="eyebrow blue"><ShieldCheck size={14}/> KHU VỰC GIÁO VIÊN</span>
            <h2>Quản trị nội dung mẫu</h2>
            <section className="asset-library-panel">
              <div className="asset-library-heading">
                <div>
                  <span className="eyebrow blue">THƯ VIỆN HỌC LIỆU</span>
                  <h3>Kho hình ảnh và âm thanh</h3>
                  <p>Học liệu minh họa riêng cho 11 chủ đề của lớp 4 tuổi B2.</p>
                </div>
                <span className="count-pill">Bản 1</span>
              </div>
              <div className="asset-metrics">
                <div className="asset-metric">
                  <Illustration symbol="topic-1" className="asset-metric-image" label="Ảnh bìa chủ đề"/>
                  <strong>11</strong><span>Ảnh bìa chủ đề</span>
                </div>
                <div className="asset-metric">
                  <Illustration symbol="word-1-school" className="asset-metric-image" label="Thẻ từ vựng"/>
                  <strong>55</strong><span>Hình từ vựng</span>
                </div>
                <div className="asset-metric">
                  <span className="asset-audio-icon">🎧</span>
                  <strong>88</strong><span>Kịch bản âm thanh</span>
                </div>
              </div>
              <div className="asset-library-topic-grid">
                {initialTopics.map((topic) => (
                  <button className="asset-library-topic" key={topic.id} onClick={() => { setView("learn"); openTopic(topic); }}>
                    <Illustration symbol={`topic-${topic.id}`} className="asset-library-topic-image" label={topic.title}/>
                    <span><strong>{topic.title}</strong><small>{topicContent[topic.id]?.words.length ?? 0} hình từ vựng · {topicContent[topic.id]?.phrases.length ?? 0} câu mẫu</small></span>
                    <ArrowRight size={15}/>
                  </button>
                ))}
              </div>
              <div className="asset-audio-status">
                <Volume2 size={18}/>
                <div><strong>Âm thanh phát âm</strong><p>Đã chuẩn bị 88 file MP3 phát âm tổng hợp (55 từ và 33 câu), được tạo tự động khi xuất bản ứng dụng. Nếu MP3 không tải được, ứng dụng sẽ dùng giọng đọc tiếng Anh của trình duyệt.</p></div>
                <button className="secondary-button" onClick={() => speakEnglish("Hello, little friends! Welcome to English class.")}>Nghe thử</button>
              </div>
            </section>
            <div className="notice-box"><LockKeyhole size={19}/><p><strong>Đây chưa phải trang quản trị bảo mật.</strong> Phiên bản này lưu thay đổi chủ đề trên trình duyệt hiện tại, chưa đồng bộ giữa giáo viên và phụ huynh. Không nhập thông tin cá nhân của trẻ.</p></div>
            <form className="admin-form" onSubmit={addTopic}>
              <h3><Plus size={18}/> Thêm chủ đề</h3>
              <label>Tên chủ đề tiếng Việt<input value={newTitle} onChange={(event) => setNewTitle(event.target.value)} placeholder="Ví dụ: Đồ chơi của bé"/></label>
              <label>Tên chủ đề tiếng Anh<input value={newEnglish} onChange={(event) => setNewEnglish(event.target.value)} placeholder="Ví dụ: My Toys"/></label>
              <button className="primary-button" type="submit"><Save size={17}/> Lưu bản nháp trên thiết bị</button>
            </form>
            <div className="admin-list">
              <h3>Danh sách chủ đề ({topics.length})</h3>
              {topics.map((topic) => (
                <div className="admin-row" key={topic.id}>
                  <span className="admin-topic-emoji">{topic.emoji}</span>
                  {editingId === topic.id ? (
                    <input className="edit-input" value={editingTitle} onChange={(event) => setEditingTitle(event.target.value)} aria-label="Tên chủ đề mới"/>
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
            <button className="secondary-button" onClick={() => { saveTopics(initialTopics); setEditingId(null); setNotice("Đã khôi phục danh sách 11 chủ đề ban đầu trên thiết bị."); }}><RotateCcw size={16}/> Khôi phục 11 chủ đề ban đầu</button>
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
