window.TOEFL_LISTENING = {
  tracks: {
    partA: {
      id: "partA",
      title: "Audio Part A (Soal 1–30) — Opsional / Pilih Audio",
      subtitle: "PDF Hal. 449 menyebut MP3 No.11; Anda juga dapat memutar Audio No.12/13 atau unggah MP3 No.11",
      src: "public/AUDIO NO.12 - PART B.mp3",
      hasDedicatedFile: false,
      durationHint: 319,
      directions:
        "Directions (Part A): In Part A you will hear short conversations between two people. After each conversation, you will hear a question about the conversation. Choose the best answer (A, B, C, or D).",
      chapters: [],
      cues: [
        { time: 0, end: 319, speaker: "Info Audio", text: "Di PDF Hal. 449, Part A merujuk pada MP3 File No.11. File yang tersedia di folder public adalah AUDIO NO.12 - PART B.mp3 (berisi soal 31–37) dan AUDIO NO.13 - PART C.mp3 (berisi soal 38–50). Anda dapat memilih file MP3 No.11 dari perangkat atau memutar audio yang tersedia." }
      ]
    },
    partB: {
      id: "partB",
      title: "AUDIO NO.12 - PART B.mp3",
      subtitle: "Section 1 • Part B: Longer Conversations (Questions 31–37)",
      src: "public/AUDIO NO.12 - PART B.mp3",
      hasDedicatedFile: true,
      durationHint: 319,
      directions:
        "Directions (Part B): In this part of the test, you will hear longer conversations. After each conversation, you will hear several questions. Choose the best answer (A, B, C, or D).",
      chapters: [
        { id: "pb-intro", label: "Intro & Petunjuk", time: 3, type: "intro" },
        { id: "pb-c1", label: "Percakapan 1: Perjalanan Bandara", time: 13, type: "talk" },
        { id: "pb-q31", label: "Soal 31", time: 137, type: "question", qNum: 31 },
        { id: "pb-q32", label: "Soal 32", time: 152, type: "question", qNum: 32 },
        { id: "pb-q33", label: "Soal 33", time: 168, type: "question", qNum: 33 },
        { id: "pb-q34", label: "Soal 34", time: 184, type: "question", qNum: 34 },
        { id: "pb-c2", label: "Percakapan 2: Lincoln Inn", time: 199, type: "talk" },
        { id: "pb-q35", label: "Soal 35", time: 280, type: "question", qNum: 35 },
        { id: "pb-q36", label: "Soal 36", time: 295, type: "question", qNum: 36 },
        { id: "pb-q37", label: "Soal 37", time: 309, type: "question", qNum: 37 }
      ],
      cues: [
        { time: 3, end: 13, speaker: "Narrator", text: "Petunjuk Part B & pengantar Soal 31–34.", qNum: null },
        { time: 13, end: 76, speaker: "Bella & Edward", text: "Bella menelepon Edward untuk meminta tumpangan ke bandara pada 13 Juni malam (penerbangan pukul 23:00).", qNum: null },
        { time: 76, end: 112, speaker: "Bella & Edward", text: "Diskusi hari Jumat tanggal 13 (takhayul) dan jadwal Edward pulang konferensi dari Chicago sekitar pukul 21:30.", qNum: null },
        { time: 112, end: 137, speaker: "Bella & Edward", text: "Edward menawarkan meminjam van milik ayahnya agar barang Bella muat.", qNum: null },
        { time: 137, end: 152, speaker: "Question 31", text: "Pertanyaan topik utama percakapan pertama.", qNum: 31 },
        { time: 152, end: 168, speaker: "Question 32", text: "Pertanyaan alasan Bella mengira Edward mungkin tidak ingin membantu.", qNum: 32 },
        { time: 168, end: 184, speaker: "Question 33", text: "Pertanyaan alasan Edward mengira mungkin sedikit terlambat.", qNum: 33 },
        { time: 184, end: 199, speaker: "Question 34", text: "Pertanyaan perasaan Edward tentang meminjam van ayahnya.", qNum: 34 },
        { time: 199, end: 280, speaker: "Conversation 2", text: "Percakapan 2 (Soal 35–37): Pekerjaan dapur di Lincoln Inn, bayaran, dan lowongan kerja.", qNum: null },
        { time: 280, end: 295, speaker: "Question 35", text: "Pertanyaan pendapat pria tentang bayaran kerjanya.", qNum: 35 },
        { time: 295, end: 309, speaker: "Question 36", text: "Pertanyaan alasan wanita merasa iri.", qNum: 36 },
        { time: 309, end: 319, speaker: "Question 37", text: "Pertanyaan alasan pria merasa belum bisa membantu wanita.", qNum: 37 }
      ]
    },
    partC: {
      id: "partC",
      title: "AUDIO NO.13 - PART C.mp3",
      subtitle: "Section 1 • Part C: Short Talks (Questions 38–50)",
      src: "public/AUDIO NO.13 - PART C.mp3",
      hasDedicatedFile: true,
      durationHint: 520,
      directions:
        "Directions (Part C): In this part of the test, you will hear several talks. After each talk, you will hear some questions. Choose the best answer (A, B, C, or D).",
      chapters: [
        { id: "pc-t1", label: "Talk 1: Tim Lari Lintas Alam", time: 5, type: "talk" },
        { id: "pc-q38", label: "Soal 38", time: 108, type: "question", qNum: 38 },
        { id: "pc-q39", label: "Soal 39", time: 120, type: "question", qNum: 39 },
        { id: "pc-q40", label: "Soal 40", time: 135, type: "question", qNum: 40 },
        { id: "pc-q41", label: "Soal 41", time: 149, type: "question", qNum: 41 },
        { id: "pc-t2", label: "Talk 2: Sejarah & Manfaat Emas", time: 162, type: "talk" },
        { id: "pc-q42", label: "Soal 42", time: 303, type: "question", qNum: 42 },
        { id: "pc-q43", label: "Soal 43", time: 321, type: "question", qNum: 43 },
        { id: "pc-q44", label: "Soal 44", time: 335, type: "question", qNum: 44 },
        { id: "pc-q45", label: "Soal 45", time: 352, type: "question", qNum: 45 },
        { id: "pc-t3", label: "Talk 3: Perilaku Menguap Hewan", time: 368, type: "talk" },
        { id: "pc-q46", label: "Soal 46", time: 451, type: "question", qNum: 46 },
        { id: "pc-q47", label: "Soal 47", time: 464, type: "question", qNum: 47 },
        { id: "pc-q48", label: "Soal 48", time: 479, type: "question", qNum: 48 },
        { id: "pc-q49", label: "Soal 49", time: 493, type: "question", qNum: 49 },
        { id: "pc-q50", label: "Soal 50", time: 508, type: "question", qNum: 50 }
      ],
      cues: [
        { time: 5, end: 108, speaker: "Talk 1 (Coach)", text: "Pengarahan tim lari lintas alam: latihan 3 jam/hari, latihan mandiri hari Minggu, dan pengorbanan aktivitas sosial akhir pekan.", qNum: null },
        { time: 108, end: 120, speaker: "Question 38", text: "Tujuan pembicaraan pelatih.", qNum: 38 },
        { time: 120, end: 135, speaker: "Question 39", text: "Saran pembicara untuk hari Minggu.", qNum: 39 },
        { time: 135, end: 149, speaker: "Question 40", text: "Pernyataan tentang aktivitas sosial akhir pekan.", qNum: 40 },
        { time: 149, end: 162, speaker: "Question 41", text: "Kegiatan yang kemungkinan terjadi selanjutnya.", qNum: 41 },
        { time: 162, end: 303, speaker: "Talk 2 (Gold)", text: "Pembahasan emas: keindahan, ketahanan korosi, kelenturan untuk industri & gedung pencakar langit, serta eksplorasi wilayah baru.", qNum: null },
        { time: 303, end: 321, speaker: "Question 42", text: "Alasan emas populer selama 6.000 tahun.", qNum: 42 },
        { time: 321, end: 335, speaker: "Question 43", text: "Mengapa sifat lunak emas sangat berguna.", qNum: 43 },
        { time: 335, end: 352, speaker: "Question 44", text: "Fungsi emas pada konstruksi gedung pencakar langit.", qNum: 44 },
        { time: 352, end: 368, speaker: "Question 45", text: "Dampak di suatu daerah setelah emas ditemukan.", qNum: 45 },
        { time: 368, end: 451, speaker: "Talk 3 (Yawning)", text: "Pembahasan perilaku menguap hewan: ikan & kadal, kuda nil, hewan sosial, serta alasan fisiologis oksigen.", qNum: null },
        { time: 451, end: 464, speaker: "Question 46", text: "Poin utama pembicara tentang menguap.", qNum: 46 },
        { time: 464, end: 479, speaker: "Question 47", text: "Kapan kuda nil cenderung menguap.", qNum: 47 },
        { time: 479, end: 493, speaker: "Question 48", text: "Mengapa ikan dan kadal menguap.", qNum: 48 },
        { time: 493, end: 508, speaker: "Question 49", text: "Alasan fisiologis menguap yang disebutkan.", qNum: 49 },
        { time: 508, end: 520, speaker: "Question 50", text: "Bagaimana hewan menahan kuapan.", qNum: 50 }
      ]
    }
  },

  questions: [
    // ==================== PART A (1–30) FROM PDF HAL. 450–453 ====================
    { id: "s1-1", number: 1, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 1 and choose the best answer:", options: { A: "She doesn't have to bring her luggage by herself.", B: "The porter helps her bringing her luggage.", C: "Nobody bring her luggage for her.", D: "The luggage is heavy." }, answer: "C", explanation: "Kunci Jawaban PDF (Hal. 480): C." },
    { id: "s1-2", number: 2, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 2 and choose the best answer:", options: { A: "The major department is psychology.", B: "The woman will study in psychology.", C: "The woman is a psychology lecturer.", D: "The woman wants to go to the university." }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B." },
    { id: "s1-3", number: 3, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 3 and choose the best answer:", options: { A: "She has the same opinion with the man's opinion.", B: "She thinks different from the man.", C: "She will not say it again.", D: "She doesn't think so." }, answer: "A", explanation: "Kunci Jawaban PDF (Hal. 480): A." },
    { id: "s1-4", number: 4, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 4 and choose the best answer:", options: { A: "He is going to buy a calendar on Tuesday.", B: "He's going to see the calendar.", C: "He's hanging the calendar on the wall.", D: "The calendar should be changed." }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B." },
    { id: "s1-5", number: 5, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 5 and choose the best answer:", options: { A: "He was very helpful.", B: "He did good jobs.", C: "He ran his works well.", D: "He's not good." }, answer: "D", explanation: "Kunci Jawaban PDF (Hal. 480): D." },
    { id: "s1-6", number: 6, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 6 and choose the best answer:", options: { A: "He always cooks every night.", B: "He cooks sometimes.", C: "His friend cooks for him every night.", D: "He never cooks." }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B." },
    { id: "s1-7", number: 7, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 7 and choose the best answer:", options: { A: "The can do nothing.", B: "The machine will be cut.", C: "She is going to turn off the machine.", D: "The men fix the machine well." }, answer: "A", explanation: "Kunci Jawaban PDF (Hal. 480): A." },
    { id: "s1-8", number: 8, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 8 and choose the best answer:", options: { A: "He wants to go to the market too.", B: "He doesn't want to go with the woman.", C: "He holds the woman's hands for few minutes.", D: "He goes somewhere alone." }, answer: "A", explanation: "Kunci Jawaban PDF (Hal. 480): A." },
    { id: "s1-9", number: 9, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 9 and choose the best answer:", options: { A: "The man can drink the tea right now.", B: "The man can add some ice in it.", C: "The man should wait a moment before drink it.", D: "The cannot drink the tea." }, answer: "C", explanation: "Kunci Jawaban PDF (Hal. 480): C." },
    { id: "s1-10", number: 10, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 10 and choose the best answer:", options: { A: "Train station", B: "Airport", C: "Parking Area", D: "Cinema" }, answer: "D", explanation: "Kunci Jawaban PDF (Hal. 480): D." },
    { id: "s1-11", number: 11, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 11 and choose the best answer:", options: { A: "The man comes late every morning.", B: "The man can't work at 8 o'clock.", C: "The man waits for the woman at the office.", D: "The man does the job well." }, answer: "D", explanation: "Kunci Jawaban PDF (Hal. 480): D." },
    { id: "s1-12", number: 12, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 12 and choose the best answer:", options: { A: "He is happy.", B: "He is upset.", C: "He is unenthusiastic.", D: "He is not glad." }, answer: "A", explanation: "Kunci Jawaban PDF (Hal. 480): A." },
    { id: "s1-13", number: 13, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 13 and choose the best answer:", options: { A: "Shee enjoyed the vacation.", B: "She didn't enjoy the vacation.", C: "She visited a lot of places.", D: "She got a new passport." }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B." },
    { id: "s1-14", number: 14, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 14 and choose the best answer:", options: { A: "The woman should take the 8th bus.", B: "The woman should take the bus number 8.", C: "The woman must take 8 buses.", D: "The woman must take the bus at 8." }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B." },
    { id: "s1-15", number: 15, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 15 and choose the best answer:", options: { A: "She agrees to the man.", B: "She doesn't want hear it again.", C: "She disagree to the man.", D: "She will say that word one more time." }, answer: "A", explanation: "Kunci Jawaban PDF (Hal. 480): A." },
    { id: "s1-16", number: 16, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 16 and choose the best answer:", options: { A: "He has finished.", B: "He finished his experiment well.", C: "He didn't do the experiment.", D: "He has not finished yet." }, answer: "D", explanation: "Kunci Jawaban PDF (Hal. 480): D." },
    { id: "s1-17", number: 17, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 17 and choose the best answer:", options: { A: "Hank serves costly food.", B: "Hank serves affordable food.", C: "Hank serves expensive food.", D: "Hank sell unreachable food." }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B." },
    { id: "s1-18", number: 18, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 18 and choose the best answer:", options: { A: "Drugstore", B: "Lawyer Office", C: "Home", D: "Clinic" }, answer: "D", explanation: "Kunci Jawaban PDF (Hal. 480): D." },
    { id: "s1-19", number: 19, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 19 and choose the best answer:", options: { A: "She didn't get anything", B: "The store has nothing that she wants.", C: "She found what she wants.", D: "The shirt is too big for her." }, answer: "C", explanation: "Kunci Jawaban PDF (Hal. 480): C." },
    { id: "s1-20", number: 20, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 20 and choose the best answer:", options: { A: "He get a great view.", B: "He enjoyed it much.", C: "He didn't enjoy it.", D: "He was glad to be there." }, answer: "C", explanation: "Kunci Jawaban PDF (Hal. 480): C." },
    { id: "s1-21", number: 21, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 21 and choose the best answer:", options: { A: "He's going to take a rest after doing his work.", B: "He's going home to work again.", C: "He's going to the rest room.", D: "He's finishing his job." }, answer: "A", explanation: "Kunci Jawaban PDF (Hal. 480): A." },
    { id: "s1-22", number: 22, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 22 and choose the best answer:", options: { A: "Marry will forgive her.", B: "Marry will not forgive her.", C: "Marry is nice person.", D: "Marry is kind." }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B." },
    { id: "s1-23", number: 23, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 23 and choose the best answer:", options: { A: "Martha went on her vacation.", B: "Martha will come back next week.", C: "Martha hasn't gone on vacation yet.", D: "Martha enjoyed the vacation." }, answer: "C", explanation: "Kunci Jawaban PDF (Hal. 480): C." },
    { id: "s1-24", number: 24, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 24 and choose the best answer:", options: { A: "The people are at the back of the restaurant.", B: "No seat and table are available.", C: "The people went through the back.", D: "The people don't want come back." }, answer: "A", explanation: "Kunci Jawaban PDF (Hal. 480): A." },
    { id: "s1-25", number: 25, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 25 and choose the best answer:", options: { A: "A lof of fresh fruits are in the market.", B: "The market sells many fresh fruits.", C: "There is no fresh fruit.", D: "The fresh fruits are costly." }, answer: "C", explanation: "Kunci Jawaban PDF (Hal. 480): C." },
    { id: "s1-26", number: 26, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 26 and choose the best answer:", options: { A: "He says nothing.", B: "He doesn't know anything.", C: "He phoned Bill last night.", D: "He agrees with what the woman says." }, answer: "D", explanation: "Kunci Jawaban PDF (Hal. 480): D." },
    { id: "s1-27", number: 27, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 27 and choose the best answer:", options: { A: "Billy is healthy.", B: "Billy comes to the class at six.", C: "Billy met the woman this morning.", D: "Billy doesn't need her anymore." }, answer: "A", explanation: "Kunci Jawaban PDF (Hal. 480): A." },
    { id: "s1-28", number: 28, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 28 and choose the best answer:", options: { A: "The woman should take a rest at home.", B: "The woman should begin to work.", C: "The woman should go outside.", D: "The woman should ask the man's help." }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B." },
    { id: "s1-29", number: 29, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 29 and choose the best answer:", options: { A: "She can finish her job well.", B: "She works for the professor.", C: "She needs the man to help her.", D: "She can't finish the job either." }, answer: "D", explanation: "Kunci Jawaban PDF (Hal. 480): D." },
    { id: "s1-30", number: 30, section: "section1", part: "partA", partLabel: "Section 1 • Part A", prompt: "Listen to Question 30 and choose the best answer:", options: { A: "The woman forget to mail the package.", B: "The woman doesn't remember to mail the package.", C: "The woman sell the package.", D: "The woman doesn't forget to send the package." }, answer: "D", explanation: "Kunci Jawaban PDF (Hal. 480): D." },

    // ==================== PART B (31–37) FROM PDF HAL. 453–454 ====================
    { id: "s1-31", number: 31, section: "section1", part: "partB", partLabel: "Section 1 • Part B", talkGroup: "Percakapan 1: Perjalanan Bandara", audioTime: 137, talkTime: 13, prompt: "Listen to Question 31 in AUDIO NO.12 - PART B and choose the best answer:", options: { A: "Superstitions", B: "Transportation arrangement", C: "Borrowing a car", D: "Moving to a new home" }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B. Bella menelepon Edward untuk mengatur transportasi ke bandara." },
    { id: "s1-32", number: 32, section: "section1", part: "partB", partLabel: "Section 1 • Part B", talkGroup: "Percakapan 1: Perjalanan Bandara", audioTime: 152, talkTime: 13, prompt: "Listen to Question 32 in AUDIO NO.12 - PART B and choose the best answer:", options: { A: "He might be supertitious.", B: "He'll be in Chicago that evening.", C: "He won't be able to borrow his father's van.", D: "He won't be able to get there on time." }, answer: "A", explanation: "Kunci Jawaban PDF (Hal. 480): A. Tanggal 13 Juni jatuh pada hari Jumat (Friday the 13th)." },
    { id: "s1-33", number: 33, section: "section1", part: "partB", partLabel: "Section 1 • Part B", talkGroup: "Percakapan 1: Perjalanan Bandara", audioTime: 168, talkTime: 13, prompt: "Listen to Question 33 in AUDIO NO.12 - PART B and choose the best answer:", options: { A: "He's having dinner with some friends thath evening.", B: "He will be driving his father's van instead of his car.", C: "He will be flying in from Chicago earlier that evening.", D: "He always drives more slowly on Friday the thirteenth." }, answer: "C", explanation: "Kunci Jawaban PDF (Hal. 480): C. Edward terbang kembali dari konferensi di Chicago pada awal malam itu." },
    { id: "s1-34", number: 34, section: "section1", part: "partB", partLabel: "Section 1 • Part B", talkGroup: "Percakapan 1: Perjalanan Bandara", audioTime: 184, talkTime: 13, prompt: "Listen to Question 34 in AUDIO NO.12 - PART B and choose the best answer:", options: { A: "He would rather take his own car.", B: "His father might need it to help a friend move.", C: "His quite sure it won't be a problem.", D: "He doesn't know if it is big enough to hold all of Bella's things." }, answer: "C", explanation: "Kunci Jawaban PDF (Hal. 480): C. Edward yakin meminjam van ayahnya tidak akan menjadi masalah." },
    { id: "s1-35", number: 35, section: "section1", part: "partB", partLabel: "Section 1 • Part B", talkGroup: "Percakapan 2: Lincoln Inn", audioTime: 280, talkTime: 199, prompt: "Listen to Question 35 in AUDIO NO.12 - PART B and choose the best answer:", options: { A: "He thinks it's high considering the type of work he is doing.", B: "He would like to earn more, but he feels there are other benefits as well.", C: "He can use it to buy some good reference books.", D: "He thinks it is about right." }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B. Selain upah, ia merasa akan memperoleh referensi kerja yang baik." },
    { id: "s1-36", number: 36, section: "section1", part: "partB", partLabel: "Section 1 • Part B", talkGroup: "Percakapan 2: Lincoln Inn", audioTime: 295, talkTime: 199, prompt: "Listen to Question 36 in AUDIO NO.12 - PART B and choose the best answer:", options: { A: "She is looking for a job and can't find one.", B: "She loves making salads and has experience as a baker.", C: "She was supposed to work at the Lincoln Inn, but they told her they didn't need her anymore.", D: "She had a summer job last year but didn't get asked back again for this summer." }, answer: "A", explanation: "Kunci Jawaban PDF (Hal. 480): A. Wanita itu sudah mencari pekerjaan selama berminggu-minggu namun belum berhasil." },
    { id: "s1-37", number: 37, section: "section1", part: "partB", partLabel: "Section 1 • Part B", talkGroup: "Percakapan 2: Lincoln Inn", audioTime: 309, talkTime: 199, prompt: "Listen to Question 37 in AUDIO NO.12 - PART B and choose the best answer:", options: { A: "He doesn't think he'll be able to keep his own job.", B: "He doesn't think the Lincoln Inn needs any more help right now.", C: "He wants to wait until summer to ask about a job.", D: "There is only one position for a salad maker at the Lincoln Inn." }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B. Pria itu merasa Lincoln Inn sedang tidak membutuhkan tambahan pegawai saat ini." },

    // ==================== PART C (38–50) FROM PDF HAL. 454–456 ====================
    { id: "s1-38", number: 38, section: "section1", part: "partC", partLabel: "Section 1 • Part C", talkGroup: "Talk 1: Tim Lari Lintas Alam", audioTime: 108, talkTime: 5, prompt: "Listen to Question 38 in AUDIO NO.13 - PART C and choose the best answer:", options: { A: "To explain the rewards of long distance running.", B: "To raise some funds for a sports event.", C: "To describe the sacrifice necessary to be on the running team.", D: "To discuss the first day of team practice." }, answer: "C", explanation: "Kunci Jawaban PDF (Hal. 480): C." },
    { id: "s1-39", number: 39, section: "section1", part: "partC", partLabel: "Section 1 • Part C", talkGroup: "Talk 1: Tim Lari Lintas Alam", audioTime: 120, talkTime: 5, prompt: "Listen to Question 39 in AUDIO NO.13 - PART C and choose the best answer:", options: { A: "Rest all day", B: "Work out on their own.", C: "Meet with their coach.", D: "Participate in a race." }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B." },
    { id: "s1-40", number: 40, section: "section1", part: "partC", partLabel: "Section 1 • Part C", talkGroup: "Talk 1: Tim Lari Lintas Alam", audioTime: 135, talkTime: 5, prompt: "Listen to Question 40 in AUDIO NO.13 - PART C and choose the best answer:", options: { A: "Team members will enjoy a busy social life on weekends.", B: "Team members won't have much time for social activities on weekends.", C: "Friday night will be free for social activities.", D: "Team members will be too tired to do much on the weekend." }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B." },
    { id: "s1-41", number: 41, section: "section1", part: "partC", partLabel: "Section 1 • Part C", talkGroup: "Talk 1: Tim Lari Lintas Alam", audioTime: 149, talkTime: 5, prompt: "Listen to Question 41 in AUDIO NO.13 - PART C and choose the best answer:", options: { A: "Practice will begin.", B: "The speaker will talk about the advantages of sports.", C: "The speaker will collect the money.", D: "Parents will go home." }, answer: "A", explanation: "Kunci Jawaban PDF (Hal. 480): A." },
    { id: "s1-42", number: 42, section: "section1", part: "partC", partLabel: "Section 1 • Part C", talkGroup: "Talk 2: Emas (Gold)", audioTime: 303, talkTime: 162, prompt: "Listen to Question 42 in AUDIO NO.13 - PART C and choose the best answer:", options: { A: "It is more valuable than other metals.", B: "It is very beautiful and not easily destroyed.", C: "It attracts people to new areas and encourages exploration.", D: "It is useful in televisions, missiles, and spacecraft." }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B." },
    { id: "s1-43", number: 43, section: "section1", part: "partC", partLabel: "Section 1 • Part C", talkGroup: "Talk 2: Emas (Gold)", audioTime: 321, talkTime: 162, prompt: "Listen to Question 43 in AUDIO NO.13 - PART C and choose the best answer:", options: { A: "It doesn't tarnish or corrode.", B: "It can be used to conduct electricity.", C: "It can be easily mined.", D: "It can be formed into many shapes." }, answer: "D", explanation: "Kunci Jawaban PDF (Hal. 480): D." },
    { id: "s1-44", number: 44, section: "section1", part: "partC", partLabel: "Section 1 • Part C", talkGroup: "Talk 2: Emas (Gold)", audioTime: 335, talkTime: 162, prompt: "Listen to Question 44 in AUDIO NO.13 - PART C and choose the best answer:", options: { A: "It makes them shine in the dark so that airplanes can avoid hitting them.", B: "It makes the skyline of a city glitter, which is very attractive.", C: "It helps buildings ctay cool in summer and warm in winter.", D: "It helps keep the metal parts of buildings from corroding." }, answer: "C", explanation: "Kunci Jawaban PDF (Hal. 480): C." },
    { id: "s1-45", number: 45, section: "section1", part: "partC", partLabel: "Section 1 • Part C", talkGroup: "Talk 2: Emas (Gold)", audioTime: 352, talkTime: 162, prompt: "Listen to Question 45 in AUDIO NO.13 - PART C and choose the best answer:", options: { A: "People experiment with new uses of gold.", B: "More pottery, jewelry, medicine, and religious objects are produced.", C: "Many people move to the area to look for gold, and development occurs.", D: "Gold becomes readily available, and it it no longer considered valuable." }, answer: "C", explanation: "Kunci Jawaban PDF (Hal. 480): C." },
    { id: "s1-46", number: 46, section: "section1", part: "partC", partLabel: "Section 1 • Part C", talkGroup: "Talk 3: Perilaku Menguap Hewan", audioTime: 451, talkTime: 368, prompt: "Listen to Question 46 in AUDIO NO.13 - PART C and choose the best answer:", options: { A: "Animals yawn for a number of reasons.", B: "Yawning results only from fatigue or boredom.", C: "Human yawns are the same as those of other animals.", D: "Only social animals yawn." }, answer: "A", explanation: "Kunci Jawaban PDF (Hal. 480): A." },
    { id: "s1-47", number: 47, section: "section1", part: "partC", partLabel: "Section 1 • Part C", talkGroup: "Talk 3: Perilaku Menguap Hewan", audioTime: 464, talkTime: 368, prompt: "Listen to Question 47 in AUDIO NO.13 - PART C and choose the best answer:", options: { A: "When they are swimming.", B: "When they are quarreling.", C: "When they are socializing.", D: "When they are eating." }, answer: "B", explanation: "Kunci Jawaban PDF (Hal. 480): B." },
    { id: "s1-48", number: 48, section: "section1", part: "partC", partLabel: "Section 1 • Part C", talkGroup: "Talk 3: Perilaku Menguap Hewan", audioTime: 479, talkTime: 368, prompt: "Listen to Question 48 in AUDIO NO.13 - PART C and choose the best answer:", options: { A: "To intimidate the intruders on their territory.", B: "To settle a quarrel.", C: "To establish the pecking order within the social groups.", D: "To calm social tensions." }, answer: "A", explanation: "Kunci Jawaban PDF (Hal. 480): A." },
    { id: "s1-49", number: 49, section: "section1", part: "partC", partLabel: "Section 1 • Part C", talkGroup: "Talk 3: Perilaku Menguap Hewan", audioTime: 493, talkTime: 368, prompt: "Listen to Question 49 in AUDIO NO.13 - PART C and choose the best answer:", options: { A: "To exercise the jaw muscles.", B: "To eliminate fatigue.", C: "To get greater strength for attacking.", D: "To gain more oxygen." }, answer: "D", explanation: "Kunci Jawaban PDF (Hal. 480): D." },
    { id: "s1-50", number: 50, section: "section1", part: "partC", partLabel: "Section 1 • Part C", talkGroup: "Talk 3: Perilaku Menguap Hewan", audioTime: 508, talkTime: 368, prompt: "Listen to Question 50 in AUDIO NO.13 - PART C and choose the best answer:", options: { A: "Looking away", B: "Opening their mouths", C: "Covering their mouths", D: "Covering their eyes" }, answer: "C", explanation: "Kunci Jawaban PDF (Hal. 480): C." }
  ]
};
