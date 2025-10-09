import { useState, useRef } from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
import axios from "axios";

const Main = () => {
  //#region States
  const inputRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const API_URL = "https://localhost:8080/"; // Update with your actual API URL
  const question = useRef(null);
  const answer = useRef(null);
  //#endregion

  //#region Functions
  const postQuestion = async (e) => {
    e.preventDefault();

    setIsLoading(true);

    question.current = inputRef.current.value.trim();

    try {
      const response = await axios.post(API_URL + "api", {
        question: question.current,
      });
      const data = response.data;
      console.log(JSON.stringify(data));
      answer.current = data.answer;
    } catch (error) {
      console.error("Error fetching data:", error);
      answer.current = error.response.data;
    } finally {
      setIsLoading(false);
      setShowResult(true);
    }
  };
  //#endregion

  return (
    <div className="main">
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="" />
      </div>
      <div className="main-container">
        {showResult ? (
          <div className="result">
            <div className="result-title">
              <img src={assets.user_icon} alt="" />
              <p>{question.current}</p>
            </div>
            <div className="result-data">
              <img src={assets.gemini_icon} alt="" />
              <p>{answer.current}</p>
            </div>
          </div>
        ) : (
          <>
            <div className="greet">
              <p>
                <span>Hello, Dev.</span>
              </p>
              <p>How can I help you today?</p>
            </div>
            <div className="main-bottom">
              <div className="search-box">
                <input
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      postQuestion(e);
                    }
                  }}
                  ref={inputRef}
                  type="text"
                  placeholder="Enter a prompt here"
                />
                <div>
                  <img src={assets.gallery_icon} alt="" />
                  <img src={assets.mic_icon} alt="" />
                  <img onClick={postQuestion} src={assets.send_icon} alt="" />
                </div>
              </div>
              <p className="bottom-info">
                Gemini may display inaccurate or offensive info, so double-check
                it responses.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Main;
