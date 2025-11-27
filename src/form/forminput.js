import React, { useState } from "react";
import "./forminput.css";
import artistImage from "../images/forminput.png";
import { db, storage } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { Link } from "react-router-dom";
export default function FormInput() {
  const [lang, setLang] = useState("KR"); // 🔥 언어 상태

  const [form, setForm] = useState({
    name: "",
    website: "",
    email: "",
    specialty: "",
    contact: "",
    bio: "",
    agree: false,
  });

  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const text = {
    KR: {
      title: "작가 등록하기",
      name: "작가명",
      website: "웹사이트 (SNS)",
      email: "이메일",
      specialty: "전문 분야",
      contact: "연락처",
      bio: "작가 소개",
      uploadTitle: "작가 포트폴리오 및 자료",
      uploadBox: "이미지 업로드",
      uploadDesc: "드래그 앤 드롭 또는 파일 선택",
      agree: "정보 제공에 동의 하십니까?",
      submit: "등록하기",
      success: "작가 정보가 성공적으로 저장되었습니다!",
    },
    EN: {
      title: "Artist Registration",
      name: "Artist Name",
      website: "Website / SNS",
      email: "Email",
      specialty: "Specialty",
      contact: "Contact",
      bio: "Artist Bio",
      uploadTitle: "Artist Portfolio & Files",
      uploadBox: "Upload Images",
      uploadDesc: "Drag & drop or click to select files",
      agree: "Do you agree to provide this information?",
      submit: "Submit",
      success: "Artist information has been successfully saved!",
    },
  };

  // 입력 변경
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files || e.dataTransfer.files);
    setFiles((prev) => [...prev, ...selected]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.agree) return alert(lang === "KR" ? "동의해야 합니다." : "You must agree.");
    if (files.length === 0) return alert(lang === "KR" ? "이미지를 업로드하세요." : "Please upload images.");

    setLoading(true);

    try {
      const uploadedURLs = [];

      for (const file of files) {
        const fileRef = ref(storage, `artists/${Date.now()}_${file.name}`);
        await uploadBytes(fileRef, file);
        uploadedURLs.push(await getDownloadURL(fileRef));
      }

      await addDoc(collection(db, "artists"), {
        ...form,
        images: uploadedURLs,
        createdAt: Timestamp.now(),
      });

      setSuccess(true);
      setForm({
        name: "",
        website: "",
        email: "",
        specialty: "",
        contact: "",
        bio: "",
        agree: false,
      });
      setFiles([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
          <div className="top">
            <div className="top-center">
              <Link to="/" className="top-center-item">Home</Link>
              <Link to="/contact" className="top-center-item">Contact</Link>
              <Link to="/register" className="top-center-item">작가신청</Link>
          <div onClick={() => setLang("KR")} className="top-center-item">
            KR /
          </div>
          <div onClick={() => setLang("EN")} className="top-center-item">
            EN
          </div>
            </div>
          </div>
  

      <div className="form-left">
        <h2 className="form-title">{text[lang].title}</h2>

        {success ? (
          <p className="success-msg">{text[lang].success}</p>
        ) : (
          <form className="form-fields" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>{text[lang].name}</label>
                <input
                  type="text"
                  name="name"
                  placeholder={text[lang].name}
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>{text[lang].website}</label>
                <input
                  type="text"
                  name="website"
                  placeholder={text[lang].website}
                  value={form.website}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>{text[lang].email}</label>
                <input
                  type="email"
                  name="email"
                  placeholder={text[lang].email}
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>{text[lang].specialty}</label>
                <input
                  type="text"
                  name="specialty"
                  placeholder={text[lang].specialty}
                  value={form.specialty}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>{text[lang].contact}</label>
              <input
                type="text"
                name="contact"
                placeholder={text[lang].contact}
                value={form.contact}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>{text[lang].bio}</label>
              <textarea
                name="bio"
                placeholder={text[lang].bio}
                value={form.bio}
                onChange={handleChange}
              ></textarea>
            </div>

            <div className="upload-section">
              <h4>{text[lang].uploadTitle}</h4>

              <div
                className="upload-box"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleFileChange}
              >
                <p className="upload-title">{text[lang].uploadBox}</p>
                <p>{text[lang].uploadDesc}</p>

                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileChange}
                  className="file-input"
                />
                <button
                  type="button"
                  className="browse-btn"
                  onClick={() =>
                    document.querySelector(".file-input").click()
                  }
                >
                  Browse Files
                </button>
              </div>

              {files.length > 0 && (
                <ul className="file-list">
                  {files.map((file, idx) => (
                    <li key={idx}>{file.name}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="form-checkbox">
              <label>
                <input
                  type="checkbox"
                  name="agree"
                  checked={form.agree}
                  onChange={handleChange}
                />
                {text[lang].agree}
              </label>
            </div>

            <button type="submit" className="next-button" disabled={loading}>
              {loading ? "..." : text[lang].submit}
            </button>
          </form>
        )}
      </div>

      {/* 오른쪽 이미지 */}
      <div className="form-right">
        <img src={artistImage} alt="Artist painting" className="form-image" />
      </div>
    </div>
  );
}
