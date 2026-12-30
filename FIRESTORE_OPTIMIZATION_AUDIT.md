# BÁO CÁO KIỂM TOÁN TỐI ƯU CHI PHÍ FIRESTORE & HIỆU NĂNG HỆ THỐNG

> **Dự án:** Vương Quốc Tri Thức — Nền tảng Học tập Lớp 4  
> **Firebase Project ID:** `aqueous-avenue-hrtgb`  
> **Firestore Database ID:** `ai-studio-a3cefcb0-264a-4a87-9b4a-74ed7738939d` (**Cloud Firestore Enterprise Edition**)  
> **Ngăn xếp công nghệ:** React `19.0.1` · Vite `8.3.0` · TypeScript `7.0.2` · Express `4.21.2` (`server.ts`, chỉ proxy Gemini AI, **0 lệnh Firestore phía server**) · Firebase JS SDK `^13.4.0` · PWA (`vite-plugin-pwa`)  
> **Trạng thái kiểm toán:** Chỉ đọc & phân tích mã nguồn (chưa chỉnh sửa mã ứng dụng, `firestore.rules` hay dữ liệu Production).

---

## 1. EXECUTIVE SUMMARY (TÓM TẮT ĐIỀU HÀNH)

### 1.1. Đánh giá tổng quan kiến trúc hiện tại
Hệ thống đã trải qua nhiều vòng tối ưu đáng ghi nhận so với một ứng dụng Firestore thông thường:
- Đã loại bỏ gần như toàn bộ `onSnapshot()` mở rộng (toàn dự án **chỉ còn duy nhất 1 `onSnapshot`** cho `studentEnrollments/{uid}` để khóa phiên đăng nhập).
- Đã triển khai kiến trúc cache 3 tầng: In-Memory + Custom IndexedDB (`vqtt_persistent_cache_v1`) + Firestore SDK `persistentLocalCache` (đa tab).
- Đã tách phần HTML nặng của Xưởng Mô phỏng sang collection riêng `mathSimulationBodies/{simId}` và lười tải (lazy-load) cho Gamification, Quests, MiniGames, và Admin tab groups.
- Không có `React.StrictMode` trong `src/main.tsx`, không có Firebase Admin SDK hay Cron Job/Cloud Functions chạy ngầm gây đọc/ghi ẩn trên server.

**Tuy nhiên**, kiểm toán toàn bộ mã nguồn, `firestore.rules` (2.541 dòng, 38 collections) và đối chiếu với số liệu thực tế từ Firebase Console (`13K → 15K` reads trong 4–5 giờ; `1.1K` reads trong 60 phút gồm 2 đỉnh ~550 reads/phút; chênh lệch rất lớn so với bộ đếm cục bộ `1.874` reads trên trình duyệt) cho thấy hệ thống vẫn còn **5 điểm nghẽn nghiêm trọng (P0)** và **5 vấn đề ưu tiên cao (P1)** có nguy cơ làm chạm hạn mức **50.000 read units / ngày** và **40.000 write units / ngày** của gói miễn phí Firestore Enterprise ngay ở quy mô chỉ **50–150 học sinh/ngày** nếu không xử lý triệt để.

### 1.2. Nguyên nhân gốc rễ khiến Firestore Reads & Writes thực tế cao bất thường
1. **Cơ chế tính phí của Firestore Enterprise Edition (4 KiB/Read Unit, 1 KiB/Write Unit) kết hợp payload lớn bị ẩn khỏi bộ đếm cục bộ**:
   - `mathSimulationBodies/{simId}` chứa `htmlContent` lên tới **900 KB** → 1 lượt học sinh mở 1 mô phỏng 400 KB tốn **~100 Enterprise Read Units** (1 lượt Admin lưu tốn **~400 Write Units**), nhưng `quotaMonitor.ts` chỉ đếm là `1`!
   - `learningResources` nhúng thẳng `crosswordJson` (tới **200 KB**) trong collection danh sách → mỗi lần vào môn học quét danh sách sẽ đọc luôn toàn bộ JSON ô chữ chưa mở!
   - `users/{uid}/progress/{sessionId}` lưu nguyên `answersMap` (tới 95 câu) + `optionOrderMap` → kích thước **10–60 KiB/doc** = **3–15 Read Units** và **10–60 Write Units** mỗi bài làm!
2. **Hiệu ứng "Bùng nổ đọc khi `curriculumVersion !== 'v0'` hoặc `cloudQuestionSubjects` được kích hoạt"**:
   - Dữ liệu gốc đóng gói sẵn trong mã nguồn đã có đủ **7 môn, 104 chuyên đề, 492 bài học, 183 bộ đề và 8.714 câu hỏi** (Toán: 3.216, Tiếng Anh: 2.323, Khoa học: 997, Tiếng Việt: 854, Lịch sử & Địa lí: 575, Toán Violympic: 550, Công nghệ: 199).
   - Chỉ cần `appSettings/global.curriculumVersion !== 'v0'`, mỗi trình duyệt mới / chế độ ẩn danh / xóa cache quét **414–786 metadata docs (~550–1.000 Read Units)** — giải thích **chính xác 2 đỉnh ~550 reads/phút** lúc 7:15 PM và 7:23 PM trên biểu đồ Firebase Console!
   - Nghiêm trọng hơn, nếu `cloudQuestionSubjects` chứa `['*']` hoặc `['toan']`, 1 học sinh mới mở môn Toán sẽ tải tới `limit(1500)` câu hỏi = **1.500–3.000 Read Units/học sinh** (chỉ 20 học sinh mới = vỡ hạn mức 50K!).
3. **Lỗi khuếch đại ghi/đọc (Write & Read Amplification) trong `AdminDashboardShell.tsx` (`handleUpdateCms`)**:
   - Vòng lặp cập nhật `subjectOverrides`, `examOverrides`, `topicOverrides`, `lessonOverrides` (dòng 312–562) **không lọc diff** (khác với `questionOverrides` đã lọc). Mỗi lần Admin sửa bất kỳ 1 mục nào, hệ thống ghi lại **toàn bộ** các bản ghi override đã tồn tại trước đó, kèm `getDoc()` tiền kiểm tra, đồng thời tự động tăng `curriculumVersion` → vô hiệu hóa cache của **toàn bộ học sinh**!
4. **Cơn bão truy vấn N+1 trong `AdminGoogleSheetsSyncModal.tsx` (dòng 95–131)**:
   - Ngay khi Admin mở modal xuất Google Sheets (chưa cần bấm nút Đồng bộ), `useEffect` tự động gọi `fetchStudentProgressSnapshotForAdmin(uid)` cho **tất cả N học sinh** (5–8 queries/em → **200–320 queries / 1.200–3.000+ Read Units** cho lớp 40 em chỉ trong vài giây!).
5. **Chi phí đọc ngầm từ `firestore.rules` (Security Rules Dependent Reads)**:
   - `isApprovedStudent()` đọc `studentEnrollments/{uid}` và `isGuestModePublished()` đọc `appSettings/global` trên **hầu hết mọi truy vấn/lệnh ghi**.
   - Đặc biệt, ghi vào `users/{uid}/progress` tốn tới **+2 Rules reads** (`studentEnrollments/{uid}` + `exists(/users/{uid})`) cho mỗi lần lưu! Non-owner Admin có thể tốn **+3 Rules reads** mỗi query do thứ tự kiểm tra ngắn mạch trong `canReadPublishedContent()`.
6. **Nhân bản ghi khi nộp bài (6–8 collections song song)**:
   - Hoàn thành 1 bài luyện tập/đề thi hiện kích hoạt **8–28 document writes** (= **25–120+ Write Units**) trải dài trên `users/{uid}/progress`, `studentAttempts`, `studentAnswers`, `studentProgress`, `achievements`, `xpTransactions`, `rewardEvents`, `playerAchievements`, `playerProfiles`, và `users/{uid}`.

### 1.3. Tiềm năng tối ưu ước tính (dựa trên phân tích mã nguồn)
- **Giai đoạn 1–3 (Khẩn cấp + Cache + Nội dung):** Giảm ước tính **70–85% Enterprise Read Units** trên mỗi phiên học mới/Admin và loại bỏ hoàn toàn các đỉnh đột biến 550–3.000 reads bất ngờ.
- **Giai đoạn 4–5 (Gom ghi + Kiến trúc dữ liệu + Rules):** Giảm ước tính **60–75% Enterprise Write Units** khi hoàn thành bài làm và **40–60% Security Rules dependent reads**.
- **Khả năng mở rộng sau tối ưu đầy đủ:** Hệ thống có thể phục vụ an toàn **500–1.000 DAU** (học sinh quay lại + tỷ lệ thiết bị mới hợp lý) ngay trong gói miễn phí 50K read units / 40K write units mỗi ngày (chi tiết công thức & giả định ở Mục 6).

### 1.4. Dữ liệu còn thiếu cần bổ sung từ Production để đo lường tuyệt đối chính xác
Do báo cáo này kiểm toán từ mã nguồn tĩnh và 4 ảnh chụp màn hình, các số liệu thực tế sau từ Firebase Console / Google Cloud Monitoring cần được xác nhận trước khi chốt ngưỡng định mức Production:
1. Số lượng document hiện có trên từng collection Production (`questions`, `topics`, `lessons`, `examSets`, `mathSimulations`, `mathSimulationBodies`, `learningResources`, `studentEnrollments`, `studentAttempts`, `studentAnswers`, `xpTransactions`, `adminLogs`).
2. Giá trị thực tế của document `/appSettings/global` trên Production (đặc biệt trường `curriculumVersion` và `cloudQuestionSubjects`).
3. Kích thước trung bình (KiB) của 1 doc `mathSimulationBodies`, `learningResources`, và `users/{uid}/progress` trên Production.
4. Số học sinh hoạt động thực tế mỗi ngày (DAU), tỷ lệ truy cập từ thiết bị mới / trình duyệt ẩn danh (Incognito), số bài làm/học sinh/ngày, và số lần Admin mở bảng điều khiển / xuất Google Sheets mỗi ngày.
5. Biểu đồ tách biệt `document/read_count` vs `rules_evaluation_count` trên Google Cloud Monitoring → Query Insights.

---

## 2. FIRESTORE OPERATION INVENTORY (KIỂM KÊ 100% LỆNH FIRESTORE)

Toàn bộ mã nguồn đã được rà soát tự động bằng `grep` và đọc trực tiếp:
- **Backend (`server.ts`, `server/`, `netlify/functions/`):** **0 lệnh Firestore** (không cài `firebase-admin`).
- **Frontend:** Toàn bộ thao tác Firestore tập trung trong đúng **11 tệp dịch vụ/context** (và 1 tệp cấu hình `config.ts`).

### Phân biệt đơn vị tính phí trên Firestore Enterprise Edition
| Loại chi phí | Cách Firestore Enterprise tính | Ghi chú trong báo cáo |
| :--- | :--- | :--- |
| **Document Read Unit** | `ceil(doc_bytes / 4096)` tối thiểu 1 unit/doc; query trả 0 doc vẫn tính **1 unit** | Ký hiệu `RU` (Read Units) |
| **Document Write Unit** | `ceil(max(old_bytes, new_bytes) / 1024)` + overhead index entries | Ký hiệu `WU` (Write Units) |
| **Document Delete** | Tính 1 write unit + xóa index entries | Ký hiệu `DU` |
| **Rules Dependent Read** | Mỗi đường dẫn doc khác nhau gọi `get()`/`exists()` trong `firestore.rules` = **+1 RU/request** | Ký hiệu `+R_rule` |
| **Index Entry Read** | Quét chỉ mục composite/range (đặc biệt với `getCountFromServer`: 1 RU / 1.000 index entries) | Ký hiệu `IR` |
| **Cache Hit** | Phục vụ từ In-Memory / Custom IndexedDB / Firestore SDK `getDocsFromCache` | **0 RU, 0 Network** |

