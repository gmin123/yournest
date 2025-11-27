import React, { useState } from "react";
import "./Contact.css";
import contactBg from "../images/contactbg.png";
import contactmaps from "../images/contactmaps.png";
import { db, storage } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { Link } from "react-router-dom";
export default function Contact() {
  const [lang, setLang] = useState("KR"); // 🔥 언어 토글

  const text = {
    KR: {
      title: "CONTACT",
      back: "뒤로 가기",
      consult: "1:1 상담하기",
      desc: "아래 양식을 통해 내용을 남겨주시면 확인 후 신속히 답변드리겠습니다.",
      name: "이름",
      email: "이메일",
      message: "문의 내용",
      attach: "파일 첨부 (선택)",
      placeholderName: "이름을 입력하세요",
      placeholderEmail: "이메일을 입력하세요",
      placeholderMsg: "문의 내용을 작성해주세요",
      errorEmail: "이메일 형식이 올바르지 않습니다.",
      send: "보내기",
      sending: "전송 중...",
      success: "문의가 성공적으로 전송되었습니다!",
      infoAddress: "주소",
      infoEmail: "Email",
      infoPhone: "Phone",
      addressDetail: "경기도 고양시 일산동구 중앙로 1036 (센트럴 프라자)",
    },
    EN: {
      title: "CONTACT",
      back: "Go Back",
      consult: "1:1 Inquiry",
      desc: "Leave your message below and we will get back to you shortly.",
      name: "Name",
      email: "Email",
      message: "Message",
      attach: "File Attachment (Optional)",
      placeholderName: "Enter your name",
      placeholderEmail: "Enter your email",
      placeholderMsg: "Write your inquiry",
      errorEmail: "Invalid email format.",
      send: "Submit",
      sending: "Sending...",
      success: "Your inquiry has been successfully sent!",
      infoAddress: "Address",
      infoEmail: "Email",
      infoPhone: "Phone",
      addressDetail: "1036 Jungang-ro, Ilsandong-gu, Goyang-si (Central Plaza)",
    },
  };

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [emailError, setEmailError] = useState("");

  const emailRegex =
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "email") {
      if (!emailRegex.test(value) && value !== "") {
        setEmailError(text[lang].errorEmail);
      } else {
        setEmailError("");
      }
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const uploadFilesAndGetUrls = async () => {
    const urls = [];

    for (const file of files) {
      const storageRef = ref(storage, `contactUploads/${Date.now()}_${file.name}`);
      await uploadBytes(storageRef, file);
      urls.push(await getDownloadURL(storageRef));
    }
    return urls;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (emailError) {
      alert(text[lang].errorEmail);
      return;
    }

    setLoading(true);

    try {
      const fileUrls = files.length > 0 ? await uploadFilesAndGetUrls() : [];

      await addDoc(collection(db, "contactMessages"), {
        ...form,
        fileUrls,
        createdAt: Timestamp.now(),
      });

      setSuccess(true);
      setForm({ name: "", email: "", message: "" });
      setFiles([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-wrapper">
      
           <div className="top">
             <div className="top-center">
               <Link to="/" className="top-center-item">Home</Link>
               <Link to="/contact" className="top-center-item">Contact</Link>
               <Link to="https://urnest.space/login" className="top-center-item">작가신청</Link>
           <div onClick={() => setLang("KR")} className="top-center-item">
             KR /
           </div>
           <div onClick={() => setLang("EN")} className="top-center-item">
             EN
           </div>
             </div>
           </div>

      {/* 상단 히어로 */}
      <div
        className="contact-hero"
        style={{ backgroundImage: `url(${contactBg})` }}
      >
        <button className="back-btn">{text[lang].back}</button>
        <h1 className="contact-title">{text[lang].title}</h1>
      </div>

      <div className="contact-content">
        <div className="contact-form">
          <h2>{text[lang].consult}</h2>
          <p>{text[lang].desc}</p>

          {success ? (
            <p className="success-msg">{text[lang].success}</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <label>
                {text[lang].name}
                <input
                  type="text"
                  name="name"
                  placeholder={text[lang].placeholderName}
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                {text[lang].email}
                <input
                  type="email"
                  name="email"
                  placeholder={text[lang].placeholderEmail}
                  value={form.email}
                  onChange={handleChange}
                  required
                />
                {emailError && <p className="error-text">{emailError}</p>}
              </label>

              <label>
                {text[lang].message}
                <textarea
                  name="message"
                  placeholder={text[lang].placeholderMsg}
                  value={form.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </label>

              {/* 파일 업로드 */}
              <label>
                {text[lang].attach}
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  accept="image/*,.pdf,.doc,.docx,.zip"
                />
              </label>

              {files.length > 0 && (
                <ul className="file-list">
                  {files.map((file, i) => (
                    <li key={i}>{file.name}</li>
                  ))}
                </ul>
              )}

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? text[lang].sending : text[lang].send}
              </button>
            </form>
          )}
        </div>

        {/* 오른쪽 영역 */}
        <div className="contact-info">
          <div className="map-box">
            <img src={contactmaps} className="contmpas" alt="map" />
          </div>

          <div className="info-box">
            <p>
              <strong>{text[lang].infoAddress}</strong>
              <br />
              {text[lang].addressDetail}
            </p>

            <p>
              <strong>{text[lang].infoEmail}</strong>
              <br />
              wonsilba_shin@naver.com
            </p>

            <p>
              <strong>{text[lang].infoPhone}</strong>
              <br />
              010-3226-7699
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
