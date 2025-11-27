import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { getStorage, ref, getDownloadURL } from "firebase/storage";
import "./ContactAdmin.css";

export default function ContactAdmin() {
  const [messages, setMessages] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("desc");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 15;

// ✅ Firebase Storage 새 탭 열기 함수
const handleDownload = async (filePath) => {
  try {
    const storage = getStorage();
    const fileRef = ref(storage, filePath); // 예: "contactUploads/파일명.png"
    const url = await getDownloadURL(fileRef);

    // ✅ 새 탭에서 열기
    window.open(url, "_blank");
  } catch (error) {
    console.error("파일 열기 실패:", error);
    alert("파일을 여는 중 오류가 발생했습니다.");
  }
};


  // ✅ Firestore 실시간 구독
  useEffect(() => {
    const q = query(
      collection(db, "contactMessages"),
      orderBy("createdAt", sortOrder)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(data);
    });
    return () => unsubscribe();
  }, [sortOrder]);

  // ✅ 검색 필터
  const filteredMessages = messages.filter((msg) => {
    const term = searchTerm.toLowerCase();
    return (
      msg.name?.toLowerCase().includes(term) ||
      msg.email?.toLowerCase().includes(term) ||
      msg.message?.toLowerCase().includes(term)
    );
  });

  // ✅ 페이지네이션 계산
  const totalPages = Math.ceil(filteredMessages.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentMessages = filteredMessages.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // ✅ 체크박스 선택
  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === currentMessages.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(currentMessages.map((msg) => msg.id));
    }
  };

  // ✅ 선택 항목 삭제
  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) {
      alert("삭제할 항목을 선택하세요.");
      return;
    }
    const confirmDelete = window.confirm(
      `${selectedIds.length}개의 항목을 삭제하시겠습니까?`
    );
    if (!confirmDelete) return;

    try {
      for (const id of selectedIds) {
        await deleteDoc(doc(db, "contactMessages", id));
      }
      alert("삭제가 완료되었습니다.");
      setSelectedIds([]);
    } catch (error) {
      console.error("삭제 중 오류:", error);
      alert("삭제 중 오류가 발생했습니다.");
    }
  };

  return (
    <div className="contact-admin">
      <header className="admin-header">
        <h1>문의 내역 관리</h1>
        <div className="search-bar">
          <input
            type="text"
            placeholder="이름, 이메일, 내용 검색"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="desc">최신순</option>
            <option value="asc">오래된순</option>
          </select>
          <button
            className="delete-btn"
            onClick={handleDeleteSelected}
            disabled={selectedIds.length === 0}
          >
            선택 삭제
          </button>
        </div>
      </header>

      <table className="admin-table">
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                onChange={toggleSelectAll}
                checked={
                  selectedIds.length === currentMessages.length &&
                  currentMessages.length > 0
                }
              />
            </th>
            <th>이름</th>
            <th>이메일</th>
            <th>문의 내용</th>
            <th>첨부파일</th>
            <th>등록일</th>
          </tr>
        </thead>
        <tbody>
          {currentMessages.length > 0 ? (
            currentMessages.map((msg) => (
              <tr
                key={msg.id}
                className="table-row"
                onClick={() => setSelectedMessage(msg)}
              >
                <td onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(msg.id)}
                    onChange={() => toggleSelect(msg.id)}
                  />
                </td>
                <td>{msg.name}</td>
                <td>{msg.email}</td>
                <td className="message-cell">{msg.message}</td>
                <td>
                  {msg.fileUrls && msg.fileUrls.length > 0 ? (
       
<a
  href="#"
  onClick={(e) => {
    e.stopPropagation();
    handleDownload(msg.fileUrls[0]); // ✅ 새 탭으로 열기
  }}
  className="file-link"
>
  파일 {msg.fileUrls.length}개
</a>

                  ) : (
                    "-"
                  )}
                </td>
                <td>
                  {msg.createdAt?.toDate
                    ? msg.createdAt.toDate().toLocaleString()
                    : msg.createdAt}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                데이터가 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* ✅ 페이지네이션 */}
      <div className="pagination">
        <button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
        >
          이전
        </button>
        <span>
          {currentPage} / {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          다음
        </button>
      </div>

      {/* ✅ 상세보기 모달 */}
      {selectedMessage && (
        <div className="modal-overlay" onClick={() => setSelectedMessage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>문의 상세보기</h2>
            <p>
              <strong>이름:</strong> {selectedMessage.name}
            </p>
            <p>
              <strong>이메일:</strong> {selectedMessage.email}
            </p>
            <p>
              <strong>내용:</strong>
              <br />
              {selectedMessage.message}
            </p>

            {selectedMessage.fileUrls &&
              selectedMessage.fileUrls.length > 0 && (
                <div className="file-section">
                  <strong>첨부파일:</strong>
                  <ul>
                    {selectedMessage.fileUrls.map((path, idx) => (
                      <li key={idx}>
                        <button
                          className="download-btn"
                          onClick={() =>
                            handleDownload(path, `첨부파일_${idx + 1}`)
                          }
                        >
                          파일 {idx + 1} 다운로드
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            <button
              className="close-btn"
              onClick={() => setSelectedMessage(null)}
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