### Bảng kiểm kê chi tiết toàn bộ vị trí gọi Firestore

#### Nhóm A — Kết nối, Xác thực, Hồ sơ & Quản lý Thiết bị (`config.ts`, `authContext.tsx`, `studentAccessService.ts`)

| # | File & Dòng | Hàm / Component | Lệnh SDK | Collection / Doc | Điều kiện kích hoạt & Tần suất | Số Doc & Ước tính RU/WU | Rules Read (`+R_rule`) | Rủi ro lặp / Listener | Cần thiết? & Tác động |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| A1 | `src/firebase/config.ts:230` | `testConnection()` (gọi từ `AuthProvider` mount) | `getDocFromServer()` | `test/connection` | 1 lần/24h mỗi trình duyệt (nhưng **mọi phiên ẩn danh/thiết bị mới** đều gọi) | 1 server req → lỗi `PERMISSION_DENIED` (1 RU) | 0 (default deny) | Không lặp trong 24h; lặp 100% ở tab ẩn danh | **Không cần thiết** — tái dùng `appSettings/global`. Tác động: **Trung bình** |
| A2 | `src/firebase/authContext.tsx:336` | `ensureUserProfile()` | `getDoc()` | `users/{uid}` | Sau đăng nhập nếu IDB cache 24h miss hoặc `refreshProfile()` | 1 doc (~0.5 KiB = 1 RU) | 0 (owner check) | Cache IDB + LS 24h; có `ensuredProfileUidRef` | Cần thiết (lần đầu). Tác động: **Thấp** |
| A3 | `src/firebase/authContext.tsx:372` | `ensureUserProfile()` | `setDoc()` | `users/{uid}` | 1 lần duy nhất khi tài khoản mới chưa có doc `users/{uid}` | 1 doc (~0.5 KiB = 1–2 WU) | `+1` (`isApprovedStudent`) | 1 lần/tài khoản | Cần thiết. Tác động: **Rất thấp** |
| A4 | `src/firebase/authContext.tsx:1182` | `updateLearnerStats()` | `updateDoc()` | `users/{uid}` | Sau hoàn thành bài làm (throttle 6h/lần lưu trong IDB) | 1 doc (1–2 WU) | `+1` (`isApprovedStudent`) | Đã throttle 6h | **Dư thừa** (trùng `playerProfiles/{uid}`). Tác động: **Thấp** |
| A5 | `src/firebase/studentAccessService.ts:240` | `fetchMyWhitelistEntry()` | `getDoc()` | `studentWhitelist/{emailKey}` | Học sinh mới / pending / rejected chưa có enrollment | 1 doc (1 RU) | 0 (chỉ check email token) | Cache IDB 10 phút | Cần thiết. Tác động: **Thấp** |
| A6 | `src/firebase/studentAccessService.ts:273` | `subscribeMyEnrollment()` (**DUY NHẤT 1 `onSnapshot`**) | `onSnapshot()` (`includeMetadataChanges: true`) | `studentEnrollments/{uid}` | Suốt thời gian học sinh đăng nhập | 1 RU lúc mở + 1 RU mỗi lần doc đổi hoặc reconnect >30 phút | 0 (check `uid`) | **Listener mở cả khi tab ẩn/ngủ**; có unsubscribe khi unmount/signOut; không track trong `quotaMonitor` | Cần cho single-session, nhưng **cần pause khi tab ẩn**. Tác động: **Cao (ở DAU lớn)** |
| A7 | `src/firebase/studentAccessService.ts:361,426,442,469` | `createWhitelistedEnrollment`, `submitStudentRegistration`, `activateEnrollmentFromWhitelist` | `setDoc()` / `updateDoc()` | `studentEnrollments/{uid}` | Khi đăng ký lần đầu hoặc tự duyệt qua whitelist | 1 doc (1–2 WU) | `+1` (`isWhitelistedEmail` khi auto-approve) | Rất hiếm (1 lần/học sinh); **thiếu `trackFirestoreWrite`** ở dòng 426, 442, 469 | Cần thiết. Tác động: **Rất thấp** |
| A8 | `src/firebase/studentAccessService.ts:508–571` | `bindDeviceAndClaimSession()` | `runTransaction()` (`tx.get` + `tx.update`) | `studentEnrollments/{uid}` | Khi đăng nhập thiết bị mới hoặc giành lại phiên từ thiết bị khác | 1 RU + (0 hoặc 1–2 WU) | 0 | Có `bindingInFlightRef` & fast-path skip write | Cần thiết. Tác động: **Thấp** |
| A9 | `src/firebase/studentAccessService.ts:672,696` | `fetchPendingStudentCount()`, `fetchApprovedStudentCount()` | `getCountFromServer()` | `studentEnrollments` | Admin mở Dashboard (cache 60 phút) / bấm đo Quota | 1 RU / 1.000 index entries (1 IR) | 0 (Owner email) | Cache IDB 60 phút | Rất tối ưu. Tác động: **Rất thấp** |
| A10 | `src/firebase/studentAccessService.ts:728–729,779–780` | `subscribeAllStudentEnrollments()`, `subscribeAllStudentWhitelist()` | `getDocsCacheFirst()` / `getDocs()` | `studentEnrollments` (limit 500), `studentWhitelist` (limit 500) | Admin mở tab "Học sinh & Thiết bị" (cache IDB 6h) | N docs (tối đa 500+500 = 1.000 RU nếu cold/Force Refresh) | 0 (Owner) | Cache 6h + write-through patch; **không `orderBy` trước `limit(500)`** | Cần phân trang khi >200 HS. Tác động: **Trung bình** |
| A11 | `src/firebase/studentAccessService.ts:884,981,1023–1063,1136–1238,1271,1290,1331,1394` | Các hàm Admin cập nhật/xóa enrollment & whitelist, bulk AI toggle | `getDoc()`, `setDoc()`, `updateDoc()`, `deleteDoc()`, `writeBatch()` | `studentEnrollments`, `studentWhitelist` | Khi Admin thao tác duyệt/sửa/nhập hàng loạt | 1–40 WU/batch; `adminUpsertWhitelistEntry:1023` có `getDoc` tiền kiểm tra chưa track | 0 (Owner) | Có write-through cache; kèm 1 write `adminLogs` | Cần bỏ `getDoc` thừa & track đủ. Tác động: **Thấp** |

#### Nhóm B — Chương trình học, Ngân hàng câu hỏi & Cài đặt hệ thống (`sharedDbService.ts`, `sharedCurriculumContext.tsx`)

| # | File & Dòng | Hàm / Component | Lệnh SDK | Collection / Doc | Điều kiện kích hoạt & Tần suất | Số Doc & Ước tính RU/WU | Rules Read (`+R_rule`) | Rủi ro lặp / Listener | Cần thiết? & Tác động |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| B1 | `src/firebase/sharedDbService.ts:495,609` | `fetchPublicAppSettings()`, `subscribePublishedCurriculum()` | `getDoc()` | `appSettings/global` | Mở app lần đầu / mỗi 60p (public) hoặc mỗi 12h (probe) | 1 doc (~2–6 KiB = **1–2 RU**) | 0 (public published read) | Đã single-flight + chia sẻ cache giữa 2 hàm | Cần thiết (làm điểm kiểm tra version trung tâm). Tác động: **Thấp** |
| B2 | `src/firebase/sharedDbService.ts:562` | `subscribePublishedCurriculum()` → `fetchPublishedCollection` | `getDocsCacheFirst()` (4 query song song, phân trang `startAfter`) | `subjects` (≤20), `topics` (≤150), `lessons` (≤300), `examSets` (≤250) | Khi `curriculumVersion !== 'v0'` VÀ cache 30 ngày miss/đổi version | **0 RU nếu `v0`**; **414–786 docs (~500–1.000 RU)** mỗi trình duyệt mới nếu `!== 'v0'` | **+4 RU** (`+1`/query cho HS hoặc Guest!) | Đã cache IDB 30 ngày; nhưng **bị vô hiệu hóa toàn bộ khi Admin vô tình chạm `curriculumVersion`** | **NGUY HIỂM (P0-2)** nếu không giữ `v0` hoặc dùng Delta Overrides. Tác động: **RẤT CAO** |
| B3 | `src/firebase/sharedDbService.ts:876` | `fetchPublishedQuestionsForSubject()` | `getDocsCacheFirst()` (vòng lặp `pageSize: 600`, `maxDocs: 1500`) | `questions` (`status == 'published' && subjectId == X`) | Khi HS vào Catalog/Practice/Valley **VÀ** `cloudQuestionSubjects` chứa môn `X` hoặc `'*'` | **0 RU nếu `[]`**; **200–1.500 docs (~300–3.000 RU/môn/HS mới!)** nếu có môn | **+1 đến +3 RU** (`+1`/batch query) | Cache IDB 30 ngày theo môn; **thảm họa nếu `cloudQuestionSubjects` là `['*']`** | **NGUY HIỂM (P0-2)** — chỉ nên tải Delta câu hỏi chỉnh sửa/mới! Tác động: **RẤT CAO** |
| B4 | `src/firebase/sharedDbService.ts:1160,1162` | `subscribeAdminCollections()` → `fetchAdminGroupFromFirestore` | `getDocsCacheFirst()` / `getDocs()` | 6 nhóm (15 collections): `curriculum_meta` (≤1.330), `questions` (**≤6.000**), `media` (≤50), `moderation` (≤50), `ops_logs` (≤85), `student_activity` (≤70) | Khi Admin chuyển tab tương ứng (TTL 4h–24h) hoặc bấm Làm mới | Nhóm `questions` có thể đọc **1.200–6.000+ docs (~1.500–9.000 RU)**; `ops_logs`/`student_activity` đọc 70–85 docs **không `orderBy`** | 0 (Owner) | Cache IDB theo nhóm; **nhóm `questions` không lọc theo môn/phân trang** | **Cần phân trang Admin (P2-5)** & thêm `orderBy` (P1-2). Tác động: **CAO** |
| B5 | `src/firebase/sharedDbService.ts:1626,1635,1640,1649–1655` | `upsertWithServerTimestamps()` (gọi bởi 12+ hàm upsert Admin & `AdminDashboardShell.handleUpdateCms`) | `getDoc()` + `setDoc()` / `updateDoc()` | `subjects`, `chapters`, `topics`, `lessons`, `knowledgeUnits`, `examSets`, `questions`, `reviewQueue`, `mediaAssets`, `appSettings`, `backups`, `studentAttempts`, `studentAnswers`, `studentProgress` | Khi Admin sửa CMS hoặc HS nộp bài | 0–1 RU + 1–4 WU/lần; **bị khuếch đại N lần** bởi `AdminDashboardShell:312–562`! | 0 (Owner) / `+1` (Student) | **P0-1**: `handleUpdateCms` lặp ghi lại toàn bộ overrides chưa đổi! | **Cần sửa ngay (P0-1)**. Tác động: **RẤT CAO** |
| B6 | `src/firebase/sharedDbService.ts:1678` | `writeAdminLogDoc()` | `setDoc()` | `adminLogs/{id}` | Sau hầu hết mọi thao tác ghi của Admin | 1 doc (1 WU) | 0 (Owner) | Bắn rời rạc từng thao tác | Nên gom batch hoặc chỉ ghi thao tác trọng yếu. Tác động: **Thấp** |
| B7 | `src/firebase/sharedDbService.ts:2285` | `publishImportedExamAndQuestionsToCloud()` | `writeBatch()` (chunk 350) + upsert rời nếu trùng ID | `sourceDocuments`, `topics`, `lessons`, `examSets`, `questions`, `reviewQueue` (nếu draft), `importJobs` | Khi Admin nhập đề Word/PDF | ~10–150 docs (20–300 WU) | 0 (Owner) | Đã tối ưu chunk batch & chỉ tạo `reviewQueue` khi draft | Cần thiết. Tác động: **Thấp** |
| B8 | `src/firebase/sharedDbService.ts:2399,2411,2423` | `deleteEssayGradeInCloud`, `deleteMediaAssetDoc`, `deleteKnowledgeUnitDoc` | `deleteDoc()` | `studentAnswers`, `mediaAssets`, `knowledgeUnits` | Admin xóa mục tương ứng | 1 DU (**thiếu `trackFirestoreWrite`**) | 0 (Owner) | Không lặp | Cần thiết. Tác động: **Rất thấp** |
| B9 | `src/firebase/sharedDbService.ts:2471,2619,2698,2717,2746,2785,2849` | `saveAppSettingsToCloud`, `saveGlobalAiTutorSettingToCloud`, `touchPublishedCurriculumVersion`, `resetCurriculumToBaselineOnlyInCloud`, `syncHiddenBaselineIdsInCloud` | `getDoc()` + `updateDoc()` | `appSettings/global` | Khi Admin lưu cài đặt / ẩn hiện / bật tắt AI / xuất bản nội dung | 0–1 RU + 2–6 WU | 0 (Owner) | `touchPublishedCurriculumVersion` đã throttle 60s | **Lưu ý:** mỗi lần tăng `curriculumVersion` sẽ buộc mọi HS tải lại ở chu kỳ sau! Tác động: **Cao (gián tiếp)** |
| B10 | `src/firebase/sharedDbService.ts:3219,3287` | `seedBaselineCurriculumToCloud()` | `writeBatch()` (chunk 200) + `getDoc()` (nếu mismatch) | Toàn bộ 7 collections học liệu gốc (**~9.500 docs!**) | Khi Admin bấm nút "Đồng bộ dữ liệu gốc lên Cloud" | **~9.500 docs = 15.000–25.000+ WU** (+ tới 9.500 RU nếu fallback probe!) + đặt `cloudQuestionSubjects: ['*']` | 0 (Owner) | Chỉ chạy thủ công; nhưng **cực kỳ nguy hiểm cho quota ngày & kéo theo P0-2 cho toàn bộ học sinh!** | **Cần khóa/cảnh báo mạnh hoặc bỏ hoàn toàn (chuyển sang Delta CMS)**. Tác động: **CỰC CAO** |

