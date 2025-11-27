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
import "./artist.css";

export default function ArtistAdmin() {
  const [artists, setArtists] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("desc");
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 15;

  useEffect(() => {
    const q = query(collection(db, "artists"), orderBy("createdAt", sortOrder));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setArtists(data);
    });
    return () => unsubscribe();
  }, [sortOrder]);

  const filteredArtists = artists.filter((artist) => {
    const term = searchTerm.toLowerCase();
    return (
      artist.name?.toLowerCase().includes(term) ||
      artist.email?.toLowerCase().includes(term) ||
      artist.specialty?.toLowerCase().includes(term) ||
      artist.bio?.toLowerCase().includes(term)
    );
  });

  const totalPages = Math.ceil(filteredArtists.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentArtists = filteredArtists.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === currentArtists.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(currentArtists.map((artist) => artist.id));
    }
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) {
      alert("삭제할 항목을 선택하세요.");
      return;
    }
    const confirmDelete = window.confirm(
      `${selectedIds.length}명의 작가 데이터를 삭제하시겠습니까?`
    );
    if (!confirmDelete) return;

    try {
      for (const id of selectedIds) {
        await deleteDoc(doc(db, "artists", id));
      }
      alert("삭제가 완료되었습니다.");
      setSelectedIds([]);
    } catch (error) {
      console.error("삭제 중 오류:", error);
      alert("삭제 중 오류가 발생했습니다.");
    }
  };

  const handleOpenImage = (url) => {
    window.open(url, "_blank");
  };

  return (
    <div className="artist-admin">
      <header className="admin-header">
        <h1>작가 등록 내역 관리</h1>
        <div className="search-bar">
          <input
            type="text"
            placeholder="이름, 이메일, 분야, 소개 검색"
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
                  selectedIds.length === currentArtists.length &&
                  currentArtists.length > 0
                }
              />
            </th>
            <th>이름</th>
            <th>이메일</th>
            <th>전문 분야</th>
            <th>소개</th>
            <th>파일</th>
            <th>등록일</th>
          </tr>
        </thead>
        <tbody>
          {currentArtists.length > 0 ? (
            currentArtists.map((artist) => (
              <tr
                key={artist.id}
                className="table-row"
                onClick={() => setSelectedArtist(artist)}
              >
                <td onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(artist.id)}
                    onChange={() => toggleSelect(artist.id)}
                  />
                </td>
                <td>{artist.name}</td>
                <td>{artist.email}</td>
                <td>{artist.specialty || "-"}</td>
                <td className="message-cell">{artist.bio || "-"}</td>
                <td>
                  {artist.images && artist.images.length > 0 ? (
                    <a
                      href="#"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenImage(artist.images[0]);
                      }}
                      className="file-link"
                    >
                      이미지 {artist.images.length}개
                    </a>
                  ) : (
                    "-"
                  )}
                </td>
                <td>
                  {artist.createdAt?.toDate
                    ? artist.createdAt.toDate().toLocaleString()
                    : artist.createdAt}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                데이터가 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>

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

      {selectedArtist && (
        <div className="modal-overlay" onClick={() => setSelectedArtist(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>작가 상세보기</h2>
            <p>
              <strong>이름:</strong> {selectedArtist.name}
            </p>
            <p>
              <strong>이메일:</strong> {selectedArtist.email}
            </p>
            <p>
              <strong>연락처:</strong> {selectedArtist.contact || "-"}
            </p>
            <p>
              <strong>분야:</strong> {selectedArtist.specialty || "-"}
            </p>
            <p>
              <strong>웹사이트:</strong> {selectedArtist.website || "-"}
            </p>
            <p>
              <strong>소개:</strong>
              <br />
              {selectedArtist.bio || "-"}
            </p>

            {selectedArtist.images && selectedArtist.images.length > 0 && (
              <div className="file-section">
                <strong>첨부 이미지:</strong>
                <ul>
                  {selectedArtist.images.map((url, idx) => (
                    <li key={idx}>
                      <button
                        className="download-btn"
                        onClick={() => {
                          const link = document.createElement("a");
                          link.href = url;
                          link.download = `image_${idx + 1}`; // 파일명 지정
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        }}
                      >
                        이미지 {idx + 1} 다운로드
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              className="close-btn"
              onClick={() => setSelectedArtist(null)}
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
