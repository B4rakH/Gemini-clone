import { useState, useRef, useContext } from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/Context";

const Main = () => {
  const { onSent, inputRef, showResult, setShowResult, isLoading, response } =
    useContext(AppContext);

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
              <p>{inputRef.current.value}</p>
            </div>
            <div className="result-data">
              <img src={assets.gemini_icon} alt="" />
              <p>{response}</p>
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
                      onSent(e, inputRef.current.value);
                    }
                  }}
                  ref={inputRef}
                  type="text"
                  placeholder="Enter a prompt here"
                />
                <div>
                  <img src={assets.gallery_icon} alt="" />
                  <img src={assets.mic_icon} alt="" />
                  <img
                    onClick={(e) => onSent(e, inputRef.current.value)}
                    src={assets.send_icon}
                    alt=""
                  />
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