#### Nhóm C — Tiến độ học sinh, Bài làm & Chấm tự luận (`progressService.ts`, `sharedDbService.ts`, `studentProgressAdminService.ts`)

| # | File & Dòng | Hàm / Component | Lệnh SDK | Collection / Doc | Điều kiện kích hoạt & Tần suất | Số Doc & Ước tính RU/WU | Rules Read (`+R_rule`) | Rủi ro lặp / Listener | Cần thiết? & Tác động |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| C1 | `src/firebase/progressService.ts:392,400,404` | `syncSessionToCloud()` (gọi tại `App.tsx:346,762,840,1077`) | `setDoc()` / `updateDoc()` | `users/{uid}/progress/{sessionId}` | Khi Lưu nháp thoát bài / Nộp bài hoàn thành / Backfill thiết bị mới | 1 doc **RẤT NẶNG (10–60 KiB)** = **10–60 WU!** | **+2 RU** (`isApprovedStudent()` + `exists(/users/{uid})`)! | Đã có fingerprint chống ghi trùng; không gọi khi đang làm từng câu | **Trùng lặp 1 phần với `studentAttempts` (P1-1)**; payload quá nặng. Tác động: **CAO** |
| C2 | `src/firebase/progressService.ts:456` | `deleteCloudDraftSession()` | `deleteDoc()` | `users/{uid}/progress/{sessionId}` | HS bấm xóa bài nháp đã đồng bộ | 1 DU | 0 (check `uid`) | Không lặp | Cần thiết. Tác động: **Rất thấp** |
| C3 | `src/firebase/progressService.ts:512` | `syncMasteryToCloud()` | `setDoc()` | `users/{uid}/mastery/{subjectId}` | **DEAD CODE** (đã ngưng gọi từ `App.tsx`) | 0 | (+2 RU nếu gọi) | Không còn caller | Nên xóa/deprecate. Tác động: **0** |
| C4 | `src/firebase/progressService.ts:558` | `fetchCloudSessions()` (gọi tại `App.tsx:299`, `ProgressView.tsx:420,443`) | `getDocs()` (limit 20, **không `orderBy`**, không dùng `getDocsCacheFirst`) | `users/{uid}/progress` | Chỉ khi thiết bị **chưa có session local** hoặc HS bấm "Đồng bộ Cloud" thủ công | 1–20 docs nặng = **20–150+ RU!** | 0 (check `uid`) | Cache IDB 24h; **thiếu `orderBy('updatedAt','desc')` dễ mất bài mới nhất!** | Cần thu gọn payload + thêm `orderBy`. Tác động: **CAO (trên thiết bị mới)** |
| C5 | `src/firebase/sharedDbService.ts:3435–3617` | `syncStudentAttemptAndAnswersToCloud()` (gọi tại `App.tsx:366,856`) | `setDoc()` / `updateDoc()` (nối tiếp, không `writeBatch`) | `studentAttempts/{id}` (1), `studentAnswers/{id}` (0–12), `studentProgress/{uid}_{subj}` (1), `achievements/{uid}_{code}` (0–3) | Mỗi lần HS hoàn thành 1 bài luyện tập/đề thi | **2–17 docs = 6–40 WU** | **+2 đến +17 RU** (`isApprovedStudent()` cho MỖI lệnh!) | Đã chống ghi lại attempt hoàn thành; vòng lặp `studentAnswers` chạy tuần tự | **Ghi phân mảnh nhiều collection (P1-1)**. Tác động: **CAO** |
| C6 | `src/firebase/sharedDbService.ts:3699,3740` | `fetchStudentAchievements()`, `fetchStudentProgressDocs()` | `getDocs()` (limit 50 / limit 20) | `achievements`, `studentProgress` | **DEAD CODE** (không có caller nào đang gọi trong `src/`) | 0 | 0 | Đã có cache IDB 12h–24h | Nên rà soát xóa nếu không dùng. Tác động: **0** |
| C7 | `src/firebase/sharedDbService.ts:3782` | `fetchMyStudentAnswers()` (gọi tại `ProgressView.tsx:404,421`) | `getDocs()` (limit 40, **không `orderBy`**, không `getDocsCacheFirst`) | `studentAnswers` (`where('userId','==',uid)`) | Lazy: chỉ khi HS mở tab "Nhận xét tự luận" hoặc bấm Refresh | 1–40 docs (~2–50 RU) | 0 (check `userId`) | Cache IDB 2h; thiếu `orderBy` | Cần thêm `orderBy('updatedAt','desc')` + `limit(20)`. Tác động: **Trung bình** |
| C8 | `src/firebase/studentProgressAdminService.ts:252–315` | `fetchStudentProgressSnapshotForAdmin()` (gọi tại `AdminStudentProgressModal:100` & **`AdminGoogleSheetsSyncModal:111`**) | `getDoc()` + 4–6 `getDocs()` song song (không `orderBy`, không `getDocsCacheFirst`) | `playerProfiles`, `studentProgress`, `studentAttempts` (≤25), `miniGameRuns` (≤15), `achievements` (≤25) + fallback `users`, `users/mastery` (≤15), `users/progress` (≤15) | Khi Admin xem chi tiết 1 HS **HOẶC tự động cho CẢ LỚP N HS khi mở Modal Google Sheets!** | **5–8 queries = 10–90 docs/HS** → **Lớp 40 HS = 1.200–3.000+ RU!** | 0 (Owner) | Cache IDB 30 phút; **P0-4: tự động bắn N×5–8 queries ngay khi mở modal Sheets!** | **NGUY HIỂM (P0-4)** — cần Summary Doc + chỉ tải khi bấm nút! Tác động: **RẤT CAO** |

#### Nhóm D — Xưởng Mô phỏng Toán HTML & Kho Học liệu / Game Ô chữ (`simulationService.ts`, `learningResourceService.ts`)

| # | File & Dòng | Hàm / Component | Lệnh SDK | Collection / Doc | Điều kiện kích hoạt & Tần suất | Số Doc & Ước tính RU/WU | Rules Read (`+R_rule`) | Rủi ro lặp / Listener | Cần thiết? & Tác động |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| D1 | `src/firebase/simulationService.ts:430,439` | `subscribePublishedSimulations()` (gọi tại `App.tsx:485`, `CatalogView.tsx:261`) | `getDocsCacheFirst()` (+ `getDocsFromServer` nếu empty fromCache) | `mathSimulations` (`status=='published' && subjectId==X`, limit 60) | Khi HS vào Catalog hoặc Practice/Summary của môn `X` | 1–60 docs nhẹ (1–60 RU) | **+1 RU** (`isApprovedStudent` hoặc `isGuestModePublished`) | Cache IDB 24h theo môn; **nhưng mọi môn mới HS bấm vào đều tốn ít nhất 1+1=2 RU dù môn đó 0 mô phỏng** | Nên thêm `simSubjects`/`simVersion` trong `appSettings/global`. Tác động: **Trung bình** |
| D2 | `src/firebase/simulationService.ts:606` | `fetchSimulationHtmlById()` | `getDocCacheFirst()` | `mathSimulationBodies/{simId}` | Khi HS bấm mở 1 mô phỏng cụ thể | **1 doc CỰC NẶNG (50–900 KiB = 13–225 Enterprise RU!!)** | **+1 RU** | Cache IDB **30 ngày** theo `updatedAtIso` (rất tốt!), nhưng **thiết bị mới/ẩn danh trả đủ 13–225 RU/lần mở!** `quotaMonitor` chỉ đếm `1`! | **P0-3**: Nên nén gzip/brotli hoặc đưa HTML tĩnh lên Firebase Storage/CDN! Tác động: **RẤT CAO** |
| D3 | `src/firebase/simulationService.ts:512–513,682–810` | `subscribeAdminSimulations`, `saveMathSimulation`, `updateMathSimulationStatus`, `deleteMathSimulation` | `getDocsCacheFirst`, `getDoc`, `writeBatch` | `mathSimulations` (≤150), `mathSimulationBodies` | Admin quản lý Xưởng Mô phỏng | Đọc: ≤150 RU (cache 12h); Ghi: **100–900 Enterprise WU** nếu có HTML lớn! | 0 (Owner) | **P1-3**: `ADMIN_SIMS_IDB_KEY` không xóa khi signOut và reader học sinh đọc chéo key này | Cần nén/chuyển Storage & xóa cache khi signOut. Tác động: **Cao** |
| D4 | `src/firebase/learningResourceService.ts:444,453` | `subscribePublishedLearningResources()` (gọi tại `CatalogView.tsx:267`) | `getDocsCacheFirst()` (+ `getDocsFromServer` nếu empty fromCache) | `learningResources` (`status=='published' && subjectId==X`, limit 50) | Khi HS vào Catalog môn `X` | 1–50 docs — **NẶNG nếu có Game Ô chữ (`crosswordJson` tới 200 KiB/doc → 50–500+ RU!)** | **+1 RU** | Cache IDB 12h theo môn; **không tách body `crosswordJson` khỏi metadata** | **P2-2**: Phải tách `learningResourceBodies/{id}` như mô phỏng! Tác động: **CAO** |
| D5 | `src/firebase/learningResourceService.ts:528–529,704–769` | `subscribeAdminLearningResources`, `saveLearningResource`, `updateLearningResourceStatus`, `deleteLearningResource` | `getDocsCacheFirst`, `getDoc`, `setDoc`, `updateDoc`, `deleteDoc` | `learningResources` (≤200) | Admin quản lý Học liệu & Ô chữ | Đọc ≤200 docs nặng; Ghi 1 doc (tới 200 WU nếu ô chữ lớn) | 0 (Owner) | Cache 12h; **P1-3**: `ADMIN_RESOURCES_IDB_KEY` không xóa khi signOut | Tách body + dọn cache khi signOut. Tác động: **Trung bình** |

