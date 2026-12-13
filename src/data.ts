export type Topic = {
  id: number;
  title: string;
  english: string;
  emoji: string;
  description: string;
};

export type VocabularyItem = {
  english: string;
  vietnamese: string;
  emoji: string;
  pronunciation: string;
};

export type Phrase = {
  english: string;
  vietnamese: string;
};

export type QuizQuestion = {
  question: string;
  vietnamese: string;
  emoji: string;
  options: string[];
  answer: string;
  explanation: string;
};

export type SongLyricLine = { english: string; vietnamese: string; };
export type SongResource = {
  title: string;
  artist: string;
  language: string;
  note: string;
  audioPath: string;
  videoPath: string;
  posterPath: string;
  duration: string;
  youtubeVideoId?: string;
  youtubeUrl?: string;
  youtubeTitle?: string;
  youtubeChannel?: string;
  sunoUrl?: string;
  sunoEmbedUrl?: string;
  sunoVisibility?: "private" | "public";
  youtubeNote?: string;
  lyrics: SongLyricLine[];
  movements: string[];
};

export type TopicLearningContent = {
  goal: string;
  songs: SongResource[];
  words: VocabularyItem[];
  phrases: Phrase[];
  chant: string[];
  game: QuizQuestion[];
  practice: QuizQuestion[];
  parentSteps: string[];
  parentPrompt: Phrase;
};

export const initialTopics: Topic[] = [
  { id: 1, title: "Trường mầm non", english: "My Kindergarten", emoji: "🏫", description: "Bé khám phá lớp học, cô giáo, bạn bè và đồ dùng học tập." },
  { id: 2, title: "Bản thân bé", english: "About Me", emoji: "👧", description: "Bé làm quen với tên gọi, các bộ phận cơ thể và cảm xúc." },
  { id: 3, title: "Gia đình bé", english: "My Family", emoji: "👨‍👩‍👧", description: "Bé gọi tên những người thân yêu trong gia đình." },
  { id: 4, title: "Nghề nghiệp", english: "Jobs", emoji: "👩‍⚕️", description: "Bé nhận biết một số nghề nghiệp quen thuộc." },
  { id: 5, title: "Động vật", english: "Animals", emoji: "🐘", description: "Bé khám phá các con vật gần gũi." },
  { id: 6, title: "Thực vật", english: "Plants", emoji: "🌻", description: "Bé tìm hiểu cây xanh, hoa và một số loại quả." },
  { id: 7, title: "Giao thông", english: "Transport", emoji: "🚗", description: "Bé làm quen với phương tiện giao thông quen thuộc." },
  { id: 8, title: "Tết", english: "Tet Holiday", emoji: "🧧", description: "Bé khám phá hình ảnh và hoạt động ngày Tết Việt Nam." },
  { id: 9, title: "Hiện tượng tự nhiên", english: "Weather and Nature", emoji: "🌦️", description: "Bé nhận biết nắng, mưa, gió, mây và cầu vồng." },
  { id: 10, title: "Quê hương, đất nước, Bác Hồ", english: "My Homeland and Vietnam", emoji: "🇻🇳", description: "Bé làm quen với Việt Nam, quê hương và Bác Hồ." },
  { id: 11, title: "Trường tiểu học", english: "My Primary School", emoji: "🎒", description: "Bé làm quen với trường tiểu học và đồ dùng học tập." }
];

