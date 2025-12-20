import { useContext, useState } from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/Context";

const Sidebar = () => {
  const [isExtended, setIsExtended] = useState(true);
  const { onSent, prevChats, setPrevChats, openPrevChat, newChat } =
    useContext(AppContext);

  return (
    <div className="sidebar">
      <div className="top">
        <img
          onClick={() => setIsExtended((prev) => !prev)}
          className="menu"
          src={assets.menu_icon}
          alt=""
        />

        <div onClick={newChat} className="new-chat">
          <img src={assets.plus_icon} alt="" />
          {isExtended ? <p>New Chat</p> : null}
        </div>

        <div className="recent">
          <p className="recent-title">{isExtended ? "Recent" : "Re..."}</p>
          {prevChats.map((item, index) => {
            return (
              <div
                onClick={() => {
                  openPrevChat(index);
                }}
                className="recent-item"
              >
                <img src={assets.message_icon} alt="" />
                {/** TODO: Fix recentChat title display */}
                {isExtended ? <p>{item.prompt.slice(0, 10)}...</p> : null}
                <p style={{ display: "none" }}>{index}</p>
              </div>
            );
          })}
        </div>
      </div>
      <div className="bottom">
        <div className="bottom-item">
          <div className="bottom-item recent-item">
            <img src={assets.question_icon} alt="" />
            {isExtended ? <p>Help</p> : null}
          </div>

          <div className="bottom-item recent-item">
            <img src={assets.history_icon} alt="" />
            {isExtended ? <p>Activites</p> : null}
          </div>

          <div className="bottom-item recent-item">
            <img src={assets.setting_icon} alt="" />
            {isExtended ? <p>Settings</p> : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