#### Nhóm E — Gamification, Nhiệm vụ (Quests) & Mini Games (`gamificationFirebaseService.ts`, `questFirebaseService.ts`, `miniGameFirebaseService.ts`)

| # | File & Dòng | Hàm / Component | Lệnh SDK | Collection / Doc | Điều kiện kích hoạt & Tần suất | Số Doc & Ước tính RU/WU | Rules Read (`+R_rule`) | Rủi ro lặp / Listener | Cần thiết? & Tác động |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| E1 | `src/game/gamification/gamificationFirebaseService.ts:148,201,257` | `subscribePublishedRewardSettings`, `subscribePublishedLevelDefinitions`, `subscribePublishedAchievementDefinitions` | `getDoc()`, `getDocs()` (không `getDocsCacheFirst`) | `rewardSettings/default`, `levelDefinitions` (≤30), `achievementDefinitions` (≤50) | **Lazy** (`ensureCloudRulesLoaded` chỉ gọi trong `AdminGamificationSection`!) | 0 RU với HS hiện tại; ~25–50 RU khi Admin mở tab Gamification (cache 24h) | 0 (Owner) | Đã lazy-load rất tốt; **chú ý: nếu HS chưa gọi `ensureCloudRulesLoaded`, cấu hình Admin sửa trên Cloud chưa tự đồng bộ xuống HS** | Hợp lý, nên đồng bộ qua `appSettings/global` version nếu cần. Tác động: **Thấp** |
| E2 | `src/game/gamification/gamificationFirebaseService.ts:400,750` | `fetchCloudPlayerProfile()`, `fetchMyCloudXpTransactions()` (gọi từ `GamificationProvider` boot) | `getDoc()`, `getDocs()` (limit 30, **không `orderBy`**, không `getDocsCacheFirst`) | `playerProfiles/{uid}`, `xpTransactions` | 1 lần/đăng nhập (IDB 24h); `xpTransactions` **bị skip (0 RU)** nếu thiết bị đã có local XP | 1 RU (quay lại); **1 + 30 = 31 RU** (thiết bị mới) | 0 (check `uid`) | Thiếu `orderBy('createdAt','desc')` cho `xpTransactions` | Thêm `orderBy` + `getDocCacheFirst`. Tác động: **Thấp–TB** |
| E3 | `src/game/gamification/gamificationFirebaseService.ts:520–635,700` | `syncGamificationTransactionToCloud`, `syncPlayerProfileToCloud`, `syncPlayerAchievementToCloud` | `writeBatch()` (2 writes: `rewardEvents` + `xpTransactions`), `setDoc()` (`playerProfiles`, `playerAchievements`) | `rewardEvents`, `xpTransactions`, `playerProfiles`, `playerAchievements` | Khi hoàn thành bài / nhận nhiệm vụ / mini game / debounce 2 phút | **2 WU/milestone** + 1–2 WU profile + 1 WU/achievement | **+2 RU** (batch 2 doc) + **+1 RU** (profile) | Debounce 2 phút & flush `visibilitychange` tốt; nhưng **mỗi bài xong có thể bắn 2–5 batch riêng lẻ** | **Gom toàn bộ milestone 1 phiên vào 1 `writeBatch` (P1-1)**. Tác động: **CAO** |
| E4 | `src/game/gamification/gamificationFirebaseService.ts:819–1040` | Admin saves (`saveRewardSettingsToCloud`, `saveLevelDefinitionToCloud`, `saveAchievementDefinitionToCloud`, `writeAuditedAdminAdjustmentToCloud`) | `getDoc()` + `setDoc()` / `updateDoc()` / `writeBatch()` | `rewardSettings`, `levelDefinitions`, `achievementDefinitions`, `xpTransactions`, `rewardEvents`, `playerProfiles` | Khi Admin sửa cấu hình Gamification / cộng trừ XP thủ công | 1 RU + 1–3 WU (**thiếu `trackFirestoreRead/Write`** ở 3 hàm save đầu) | 0 (Owner) | Pre-write `getDoc()` thừa khi đã có cache | Bỏ `getDoc()` thừa + bổ sung tracking. Tác động: **Rất thấp** |
| E5 | `src/game/quests/questFirebaseService.ts:129,213,379,302,350,444` | `subscribePublishedQuestDefinitions`, `subscribeAdminQuestDefinitions`, `subscribeMyQuestClaims`, `saveQuestDefinitionToCloud`, `deleteQuestDefinitionInCloud`, `syncPlayerQuestClaimToCloud` | `getDocs()` (không `getDocsCacheFirst`), `getDoc()`, `setDoc()`, `updateDoc()`, `deleteDoc()` | `questDefinitions` (≤50–80), `playerQuestClaims` (≤20, **không `orderBy`**) | Lazy: chỉ khi HS mở Trung tâm Nhiệm vụ (`QuestCenterView`) hoặc Admin mở tab Nhiệm vụ | ~15–70 RU (cold, cache IDB 12h/24h); 1 WU khi claim | **+1 RU** (`questDefinitions` & `syncPlayerQuestClaimToCloud`) | Đã lazy-load tốt; thiếu `orderBy` cho `playerQuestClaims` | Thêm `orderBy` + `getDocsCacheFirst` + version gate. Tác động: **Trung bình** |
| E6 | `src/game/minigames/miniGameFirebaseService.ts:134,218,448,308,354,394` | `subscribePublishedMiniGameConfigs`, `subscribeAdminMiniGameConfigs`, `fetchMyCloudMiniGameRuns`, `saveMiniGameConfigToCloud`, `deleteMiniGameConfigInCloud`, `syncMiniGameRunToCloud` | `getDocs()` (không `getDocsCacheFirst`), `getDoc()`, `setDoc()`, `updateDoc()`, `deleteDoc()` | `miniGameConfigs` (≤60–80), `miniGameRuns` (≤15, **không `orderBy`**) | Lazy: chỉ khi HS mở Thế giới Mini Game (`MiniGameWorldView`) hoặc Admin mở tab Mini Game | ~10–60 RU (cold, cache IDB 12h/24h); 1 WU khi chơi xong | **+1 RU** (`miniGameConfigs` & `syncMiniGameRunToCloud`) | Đã lazy-load tốt; thiếu `orderBy` cho `miniGameRuns` | Thêm `orderBy` + `getDocsCacheFirst` + version gate. Tác động: **Trung bình** |

---

## 3. PHÂN LOẠI VẤN ĐỀ NGHIÊM TRỌNG (P0 / P1 / P2 / P3)

### Mức P0 — KHẨN CẤP (Nguy cơ tràn hạn mức ngay lập tức)

1. **[P0-1] Khuếch đại ghi/đọc vòng lặp không lọc diff trong `AdminDashboardShell.tsx` (`handleUpdateCms`, dòng 312–562)**
   - Vòng lặp duyệt toàn bộ `nextCms.subjectOverrides`, `examOverrides`, `topicOverrides`, `lessonOverrides` mà **không so sánh thay đổi so với `cms`** (chỉ có `questionOverrides` ở dòng 599 mới lọc `cms.questionOverrides[qId] !== ov`).
   - Mỗi thao tác lưu CMS của Admin có thể tự động ghi đè lại hàng chục document không liên quan (mỗi doc tốn thêm `1 getDoc + 1 updateDoc`), và vô tình đặt `hasCurriculumMutation = true` → gọi `touchPublishedCurriculumVersion()` → **phá cache 30 ngày của toàn bộ học sinh toàn trường!**
2. **[P0-2] Bùng nổ tải lại toàn bộ Catalog (414–786 docs) & Ngân hàng câu hỏi (tới 1.500 docs/môn) trên thiết bị mới khi `curriculumVersion !== 'v0'` hoặc `cloudQuestionSubjects` được bật**
   - Khớp chính xác với ảnh chụp thực tế của người dùng: `414` reads ở mục "Ngân hàng câu hỏi & Bài học" và 2 đỉnh **~550 reads/phút** lúc 7:15 PM & 7:23 PM!
   - Nếu `seedBaselineCurriculumToCloud` từng chạy (hoặc Admin sửa 1 câu hỏi môn Toán có 3.216 câu), `cloudQuestionSubjects` chứa `['*']` hoặc `['toan']` → mỗi học sinh mới/ẩn danh mở môn Toán sẽ quét tới **1.500 docs = 1.500–3.000 Enterprise Read Units**, chỉ cần 20 học sinh là cạn sạch hạn mức 50K/ngày.
3. **[P0-3] Chi phí ẩn khổng lồ của Firestore Enterprise Edition (4 KiB Read Unit / 1 KiB Write Unit) & Sai số 3x–200x của `quotaMonitor.ts`**
   - `mathSimulationBodies/{simId}` (lên tới 900 KB/doc → **13–225 RU/lượt đọc**, **50–900 WU/lượt ghi**), `learningResources.crosswordJson` (tới 200 KB/doc trong collection danh sách), và `users/{uid}/progress` (10–60 KiB/doc → **3–15 RU**, **10–60 WU**).
   - Bộ đếm `quotaMonitor.ts` chỉ cộng `1` cho mỗi doc và bỏ qua Rules reads → gây lệch lớn giữa đồng hồ trình duyệt (`1.874`) và Firebase Console (`13K → 15K`).
4. **[P0-4] Cơn bão N+1 truy vấn tự động khi mở `AdminGoogleSheetsSyncModal.tsx` (dòng 95–131)**
   - Vừa mở hộp thoại đã tự động bắn 5–8 truy vấn Firestore cho từng học sinh trong danh sách (`fetchStudentProgressSnapshotForAdmin`), tiêu tốn **1.200–3.000+ RU** cho lớp 40 học sinh dù Admin chưa bấm đồng bộ!