export const topicContent: Record<number, TopicLearningContent> = {
  1: {
    songs: [{"title":"Hello, My School!","artist":"Team cô Thúy – bản nhạc tự tạo","language":"English","duration":"1 phút 15 giây","note":"Bài hát chào cô, chào bạn và thể hiện tình yêu trường mầm non.","audioPath":"./assets/music/song-01-hello-my-school.mp3","videoPath":"./assets/music/videos/song-01-hello-my-school.mp4","posterPath":"./assets/music/covers/song-01-hello-my-school.jpg","sunoUrl":"https://suno.com/song/35114d92-b487-4410-b872-9397418019ca","sunoVisibility":"private","sunoEmbedUrl":"https://suno.com/embed/35114d92-b487-4410-b872-9397418019ca","lyrics":[{"english":"Hello, my school.","vietnamese":"Xin chào ngôi trường của con."},{"english":"Hello, my school.","vietnamese":"Xin chào ngôi trường của con."},{"english":"Here I am.","vietnamese":"Con đã đến đây."},{"english":"Here I am.","vietnamese":"Con đã đến đây."},{"english":"We learn together.","vietnamese":"Chúng mình cùng học."},{"english":"We learn together.","vietnamese":"Chúng mình cùng học."},{"english":"Sing and play.","vietnamese":"Cùng hát và vui chơi."},{"english":"Sing and play.","vietnamese":"Cùng hát và vui chơi."},{"english":"Hello, teacher.","vietnamese":"Con chào cô giáo."},{"english":"Hello, teacher.","vietnamese":"Con chào cô giáo."},{"english":"Come and learn.","vietnamese":"Cùng học nhé."},{"english":"Come and learn.","vietnamese":"Cùng học nhé."},{"english":"Read books together.","vietnamese":"Cùng nhau đọc sách."},{"english":"Read books together.","vietnamese":"Cùng nhau đọc sách."},{"english":"Have some fun.","vietnamese":"Cùng vui nhé."},{"english":"Have some fun.","vietnamese":"Cùng vui nhé."},{"english":"Hello, my friends.","vietnamese":"Xin chào các bạn."},{"english":"Hello, my friends.","vietnamese":"Xin chào các bạn."},{"english":"Wave to me.","vietnamese":"Hãy vẫy tay chào mình."},{"english":"Wave to me.","vietnamese":"Hãy vẫy tay chào mình."},{"english":"Sing all together.","vietnamese":"Cùng nhau hát vang."},{"english":"Sing all together.","vietnamese":"Cùng nhau hát vang."},{"english":"Clap your hands.","vietnamese":"Cùng vỗ tay."},{"english":"Clap your hands.","vietnamese":"Cùng vỗ tay."}],"movements":["Vẫy tay chào ở câu Hello.","Vỗ tay theo nhịp ở điệp khúc.","Chỉ tay quanh lớp khi hát My school.","Dang hai tay thể hiện niềm vui ở câu hooray."]}],
    goal: "Bé nhận biết và nói được một số từ về trường lớp, cô giáo, bạn bè và đồ dùng học tập.",
    words: [
      { english: "School", vietnamese: "Trường học", emoji: "🏫", pronunciation: "/skuːl/" },
      { english: "Teacher", vietnamese: "Cô giáo", emoji: "👩‍🏫", pronunciation: "/ˈtiː.tʃər/" },
      { english: "Friend", vietnamese: "Bạn bè", emoji: "🧒", pronunciation: "/frend/" },
      { english: "Book", vietnamese: "Quyển sách", emoji: "📖", pronunciation: "/bʊk/" },
      { english: "Bag", vietnamese: "Cặp sách", emoji: "🎒", pronunciation: "/bæɡ/" }
    ],
    phrases: [
      { english: "Hello, teacher!", vietnamese: "Con chào cô giáo!" },
      { english: "This is my school.", vietnamese: "Đây là trường của con." },
      { english: "I love my school.", vietnamese: "Con yêu trường của con." }
    ],
    chant: ["My school, my school,", "I love my school.", "Hello, teacher! Hello, friend!", "We learn and play again!"],
    game: [
      { question: "What is this?", vietnamese: "Đây là gì?", emoji: "🏫", options: ["School", "Book", "Dog"], answer: "School", explanation: "School là trường học." },
      { question: "Who is she?", vietnamese: "Cô ấy là ai?", emoji: "👩‍🏫", options: ["Teacher", "Friend", "Cat"], answer: "Teacher", explanation: "Teacher là cô giáo." },
      { question: "What is this?", vietnamese: "Đây là gì?", emoji: "📖", options: ["Bag", "Book", "Ball"], answer: "Book", explanation: "Book là quyển sách." }
    ],
    practice: [
      { question: "Find the bag.", vietnamese: "Hãy tìm chiếc cặp.", emoji: "🎒", options: ["Bag", "Book", "School"], answer: "Bag", explanation: "Bag là cặp sách." },
      { question: "Who is your friend?", vietnamese: "Ai là bạn của con?", emoji: "🧒", options: ["Teacher", "Friend", "Book"], answer: "Friend", explanation: "Friend là bạn bè." },
      { question: "Find the school.", vietnamese: "Hãy tìm trường học.", emoji: "🏫", options: ["Book", "Bag", "School"], answer: "School", explanation: "School là trường học." }
    ],
    parentSteps: [
      "Cùng bé nhìn hình trường học và đọc chậm từ School.",
      "Chỉ vào cô giáo, bạn bè, quyển sách hoặc chiếc cặp trong tranh.",
      "Nhấn nút nghe phát âm, mời bé nhắc lại nếu bé muốn.",
      "Khi đến lớp, bố mẹ hỏi bé: Where is your school? và cùng bé chỉ vào trường."
    ],
    parentPrompt: { english: "Look! This is a book. Can you say book?", vietnamese: "Nhìn này! Đây là quyển sách. Con nói book nhé?" }
  },
  2: {
    songs: [{"title":"This Is Me!","artist":"Team cô Thúy – bản nhạc tự tạo","language":"English","duration":"1 phút 10 giây","note":"Bé nhận biết khuôn mặt, mắt, mũi, bàn tay và cảm xúc vui vẻ.","audioPath":"./assets/music/song-02-this-is-me.mp3","videoPath":"./assets/music/videos/song-02-this-is-me.mp4","posterPath":"./assets/music/covers/song-02-this-is-me.jpg","sunoUrl":"https://suno.com/song/09e3b9fc-b643-4b3c-bd67-70daea882e3a","sunoVisibility":"private","sunoEmbedUrl":"https://suno.com/embed/09e3b9fc-b643-4b3c-bd67-70daea882e3a","lyrics":[{"english":"This is my face, hello, hello!","vietnamese":"Đây là khuôn mặt của con, xin chào!"},{"english":"Here is my nose, touch it so!","vietnamese":"Đây là cái mũi, chạm nhẹ nào!"},{"english":"These are my eyes, blink, blink, blink!","vietnamese":"Đây là đôi mắt, chớp chớp nào!"},{"english":"Ten little toes, wiggle and wink!","vietnamese":"Mười ngón chân bé xinh, ngọ nguậy nào!"},{"english":"Clap your hands, one, two, three!","vietnamese":"Vỗ tay nào, một, hai, ba!"},{"english":"Smile and say, \"This is me!\"","vietnamese":"Mỉm cười và nói: \"Đây là con!\""},{"english":"Touch your nose, touch your eyes,","vietnamese":"Chạm vào mũi, chạm vào mắt,"},{"english":"I'm so happy, what a surprise!","vietnamese":"Con vui quá, thật thích biết bao!"}],"movements":["Chỉ vào mặt khi hát face.","Chạm nhẹ vào mũi và mắt.","Vỗ tay ba nhịp.","Mỉm cười và chỉ vào bản thân."]}],
    goal: "Bé nhận biết một số từ đơn giản về bản thân, bộ phận cơ thể và cảm xúc.",
    words: [
      { english: "Face", vietnamese: "Khuôn mặt", emoji: "😊", pronunciation: "/feɪs/" },
      { english: "Eyes", vietnamese: "Đôi mắt", emoji: "👀", pronunciation: "/aɪz/" },
      { english: "Nose", vietnamese: "Cái mũi", emoji: "👃", pronunciation: "/noʊz/" },
      { english: "Hands", vietnamese: "Đôi bàn tay", emoji: "👏", pronunciation: "/hændz/" },
      { english: "Happy", vietnamese: "Vui vẻ", emoji: "😄", pronunciation: "/ˈhæp.i/" }
    ],
    phrases: [
      { english: "My name is ...", vietnamese: "Tên của con là ..." },
      { english: "I am happy.", vietnamese: "Con đang vui." },
      { english: "These are my eyes.", vietnamese: "Đây là đôi mắt của con." }
    ],
    chant: ["Two eyes, one nose,", "Two hands clap-clap-clap.", "I smile and say hello,", "I am happy, so happy!"],
    game: [
      { question: "Show me your eyes.", vietnamese: "Hãy chỉ vào đôi mắt.", emoji: "👀", options: ["Eyes", "Nose", "Hands"], answer: "Eyes", explanation: "Eyes nghĩa là đôi mắt." },
      { question: "Touch your nose.", vietnamese: "Hãy chạm vào mũi.", emoji: "👃", options: ["Face", "Nose", "Eyes"], answer: "Nose", explanation: "Nose nghĩa là cái mũi." },
      { question: "How do you feel?", vietnamese: "Con cảm thấy thế nào?", emoji: "😄", options: ["Happy", "Bag", "Tree"], answer: "Happy", explanation: "Happy nghĩa là vui vẻ." }
    ],
    practice: [
      { question: "Find the hands.", vietnamese: "Hãy tìm đôi bàn tay.", emoji: "👏", options: ["Eyes", "Hands", "Face"], answer: "Hands", explanation: "Hands nghĩa là đôi bàn tay." },
      { question: "What is this?", vietnamese: "Đây là gì?", emoji: "😊", options: ["Face", "Nose", "Book"], answer: "Face", explanation: "Face nghĩa là khuôn mặt." },
      { question: "Say how you feel when you smile.", vietnamese: "Khi mỉm cười, con thấy thế nào?", emoji: "😄", options: ["Happy", "Rainy", "Big"], answer: "Happy", explanation: "I am happy nghĩa là con vui." }
    ],
    parentSteps: [
      "Bố mẹ cùng bé soi gương và chỉ vào mắt, mũi, khuôn mặt.",
      "Đọc một từ, làm động tác minh họa để bé bắt chước.",
      "Hỏi bé How are you? rồi gợi ý câu I am happy.",
      "Tôn trọng câu trả lời và cảm xúc thật của bé, không ép bé phải nói."
    ],
    parentPrompt: { english: "Touch your nose. Where is your nose?", vietnamese: "Chạm vào mũi nào. Mũi của con ở đâu?" }
  },
  3: {
    songs: [{"title":"My Lovely Family","artist":"Team cô Thúy – bản nhạc tự tạo","language":"English","duration":"1 phút 09 giây","note":"Bé gọi tên mẹ, bố, bà, ông và thể hiện tình yêu gia đình.","audioPath":"./assets/music/song-03-my-lovely-family.mp3","videoPath":"./assets/music/videos/song-03-my-lovely-family.mp4","posterPath":"./assets/music/covers/song-03-my-lovely-family.jpg","sunoUrl":"https://suno.com/song/4c8e86d5-7e04-4689-ad1c-f40f5c42856d","sunoVisibility":"private","sunoEmbedUrl":"https://suno.com/embed/4c8e86d5-7e04-4689-ad1c-f40f5c42856d","lyrics":[{"english":"This is my mother, I love her so.","vietnamese":"Đây là mẹ của con, con yêu mẹ nhiều."},{"english":"This is my father, hello, hello.","vietnamese":"Đây là bố của con, con chào bố."},{"english":"Grandma smiles, Grandpa too,","vietnamese":"Bà mỉm cười, ông cũng vui,"},{"english":"I am happy here with you.","vietnamese":"Con hạnh phúc khi ở bên mọi người."},{"english":"I love my family, yes I do!","vietnamese":"Con yêu gia đình của con!"},{"english":"My family loves me too.","vietnamese":"Gia đình cũng yêu con."},{"english":"Hug and smile, one, two, three,","vietnamese":"Ôm nhau và cười, một, hai, ba,"},{"english":"My lovely family!","vietnamese":"Gia đình thân yêu của con!"}],"movements":["Chỉ vào tranh mẹ, bố, bà, ông theo từng câu.","Vòng tay ôm lấy vai mình.","Mỉm cười và nắm tay bạn bên cạnh."]}],
    goal: "Bé nhận biết và gọi tên một số thành viên gần gũi trong gia đình.",
    words: [
      { english: "Mother", vietnamese: "Mẹ", emoji: "👩", pronunciation: "/ˈmʌð.ər/" },
      { english: "Father", vietnamese: "Bố", emoji: "👨", pronunciation: "/ˈfɑː.ðər/" },
      { english: "Baby", vietnamese: "Em bé", emoji: "👶", pronunciation: "/ˈbeɪ.bi/" },
      { english: "Grandma", vietnamese: "Bà", emoji: "👵", pronunciation: "/ˈɡræn.mɑː/" },
      { english: "Grandpa", vietnamese: "Ông", emoji: "👴", pronunciation: "/ˈɡræn.pɑː/" }
    ],
    phrases: [
      { english: "This is my family.", vietnamese: "Đây là gia đình của con." },
      { english: "I love my mother.", vietnamese: "Con yêu mẹ." },
      { english: "Hello, grandpa!", vietnamese: "Con chào ông!" }
    ],
    chant: ["Mother and father,", "Grandma and grandpa,", "A happy family,", "We love each other!"],
    game: [
      { question: "Who is she?", vietnamese: "Đây là ai?", emoji: "👩", options: ["Mother", "Father", "Baby"], answer: "Mother", explanation: "Mother nghĩa là mẹ." },
      { question: "Who is he?", vietnamese: "Đây là ai?", emoji: "👴", options: ["Grandma", "Grandpa", "Baby"], answer: "Grandpa", explanation: "Grandpa nghĩa là ông." },
      { question: "Find the baby.", vietnamese: "Hãy tìm em bé.", emoji: "👶", options: ["Father", "Baby", "Mother"], answer: "Baby", explanation: "Baby nghĩa là em bé." }
    ],
    practice: [
      { question: "Find the father.", vietnamese: "Hãy tìm bố.", emoji: "👨", options: ["Mother", "Father", "Grandma"], answer: "Father", explanation: "Father nghĩa là bố." },
      { question: "Who is grandma?", vietnamese: "Ai là bà?", emoji: "👵", options: ["Grandma", "Grandpa", "Baby"], answer: "Grandma", explanation: "Grandma nghĩa là bà." },
      { question: "Say: I love my family.", vietnamese: "Hãy nói: Con yêu gia đình con.", emoji: "👨‍👩‍👧", options: ["I love my family.", "Good night.", "It is a bus."], answer: "I love my family.", explanation: "I love my family nghĩa là con yêu gia đình con." }
    ],
    parentSteps: [
      "Dùng ảnh gia đình hoặc tranh minh họa để giới thiệu từng người.",
      "Chỉ vào mẹ, bố, ông, bà và đọc tên tiếng Anh.",
      "Mời bé chọn đúng người khi nghe từ, không yêu cầu bé học thuộc tất cả cùng lúc.",
      "Khuyến khích bé nói một câu yêu thương đơn giản."
    ],
    parentPrompt: { english: "Who is this? This is my mother.", vietnamese: "Đây là ai? Đây là mẹ của con." }
  },
  4: {
    songs: [{"title":"When I Grow Up","artist":"Team cô Thúy – bản nhạc tự tạo","language":"English","duration":"1 phút 10 giây","note":"Bé làm quen nghề giáo viên, bác sĩ, nông dân và những người giúp ích cho cộng đồng.","audioPath":"./assets/music/song-04-what-do-you-want-to-be.mp3","videoPath":"./assets/music/videos/song-04-what-do-you-want-to-be.mp4","posterPath":"./assets/music/covers/song-04-what-do-you-want-to-be.jpg","sunoUrl":"https://suno.com/song/74bb2d8b-85f6-47ca-9c86-9e4782b11ab7","sunoVisibility":"private","sunoEmbedUrl":"https://suno.com/embed/74bb2d8b-85f6-47ca-9c86-9e4782b11ab7","lyrics":[{"english":"Teacher reads a book,","vietnamese":"Cô giáo đọc sách,"},{"english":"Doctor helps us feel good.","vietnamese":"Bác sĩ chăm sóc chúng ta."},{"english":"Farmer grows our food,","vietnamese":"Bác nông dân trồng trọt, làm ra thức ăn,"},{"english":"Helpers in our neighborhood.","vietnamese":"Có nhiều người giúp đỡ quanh ta."},{"english":"What can I be? What can I be?","vietnamese":"Con muốn làm nghề gì? Con muốn làm nghề gì?"},{"english":"I can help my family.","vietnamese":"Con muốn giúp ích cho gia đình."},{"english":"Teacher, doctor, farmer too,","vietnamese":"Cô giáo, bác sĩ, bác nông dân,"},{"english":"There are lovely jobs to do!","vietnamese":"Có bao nghề thật đáng yêu!"},{"english":"Police officer helps us stay safe,","vietnamese":"Chú công an giúp mọi người được an toàn,"},{"english":"We all say thank you every day.","vietnamese":"Mỗi ngày chúng con đều nói lời cảm ơn."}],"movements":["Làm động tác viết bảng như cô giáo.","Giả vờ nghe nhịp tim như bác sĩ.","Làm động tác gieo hạt và tưới cây.","Đưa tay lên như đang suy nghĩ về ước mơ."]}],
    goal: "Bé nhận biết một số nghề nghiệp quen thuộc và công việc đơn giản của người làm nghề.",
    words: [
      { english: "Teacher", vietnamese: "Giáo viên", emoji: "👩‍🏫", pronunciation: "/ˈtiː.tʃər/" },
      { english: "Doctor", vietnamese: "Bác sĩ", emoji: "🧑‍⚕️", pronunciation: "/ˈdɑːk.tər/" },
      { english: "Farmer", vietnamese: "Nông dân", emoji: "👨‍🌾", pronunciation: "/ˈfɑːr.mər/" },
      { english: "Cook", vietnamese: "Đầu bếp", emoji: "👩‍🍳", pronunciation: "/kʊk/" },
      { english: "Police officer", vietnamese: "Cảnh sát", emoji: "👮", pronunciation: "/pəˈliːs ˌɑː.fɪ.sər/" }
    ],
    phrases: [
      { english: "She is a teacher.", vietnamese: "Cô ấy là giáo viên." },
      { english: "He is a doctor.", vietnamese: "Chú ấy là bác sĩ." },
      { english: "I want to be a teacher.", vietnamese: "Con muốn làm giáo viên." }
    ],
    chant: ["Teacher helps us learn,", "Doctor helps us heal,", "Farmer grows our food,", "Thank you, everyone!"],
    game: [
      { question: "Who helps us learn?", vietnamese: "Ai giúp chúng ta học?", emoji: "👩‍🏫", options: ["Teacher", "Farmer", "Cook"], answer: "Teacher", explanation: "Teacher là giáo viên." },
      { question: "Who helps sick people?", vietnamese: "Ai chăm sóc người bị ốm?", emoji: "🧑‍⚕️", options: ["Cook", "Doctor", "Farmer"], answer: "Doctor", explanation: "Doctor là bác sĩ." },
      { question: "Who grows food?", vietnamese: "Ai trồng lương thực?", emoji: "👨‍🌾", options: ["Police officer", "Teacher", "Farmer"], answer: "Farmer", explanation: "Farmer là nông dân." }
    ],
    practice: [
      { question: "Find the cook.", vietnamese: "Hãy tìm đầu bếp.", emoji: "👩‍🍳", options: ["Cook", "Doctor", "Teacher"], answer: "Cook", explanation: "Cook nghĩa là đầu bếp." },
      { question: "Who helps keep people safe?", vietnamese: "Ai giúp giữ gìn an toàn?", emoji: "👮", options: ["Farmer", "Police officer", "Cook"], answer: "Police officer", explanation: "Police officer là cảnh sát." },
      { question: "Say: She is a teacher.", vietnamese: "Hãy nói: Cô ấy là giáo viên.", emoji: "👩‍🏫", options: ["She is a teacher.", "This is my bag.", "It is sunny."], answer: "She is a teacher.", explanation: "She is a teacher nghĩa là cô ấy là giáo viên." }
    ],
    parentSteps: [
      "Cho bé xem tranh nghề nghiệp và gọi tên nghề bằng tiếng Việt trước.",
      "Đọc từ tiếng Anh ngắn, rõ, cho bé nghe lại.",
      "Dùng động tác đóng vai: dạy học, khám bệnh, nấu ăn.",
      "Nhấn mạnh mọi nghề chân chính đều đáng quý; không gán nghề theo giới tính."
    ],
    parentPrompt: { english: "Who is he? He is a doctor.", vietnamese: "Chú ấy làm nghề gì? Chú ấy là bác sĩ." }
  },
  5: {
    songs: [{"title":"Animals Around Us","artist":"Team cô Thúy – bản nhạc tự tạo","language":"English","duration":"1 phút 09 giây","note":"Bé nhận biết mèo, chó, chim, cá và voi qua tiếng kêu, vận động.","audioPath":"./assets/music/song-05-animals-around-us.mp3","videoPath":"./assets/music/videos/song-05-animals-around-us.mp4","posterPath":"./assets/music/covers/song-05-animals-around-us.jpg","sunoUrl":"https://suno.com/song/de4f461f-e5a6-49f0-a279-ec8598f14a04","sunoVisibility":"private","sunoEmbedUrl":"https://suno.com/embed/de4f461f-e5a6-49f0-a279-ec8598f14a04","lyrics":[{"english":"Little cat says meow, meow, meow!","vietnamese":"Mèo con kêu meo, meo, meo!"},{"english":"Little dog says woof, woof, woof!","vietnamese":"Chó con sủa gâu, gâu, gâu!"},{"english":"Birds fly up into the sky,","vietnamese":"Chim bay cao trên bầu trời,"},{"english":"Little fish go swimming by.","vietnamese":"Cá nhỏ bơi lội tung tăng."},{"english":"Animals, animals everywhere,","vietnamese":"Các con vật ở khắp mọi nơi,"},{"english":"Big and small, we show we care.","vietnamese":"To hay nhỏ, chúng mình đều yêu quý."},{"english":"Jump like a frog, flap like a bird,","vietnamese":"Nhảy như ếch, vỗ cánh như chim,"},{"english":"Let's say animal words!","vietnamese":"Cùng đọc tên các con vật!"},{"english":"Elephant is big and strong,","vietnamese":"Voi thật to lớn và khỏe mạnh,"},{"english":"Come and sing our animal song!","vietnamese":"Cùng hát bài ca về muôn loài!"}],"movements":["Làm tai mèo và giả tiếng meow.","Làm hai bàn tay như mõm chó.","Dang hai tay vỗ cánh như chim.","Chụm hai tay làm cá bơi; hai tay tạo vòi voi."]}],
    goal: "Bé nhận biết tên một số con vật quen thuộc và bắt chước âm thanh, vận động của chúng.",
    words: [
      { english: "Cat", vietnamese: "Con mèo", emoji: "🐱", pronunciation: "/kæt/" },
      { english: "Dog", vietnamese: "Con chó", emoji: "🐶", pronunciation: "/dɔːɡ/" },
      { english: "Bird", vietnamese: "Con chim", emoji: "🐦", pronunciation: "/bɜːrd/" },
      { english: "Fish", vietnamese: "Con cá", emoji: "🐟", pronunciation: "/fɪʃ/" },
      { english: "Elephant", vietnamese: "Con voi", emoji: "🐘", pronunciation: "/ˈel.ə.fənt/" }
    ],
    phrases: [
      { english: "It is a cat.", vietnamese: "Đó là con mèo." },
      { english: "I see a dog.", vietnamese: "Con nhìn thấy một con chó." },
      { english: "The bird can fly.", vietnamese: "Con chim có thể bay." }
    ],
    chant: ["Cat says meow, meow, meow,", "Dog says woof, woof, woof,", "Birds can fly up in the sky,", "Fish swim by, by, by!"],
    game: [
      { question: "Which animal says meow?", vietnamese: "Con vật nào kêu meo meo?", emoji: "🐱", options: ["Cat", "Dog", "Fish"], answer: "Cat", explanation: "Cat là con mèo." },
      { question: "Which animal can fly?", vietnamese: "Con vật nào biết bay?", emoji: "🐦", options: ["Elephant", "Bird", "Fish"], answer: "Bird", explanation: "Bird là con chim." },
      { question: "Find the elephant.", vietnamese: "Hãy tìm con voi.", emoji: "🐘", options: ["Dog", "Cat", "Elephant"], answer: "Elephant", explanation: "Elephant là con voi." }
    ],
    practice: [
      { question: "Find the fish.", vietnamese: "Hãy tìm con cá.", emoji: "🐟", options: ["Bird", "Fish", "Dog"], answer: "Fish", explanation: "Fish là con cá." },
      { question: "Which animal says woof?", vietnamese: "Con vật nào sủa gâu gâu?", emoji: "🐶", options: ["Dog", "Cat", "Bird"], answer: "Dog", explanation: "Dog là con chó." },
      { question: "Say: It is a cat.", vietnamese: "Hãy nói: Đó là con mèo.", emoji: "🐱", options: ["It is a cat.", "I am happy.", "This is a bus."], answer: "It is a cat.", explanation: "It is a cat nghĩa là đó là con mèo." }
    ],
    parentSteps: [
      "Cho bé xem tranh con vật, gọi tên bằng tiếng Việt rồi tiếng Anh.",
      "Bắt chước tiếng kêu hoặc dáng đi của con vật để tạo hứng thú.",
      "Hỏi bé chọn đúng con vật khi nghe Cat, Dog hoặc Bird.",
      "Nhắc bé quan sát và yêu thương động vật, không tự ý đến gần con vật lạ."
    ],
    parentPrompt: { english: "What animal is this? It is a dog.", vietnamese: "Đây là con vật gì? Đây là con chó." }
  },
  6: {
    songs: [{"title":"Little Garden","artist":"Team cô Thúy – bản nhạc tự tạo","language":"English","duration":"1 phút","note":"Bé khám phá hạt giống, cây xanh, hoa, táo và chuối.","audioPath":"./assets/music/song-06-little-garden.mp3","videoPath":"./assets/music/videos/song-06-little-garden.mp4","posterPath":"./assets/music/covers/song-06-little-garden.jpg","youtubeVideoId":"PcOehwTpeH0","youtubeUrl":"https://www.youtube.com/watch?v=PcOehwTpeH0","youtubeTitle":"Plant Life Cycle Song for Kids | Seed, Sprout, Plant, Flower!","youtubeChannel":"Ollie Rex Kids Songs","lyrics":[{"english":"Little seed, little seed,","vietnamese":"Hạt giống nhỏ, hạt giống nhỏ,"},{"english":"Grow, grow, grow!","vietnamese":"Lớn lên, lớn lên nào!"},{"english":"Little flower, little flower,","vietnamese":"Bông hoa nhỏ, bông hoa nhỏ,"},{"english":"Bloom and glow!","vietnamese":"Nở hoa thật xinh!"},{"english":"Green tree, pretty flower,","vietnamese":"Cây xanh, bông hoa đẹp,"},{"english":"Grow and grow every hour!","vietnamese":"Cùng lớn lên từng ngày!"},{"english":"Apple red, banana yellow,","vietnamese":"Táo màu đỏ, chuối màu vàng,"},{"english":"I love my garden, hello!","vietnamese":"Con yêu khu vườn của con!"}],"movements":["Ngồi thấp làm hạt giống.","Từ từ đứng lên và vươn cao.","Xòe hai bàn tay như hoa nở.","Đưa tay lên cao làm cây, chỉ vào táo và chuối."]}],
    goal: "Bé nhận biết một số loại cây, hoa, lá và quả quen thuộc.",
    words: [
      { english: "Tree", vietnamese: "Cây xanh", emoji: "🌳", pronunciation: "/triː/" },
      { english: "Flower", vietnamese: "Bông hoa", emoji: "🌼", pronunciation: "/ˈflaʊ.ər/" },
      { english: "Leaf", vietnamese: "Lá cây", emoji: "🍃", pronunciation: "/liːf/" },
      { english: "Apple", vietnamese: "Quả táo", emoji: "🍎", pronunciation: "/ˈæp.əl/" },
      { english: "Banana", vietnamese: "Quả chuối", emoji: "🍌", pronunciation: "/bəˈnæn.ə/" }
    ],
    phrases: [
      { english: "I see a flower.", vietnamese: "Con nhìn thấy một bông hoa." },
      { english: "The tree is green.", vietnamese: "Cây có màu xanh." },
      { english: "I like bananas.", vietnamese: "Con thích chuối." }
    ],
    chant: ["Green tree, green tree,", "Pretty flowers for you and me.", "Apple red, banana yellow,", "Plants make our world beautiful!"],
    game: [
      { question: "Find the flower.", vietnamese: "Hãy tìm bông hoa.", emoji: "🌼", options: ["Tree", "Flower", "Leaf"], answer: "Flower", explanation: "Flower là bông hoa." },
      { question: "Which fruit is yellow?", vietnamese: "Quả nào có màu vàng?", emoji: "🍌", options: ["Apple", "Banana", "Leaf"], answer: "Banana", explanation: "Banana là quả chuối." },
      { question: "What is this?", vietnamese: "Đây là gì?", emoji: "🌳", options: ["Tree", "Flower", "Apple"], answer: "Tree", explanation: "Tree là cây xanh." }
    ],
    practice: [
      { question: "Find the apple.", vietnamese: "Hãy tìm quả táo.", emoji: "🍎", options: ["Banana", "Apple", "Flower"], answer: "Apple", explanation: "Apple là quả táo." },
      { question: "What is on a tree?", vietnamese: "Bộ phận nào ở trên cây?", emoji: "🍃", options: ["Leaf", "Bag", "Bus"], answer: "Leaf", explanation: "Leaf là lá cây." },
      { question: "Say: The tree is green.", vietnamese: "Hãy nói: Cây có màu xanh.", emoji: "🌳", options: ["The tree is green.", "It is rainy.", "Hello, mother!"], answer: "The tree is green.", explanation: "The tree is green nghĩa là cây có màu xanh." }
    ],
    parentSteps: [
      "Cùng bé quan sát cây, lá và hoa trong sân nhà hoặc sân trường.",
      "Chọn một loại quả quen thuộc để bé nhìn, gọi tên và nhận biết màu sắc.",
      "Đọc từ tiếng Anh và để bé chỉ vào vật tương ứng.",
      "Nhắc bé chăm sóc cây, không hái hoa hoặc ăn quả khi chưa được người lớn cho phép."
    ],
    parentPrompt: { english: "What color is the leaf? It is green.", vietnamese: "Chiếc lá màu gì? Lá có màu xanh." }
  },
  7: {
    songs: [{"title":"Let's Go, Let's Go!","artist":"Team cô Thúy – bản nhạc tự tạo","language":"English","duration":"1–1.5 phút","note":"Bé gọi tên ô tô, xe buýt, xe đạp, tàu hỏa, thuyền và nhớ an toàn giao thông.","audioPath":"./assets/music/song-07-lets-go.mp3","videoPath":"./assets/music/videos/song-07-lets-go.mp4","posterPath":"./assets/music/covers/song-07-lets-go.jpg","youtubeVideoId":"TU0pohT9X10","youtubeUrl":"https://www.youtube.com/watch?v=TU0pohT9X10","youtubeTitle":"This is a Bike, This is a Car, This is a Bus & More | Transportation Song for Kids","youtubeChannel":"King English Kids","lyrics":[{"english":"Here comes a car, beep, beep, beep!","vietnamese":"Ô tô đang đến, bim, bim, bim!"},{"english":"Here comes a bus, big and sweet!","vietnamese":"Xe buýt đang đến, thật to và đẹp!"},{"english":"Here comes a train, choo, choo, choo!","vietnamese":"Tàu hỏa đang đến, xình, xịch, xình!"},{"english":"Here comes a boat, sailing through!","vietnamese":"Thuyền đang đi, lướt trên dòng nước!"},{"english":"Let's go, let's go, on our way!","vietnamese":"Cùng đi nào, trên đường của chúng ta!"},{"english":"Stop and look before we play!","vietnamese":"Dừng lại và quan sát trước khi đi!"},{"english":"Red means stop, green means go,","vietnamese":"Đèn đỏ dừng lại, đèn xanh được đi,"},{"english":"Safety first, we all should know!","vietnamese":"An toàn là điều đầu tiên cần nhớ!"}],"movements":["Hai tay làm vô lăng ô tô.","Đưa hai tay ra trước mô phỏng xe buýt.","Hai tay chuyển động theo nhịp tàu hỏa.","Làm động tác chèo thuyền.","Giơ bàn tay ra hiệu dừng; nhắc bé qua đường cùng người lớn."]}],
    goal: "Bé nhận biết một số phương tiện giao thông quen thuộc và từ chỉ hành động đi lại.",
    words: [
      { english: "Car", vietnamese: "Ô tô", emoji: "🚗", pronunciation: "/kɑːr/" },
      { english: "Bus", vietnamese: "Xe buýt", emoji: "🚌", pronunciation: "/bʌs/" },
      { english: "Bike", vietnamese: "Xe đạp", emoji: "🚲", pronunciation: "/baɪk/" },
      { english: "Train", vietnamese: "Tàu hỏa", emoji: "🚆", pronunciation: "/treɪn/" },
      { english: "Boat", vietnamese: "Thuyền", emoji: "⛵", pronunciation: "/boʊt/" }
    ],
    phrases: [
      { english: "I go by bus.", vietnamese: "Con đi bằng xe buýt." },
      { english: "This is a car.", vietnamese: "Đây là ô tô." },
      { english: "Stop and look.", vietnamese: "Dừng lại và quan sát." }
    ],
    chant: ["Car and bus go on the road,", "Bike and train can take us home.", "Stop, look, listen, wait,", "Road safety is really great!"],
    game: [
      { question: "Which one is a bus?", vietnamese: "Đâu là xe buýt?", emoji: "🚌", options: ["Car", "Bus", "Boat"], answer: "Bus", explanation: "Bus là xe buýt." },
      { question: "Which one rides on rails?", vietnamese: "Phương tiện nào chạy trên đường ray?", emoji: "🚆", options: ["Train", "Bike", "Boat"], answer: "Train", explanation: "Train là tàu hỏa." },
      { question: "Find the boat.", vietnamese: "Hãy tìm chiếc thuyền.", emoji: "⛵", options: ["Car", "Bus", "Boat"], answer: "Boat", explanation: "Boat là thuyền." }
    ],
    practice: [
      { question: "Find the bike.", vietnamese: "Hãy tìm xe đạp.", emoji: "🚲", options: ["Bike", "Train", "Car"], answer: "Bike", explanation: "Bike là xe đạp." },
      { question: "Which one is a car?", vietnamese: "Đâu là ô tô?", emoji: "🚗", options: ["Boat", "Car", "Bus"], answer: "Car", explanation: "Car là ô tô." },
      { question: "What should we do before crossing?", vietnamese: "Trước khi qua đường, chúng ta cần làm gì?", emoji: "🚦", options: ["Stop and look", "Run fast", "Play on the road"], answer: "Stop and look", explanation: "Dừng lại, quan sát và qua đường cùng người lớn." }
    ],
    parentSteps: [
      "Cho bé xem tranh hoặc mô hình các phương tiện, gọi tên bằng tiếng Anh.",
      "Phân loại phương tiện đi trên đường, đường ray và đường thủy bằng trò chuyện đơn giản.",
      "Đọc câu Stop and look và cùng bé làm động tác dừng, nhìn.",
      "Luôn nhắc bé qua đường cùng người lớn; không để bé tự thực hành ngoài đường."
    ],
    parentPrompt: { english: "What is this? It is a bus.", vietnamese: "Đây là gì? Đây là xe buýt." }
  },
  8: {
    songs: [{"title":"Happy Tet, Happy New Year!","artist":"Team cô Thúy – bản nhạc tự tạo","language":"English with Vietnamese cultural words","duration":"1–1.5 phút","note":"Bé làm quen hoa đào, hoa mai, bánh chưng, lì xì và lời chúc năm mới.","audioPath":"./assets/music/song-08-happy-tet.mp3","videoPath":"./assets/music/videos/song-08-happy-tet.mp4","posterPath":"./assets/music/covers/song-08-happy-tet.jpg","youtubeVideoId":"Fcrba6TBq98","youtubeUrl":"https://www.youtube.com/watch?v=Fcrba6TBq98","youtubeTitle":"Tet Holiday – English Song for Kids","youtubeChannel":"Hey Class Kids","lyrics":[{"english":"Peach blossoms pink,","vietnamese":"Hoa đào màu hồng,"},{"english":"Apricot flowers yellow,","vietnamese":"Hoa mai màu vàng,"},{"english":"Banh chung on the table,","vietnamese":"Bánh chưng trên bàn,"},{"english":"Hello, hello!","vietnamese":"Xin chào, xin chào!"},{"english":"Happy Tet, happy New Year!","vietnamese":"Chúc mừng Tết, chúc mừng năm mới!"},{"english":"Smiles and laughter everywhere!","vietnamese":"Nụ cười và tiếng cười khắp nơi!"},{"english":"Lucky money, family near,","vietnamese":"Lì xì và gia đình sum vầy,"},{"english":"We love Tet, we love this year!","vietnamese":"Chúng mình yêu Tết, yêu năm mới này!"}],"movements":["Hai tay xòe làm hoa đào và hoa mai.","Hai tay tạo hình vuông bánh chưng.","Chắp tay chúc Tết.","Đưa hai tay nhận lì xì tượng trưng và ôm gia đình."]}],
    goal: "Bé nhận biết một số hình ảnh, đồ vật và hoạt động quen thuộc trong ngày Tết Việt Nam.",
    words: [
      { english: "Peach blossom", vietnamese: "Hoa đào", emoji: "🌸", pronunciation: "/piːtʃ ˈblɑː.səm/" },
      { english: "Apricot blossom", vietnamese: "Hoa mai", emoji: "🌼", pronunciation: "/ˈeɪ.prɪ.kɑːt ˈblɑː.səm/" },
      { english: "Lucky money", vietnamese: "Lì xì", emoji: "🧧", pronunciation: "/ˈlʌk.i ˈmʌn.i/" },
      { english: "Banh chung", vietnamese: "Bánh chưng", emoji: "🍃", pronunciation: "/bɑːn tʃʊŋ/" },
      { english: "Fireworks", vietnamese: "Pháo hoa", emoji: "🎆", pronunciation: "/ˈfaɪər.wɜːrks/" }
    ],
    phrases: [
      { english: "Happy New Year!", vietnamese: "Chúc mừng năm mới!" },
      { english: "I see peach blossoms.", vietnamese: "Con nhìn thấy hoa đào." },
      { english: "This is lucky money.", vietnamese: "Đây là bao lì xì." }
    ],
    chant: ["Peach blossoms pink and bright,", "Apricot flowers yellow and light.", "Happy New Year, clap and cheer,", "Love and joy are everywhere!"],
    game: [
      { question: "Which flower is pink?", vietnamese: "Loài hoa nào thường có màu hồng?", emoji: "🌸", options: ["Peach blossom", "Apricot blossom", "Tree"], answer: "Peach blossom", explanation: "Peach blossom là hoa đào." },
      { question: "What is this?", vietnamese: "Đây là gì?", emoji: "🧧", options: ["Lucky money", "Book", "Bag"], answer: "Lucky money", explanation: "Lucky money là tiền lì xì." },
      { question: "Find Banh chung.", vietnamese: "Hãy tìm bánh chưng.", emoji: "🍃", options: ["Fireworks", "Banh chung", "Boat"], answer: "Banh chung", explanation: "Banh chung là món bánh truyền thống ngày Tết." }
    ],
    practice: [
      { question: "Which flower is yellow?", vietnamese: "Loài hoa nào thường có màu vàng?", emoji: "🌼", options: ["Apricot blossom", "Peach blossom", "Leaf"], answer: "Apricot blossom", explanation: "Apricot blossom là hoa mai." },
      { question: "What can we see in the sky at a celebration?", vietnamese: "Trong dịp lễ hội, chúng ta có thể thấy gì trên trời?", emoji: "🎆", options: ["Fireworks", "Book", "Fish"], answer: "Fireworks", explanation: "Fireworks là pháo hoa." },
      { question: "Say: Happy New Year!", vietnamese: "Hãy nói: Chúc mừng năm mới!", emoji: "🎉", options: ["Happy New Year!", "Good night!", "Goodbye!"], answer: "Happy New Year!", explanation: "Happy New Year là lời chúc mừng năm mới." }
    ],
    parentSteps: [
      "Giới thiệu cho bé tranh hoa đào, hoa mai, bánh chưng và bao lì xì.",
      "Đọc từ tiếng Anh, đồng thời giải thích ý nghĩa văn hóa bằng tiếng Việt.",
      "Cùng bé nói lời chúc Happy New Year! bằng giọng vui tươi.",
      "Dạy bé cảm ơn khi nhận lì xì và giữ gìn phong tục Tết đẹp của gia đình."
    ],
    parentPrompt: { english: "Happy New Year! This is a peach blossom.", vietnamese: "Chúc mừng năm mới! Đây là hoa đào." }
  },
  9: {
    songs: [{"title":"How's the Weather?","artist":"Team cô Thúy – bản nhạc tự tạo","language":"English","duration":"1 phút","note":"Bé nhận biết sunny, rainy, windy, cloudy và rainbow.","audioPath":"./assets/music/song-09-hows-the-weather.mp3","videoPath":"./assets/music/videos/song-09-hows-the-weather.mp4","posterPath":"./assets/music/covers/song-09-hows-the-weather.jpg","youtubeVideoId":"KBL5aXSJTlE","youtubeUrl":"https://www.youtube.com/watch?v=KBL5aXSJTlE","youtubeTitle":"How's The Weather?","youtubeChannel":"Super Simple Songs","lyrics":[{"english":"Sunny, sunny, shining bright!","vietnamese":"Trời nắng, trời nắng, sáng rực rỡ!"},{"english":"Rainy, rainy, drops of light!","vietnamese":"Trời mưa, trời mưa, giọt mưa rơi!"},{"english":"Windy, windy, blow, blow, blow!","vietnamese":"Gió thổi, gió thổi, vi vu!"},{"english":"Cloudy clouds are moving slow!","vietnamese":"Mây trôi, mây trôi thật chậm!"},{"english":"How's the weather today?","vietnamese":"Thời tiết hôm nay thế nào?"},{"english":"Look outside and come and play!","vietnamese":"Nhìn ra ngoài và cùng vui chơi!"},{"english":"Rainbow colors in the sky,","vietnamese":"Cầu vồng nhiều màu trên trời,"},{"english":"Red and yellow, shining high!","vietnamese":"Đỏ và vàng rực rỡ trên cao!"}],"movements":["Hai tay tạo hình mặt trời.","Ngón tay làm động tác mưa rơi.","Nghiêng người và đưa tay làm gió.","Hai tay tạo vòng cung cầu vồng."]}],
    goal: "Bé nhận biết một số hiện tượng thời tiết quen thuộc và nói câu ngắn về thời tiết.",
    words: [
      { english: "Sunny", vietnamese: "Có nắng", emoji: "☀️", pronunciation: "/ˈsʌn.i/" },
      { english: "Rainy", vietnamese: "Có mưa", emoji: "🌧️", pronunciation: "/ˈreɪ.ni/" },
      { english: "Windy", vietnamese: "Có gió", emoji: "💨", pronunciation: "/ˈwɪn.di/" },
      { english: "Cloudy", vietnamese: "Nhiều mây", emoji: "☁️", pronunciation: "/ˈklaʊ.di/" },
      { english: "Rainbow", vietnamese: "Cầu vồng", emoji: "🌈", pronunciation: "/ˈreɪn.boʊ/" }
    ],
    phrases: [
      { english: "It is sunny.", vietnamese: "Trời có nắng." },
      { english: "It is rainy today.", vietnamese: "Hôm nay trời mưa." },
      { english: "Look at the rainbow!", vietnamese: "Nhìn cầu vồng kìa!" }
    ],
    chant: ["Sunny, sunny, shining bright,", "Rainy drops fall left and right.", "Windy clouds go drifting by,", "Rainbow colors in the sky!"],
    game: [
      { question: "The sun is shining. How is the weather?", vietnamese: "Mặt trời đang chiếu sáng. Thời tiết thế nào?", emoji: "☀️", options: ["Sunny", "Rainy", "Windy"], answer: "Sunny", explanation: "Sunny nghĩa là có nắng." },
      { question: "Water drops fall from clouds. It is...", vietnamese: "Nước rơi từ mây xuống. Trời đang...", emoji: "🌧️", options: ["Cloudy", "Rainy", "Sunny"], answer: "Rainy", explanation: "Rainy nghĩa là có mưa." },
      { question: "Find the rainbow.", vietnamese: "Hãy tìm cầu vồng.", emoji: "🌈", options: ["Windy", "Cloudy", "Rainbow"], answer: "Rainbow", explanation: "Rainbow nghĩa là cầu vồng." }
    ],
    practice: [
      { question: "Leaves are moving in the wind. It is...", vietnamese: "Lá cây lay động vì gió. Trời đang...", emoji: "💨", options: ["Windy", "Sunny", "Rainy"], answer: "Windy", explanation: "Windy nghĩa là có gió." },
      { question: "Find the cloudy sky.", vietnamese: "Hãy tìm bầu trời nhiều mây.", emoji: "☁️", options: ["Rainy", "Cloudy", "Rainbow"], answer: "Cloudy", explanation: "Cloudy nghĩa là nhiều mây." },
      { question: "Say: It is sunny.", vietnamese: "Hãy nói: Trời có nắng.", emoji: "☀️", options: ["It is sunny.", "This is a fish.", "I love my school."], answer: "It is sunny.", explanation: "It is sunny nghĩa là trời có nắng." }
    ],
    parentSteps: [
      "Cùng bé nhìn ra cửa sổ hoặc quan sát thời tiết trong ngày.",
      "Chọn một tranh phù hợp: sunny, rainy, windy hoặc cloudy.",
      "Đọc câu It is sunny hoặc It is rainy và để bé nhắc lại.",
      "Liên hệ thời tiết với trang phục, ô, áo mưa và cách giữ an toàn."
    ],
    parentPrompt: { english: "How is the weather today? It is sunny.", vietnamese: "Hôm nay thời tiết thế nào? Trời có nắng." }
  },
  10: {
    songs: [{"title":"I Love Vietnam","artist":"Team cô Thúy – bản nhạc tự tạo","language":"English","duration":"1–1.5 phút","note":"Bé làm quen Việt Nam, núi sông, lá cờ đỏ sao vàng và tình cảm kính yêu Bác Hồ.","audioPath":"./assets/music/song-10-i-love-vietnam.mp3","videoPath":"./assets/music/videos/song-10-i-love-vietnam.mp4","posterPath":"./assets/music/covers/song-10-i-love-vietnam.jpg","youtubeVideoId":"K8SCSVPo04A","youtubeUrl":"https://www.youtube.com/watch?v=K8SCSVPo04A","youtubeTitle":"Welcome to Vietnam! | Kids Travel Song","youtubeChannel":"Ttobisong","youtubeNote":"Video giới thiệu văn hóa, món ăn và thiên nhiên Việt Nam; cô bổ sung phần Bác Hồ bằng tranh và lời kể riêng.","lyrics":[{"english":"Vietnam, Vietnam,","vietnamese":"Việt Nam, Việt Nam,"},{"english":"My lovely home!","vietnamese":"Quê hương thân yêu của con!"},{"english":"Green mountains, blue rivers,","vietnamese":"Núi xanh, sông biếc,"},{"english":"Wherever I roam.","vietnamese":"Dù đi đâu con vẫn nhớ."},{"english":"I love Vietnam,","vietnamese":"Con yêu Việt Nam,"},{"english":"My country so dear!","vietnamese":"Đất nước thân thương của con!"},{"english":"A red flag, a yellow star,","vietnamese":"Lá cờ đỏ, ngôi sao vàng,"},{"english":"Uncle Ho, we remember you,","vietnamese":"Chúng cháu luôn nhớ ơn Bác Hồ,"},{"english":"We love our country, yes, we do!","vietnamese":"Chúng cháu yêu đất nước Việt Nam!"}],"movements":["Đưa hai tay tạo hình trái tim.","Dang tay mô phỏng núi và dòng sông.","Chỉ lên lá cờ Việt Nam trong tranh.","Đặt tay lên ngực thể hiện tình yêu quê hương."]}],
    goal: "Bé làm quen với tên đất nước Việt Nam, lá cờ, quê hương và hình ảnh Bác Hồ qua nội dung phù hợp lứa tuổi.",
    words: [
      { english: "Vietnam", vietnamese: "Việt Nam", emoji: "🇻🇳", pronunciation: "/ˌvjetˈnɑːm/" },
      { english: "Flag", vietnamese: "Lá cờ", emoji: "🚩", pronunciation: "/flæɡ/" },
      { english: "Map", vietnamese: "Bản đồ", emoji: "🗺️", pronunciation: "/mæp/" },
      { english: "River", vietnamese: "Dòng sông", emoji: "🏞️", pronunciation: "/ˈrɪv.ər/" },
      { english: "Uncle Ho", vietnamese: "Bác Hồ", emoji: "🌻", pronunciation: "/ˈʌŋ.kəl hoʊ/" }
    ],
    phrases: [
      { english: "I love Vietnam.", vietnamese: "Con yêu Việt Nam." },
      { english: "This is our flag.", vietnamese: "Đây là lá cờ của chúng ta." },
      { english: "Hello, Uncle Ho!", vietnamese: "Chúng cháu kính chào Bác Hồ!" }
    ],
    chant: ["Vietnam, our home,", "Mountains, rivers, fields to roam.", "Red flag, yellow star,", "We love our country wherever we are!"],
    game: [
      { question: "Which country do we live in?", vietnamese: "Chúng ta sống ở đất nước nào?", emoji: "🇻🇳", options: ["Vietnam", "Japan", "River"], answer: "Vietnam", explanation: "Vietnam là Việt Nam." },
      { question: "What is this?", vietnamese: "Đây là gì?", emoji: "🚩", options: ["Map", "Flag", "Book"], answer: "Flag", explanation: "Flag là lá cờ." },
      { question: "Who is Uncle Ho?", vietnamese: "Bác Hồ là ai?", emoji: "🌻", options: ["Uncle Ho", "A river", "A bus"], answer: "Uncle Ho", explanation: "Uncle Ho là cách gọi thân thương Bác Hồ trong tiếng Anh." }
    ],
    practice: [
      { question: "Find the map.", vietnamese: "Hãy tìm bản đồ.", emoji: "🗺️", options: ["River", "Flag", "Map"], answer: "Map", explanation: "Map nghĩa là bản đồ." },
      { question: "What flows through the countryside?", vietnamese: "Dòng nước chảy qua quê hương là gì?", emoji: "🏞️", options: ["River", "Flag", "School"], answer: "River", explanation: "River nghĩa là dòng sông." },
      { question: "Say: I love Vietnam.", vietnamese: "Hãy nói: Con yêu Việt Nam.", emoji: "🇻🇳", options: ["I love Vietnam.", "I am rainy.", "This is my bag."], answer: "I love Vietnam.", explanation: "I love Vietnam nghĩa là con yêu Việt Nam." }
    ],
    parentSteps: [
      "Cho bé quan sát bản đồ Việt Nam và lá cờ Tổ quốc.",
      "Giới thiệu tên Vietnam, flag và map bằng lời ngắn, dễ hiểu.",
      "Kể cho bé nghe một câu chuyện hoặc xem tranh phù hợp về Bác Hồ.",
      "Khơi gợi tình yêu quê hương qua gia đình, trường lớp, cảnh đẹp và những việc tốt."
    ],
    parentPrompt: { english: "What country is this? This is Vietnam.", vietnamese: "Đây là đất nước nào? Đây là Việt Nam." }
  },
  11: {
    songs: [{"title":"Welcome to Primary School!","artist":"Team cô Thúy – bản nhạc tự tạo","language":"English","duration":"1–1.5 phút","note":"Bé làm quen trường tiểu học, lớp học, học sinh và đồ dùng học tập.","audioPath":"./assets/music/song-11-primary-school.mp3","videoPath":"./assets/music/videos/song-11-primary-school.mp4","posterPath":"./assets/music/covers/song-11-primary-school.jpg","youtubeVideoId":"4TgFVoWHkZM","youtubeUrl":"https://www.youtube.com/watch?v=4TgFVoWHkZM","youtubeTitle":"The Going to School Song","youtubeChannel":"Boogie Bugs","lyrics":[{"english":"My pencil, my book,","vietnamese":"Bút chì của con, quyển sách của con,"},{"english":"My bag is ready!","vietnamese":"Chiếc cặp đã sẵn sàng!"},{"english":"My classroom is waiting,","vietnamese":"Lớp học đang chờ đón,"},{"english":"I'm happy and steady!","vietnamese":"Con vui vẻ và tự tin!"},{"english":"Primary school, here I come!","vietnamese":"Trường tiểu học ơi, con đến đây!"},{"english":"Learning and having fun!","vietnamese":"Cùng học tập và vui chơi!"},{"english":"Read and write, sing and play,","vietnamese":"Đọc và viết, hát và chơi,"},{"english":"I am ready for a brand-new day!","vietnamese":"Con sẵn sàng cho một ngày mới!"}],"movements":["Giả vờ đeo cặp.","Mở sách và cầm bút viết.","Bước chân tại chỗ như đến trường.","Giơ hai tay lên thể hiện tự tin."]}],
    goal: "Bé làm quen với một số hình ảnh, đồ dùng và hoạt động ở trường tiểu học để chuẩn bị tâm thế vào lớp Một.",
    words: [
      { english: "Primary school", vietnamese: "Trường tiểu học", emoji: "🏫", pronunciation: "/ˈpraɪ.mer.i skuːl/" },
      { english: "Classroom", vietnamese: "Lớp học", emoji: "🏫", pronunciation: "/ˈklæs.ruːm/" },
      { english: "Student", vietnamese: "Học sinh", emoji: "🧑‍🎓", pronunciation: "/ˈstuː.dənt/" },
      { english: "Pencil", vietnamese: "Bút chì", emoji: "✏️", pronunciation: "/ˈpen.səl/" },
      { english: "Ruler", vietnamese: "Thước kẻ", emoji: "📏", pronunciation: "/ˈruː.lər/" }
    ],
    phrases: [
      { english: "This is my primary school.", vietnamese: "Đây là trường tiểu học của con." },
      { english: "I have a pencil.", vietnamese: "Con có một chiếc bút chì." },
      { english: "I am a student.", vietnamese: "Con là học sinh." }
    ],
    chant: ["School is fun, come and see,", "Books and pencils for you and me.", "We can learn and we can play,", "A happy school day every day!"],
    game: [
      { question: "Where do students learn?", vietnamese: "Học sinh học ở đâu?", emoji: "🏫", options: ["Classroom", "River", "Garden"], answer: "Classroom", explanation: "Classroom là lớp học." },
      { question: "What is this?", vietnamese: "Đây là gì?", emoji: "✏️", options: ["Ruler", "Pencil", "Bag"], answer: "Pencil", explanation: "Pencil là bút chì." },
      { question: "Who is learning at school?", vietnamese: "Ai học ở trường?", emoji: "🧑‍🎓", options: ["Student", "Farmer", "Fish"], answer: "Student", explanation: "Student là học sinh." }
    ],
    practice: [
      { question: "Find the ruler.", vietnamese: "Hãy tìm thước kẻ.", emoji: "📏", options: ["Pencil", "Ruler", "Book"], answer: "Ruler", explanation: "Ruler là thước kẻ." },
      { question: "Find the primary school.", vietnamese: "Hãy tìm trường tiểu học.", emoji: "🏫", options: ["Primary school", "Boat", "Flower"], answer: "Primary school", explanation: "Primary school là trường tiểu học." },
      { question: "Say: I am a student.", vietnamese: "Hãy nói: Con là học sinh.", emoji: "🧑‍🎓", options: ["I am a student.", "It is windy.", "I see a cat."], answer: "I am a student.", explanation: "I am a student nghĩa là con là học sinh." }
    ],
    parentSteps: [
      "Trò chuyện với bé về trường tiểu học bằng hình ảnh tích cực, gần gũi.",
      "Giới thiệu lớp học, học sinh, bút chì và thước kẻ.",
      "Cho bé làm quen đồ dùng học tập qua trò chơi tìm đồ vật.",
      "Động viên bé tự tin, không tạo áp lực hoặc làm bé lo lắng về việc vào lớp Một."
    ],
    parentPrompt: { english: "What is this? It is a pencil.", vietnamese: "Đây là gì? Đây là chiếc bút chì." }
  }
};