5. **[P0-5] Chi phí đọc ngầm từ Security Rules (`firestore.rules`) — +1 đến +3 RU trên hầu hết mọi thao tác**
   - `isApprovedStudent()` (`firestore.rules:58–62`) đọc `studentEnrollments/{uid}` và `isGuestModePublished()` (`64–68`) đọc `appSettings/global` trên mọi truy vấn nội dung & ghi tiến độ.
   - Ghi vào `users/{uid}/progress` (`1220–1221, 1236–1238`) gọi **cả 2 hàm đọc**: `isApprovedStudent()` **VÀ** `exists(/users/{uid})` = **+2 billable Rules reads mỗi lần lưu!**
   - Non-owner Admin trong `canReadPublishedContent()` (`71`) bị đánh giá `isApprovedStudent()` → `isGuestModePublished()` → `isAdmin()` = **+3 Rules reads/query**.

### Mức P1 — ƯU TIÊN CAO (Tốn hạn mức lớn, rủi ro bảo mật & sai lệch dữ liệu)

6. **[P1-1] Nhân bản ghi (Write Amplification) 8–28 docs / 25–120+ Write Units cho MỖI bài học hoàn thành** (`App.tsx:797–875`, `sharedDbService.ts:3365`, `gamificationContext.tsx:531–558`): Ghi rời rạc vào 6–8 collections không gom `writeBatch`, đặc biệt vòng `for` cho `studentAnswers` và nhiều batch rời cho từng milestone `xpTransactions` + `rewardEvents`.
7. **[P1-2] 9 truy vấn dùng `limit(N)` KHÔNG có `orderBy()` rồi mới sort trên client** (`progressService.ts:557`, `sharedDbService.ts:1360–1478, 3780`, `gamificationFirebaseService.ts:750`, `questFirebaseService.ts:379`, `miniGameFirebaseService.ts:448`, `studentProgressAdminService.ts:261–315`, `studentAccessService.ts:725,776`): Khi dữ liệu vượt quá `limit(N)`, Firestore cắt theo thứ tự Document ID khiến **bài làm/bài tự luận/log mới nhất bị mất khỏi giao diện**, gây lệch dữ liệu & buộc người dùng bấm "Làm mới" liên tục.
8. **[P1-3] Rò rỉ Cache trên máy tính dùng chung (Phòng tin học trường học)** (`authContext.tsx:981–1002`, `simulationService.ts:304`, `learningResourceService.ts:309`): `signOut()` không xóa cache IndexedDB/localStorage chứa dữ liệu học sinh trước đó hoặc dữ liệu Admin (`studentEnrollments`, `studentWhitelist` có SĐT phụ huynh, email, đề thi `draft`). Thậm chí reader học sinh còn đọc chéo `ADMIN_SIMS_IDB_KEY` / `ADMIN_RESOURCES_IDB_KEY`.
9. **[P1-4] Listener `onSnapshot` duy nhất (`studentAccessService.ts:273`) không tạm dừng khi tab ẩn/ngủ** (`document.visibilityState === 'hidden'`): Giữ kết nối WebChannel dài hạn, tốn thêm 1 RU mỗi lần reconnect sau >30 phút, và chưa được track vào `quotaMonitor`.
10. **[P1-5] Không nhất quán `getDocsCacheFirst` vs `getDocs` & bỏ sót tracking/pre-read thừa** trong các service `progressService`, `gamificationFirebaseService`, `questFirebaseService`, `miniGameFirebaseService`, `studentProgressAdminService`.

### Mức P2 — TRUNG BÌNH (Tối ưu sâu chi phí & khả năng mở rộng)

11. **[P2-1] `testConnection()` (`config.ts:230`) tạo 1 server read `PERMISSION_DENIED` vô ích** trên mọi trình duyệt mới / ẩn danh.
12. **[P2-2] `learningResources` không tách `crosswordJson` (tới 200 KB) sang collection body riêng** như cách `mathSimulations` đã làm với `mathSimulationBodies`.
13. **[P2-3] Song song 2 hệ schema tiến độ (Legacy `users/{uid}/progress` + `users/{uid}` vs Shared v2 `studentAttempts` + `studentProgress` + `playerProfiles`)** gây trùng lặp lưu trữ và ghi đôi.
14. **[P2-4] Thiếu Version-Gate cho `mathSimulations`, `learningResources`, `questDefinitions`, `miniGameConfigs`** — học sinh mới lướt qua 7 môn tốn ít nhất 14–16 query ngay cả khi môn đó chưa có dữ liệu Cloud.
15. **[P2-5] Admin tab "Ngân hàng câu hỏi" tải 1 lần `limit(6000)` toàn bộ câu hỏi 7 môn** thay vì lọc theo môn + phân trang 50 câu/trang bằng `startAfter` + `getCountFromServer()`.
16. **[P2-6] `writeAdminLogDoc` tạo 1 write rời cho mỗi thao tác nhỏ lẻ**.

### Mức P3 — THẤP (Quan trắc, bảo trì & phòng vệ dài hạn)

17. **[P3-1] Nâng cấp `quotaMonitor.ts` ước lượng đúng Enterprise Read Units (4 KiB), Write Units (1 KiB) và Rules Reads**.
18. **[P3-2] Bổ sung file `firestore.indexes.json` quản lý Composite Indexes** trong mã nguồn để triển khai `where + orderBy` chuẩn xác.
19. **[P3-3] Dọn dẹp dead code / collections deprecated** (`syncMasteryToCloud`, `fetchStudentAchievements`, `fetchStudentProgressDocs`, `answerKeys`, `scoringRubrics`, `questionVersions`).
20. **[P3-4] Cân nhắc Firebase App Check (reCAPTCHA v3/Enterprise)** khi mở rộng ngoài phạm vi lớp học để chống script cào dữ liệu công khai khi bật Guest Mode.

---

## 4. GIẢI PHÁP ĐỀ XUẤT CHI TIẾT

### Giải pháp 1 — Sửa triệt để lỗi khuếch đại ghi & phá cache trong Admin CMS (Giải quyết P0-1)
- **Vấn đề & Nguyên nhân:** `AdminDashboardShell.tsx:312–562` duyệt toàn bộ `subjectOverrides`, `examOverrides`, `topicOverrides`, `lessonOverrides` mà không so sánh với `cms` trước đó; gọi `upsert*Doc` không có `knownMode` → sinh N `getDoc` + N `updateDoc` + kích hoạt `touchPublishedCurriculumVersion()`.
- **File cần chỉnh sửa:** `src/components/admin/AdminDashboardShell.tsx`, `src/firebase/sharedDbService.ts`.
- **Giải pháp kỹ thuật:**
  1. Áp dụng lọc diff chặt (`prevOv !== ov` và so sánh giá trị trường) cho cả 4 loại `subjectOverrides`, `examOverrides`, `topicOverrides`, `lessonOverrides` giống như `questionOverrides`.
  2. Truyền `knownMode: existingCloudIds.has(id) ? 'update' : 'create'` cho toàn bộ hàm `upsertSubjectDoc`, `upsertExamSetDoc`, `upsertTopicDoc`, `upsertLessonDoc` để đạt **0 pre-read `getDoc()`**.
  3. Chỉ gọi `touchPublishedCurriculumVersion()` khi thực sự có bản ghi `status === 'published'` thay đổi (không tăng version khi sửa `draft` hoặc chỉ đổi cấu hình không ảnh hưởng học liệu).
- **Lợi ích kỳ vọng:** Giảm **90–99% reads/writes mỗi lần Admin chỉnh sửa CMS**; ngăn chặn hoàn toàn việc phá cache hàng loạt của học sinh.
- **Rủi ro & Tác động:** Dữ liệu: Không mất dữ liệu, giữ nguyên 100% schema. UX: Lưu nhanh hơn rõ rệt.
- **Kế hoạch kiểm thử:** Tạo 5 override sẵn → sửa 1 tiêu đề bài học → kiểm tra tab Network/Quota Monitor xác nhận đúng **0 `getDoc` + 1 `updateDoc`** (+ 1 log).
- **Kế hoạch rollback:** Revert commit duy nhất ở `AdminDashboardShell.tsx` và `sharedDbService.ts`.

---

### Giải pháp 2 — Kiến trúc "Bundled Baseline + Delta Cloud Overrides" & Khóa an toàn `seedBaselineCurriculumToCloud` (Giải quyết P0-2 & P2-5)
- **Vấn đề & Nguyên nhân:** 9.500 mục học liệu gốc đã có sẵn trong bundle JS. Khi `curriculumVersion !== 'v0'` hoặc `cloudQuestionSubjects` có `['*']`, thiết bị mới phải đọc lại 414–786 catalog docs và tối đa 1.500 câu hỏi/môn từ Firestore, gây đỉnh 550–3.000 RU/người dùng mới.
- **File cần chỉnh sửa:** `src/firebase/sharedDbService.ts`, `src/utils/curriculumQuotaHelper.ts`, `src/components/admin/AdminSystemSections.tsx`, `src/components/admin/AdminDashboardShell.tsx`.
- **Giải pháp kỹ thuật:**
  1. **Kiểm tra & kích hoạt ngay chế độ Học liệu Gốc 0-Read trên Production** nếu chưa có chỉnh sửa CMS tùy chỉnh (`resetCurriculumToBaselineOnlyInCloud()` đặt `curriculumVersion: 'v0'`, `cloudQuestionSubjects: []`).
  2. **Kiến trúc Delta-Only (Chỉ lưu bản ghi Admin thực sự tạo mới hoặc chỉnh sửa):** Đánh dấu trường `isCustomOrModified: true` (hoặc tách collection/tag `delta`) cho các tài liệu Admin tạo/sửa; khi học sinh tải Cloud overrides, chỉ truy vấn `where('status', '==', 'published')` trên tập Delta nhỏ (vài chục doc thay vì 414–3.216 doc!).
  3. **Khóa bảo vệ nút `seedBaselineCurriculumToCloud`**: Cảnh báo rõ chi phí (~15.000–25.000 WU + kích hoạt đọc lớn cho mọi học sinh) và không tự động gắn `cloudQuestionSubjects: ['*']`.
  4. **Phân trang Admin Ngân hàng câu hỏi (P2-5):** Đổi `fetchAdminGroupFromFirestore('questions')` (đang tải `limit(6000)`) sang tải theo môn được chọn (`where('subjectId', '==', activeSubject)` + `limit(100)` + `startAfter` + `getCountFromServer()` cho số tổng).
- **Lợi ích kỳ vọng:** Giảm tải thiết bị mới từ **550–3.000+ RU → 1–20 RU** (tiết kiệm **95–99%**!). Giảm tải mở Admin Ngân hàng câu hỏi từ **1.221–6.000 RU → 50–100 RU**.
- **Rủi ro & Tác động:** Cần kiểm tra trước xem trên Production Admin có câu hỏi/bài học tự thêm nào chưa nằm trong bundle không trước khi reset về `v0` (nếu có, giữ chế độ Delta cho đúng môn đó). UX không đổi.
- **Kế hoạch kiểm thử:** Mở trình duyệt ẩn danh → đăng nhập học sinh → vào Trang chủ + 3 môn học → kiểm tra tổng reads < 15 RU.
- **Kế hoạch rollback:** Đặt lại `curriculumVersion` / bật lại fallback fetch cũ nếu phát hiện thiếu câu hỏi tùy chỉnh.

---

### Giải pháp 3 — Loại bỏ N+1 Query Storm trong `AdminGoogleSheetsSyncModal` & Tối ưu tổng hợp điểm lớp (Giải quyết P0-4)
- **Vấn đề & Nguyên nhân:** Mở modal Google Sheets tự động gọi `fetchStudentProgressSnapshotForAdmin(uid)` cho toàn bộ N học sinh (5–8 queries × N học sinh).
- **File cần chỉnh sửa:** `src/components/admin/AdminGoogleSheetsSyncModal.tsx`, `src/firebase/studentProgressAdminService.ts`, `src/firebase/sharedDbService.ts`.
- **Giải pháp kỹ thuật:**
  1. **Ngắn hạn (Phase 1 — 0 đổi schema):**
     - Không tự động chạy `hydrate()` trong `useEffect` khi mới mở modal; chỉ tải khi Admin bấm nút **"Tải điểm mới nhất từ Cloud"** hoặc chọn lọc theo 1 lớp cụ thể.
     - Tăng TTL cache `studentProgressAdminService` từ 30 phút lên **2 giờ** (kèm nút "Làm mới" thủ công) và bỏ 3 truy vấn legacy fallback (`users`, `mastery`, `progress`) trừ khi học sinh đó thực sự có 0 bản ghi v2 và cờ bật thủ công.
  2. **Dài hạn (Phase 5 — Denormalized Summary):**
     - Bổ sung trường tóm tắt nhẹ `summaryStats` (`completedCount`, `avgAccuracy`, `hk1Count`, `hk2Count`, `subjectBestScores`, `lastActiveIso`, `totalXp`) ngay trên `playerProfiles/{uid}` (đã được cập nhật sẵn mỗi khi học sinh xong bài → **0 extra write**!).
     - Khi xuất sổ điểm lớp 40 học sinh, chỉ cần **1 truy vấn duy nhất** trên `playerProfiles` (hoặc 40 `getDoc` = **40 RU thay vì 1.200–3.000 RU**, giảm **97%**!).
- **Lợi ích kỳ vọng:** Giảm từ **1.200–3.000 RU** mỗi lần mở Google Sheets modal xuống **0 RU khi xem** và **≤40 RU khi xuất cả lớp 40 em**.
- **Rủi ro & Tác động:** Dữ liệu sổ điểm cần đảm bảo đồng bộ cả HK1/HK2 trên `summaryStats` (fallback sang snapshot đầy đủ cho các học sinh chưa cập nhật `summaryStats`).
- **Kế hoạch kiểm thử:** Mở modal Sheets với lớp 40 HS → xác nhận 0 Firestore reads; bấm xuất CSV/Sheets → kiểm tra số đọc và đối chiếu độ chính xác điểm từng cột.
- **Kế hoạch rollback:** Khôi phục luồng gọi `fetchStudentProgressSnapshotForAdmin` cũ.

---

### Giải pháp 4 — Giảm kích thước Payload nặng (Enterprise 4 KiB/1 KiB) & Tách `learningResourceBodies` (Giải quyết P0-3 & P2-2)
- **Vấn đề & Nguyên nhân:** Firestore Enterprise tính phí theo dung lượng 4 KiB đọc / 1 KiB ghi. Hiện `mathSimulationBodies` (tới 900 KB), `learningResources.crosswordJson` (tới 200 KB), và `users/{uid}/progress` (10–60 KiB) là nguồn đốt Enterprise Units lớn nhất.
- **File cần chỉnh sửa:** `src/firebase/learningResourceService.ts`, `src/firebase/simulationService.ts`, `src/firebase/progressService.ts`, `firestore.rules`.
- **Giải pháp kỹ thuật:**
  1. **Tách `learningResourceBodies/{id}` (P2-2):** Lưu `crosswordJson` sang collection riêng, chỉ tải khi học sinh bấm mở đúng bài Ô chữ (giống 100% mô hình `mathSimulationBodies`), kèm dual-read fallback cho dữ liệu cũ chưa migrate (không mất dữ liệu!).
  2. **Nén & Giảm tải `mathSimulationBodies` (P0-3):**
     - Phương án A (0 đổi hạ tầng, giảm 70–80%): Nén `htmlContent` bằng `CompressionStream('gzip')` + Base64 trên trình duyệt (hoặc chuyển sang **Firebase Storage** vốn đã cấu hình `storage` trong `config.ts:152` và đang dùng ở `tryUploadToCloudStorage`!) → 1 file 400 KB HTML trên Storage tốn **0 Firestore Read/Write Units** (chỉ 1 RU đọc URL metadata nhẹ <1 KiB trong `mathSimulations`)!
  3. **Thu gọn `users/{uid}/progress/{sessionId}`:**
     - Chỉ lưu `answersMap` khi `status === 'in_progress'` (cần khôi phục làm tiếp); khi `status === 'completed'`, bỏ `optionOrderMap` và các đáp án trắc nghiệm dài dòng (chỉ giữ tóm tắt câu sai `wrongQuestionIds`, điểm, thời gian → giảm từ **10–60 KiB xuống ~1–2 KiB**, cắt **85–95% Write Units & Read Units**!).
- **Lợi ích kỳ vọng:** Giảm **80–95% Enterprise Read/Write Units** cho Mô phỏng, Học liệu và Tiến độ học sinh.
- **Rủi ro & Tác động:** Cần kiểm tra CORS của Firebase Storage trước khi chuyển HTML mô phỏng sang Storage; giữ fallback đọc từ `mathSimulationBodies` cho mọi mô phỏng cũ (100% tương thích ngược).
- **Kế hoạch kiểm thử:** Kiểm tra mở lại bài làm cũ, mở lại mô phỏng cũ & mô phỏng mới, kiểm tra dung lượng payload gửi đi trên tab Network.
- **Kế hoạch rollback:** Giữ nguyên fallback đọc trường cũ trong code nên rollback tức thì không cần migrate ngược.

---

### Giải pháp 5 — Tối ưu Security Rules & Giảm Dependent Reads (Giải quyết P0-5)
- **Vấn đề & Nguyên nhân:** `firestore.rules` gọi `get(studentEnrollments/{uid})` + `get(appSettings/global)` + `exists(users/{uid})` trên hầu hết mọi thao tác.
- **Ràng buộc nền tảng (quan trọng):** Dự án đang chạy trên gói **AI Studio Starter Tier**, không hỗ trợ Firebase Admin SDK cần IAM để tự động gán **Firebase Auth Custom Claims** từ `server.ts`. Do đó cần chia 2 tầng giải pháp trung thực:
  1. **Triển khai ngay trên Starter Tier (0 cần Admin SDK):**
     - **Sửa thứ tự ngắn mạch trong `canReadPublishedContent()` (`firestore.rules:71`):** Đưa `isBootstrappedOwner()` lên đầu, tiếp theo là kiểm tra nội dung giáo dục công khai không chứa PII.
     - **Cân nhắc chính sách đọc cho Catalog học liệu công khai (`subjects`, `topics`, `lessons`, `examSets`, `questions`, `mathSimulations`, `learningResources`, `questDefinitions`, `miniGameConfigs`):** Hiện tại các collection này **không chứa PII**, và khi `guestModeEnabled == true`, bất kỳ ai chưa đăng nhập cũng đọc được (nhưng lại tốn **+1 Rules read** `appSettings/global` cho mỗi query Guest và **+1 Rules read** `studentEnrollments/{uid}` cho mỗi query Học sinh!). Nếu chấp nhận cho phép đọc `status == 'published'` ở mức rule mà không gọi `get()` (vẫn chặn 100% `draft`/`archived` và giữ nguyên kiểm soát truy cập chặt ở mọi collection PII/học sinh!), sẽ xóa sổ **100% Rules dependent reads trên toàn bộ luồng đọc học liệu** (tiết kiệm 15–30% tổng RU toàn hệ thống). *(Lưu ý bảo mật: chỉ áp dụng nếu chủ sở hữu đồng ý cho phép đọc tài liệu `published` khi Guest Mode đang bật; nếu muốn đóng kín hoàn toàn cho riêng học sinh trả phí, giữ nguyên `isApprovedStudent()` và chuyển sang phương án Custom Claims ở mục 2)*.
     - **Loại bỏ kiểm tra thừa `exists(/users/{uid})` trong `users/{uid}/progress` và `users/{uid}/mastery` (`firestore.rules:1221, 1237, 1263, 1277`):** `isOwnerUid(userId)` + `isApprovedStudent()` đã đủ đảm bảo quyền sở hữu và tư cách học sinh → cắt ngay **-1 billable Rules read** cho **MỖI** lệnh lưu tiến độ!
  2. **Khi nâng cấp lên dự án Firebase Blaze + Cloud Functions (tương lai >1.000 DAU):**
     - Dùng Cloud Function trigger `onDocumentWritten('studentEnrollments/{uid}')` để gắn Custom Claim `approved: true`, `role: 'student' | 'admin'` vào JWT token → `request.auth.token.approved == true` tốn **0 Rules reads** mà vẫn bảo mật tuyệt đối 100%!
- **File cần chỉnh sửa:** `firestore.rules`, `firestore.rules.test.ts`.
- **Kế hoạch kiểm thử:** Chạy toàn bộ bộ test `firestore.rules.test.ts` trên Firestore Emulator + xác minh mọi test bảo mật (chống truy cập chéo UID, chống đọc `draft`, chống nâng quyền).
- **Kế hoạch rollback:** Deploy lại bản `firestore.rules` trước đó qua `deploy_firebase`.

---

### Giải pháp 6 — Tối ưu thao tác ghi (Write Batching, Hợp nhất Schema & Chống ghi dư thừa) (Giải quyết P1-1 & P2-3)
- **Vấn đề & Nguyên nhân:** 1 bài học hoàn thành bắn 8–28 writes rời rạc vào 6–8 collections (tốn 25–120+ WU và 10–30 Rules reads).
- **File cần chỉnh sửa:** `src/App.tsx`, `src/firebase/sharedDbService.ts`, `src/firebase/progressService.ts`, `src/game/gamification/gamificationContext.tsx`, `src/game/gamification/gamificationFirebaseService.ts`, `src/firebase/authContext.tsx`.
- **Giải pháp kỹ thuật:**
  1. **Gom `writeBatch` cho `syncStudentAttemptAndAnswersToCloud`**: Gom `studentAttempts` + các `studentAnswers` cần chấm tự luận + `studentProgress` + `achievements` mới vào **1 `writeBatch` duy nhất** (giảm số lần round-trip mạng và giảm chi phí đánh giá Rules trên từng lệnh lẻ).
  2. **Gom `writeBatch` cho `GamificationContext.commitState`**: Khi hoàn thành 1 bài sinh ra 2–5 milestone (`lesson_complete`, `perfect_self_score`, `daily_mission`, `achievement`), gom toàn bộ `xpTransactions`, `rewardEvents`, `playerAchievements`, và `playerProfiles` vào **1 `writeBatch` duy nhất** (giảm từ 4–10 lệnh xuống 1 lệnh mạng).
  3. **Chấm dứt ghi trùng `users/{uid}` stats mirror (`authContext.tsx:1182`)**: `playerProfiles/{uid}` đã là nguồn duy nhất chuẩn xác cho XP/sao/tiến độ → loại bỏ lệnh ghi trùng sang `users/{uid}`.
  4. **Đánh giá hợp nhất `users/{uid}/progress` và `studentAttempts` (Phase 5)**: Đối với bài đã `completed`, giữ `studentAttempts` (nhẹ ~1 KiB) là bản ghi lịch sử duy nhất trên Cloud; chỉ dùng `users/{uid}/progress` cho bài `in_progress` (nháp đồng bộ đa thiết bị), tự động xóa nháp khi nộp bài xong → cắt giảm **50% số doc lưu trữ và 70% Write Units**!
- **Lợi ích kỳ vọng:** Giảm số lệnh ghi hoàn thành 1 bài từ **8–28 docs (25–120 WU) → 3–6 docs (5–15 WU)** (giảm **70–85% Write Units**).
- **Rủi ro & Tác động:** Cần kiểm tra kỹ `ProgressView` và `App.tsx` (khôi phục lịch sử trên Thiết bị 2) để đọc kết hợp từ `studentAttempts` + `users/{uid}/progress` trước khi bỏ ghi `completed` vào `users/{uid}/progress`.
- **Kế hoạch kiểm thử:** Làm hết 1 bài luyện tập 10 câu (có 1 câu tự luận) trên Thiết bị 1 → kiểm tra Quota Monitor số write & mở Thiết bị 2 kiểm tra điểm, huy hiệu, XP, câu sai, lịch sử hiển thị khớp 100%.
- **Kế hoạch rollback:** Bật lại cờ ghi song song `syncSessionToCloud` cho bài hoàn thành.

---

### Giải pháp 7 — Chuẩn hóa `orderBy` + Composite Indexes, Bảo mật Cache Máy Dùng Chung & Tối ưu Listener (Giải quyết P1-2, P1-3, P1-4, P1-5, P2-1, P2-4)
- **File cần chỉnh sửa:** `firestore.indexes.json` (tạo mới), `src/firebase/authContext.tsx`, `src/firebase/persistentCache.ts`, `src/firebase/studentAccessService.ts`, `src/firebase/config.ts`, `src/firebase/progressService.ts`, `src/firebase/sharedDbService.ts`, `src/firebase/simulationService.ts`, `src/firebase/learningResourceService.ts`, `src/game/*/*FirebaseService.ts`, `src/firebase/quotaMonitor.ts`.
- **Giải pháp kỹ thuật:**
  1. **Thêm `orderBy('updatedAt', 'desc')` / `orderBy('createdAt', 'desc')` + `firestore.indexes.json`** cho toàn bộ 9 truy vấn có `limit(N)` (`users/{uid}/progress`, `studentAnswers`, `xpTransactions`, `playerQuestClaims`, `miniGameRuns`, `studentAttempts`, `adminLogs`, `importJobs`, `sourceDocuments`, `backups`) và đồng bộ dùng `getDocsCacheFirst()` / `getDocCacheFirst()`.
  2. **Dọn sạch Cache nhạy cảm khi `signOut()` (P1-3):** Xóa toàn bộ key IndexedDB & localStorage của Admin (`vqtt_admin_*`, `vqtt_idb_admin_*`) và dữ liệu cá nhân của UID vừa đăng xuất; **bỏ việc reader học sinh đọc chéo `ADMIN_SIMS_IDB_KEY` / `ADMIN_RESOURCES_IDB_KEY`** trong `simulationService.ts:304` và `learningResourceService.ts:309`.
  3. **Tạm dừng `onSnapshot` `studentEnrollments/{uid}` khi tab ẩn (P1-4):** Lắng nghe `document.visibilityState`; nếu tab ẩn > 2 phút thì `unsub()` listener, khi người dùng quay lại tab (`visible`) mới mở lại (hoặc kiểm tra nhẹ qua `getDoc` nếu vừa ẩn ngắn) + bổ sung `trackFirestoreRead` khi nhận snapshot từ server (`!meta.fromCache`).
  4. **Loại bỏ `testConnection()` (P2-1):** Suy ra `connectionState` trực tiếp từ kết quả của `fetchPublicAppSettings()` (vốn chạy ngay lúc boot) → **0 extra reads** trên mọi thiết bị mới/ẩn danh!
  5. **Content Manifest trong `appSettings/global` (P2-4):** Bổ sung danh sách gọn `simSubjects: string[]`, `resourceSubjects: string[]`, `hasCustomQuests: boolean`, `hasCustomMiniGames: boolean` trong `appSettings/global` → học sinh mới lướt 7 môn không có học liệu Cloud sẽ tốn **0 RU** (thay vì 14–16 query!).
  6. **Nâng cấp `quotaMonitor.ts` (P3-1):** Tính ước lượng Enterprise RU (`Math.ceil(bytes / 4096)`), WU (`Math.ceil(bytes / 1024)`), và ước lượng Rules dependent reads để đồng hồ Admin khớp sát với Firebase Console.
- **Lợi ích kỳ vọng:** Khắc phục triệt để lỗi mất bài mới nhất khi vượt `limit()`, loại bỏ nguy cơ lộ dữ liệu Admin/học sinh trên máy trường học, giảm 30–50% lượt đọc từ thiết bị mới lướt các môn học.
- **Kế hoạch kiểm thử:**
  - Tạo >25 bài làm → kiểm tra Thiết bị 2 tải đúng 20 bài mới nhất.
  - Đăng nhập Admin → xem danh sách HS → Đăng xuất → kiểm tra IndexedDB/localStorage đã sạch hoàn toàn dữ liệu PII & draft.
  - Ẩn tab >3 phút → mở lại → xác nhận single-session lock vẫn hoạt động chuẩn.
- **Kế hoạch rollback:** Từng hạng mục độc lập, dễ revert từng file không ảnh hưởng dữ liệu Firestore.

---

## 5. LỘ TRÌNH TỐI ƯU THEO 6 GIAI ĐOẠN (OPTIMIZATION ROADMAP)

| Giai đoạn | Mục tiêu & Phạm vi | Tác động ước tính | Rủi ro |
| :--- | :--- | :--- | :--- |
| **Giai đoạn 1 — Tối ưu khẩn cấp (Emergency)** | 1. Sửa vòng lặp ghi thừa không diff trong `AdminDashboardShell.tsx` (`P0-1`).<br>2. Tắt tự động tải N+1 học sinh khi mở `AdminGoogleSheetsSyncModal` (`P0-4`).<br>3. Bỏ `testConnection()` `PERMISSION_DENIED` (`P2-1`).<br>4. Kiểm tra & đặt `appSettings/global` về chế độ Baseline 0-Read (nếu không có chỉnh sửa CMS) + cảnh báo nút `seedBaselineCurriculumToCloud` (`P0-2`).<br>5. Sửa `firestore.rules`: bỏ `exists(/users/{uid})` thừa trên `progress`/`mastery` & tối ưu thứ tự ngắn mạch (`P0-5`). | Cắt ngay **60–80%** các đỉnh đọc/ghi bất thường và lỗi vỡ hạn mức từ Admin & thiết bị mới | **Rất thấp** (không đổi schema DB) |
| **Giai đoạn 2 — Cache thông minh & Bảo mật máy dùng chung** | 1. Dọn sạch IndexedDB/localStorage nhạy cảm khi `signOut()` + bỏ đọc chéo key Admin (`P1-3`).<br>2. Chuẩn hóa `getDocsCacheFirst`/`getDocCacheFirst` trên toàn bộ 11 service (`P1-5`).<br>3. Thêm Content Manifest (`simSubjects`, `resourceSubjects`, `hasCustomQuests`, `hasCustomMiniGames`) trong `appSettings/global` (`P2-4`).<br>4. Tạm dừng `onSnapshot` `studentEnrollments` khi tab ẩn >2 phút (`P1-4`). | Giảm thêm **30–50% RU** cho học sinh mới & người dùng mở nhiều tab; vá lỗ hổng lộ cache máy dùng chung | **Thấp** |
| **Giai đoạn 3 — Tối ưu nội dung & Payload Enterprise (4 KiB / 1 KiB)** | 1. Tách `learningResourceBodies/{id}` khỏi `learningResources` (`P2-2`).<br>2. Nén Gzip hoặc chuyển `mathSimulationBodies` HTML sang Firebase Storage (`P0-3`).<br>3. Thu gọn payload `users/{uid}/progress` khi `completed` (bỏ `optionOrderMap`/`answersMap` cồng kềnh).<br>4. Phân trang Admin Ngân hàng câu hỏi theo môn (`limit(100)` + `startAfter` + `getCountFromServer`) (`P2-5`). | Giảm **80–95% Enterprise RU/WU** cho Mô phỏng, Ô chữ, Tiến độ và Admin Ngân hàng câu hỏi | **Trung bình** (cần dual-read tương thích dữ liệu cũ) |
| **Giai đoạn 4 — Tối ưu thao tác ghi (Write Optimization)** | 1. Gom `writeBatch` cho `syncStudentAttemptAndAnswersToCloud` và `GamificationContext.commitState` (`P1-1`).<br>2. Ngưng ghi mirror trùng sang `users/{uid}` (`authContext.tsx:1182`).<br>3. Bỏ `getDoc()` tiền kiểm tra thừa ở Admin Gamification/Quests/MiniGames/Whitelist (`P1-5`). | Giảm **50–70% Write Units** và giảm độ trễ nộp bài | **Thấp** |
| **Giai đoạn 5 — Cải tiến kiến trúc dữ liệu & Truy vấn** | 1. Tạo `firestore.indexes.json` và thêm `orderBy('updatedAt', 'desc')` cho toàn bộ 9 truy vấn `limit(N)` (`P1-2`).<br>2. Bổ sung `summaryStats` trên `playerProfiles/{uid}` cho Google Sheets / Bảng điểm lớp (`P0-4`).<br>3. Hợp nhất `users/{uid}/progress` (chỉ lưu nháp) với `studentAttempts` (lịch sử hoàn thành) (`P2-3`).<br>4. Triển khai chế độ Delta-Only thực sự cho Cloud Curriculum (`P0-2`). | Giảm **95%+ RU** xuất sổ điểm lớp; triệt tiêu lỗi mất bài mới nhất; sẵn sàng cho 1.000+ DAU | **Trung bình** (cần backup & kiểm thử kỹ đa thiết bị) |
| **Giai đoạn 6 — Giám sát & Kiểm thử xác thực (Monitoring & QA)** | 1. Nâng cấp `quotaMonitor.ts` tính đúng Enterprise 4 KiB RU / 1 KiB WU + Rules Reads (`P3-1`).<br>2. Bổ sung kiểm thử tự động bộ đếm đọc/ghi trên kịch bản thật + dọn dead code (`P3-3`).<br>3. Cân nhắc bật Firebase App Check khi mở rộng công khai (`P3-4`). | Quan trắc khớp sát Firebase Console; chống hồi quy quota về sau | **Rất thấp** |

---

## 6. BẢNG SO SÁNH TRƯỚC / SAU & DỰ BÁO CHỊU TẢI (100 – 5.000 DAU)

> **Lưu ý minh bạch về phương pháp tính:**
> - Đơn vị trong bảng dưới đây là **Firestore Enterprise Billable Units** (`RU` = 4 KiB Read Unit **đã bao gồm Security Rules dependent reads**; `WU` = 1 KiB Write Unit).
> - Kịch bản **Trước tối ưu (Trường hợp xấu / Cold hoặc CMS đang bật Cloud)** phản ánh đúng điều kiện gây ra biểu đồ 13K–15K reads và đỉnh 550 reads/phút mà hệ thống vừa gặp.
> - Kịch bản **Sau tối ưu (Hoàn tất Giai đoạn 1–5)** tính theo kiến trúc Delta-Only + Content Manifest + Tách Body/Storage + Batch Write + Rules gọn.

### 6.1. Bảng so sánh chi tiết theo từng kịch bản sử dụng thực tế

| Kịch bản thao tác | Trước tối ưu — Cold / Thiết bị mới (RU / WU) | Trước tối ưu — Thiết bị quay lại, Cache còn hạn (RU / WU) | Sau tối ưu — Cold / Thiết bị mới (RU / WU) | Sau tối ưu — Thiết bị quay lại, Cache còn hạn (RU / WU) | Mức giảm (Cold) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **1. Tải Trang chủ (Guest Mode)** | `~560–900 RU` *(nếu `v!=v0`)* hoặc `4–5 RU` *(nếu `v0`)* / `0 WU` | `0–2 RU` / `0 WU` | **`1–2 RU`** / `0 WU` | **`0 RU`** / `0 WU` | **↓ 99%** *(khi `v!=v0`)* |
| **2. Đăng nhập học sinh & vào Trang chủ** | `~580–1.050 RU` *(gồm `testConnection`, `appSettings`, catalog `414+`, `enrollment`, `users`, `playerProfile`, `xpTx` 30, `progress` 20 doc nặng)* / `1–3 WU` | `1–2 RU` *(`onSnapshot` enrollment)* / `0 WU` | **`4–18 RU`** *(1 `appSettings` + 1 `enrollment` + 1 `profile` + 1–15 `attempts` gọn)* / `0–2 WU` | **`1 RU`** / `0 WU` | **↓ 96–98%** |
| **3. Chuyển trang: Xem 3 môn + Mở 1 Mô phỏng (300 KB) + 1 Bài Ô chữ (80 KB)** | `~200–3.200 RU` *(nếu môn có `cloudQuestionSubjects`: tới 1.500 câu; + 75 RU mô phỏng + 20–60 RU ô chữ + 6–12 RU metadata & Rules)* / `0 WU` | `0–76 RU` *(nếu mô phỏng chưa cache)* / `0 WU` | **`3–15 RU`** *(Storage cho HTML mô phỏng + tách body ô chữ + manifest 0-read cho môn trống)* / `0 WU` | **`0 RU`** / `0 WU` | **↓ 95–99%** |
| **4. Hoàn thành 1 bài học (10 câu, 1 câu tự luận, mở khóa 1 huy hiệu)** | `12–25 RU` *(Rules reads + pre-read)* / **`35–100 WU`** *(doc `progress` nặng + `attempt` + `answer` + `studentProgress` + `achievement` + 2×`xpTx/rewardEvent` + `playerProfile` + `users`)* | `12–25 RU` / **`35–100 WU`** | **`4–7 RU`** / **`6–14 WU`** *(gộp 2 `writeBatch`, bỏ doc `progress` nặng sau nộp, bỏ mirror `users`)* | **`4–7 RU`** / **`6–14 WU`** | **↓ 70% RU · ↓ 82% WU** |
| **5. Hoàn thành 1 đề thi thử (25 câu, 2 câu tự luận)** | `15–30 RU` / **`60–150 WU`** | `15–30 RU` / **`60–150 WU`** | **`5–9 RU`** / **`10–20 WU`** | **`5–9 RU`** / **`10–20 WU`** | **↓ 68% RU · ↓ 85% WU** |
| **6. Admin mở Dashboard + Xem Học sinh + Mở Ngân hàng câu hỏi** | `~1.300–6.500 RU` *(tab Học sinh ≤1.000 + tab Câu hỏi ≤6.000 + `curriculum_meta` ≤786)* / `0 WU` | `0–2 RU` *(trong TTL 6–24h)* / `0 WU` | **`~120–250 RU`** *(phân trang 50–100 HS + 100 câu theo môn + `getCountFromServer`)* / `0 WU` | **`0–1 RU`** / `0 WU` | **↓ 90–95%** |
| **7. Admin cập nhật 1 câu hỏi / 1 bài học trong CMS** | `~5–40 RU` + `5–40 WU` *(nếu dính vòng lặp `handleUpdateCms`)* + **gây hiệu ứng nổ 500–3.000 RU × mỗi học sinh!** | Như cột Cold | **`0–1 RU` / `2–3 WU`** *(chỉ ghi đúng 1 doc đổi + log; học sinh chỉ tải 1 delta doc)* | **`0–1 RU` / `2–3 WU`** | **↓ 90%+ trực tiếp & ↓ 99% gián tiếp** |
| **8. Admin mở Modal Google Sheets xuất điểm lớp 40 học sinh** | **`1.200–3.000+ RU`** *(chạy ngay lúc mở modal)* / `1 WU` | `0 RU` *(trong 30 phút)* / `1 WU` | **`0 RU` lúc mở · `≤40 RU` khi bấm xuất** *(đọc `playerProfiles.summaryStats`)* / `1 WU` | **`0 RU`** *(trong 2 giờ)* / `1 WU` | **↓ 97–99%** |

---

### 6.2. Dự báo tiêu thụ mỗi ngày theo quy mô người dùng (100 / 500 / 1.000 / 5.000 DAU)

**Giả định tính toán minh bạch (1 ngày học bình thường):**
- Mỗi học sinh hoạt động (DAU):
  - `80%` là thiết bị quay lại (còn IndexedDB cache); `20%` là thiết bị mới / trình duyệt ẩn danh / hết hạn cache.
  - Học trung bình **2 bài luyện tập + 0.5 đề thi thử** mỗi ngày, khám phá **1 mô phỏng hoặc học liệu** mỗi ngày, mở trung bình 1.5 phiên/ngày.
- Hoạt động Admin mỗi ngày: **2 phiên quản trị**, sửa **3 nội dung CMS**, **1 lần xuất bảng điểm Google Sheets** cho 40 học sinh.
- **Công thức:**
  - `Tổng RU/ngày = (0.8 × DAU × RU_returning) + (0.2 × DAU × RU_cold) + (DAU × 2.5 × RU_finish) + RU_admin`
  - `Tổng WU/ngày = (DAU × 2.5 × WU_finish) + (0.2 × DAU × WU_cold_bind) + WU_admin`
- **Hạn mức miễn phí Firestore Enterprise:** `50.000 RU / ngày` · `40.000 WU / ngày` · `50.000 Real-time Update Units / ngày`.

#### Kịch bản A — TRƯỚC TỐI ƯU (Trường hợp đang bật Cloud Curriculum `v != v0` + chưa sửa P0)
*(Tham số trung bình: `RU_returning ≈ 25`, `RU_cold ≈ 900`, `RU_finish ≈ 18`, `WU_finish ≈ 65`, `RU_admin ≈ 3.500`, `WU_admin ≈ 80`)*

| Quy mô DAU | Ước tính Read Units / ngày | % Hạn mức 50K RU | Ước tính Write Units / ngày | % Hạn mức 40K WU | Đánh giá khả năng chịu tải |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **100 DAU** | `~28.000 RU` | **56%** | `~16.400 WU` | **41%** | **Nguy cơ chạm ngưỡng** ngay khi có thêm 1 lớp mới đăng nhập hoặc Admin bấm Làm mới |
| **500 DAU** | `~126.000 RU` | **252% (VỠ)** | `~81.500 WU` | **204% (VỠ)** | **Sập/khóa quota chỉ sau 3–4 tiếng** (phải trả phí Blaze) |
| **1.000 DAU** | `~248.500 RU` | **497% (VỠ)** | `~163.000 WU` | **408% (VỠ)** | Không thể vận hành trên Free Tier |
| **5.000 DAU** | `~1.228.500 RU` | **2.457% (VỠ)** | `~814.000 WU` | **2.035% (VỠ)** | Chi phí rất cao (~$150–$300+/tháng nếu không tối ưu) |

#### Kịch bản B — SAU TỐI ƯU ĐẦY ĐỦ (Hoàn tất Giai đoạn 1–5)
*(Tham số trung bình: `RU_returning ≈ 3`, `RU_cold ≈ 22`, `RU_finish ≈ 6`, `WU_finish ≈ 10`, `RU_admin ≈ 250`, `WU_admin ≈ 15`)*

| Quy mô DAU | Ước tính Read Units / ngày | % Hạn mức 50K RU | Ước tính Write Units / ngày | % Hạn mức 40K WU | Đánh giá khả năng chịu tải |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **100 DAU** | **`~2.430 RU`** | **4,9%** | **`~2.555 WU`** | **6,4%** | **Cực kỳ dư dả** (an toàn tuyệt đối cả giờ cao điểm) |
| **500 DAU** | **`~11.150 RU`** | **22,3%** | **`~12.715 WU`** | **31,8%** | **Vận hành mượt 100% trong gói miễn phí**, còn dư >65% biên an toàn |
| **1.000 DAU** | **`~22.050 RU`** | **44,1%** | **`~25.415 WU`** | **63,5%** | **Vận hành tốt trong gói miễn phí** (giờ cao điểm đồng thời 150–250 em ổn định) |
| **5.000 DAU** | **`~109.250 RU`** | **218% (cần Blaze)** | **`~127.015 WU`** | **318% (cần Blaze)** | Cần gói Blaze, chi phí cực thấp (**~$3–$8 USD/tháng** cho phần vượt miễn phí + Custom Claims Cloud Function) |

---

## 7. ĐỀ XUẤT HÀNH ĐỘNG TIẾP THEO

Toàn bộ báo cáo kiểm toán đã hoàn tất mà **không làm thay đổi bất kỳ dòng mã nguồn hay dữ liệu nào**. Để triển khai an toàn theo đúng nguyên tắc Production-Ready, đề xuất thực hiện theo thứ tự ưu tiên:

1. **Bước 1 (Khuyên làm ngay):** Thực hiện **Giai đoạn 1 (Tối ưu khẩn cấp)** để lập tức khóa chặt các nguồn rò rỉ đọc/ghi lớn nhất (`AdminDashboardShell` diff-check, `AdminGoogleSheetsSyncModal` không tự quét N+1, bỏ `testConnection`, tối ưu `firestore.rules` bỏ `exists(/users/{uid})` thừa).
2. **Bước 2:** Triển khai **Giai đoạn 2 (Cache thông minh & Dọn cache khi Đăng xuất + Content Manifest + Pause `onSnapshot` khi tab ẩn)**.
3. **Bước 3:** Triển khai **Giai đoạn 3 & 4 (Tách `learningResourceBodies`, thu gọn payload `progress`, nén/Storage cho Mô phỏng HTML, gom `writeBatch` khi nộp bài, nâng cấp `quotaMonitor` chuẩn Enterprise)**.
4. **Bước 4:** Triển khai **Giai đoạn 5 (Composite Indexes `orderBy`, `summaryStats` sổ điểm, kiến trúc Delta-Only)**.
